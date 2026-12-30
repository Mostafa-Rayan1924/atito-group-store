import { Link } from 'react-router-dom'
import { CheckCircle2, FolderTree, Package, ReceiptText, Star, Tag, XCircle } from 'lucide-react'
import { useCategories, useOrders, useProducts } from '@/hooks/queries'
import { DashCard, PageHead, StatCard } from '@/components/dashboard/Shell'
import { formatPrice } from '@/lib/format'

export default function OverviewPage() {
  const { data: products = [] } = useProducts()
  const { data: categories = [] } = useCategories()
  const { data: orders = [] } = useOrders()

  const inStock = products.filter((p) => p.inStock).length
  const outOfStock = products.length - inStock
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0)

  const rows = [
    { label: 'إجمالي المنتجات', value: products.length, icon: <Package size={16} /> },
    { label: 'منتجات متوفرة', value: inStock, icon: <CheckCircle2 size={16} /> },
    { label: 'منتجات نافدة', value: outOfStock, icon: <XCircle size={16} /> },
    { label: 'منتجات مميزة', value: products.filter((p) => p.isFeatured).length, icon: <Star size={16} /> },
    { label: 'الأقسام', value: categories.length, icon: <FolderTree size={16} /> },
    { label: 'أقسام ظاهرة', value: categories.filter((c) => c.visible).length, icon: <FolderTree size={16} /> },
    { label: 'منتجات عليها خصم', value: products.filter((p) => p.compareAtPrice && p.price != null && p.compareAtPrice > p.price).length, icon: <Tag size={16} /> },
    { label: 'إجمالي الطلبات', value: orders.length, icon: <ReceiptText size={16} /> },
  ]

  return (
    <div className="space-y-5">
      <PageHead
        title="نظرة عامة"
        desc="إجماليات المتجر في رقم واحد لكل حاجة"
        action={
          <Link to="/dashboard/products/new" className="btn-primary h-10 px-4 text-[12.5px]">
            <Package size={15} /> إضافة منتج
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="إجمالي المنتجات" value={products.length} icon={<Package size={18} />} />
        <StatCard label="الأقسام" value={categories.length} icon={<FolderTree size={18} />} tone="green" />
        <StatCard label="إجمالي الطلبات" value={orders.length} icon={<ReceiptText size={18} />} tone="amber" />
        <StatCard label="قيمة الطلبات" value={formatPrice(revenue)} icon={<Tag size={18} />} tone="rose" />
      </div>

      <DashCard title="ملخص الأرقام">
        <div className="grid gap-2 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-3 py-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface text-brand-bright">{r.icon}</span>
              <span className="flex-1 text-[12.5px] font-semibold text-ink">{r.label}</span>
              <span className="tnum text-[14px] font-black text-ink">{r.value}</span>
            </div>
          ))}
        </div>
      </DashCard>
    </div>
  )
}
