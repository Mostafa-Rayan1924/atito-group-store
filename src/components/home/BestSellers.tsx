import { Link } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'
import { useProducts } from '@/hooks/queries'
import { ProductArt } from '@/components/brand/ProductArt'
import { Price } from '@/components/ui/Price'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function BestSellers() {
  const { data: products = [] } = useProducts({ sort: 'best-selling' })
  const top = products.slice(0, 5)
  const max = Math.max(...top.map((p) => p.sold), 1)

  return (
    <section className="container-px py-10 sm:py-14">
      <SectionHeading
        eyebrow="الأكثر طلبًا"
        title="اللي الناس بتشتريه فعلًا"
        description="ترتيب حقيقي حسب عدد الطلبات — أكتر منتجات بتتكرر في طلبات العملاء."
        action={
          <Link to="/products?sort=best-selling" className="btn-ghost h-10 px-4 text-[13px]">
            <TrendingUp size={15} /> الترتيب الكامل
          </Link>
        }
      />

      <div className="grid gap-3 lg:grid-cols-2">
        {top.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05}>
            <Link
              to={`/product/${p.slug}`}
              className="group flex items-start gap-3 overflow-hidden rounded-2xl border border-line bg-elevated p-3 transition hover:border-brand/60 hover:bg-surface"
            >
              <span className="tnum font-latin w-8 shrink-0 pt-1 text-center text-xl font-black text-brand-bright/40 transition group-hover:text-brand-bright">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-canvas sm:h-16 sm:w-20">
                {p.images[0] ? (
                  <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                ) : (
                  <ProductArt kind={p.art} animate={false} />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-bold text-ink">{p.name}</span>
                <span className="mt-0.5 block truncate text-[11px] text-muted">{p.brand}</span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-surface">
                  <span
                    className="block h-full rounded-full bg-gradient-to-l from-brand-bright to-brand transition-all duration-700"
                    style={{ width: `${Math.round((p.sold / max) * 100)}%` }}
                  />
                </span>
                <span className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:hidden">
                  <Price price={p.price} size="sm" />
                  <span className="text-[10.5px] text-muted">{p.sold} عملية بيع</span>
                </span>
              </span>
              <span className="hidden w-[104px] shrink-0 text-left sm:block">
                <Price price={p.price} size="sm" />
                <span className="mt-1 block text-[10.5px] text-muted">{p.sold} عملية بيع</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
