import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Plus, Search, Star, Trash2 } from 'lucide-react'
import { useCategories, useDeleteProduct, useProducts, useSaveProduct } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { ProductArt } from '@/components/brand/ProductArt'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { useToastStore } from '@/stores/toast'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/types'

export default function ProductsPage() {
  const { data: products = [], isLoading } = useProducts()
  const { data: categories = [] } = useCategories()
  const del = useDeleteProduct()
  const save = useSaveProduct()
  const push = useToastStore((s) => s.push)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [stock, setStock] = useState('')
  const [toDelete, setToDelete] = useState<Product | null>(null)

  const rows = useMemo(
    () =>
      products.filter((p) => {
        const matchQ = q ? [p.name, p.brand, p.model ?? ''].join(' ').toLowerCase().includes(q.toLowerCase()) : true
        const matchCat = cat ? p.categoryId === cat : true
        const matchStock = stock ? (stock === 'in' ? p.inStock : !p.inStock) : true
        return matchQ && matchCat && matchStock
      }),
    [products, q, cat, stock],
  )

  const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? '—'

  const toggleFeatured = async (p: Product) => {
    await save.mutateAsync({ id: p.id, data: { ...p, isFeatured: !p.isFeatured } })
    push(p.isFeatured ? 'تم إزالة المنتج من المميز' : 'تم تمييز المنتج')
  }

  return (
    <div>
      <PageHead
        title="المنتجات"
        desc={`${products.length} منتج — تحكم كامل في الأسعار والمواصفات والمخزون`}
        action={
          <Link to="/dashboard/products/new" className="btn-primary h-10 px-4 text-[12.5px]">
            <Plus size={15} /> منتج جديد
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالاسم أو الماركة…" className="field pr-9" />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="field w-auto">
          <option value="">كل الأقسام</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select value={stock} onChange={(e) => setStock(e.target.value)} className="field w-auto">
          <option value="">كل الحالات</option>
          <option value="in">متوفر</option>
          <option value="out">غير متوفر</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-elevated">
        <div className="overflow-x-auto">
          <table className="table-base min-w-[760px]">
            <thead>
              <tr>
                <th>المنتج</th>
                <th>القسم</th>
                <th>السعر</th>
                <th>المخزون</th>
                <th>مميز</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted">بنجهز البيانات…</td>
                </tr>
              )}
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-surface/50">
                  <td>
                    <div className="flex items-center gap-2.5">
                      <span className="h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-canvas">
                        {p.images[0] ? <img src={p.images[0]} alt="" className="h-full w-full object-cover" /> : <ProductArt kind={p.art} animate={false} />}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-bold text-ink">{p.name}</p>
                        <p className="text-[10.5px] text-muted">{p.brand} {p.model ? `· ${p.model}` : ''}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-[12px] text-muted">{categoryName(p.categoryId)}</td>
                  <td className="tnum text-[12px] font-bold text-ink">{p.price ? formatPrice(p.price) : <span className="text-brand-bright">عند التواصل</span>}</td>
                  <td>
                    <Badge tone={p.inStock ? 'green' : 'red'}>{p.inStock ? `${p.stockQty} قطعة` : 'غير متوفر'}</Badge>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleFeatured(p)}
                      aria-label="تمييز المنتج"
                      className={`rounded-full p-1.5 transition ${p.isFeatured ? 'text-amber-400' : 'text-muted hover:text-amber-400'}`}
                    >
                      <Star size={16} fill={p.isFeatured ? 'currentColor' : 'none'} />
                    </button>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Link to={`/dashboard/products/${p.id}`} className="rounded-lg p-2 text-muted transition hover:bg-brand/10 hover:text-brand-bright" aria-label="تعديل">
                        <Pencil size={15} />
                      </Link>
                      <button onClick={() => setToDelete(p)} className="rounded-lg p-2 text-muted transition hover:bg-rose-500/10 hover:text-rose-400" aria-label="حذف">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!isLoading && rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[12.5px] text-muted">مفيش منتجات مطابقة للفلتر.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={Boolean(toDelete)} onClose={() => setToDelete(null)} title="حذف المنتج">
        <p className="text-sm text-muted">متأكد إنك عايز تحذف «{toDelete?.name}»؟ الحذف مش بيتم الرجوع فيه.</p>
        <div className="mt-5 flex gap-2">
          <Button
            onClick={async () => {
              if (!toDelete) return
              await del.mutateAsync(toDelete.id)
              push('تم حذف المنتج')
              setToDelete(null)
            }}
            className="flex-1 bg-rose-500"
          >
            نعم، احذف
          </Button>
          <Button variant="ghost" onClick={() => setToDelete(null)} className="flex-1">
            إلغاء
          </Button>
        </div>
      </Modal>
    </div>
  )
}
