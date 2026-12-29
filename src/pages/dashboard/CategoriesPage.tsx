import { useState } from 'react'
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { useCategories, useDeleteCategory, useProducts, useSaveCategory } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useToastStore } from '@/stores/toast'
import { slugify } from '@/lib/format'
import type { ArtKind, Category } from '@/types'

const ART_OPTIONS: ArtKind[] = ['tv', 'fridge', 'washer', 'ac', 'kitchen', 'tool', 'machine', 'scooter', 'motorcycle', 'misc']

interface Draft {
  name: string
  description: string
  art: ArtKind
  order: string
  visible: boolean
}

const empty: Draft = { name: '', description: '', art: 'misc', order: '1', visible: true }

export default function CategoriesPage() {
  const { data: categories = [] } = useCategories()
  const { data: products = [] } = useProducts()
  const save = useSaveCategory()
  const del = useDeleteCategory()
  const push = useToastStore((s) => s.push)
  const [editing, setEditing] = useState<Category | null>(null)
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState<Draft>(empty)

  const openCreate = () => {
    setDraft({ ...empty, order: String(categories.length + 1) })
    setEditing(null)
    setCreating(true)
  }

  const openEdit = (c: Category) => {
    setDraft({ name: c.name, description: c.description, art: c.art, order: String(c.order), visible: c.visible })
    setEditing(c)
    setCreating(true)
  }

  const submit = async () => {
    if (draft.name.trim().length < 2) {
      push('اكتب اسم القسم', 'error')
      return
    }
    const payload = {
      name: draft.name.trim(),
      slug: editing?.slug ?? slugify(draft.name),
      description: draft.description.trim(),
      art: draft.art,
      order: Number(draft.order) || 1,
      visible: draft.visible,
      image: editing?.image,
    }
    await save.mutateAsync({ id: editing?.id, data: payload })
    push(editing ? 'تم تحديث القسم' : 'تم إضافة القسم')
    setCreating(false)
  }

  const toggle = async (c: Category) => {
    await save.mutateAsync({ id: c.id, data: { ...c, visible: !c.visible } })
    push(c.visible ? 'تم إخفاء القسم من الموقع' : 'تم إظهار القسم')
  }

  return (
    <div>
      <PageHead
        title="الأقسام"
        desc="إضافة وتعديل أقسام المتجر — الإخفاء بيشيل القسم من الواجهة فورًا"
        action={
          <Button onClick={openCreate} size="sm">
            <Plus size={15} /> قسم جديد
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((c) => {
          const count = products.filter((p) => p.categoryId === c.id).length
          return (
            <div key={c.id} className="rounded-2xl border border-line bg-elevated p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-black text-ink">{c.name}</p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-muted">{c.description}</p>
                </div>
                <Badge tone={c.visible ? 'green' : 'neutral'}>{c.visible ? 'ظاهر' : 'مخفي'}</Badge>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                <span>{count} منتج</span>
                <span>ترتيب {c.order}</span>
              </div>
              <div className="mt-3 flex gap-1 border-t border-line pt-2">
                <button onClick={() => openEdit(c)} className="flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[11.5px] font-bold text-muted transition hover:bg-surface hover:text-ink">
                  <Pencil size={13} /> تعديل
                </button>
                <button onClick={() => toggle(c)} className="flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[11.5px] font-bold text-muted transition hover:bg-surface hover:text-ink">
                  {c.visible ? <EyeOff size={13} /> : <Eye size={13} />} {c.visible ? 'إخفاء' : 'إظهار'}
                </button>
                <button
                  onClick={async () => {
                    if (count > 0) {
                      push('مش ممكن تحذف قسم فيه منتجات — انقل المنتجات الأول', 'error')
                      return
                    }
                    await del.mutateAsync(c.id)
                    push('تم حذف القسم')
                  }}
                  className="rounded-lg px-2 py-1.5 text-muted transition hover:bg-rose-500/10 hover:text-rose-400"
                  aria-label="حذف القسم"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <Modal open={creating} onClose={() => setCreating(false)} title={editing ? 'تعديل القسم' : 'قسم جديد'}>
        <div className="space-y-3">
          <div>
            <label className="label">اسم القسم</label>
            <input className="field" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="مثال: سخانات" />
          </div>
          <div>
            <label className="label">الوصف</label>
            <textarea rows={2} className="field resize-none" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">شكل القسم</label>
              <select className="field" value={draft.art} onChange={(e) => setDraft({ ...draft, art: e.target.value as ArtKind })}>
                {ART_OPTIONS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">الترتيب</label>
              <input className="field tnum" value={draft.order} onChange={(e) => setDraft({ ...draft, order: e.target.value.replace(/\D/g, '') })} />
            </div>
          </div>
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5">
            <span className="text-[12px] font-semibold text-ink">ظاهر في الموقع</span>
            <input type="checkbox" checked={draft.visible} onChange={(e) => setDraft({ ...draft, visible: e.target.checked })} className="h-4 w-4 accent-[var(--brand)]" />
          </label>
          <Button onClick={submit} className="w-full" size="lg">حفظ</Button>
        </div>
      </Modal>
    </div>
  )
}
