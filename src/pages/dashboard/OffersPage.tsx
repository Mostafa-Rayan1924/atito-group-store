import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useDeleteOffer, useOffers, useProducts, useSaveOffer } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { useToastStore } from '@/stores/toast'
import { formatDate, formatPrice } from '@/lib/format'
import type { Offer } from '@/types'

interface Draft {
  title: string
  productId: string
  originalPrice: string
  price: string
  startDate: string
  endDate: string
  active: boolean
  note: string
}

const today = new Date().toISOString().slice(0, 10)
const inTwoWeeks = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)

const empty: Draft = { title: '', productId: '', originalPrice: '', price: '', startDate: today, endDate: inTwoWeeks, active: true, note: '' }

export default function OffersPage() {
  const { data: offers = [] } = useOffers()
  const { data: products = [] } = useProducts()
  const save = useSaveOffer()
  const del = useDeleteOffer()
  const push = useToastStore((s) => s.push)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Offer | null>(null)
  const [draft, setDraft] = useState<Draft>(empty)

  const openCreate = () => {
    setDraft({ ...empty, productId: products[0]?.id ?? '' })
    setEditing(null)
    setOpen(true)
  }

  const openEdit = (o: Offer) => {
    setDraft({
      title: o.title,
      productId: o.productId,
      originalPrice: String(o.originalPrice),
      price: String(o.price),
      startDate: o.startDate.slice(0, 10),
      endDate: o.endDate.slice(0, 10),
      active: o.active,
      note: o.note ?? '',
    })
    setEditing(o)
    setOpen(true)
  }

  const submit = async () => {
    if (!draft.title.trim() || !draft.productId || !draft.price) {
      push('اكمل بيانات العرض (العنوان، المنتج، السعر)', 'error')
      return
    }
    await save.mutateAsync({
      id: editing?.id,
      data: {
        title: draft.title.trim(),
        productId: draft.productId,
        originalPrice: Number(draft.originalPrice) || Number(draft.price),
        price: Number(draft.price),
        startDate: new Date(draft.startDate).toISOString(),
        endDate: new Date(draft.endDate).toISOString(),
        active: draft.active,
        note: draft.note.trim(),
      },
    })
    push(editing ? 'تم تحديث العرض' : 'تم إضافة العرض')
    setOpen(false)
  }

  return (
    <div>
      <PageHead
        title="العروض والخصومات"
        desc="العروض النشطة بتظهر في الصفحة الرئيسية وصفحة العروض فورًا"
        action={<Button size="sm" onClick={openCreate}><Plus size={15} /> عرض جديد</Button>}
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-elevated">
        <div className="overflow-x-auto">
          <table className="table-base min-w-[720px]">
            <thead>
              <tr>
                <th>العرض</th>
                <th>المنتج</th>
                <th>السعر</th>
                <th>المدة</th>
                <th>الحالة</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((o) => {
                const product = products.find((p) => p.id === o.productId)
                const expired = new Date(o.endDate) < new Date()
                return (
                  <tr key={o.id}>
                    <td className="text-[12.5px] font-bold text-ink">{o.title}</td>
                    <td className="max-w-[180px] truncate text-[11.5px] text-muted">{product?.name ?? '—'}</td>
                    <td className="tnum text-[11.5px]">
                      <span className="font-bold text-ink">{formatPrice(o.price)}</span>
                      <span className="mr-1 text-muted line-through">{formatPrice(o.originalPrice)}</span>
                    </td>
                    <td className="text-[10.5px] text-muted">{formatDate(o.startDate)} — {formatDate(o.endDate)}</td>
                    <td>
                      <Badge tone={!o.active ? 'neutral' : expired ? 'amber' : 'green'}>
                        {!o.active ? 'موقوف' : expired ? 'منتهي' : 'نشط'}
                      </Badge>
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(o)} className="rounded-lg p-2 text-muted hover:bg-brand/10 hover:text-brand-bright" aria-label="تعديل">
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={async () => {
                            await del.mutateAsync(o.id)
                            push('تم حذف العرض')
                          }}
                          className="rounded-lg p-2 text-muted hover:bg-rose-500/10 hover:text-rose-400"
                          aria-label="حذف"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'تعديل العرض' : 'عرض جديد'}>
        <div className="space-y-3">
          <div>
            <label className="label">عنوان العرض</label>
            <input className="field" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="مثال: خصم الشاشات" />
          </div>
          <div>
            <label className="label">المنتج</label>
            <select className="field" value={draft.productId} onChange={(e) => {
              const p = products.find((x) => x.id === e.target.value)
              setDraft({ ...draft, productId: e.target.value, originalPrice: p?.price ? String(p.price) : draft.originalPrice })
            }}>
              <option value="">اختار منتج</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">السعر الأصلي</label>
              <input className="field tnum" inputMode="numeric" value={draft.originalPrice} onChange={(e) => setDraft({ ...draft, originalPrice: e.target.value.replace(/\D/g, '') })} />
            </div>
            <div>
              <label className="label">السعر بعد الخصم</label>
              <input className="field tnum" inputMode="numeric" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value.replace(/\D/g, '') })} />
            </div>
            <div>
              <label className="label">من تاريخ</label>
              <input type="date" className="field" value={draft.startDate} onChange={(e) => setDraft({ ...draft, startDate: e.target.value })} />
            </div>
            <div>
              <label className="label">لحد تاريخ</label>
              <input type="date" className="field" value={draft.endDate} onChange={(e) => setDraft({ ...draft, endDate: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">ملاحظة (اختياري)</label>
            <input className="field" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} />
          </div>
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5">
            <span className="text-[12px] font-semibold text-ink">العرض مفعّل</span>
            <input type="checkbox" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} className="h-4 w-4 accent-[var(--brand)]" />
          </label>
          <Button onClick={submit} className="w-full" size="lg">حفظ العرض</Button>
        </div>
      </Modal>
    </div>
  )
}
