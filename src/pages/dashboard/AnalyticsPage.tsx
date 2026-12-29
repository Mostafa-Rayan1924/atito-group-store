import { BarChart3, Eye, MessageCircle, ShoppingCart, Users } from 'lucide-react'
import { useAnalytics } from '@/hooks/queries'
import { DashCard, PageHead, StatCard } from '@/components/dashboard/Shell'
import { AreaChart, Bars, Donut } from '@/components/dashboard/Charts'
import { formatNumber } from '@/lib/format'

export default function AnalyticsPage() {
  const { data } = useAnalytics()
  if (!data) return <p className="text-sm text-muted">بنجهز الإحصائيات…</p>

  return (
    <div className="space-y-4">
      <PageHead title="الإحصائيات" desc="أرقام تجريبية (Mock Data) — مش بيانات حقيقية من سيرفر" />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="زوار الموقع" value={formatNumber(data.visitors)} icon={<Users size={18} />} />
        <StatCard label="مشاهدات المنتجات" value={formatNumber(data.productViews)} icon={<Eye size={18} />} tone="green" />
        <StatCard label="ضغطات واتساب" value={formatNumber(data.whatsappClicks)} icon={<MessageCircle size={18} />} tone="amber" />
        <StatCard label="الطلبات" value={formatNumber(data.orders)} hint={`تحويل ${data.conversion}%`} icon={<ShoppingCart size={18} />} tone="rose" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <DashCard title="حركة الزيارات الأسبوعية">
          <AreaChart data={data.traffic} height={200} />
        </DashCard>
        <DashCard title="مصادر الاهتمام بالأقسام">
          <Donut
            segments={[
              { label: 'شاشات', value: 8200, color: '#38B6FF' },
              { label: 'منزلية', value: 6400, color: '#0A7DD6' },
              { label: 'سكوترات', value: 5100, color: '#22D3EE' },
              { label: 'أدوات', value: 3900, color: '#10B981' },
            ]}
          />
        </DashCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard title="الطلبات خلال الأسبوع">
          <Bars data={data.ordersByDay} />
        </DashCard>
        <DashCard title="أكثر المنتجات مشاهدة">
          <ul className="space-y-2.5">
            {data.topViewed.map((p, i) => (
              <li key={p.name} className="flex items-center gap-2 text-[12.5px]">
                <span className="tnum font-latin w-5 text-[11px] font-black text-brand-bright/60">{i + 1}</span>
                <span className="flex-1 truncate text-ink">{p.name}</span>
                <span className="tnum text-muted">{formatNumber(p.views)}</span>
              </li>
            ))}
          </ul>
        </DashCard>
      </div>

      <DashCard title="ملاحظة">
        <p className="flex items-start gap-2 text-[12px] leading-relaxed text-muted">
          <BarChart3 size={15} className="mt-0.5 shrink-0 text-brand-bright" />
          كل الأرقام هنا للعرض فقط في المرحلة الحالية. لما يتم ربط الـ Backend والتحليلات الحقيقية، الصفحة دي هتقرأ من الـ API
          بنفس المكونات.
        </p>
      </DashCard>
    </div>
  )
}
