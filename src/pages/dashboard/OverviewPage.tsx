import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowUpRight, Package, ReceiptText, TrendingUp, Users } from 'lucide-react'
import { useAnalytics, useCategories, useOrders, useProducts } from '@/hooks/queries'
import { DashCard, PageHead, StatCard } from '@/components/dashboard/Shell'
import { AreaChart, Bars, Donut } from '@/components/dashboard/Charts'
import { Badge } from '@/components/ui/Badge'
import { ORDER_STATUS_META } from '@/lib/constants'
import { formatDateTime, formatNumber, formatPrice } from '@/lib/format'

export default function OverviewPage() {
  const { data: products = [] } = useProducts()
  const { data: categories = [] } = useCategories()
  const { data: orders = [] } = useOrders()
  const { data: analytics } = useAnalytics()

  const outOfStock = products.filter((p) => !p.inStock)
  const newOrders = orders.filter((o) => o.status === 'new')
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0)

  const statusSegments = [
    { label: 'جديد', value: orders.filter((o) => o.status === 'new').length, color: '#38B6FF' },
    { label: 'قيد التنفيذ', value: orders.filter((o) => ['contacting', 'confirmed', 'preparing'].includes(o.status)).length, color: '#0A7DD6' },
    { label: 'تم الشحن', value: orders.filter((o) => o.status === 'shipped').length, color: '#22D3EE' },
    { label: 'مكتمل', value: orders.filter((o) => o.status === 'completed').length, color: '#10B981' },
    { label: 'ملغي', value: orders.filter((o) => o.status === 'cancelled').length, color: '#F43F5E' },
  ].filter((s) => s.value > 0)

  return (
    <div className="space-y-5">
      <PageHead
        title="نظرة عامة"
        desc="ملخص سريع لحالة المتجر والطلبات"
        action={
          <Link to="/dashboard/products/new" className="btn-primary h-10 px-4 text-[12.5px]">
            <Package size={15} /> إضافة منتج
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="إجمالي المنتجات" value={products.length} hint={`${products.filter((p) => p.isFeatured).length} مميز`} icon={<Package size={18} />} />
        <StatCard label="الأقسام" value={categories.length} hint={`${categories.filter((c) => c.visible).length} ظاهر`} icon={<TrendingUp size={18} />} tone="green" />
        <StatCard label="الطلبات" value={orders.length} hint={`${newOrders.length} طلب جديد`} icon={<ReceiptText size={18} />} tone="amber" />
        <StatCard label="قيمة الطلبات" value={formatPrice(revenue)} hint="بدون الطلبات الملغية" icon={<Users size={18} />} tone="rose" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <DashCard title="زيارات الموقع (آخر 7 أيام)">
          {analytics && <AreaChart data={analytics.traffic} />}
          <p className="mt-2 text-[10.5px] text-muted">* بيانات تجريبية للعرض فقط</p>
        </DashCard>

        <DashCard title="توزيع حالات الطلبات">
          <Donut segments={statusSegments.length ? statusSegments : [{ label: 'لا يوجد', value: 1, color: '#0A7DD6' }]} />
        </DashCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1.2fr]">
        <DashCard title="الطلبات الأسبوعية">
          {analytics && <Bars data={analytics.ordersByDay} />}
        </DashCard>

        <DashCard title="أحدث الطلبات" action={<Link to="/dashboard/orders" className="text-[11px] font-bold text-brand-bright">كل الطلبات</Link>}>
          <div className="overflow-x-auto">
            <table className="table-base min-w-[420px]">
              <thead>
                <tr>
                  <th>الطلب</th>
                  <th>العميل</th>
                  <th>الإجمالي</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((o) => {
                  const meta = ORDER_STATUS_META[o.status]
                  return (
                    <tr key={o.id}>
                      <td className="tnum font-bold text-ink">{o.code}</td>
                      <td>
                        <p className="text-[12.5px] font-bold text-ink">{o.customer.name}</p>
                        <p className="text-[10.5px] text-muted">{formatDateTime(o.createdAt)}</p>
                      </td>
                      <td className="tnum text-[12px] font-bold text-ink">{formatPrice(o.total)}</td>
                      <td>
                        <Badge tone={meta.tone as never}>{meta.label}</Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </DashCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard title="الأكثر مشاهدة">
          <ul className="space-y-2.5">
            {analytics?.topViewed.map((p, i) => (
              <li key={p.name} className="flex items-center gap-2.5 text-[12.5px]">
                <span className="tnum font-latin w-5 text-center text-[11px] font-black text-brand-bright/60">{i + 1}</span>
                <span className="flex-1 truncate text-ink">{p.name}</span>
                <span className="tnum text-muted">{formatNumber(p.views)}</span>
                <ArrowUpRight size={13} className="text-emerald-400" />
              </li>
            ))}
          </ul>
        </DashCard>

        <DashCard title="تنبيه المخزون">
          {outOfStock.length === 0 ? (
            <p className="text-[12.5px] text-muted">كل المنتجات متوفرة.</p>
          ) : (
            <ul className="space-y-2">
              {outOfStock.slice(0, 5).map((p) => (
                <li key={p.id} className="flex items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/5 p-2.5">
                  <AlertTriangle size={15} className="text-rose-400" />
                  <span className="flex-1 truncate text-[12px] font-semibold text-ink">{p.name}</span>
                  <Link to={`/dashboard/products/${p.id}`} className="text-[11px] font-bold text-brand-bright">
                    تعديل
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </DashCard>
      </div>
    </div>
  )
}
