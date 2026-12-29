import { Link } from 'react-router-dom'
import { Flame, Tag } from 'lucide-react'
import { useActiveOffers, useOffers, useProducts } from '@/hooks/queries'
import { ProductArt } from '@/components/brand/ProductArt'
import { Countdown } from '@/components/home/Countdown'
import { Reveal } from '@/components/ui/Reveal'
import { EmptyState } from '@/components/ui/EmptyState'
import { useSeo } from '@/hooks/useSeo'
import { formatPrice } from '@/lib/format'

export default function OffersPage() {
  const { data: active = [] } = useActiveOffers()
  const { data: all = [] } = useOffers()
  const { data: products = [] } = useProducts()

  useSeo({
    title: 'العروض والخصومات | أطيطو جروب',
    description: 'كل عروض أطيطو جروب الحالية على الشاشات والغسالات والتكييفات والسكوترات.',
  })

  const expired = all.filter((o) => !active.some((a) => a.id === o.id))

  return (
    <div className="container-px py-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[11px] font-black text-rose-400">
          <Flame size={13} /> عروض محدودة
        </span>
        <h1 className="mt-3 text-2xl font-black text-ink sm:text-3xl">العروض والخصومات</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted">
          خصومات على منتجات مختارة، والعدّاد بيمشي — العرض ساري لحد التاريخ المكتوب على الكارت.
        </p>
      </div>

      {active.length === 0 ? (
        <EmptyState icon={<Tag size={26} />} title="مفيش عروض شغالة دلوقتي" text="تابعنا على السوشيال، العروض الجديدة بتنزل هناك أول." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((offer, i) => {
            const product = products.find((p) => p.id === offer.productId)
            if (!product) return null
            const off = Math.round(((offer.originalPrice - offer.price) / offer.originalPrice) * 100)
            return (
              <Reveal key={offer.id} delay={i * 0.05}>
                <Link
                  to={`/product/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-elevated transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_26px_60px_-30px_var(--glow)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
                    {product.images[0] ? (
                      <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    ) : (
                      <ProductArt kind={product.art} animate={false} />
                    )}
                    <span className="absolute right-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-black text-white">-{off}%</span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-brand-bright">{offer.title}</span>
                    <h2 className="mt-1 line-clamp-2 text-sm font-bold text-ink">{product.name}</h2>
                    {offer.note && <p className="mt-1 text-[11.5px] text-muted">{offer.note}</p>}
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="tnum text-xl font-black text-ink">{formatPrice(offer.price)}</span>
                      <span className="tnum text-xs text-muted line-through">{formatPrice(offer.originalPrice)}</span>
                    </div>
                    <div className="mt-auto pt-3">
                      <Countdown to={offer.endDate} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      )}

      {expired.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-3 text-sm font-black text-muted">عروض انتهت</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {expired.map((o) => {
              const product = products.find((p) => p.id === o.productId)
              return (
                <div key={o.id} className="rounded-2xl border border-line bg-surface/40 p-4 opacity-70">
                  <p className="text-[11px] font-bold text-muted">{o.title}</p>
                  <p className="mt-1 line-clamp-1 text-[13px] font-bold text-ink">{product?.name ?? 'منتج'}</p>
                  <p className="mt-1 text-[11px] text-muted">انتهى العرض — السعر الحالي على صفحة المنتج</p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
