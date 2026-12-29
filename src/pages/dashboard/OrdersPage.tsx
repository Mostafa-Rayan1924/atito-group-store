import { useMemo, useState } from 'react'
import { MessageCircle, Search } from 'lucide-react'
import { useOrders, useUpdateOrderStatus } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { Badge } from '@/components/ui/Badge'
import { Drawer } from '@/components/ui/Drawer'
import { useToastStore } from '@/stores/toast'
import { ORDER_STATUS_META } from '@/lib/constants'
import { formatDateTime, formatPrice } from '@/lib/format'
import { whatsappUrl } from '@/lib/whatsapp'
import type { Order, OrderStatus } from '@/types'

const STATUSES = Object.keys(ORDER_STATUS_META) as OrderStatus[]

export default function OrdersPage() {
  const { data: orders = [] } = useOrders()
  const update = useUpdateOrderStatus()
  const push = useToastStore((s) => s.push)
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [active, setActive] = useState<Order | null>(null)

  const rows = useMemo(
    () =>
      orders.filter((o) => {
        const term = q.trim().toLowerCase()
        const matchQ = term
          ? [o.code, o.customer.name, o.customer.phone].join(' ').toLowerCase().includes(term)
          : true
        const matchStatus = status ? o.status === status : true
        return matchQ && matchStatus
      }),
    [orders, q, status],
  )

  const setStatusFor = async (order: Order, next: OrderStatus) => {
    const updated = await update.mutateAsync({ id: order.id, status: next })
    setActive((prev) => (prev && prev.id === updated.id ? updated : prev))
    push(`تم تحديث حالة ${order.code}`)
  }

  return (
    <div>
      <PageHead title="الطلبات" desc={`${orders.length} طلب — الطلبات جاية من رسائل واتساب المتجر (بيانات تجريبية)`} />

      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="field pr-9" placeholder="ابحث برقم الطلب أو اسم العميل أو الموبايل…" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="field w-auto">
          <option value="">كل الحالات</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{ORDER_STATUS_META[s].label}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-elevated">
        <div className="overflow-x-auto">
          <table className="table-base min-w-[720px]">
            <thead>
              <tr>
                <th>الطلب</th>
                <th>العميل</th>
                <th>الاستلام</th>
                <th>الإجمالي</th>
                <th>التاريخ</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => {
                const meta = ORDER_STATUS_META[o.status]
                return (
                  <tr key={o.id} onClick={() => setActive(o)} className="cursor-pointer hover:bg-surface/60">
                    <td className="tnum font-bold text-ink">{o.code}</td>
                    <td>
                      <p className="text-[12.5px] font-bold text-ink">{o.customer.name}</p>
                      <p className="tnum text-[10.5px] text-muted" dir="ltr">{o.customer.phone}</p>
                    </td>
                    <td className="text-[12px] text-muted">{o.fulfillment === 'delivery' ? 'توصيل' : 'استلام من المحل'}</td>
                    <td className="tnum text-[12px] font-bold text-ink">
                      {o.hasQuoteItems ? 'سعر عند التواصل' : formatPrice(o.total)}
                    </td>
                    <td className="text-[11px] text-muted">{formatDateTime(o.createdAt)}</td>
                    <td>
                      <Badge tone={meta.tone as never}>{meta.label}</Badge>
                    </td>
                  </tr>
                )
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[12.5px] text-muted">مفيش طلبات مطابقة.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Drawer open={Boolean(active)} onClose={() => setActive(null)} title={active ? `طلب ${active.code}` : ''} width="max-w-lg">
        {active && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-surface p-3">
              <p className="text-[12px] font-black text-ink">{active.customer.name}</p>
              <p className="tnum mt-0.5 text-[11.5px] text-muted" dir="ltr">{active.customer.phone}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                {active.fulfillment === 'delivery'
                  ? `${active.customer.governorate} — ${active.customer.area} — ${active.customer.address}`
                  : 'استلام من المحل'}
              </p>
              {active.customer.notes && <p className="mt-1 text-[11px] text-amber-500">ملاحظات: {active.customer.notes}</p>}
            </div>

            <div>
              <p className="mb-2 text-[12px] font-black text-ink">المنتجات</p>
              <ul className="space-y-2">
                {active.items.map((item) => (
                  <li key={item.productId} className="flex items-center justify-between gap-2 rounded-xl border border-line p-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-bold text-ink">{item.name}</p>
                      <p className="text-[10.5px] text-muted">{item.brand} · الكمية {item.qty}</p>
                    </div>
                    <span className="tnum shrink-0 text-[12px] font-bold text-ink">
                      {item.price ? formatPrice(item.price * item.qty) : 'عند التواصل'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-brand/10 px-3 py-2.5">
              <span className="text-[12px] font-bold text-ink">الإجمالي</span>
              <span className="tnum text-[14px] font-black text-brand-bright">{formatPrice(active.total)}</span>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-black text-ink">حالة الطلب</p>
              <div className="grid grid-cols-2 gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFor(active, s)}
                    className={`rounded-xl border px-3 py-2 text-[11.5px] font-bold transition ${
                      active.status === s ? 'border-brand bg-brand/10 text-brand-bright' : 'border-line text-muted hover:text-ink'
                    }`}
                  >
                    {ORDER_STATUS_META[s].label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={whatsappUrl(active.customer.phone, `السلام عليكم ${active.customer.name}، بخصوص طلبك ${active.code} من أطيطو جروب…`)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary h-11 w-full text-[13px]"
            >
              <MessageCircle size={16} /> كلم العميل على واتساب
            </a>
          </div>
        )}
      </Drawer>
    </div>
  )
}
