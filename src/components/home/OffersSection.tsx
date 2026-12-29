import { Link } from 'react-router-dom'
import { ArrowLeft, Flame } from 'lucide-react'
import { useActiveOffers, useProducts } from '@/hooks/queries'
import { ProductArt } from '@/components/brand/ProductArt'
import { Price } from '@/components/ui/Price'
import { Reveal } from '@/components/ui/Reveal'
import { Countdown } from './Countdown'
import { formatPrice } from '@/lib/format'

export function OffersSection() {
  const { data: offers = [] } = useActiveOffers()
  const { data: products = [] } = useProducts()

  if (offers.length === 0) return null

  return (
    <section className="relative overflow-hidden border-y border-line bg-[color-mix(in_srgb,var(--brand-deep)_18%,var(--bg))] py-14">
      <div className="pointer-events-none absolute inset-0 tech-dots opacity-40" />
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand/20 blur-[100px]" />
      <div className="container-px relative">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-2 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-rose-400">
              <Flame size={13} /> عروض شغالة دلوقتي
            </span>
            <h2 className="text-2xl font-black text-ink sm:text-3xl lg:text-[34px]">وفّر أكتر على أجهزة البيت</h2>
            <p className="mt-2 text-sm text-muted">خصومات محدودة المدة — العرض ساري لحد ما العدّاد يخلص.</p>
          </div>
          <Link to="/offers" className="btn-ghost h-10 px-4 text-[13px]">
            كل العروض <ArrowLeft size={15} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {offers.slice(0, 4).map((offer, i) => {
            const product = products.find((p) => p.id === offer.productId)
            if (!product) return null
            const off = Math.round(((offer.originalPrice - offer.price) / offer.originalPrice) * 100)
            return (
              <Reveal key={offer.id} delay={i * 0.06}>
                <Link
                  to={`/product/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-elevated/90 backdrop-blur transition hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_26px_60px_-30px_var(--glow)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
                    {product.images[0] ? (
                      <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    ) : (
                      <ProductArt kind={product.art} animate={false} />
                    )}
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-rose-500 px-2 py-1 text-[10px] font-black text-white">
                      -{off}%
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-brand-bright">{offer.title}</span>
                    <h3 className="mt-1 line-clamp-2 text-[13px] font-bold leading-snug text-ink">{product.name}</h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="tnum text-lg font-black text-ink">{formatPrice(offer.price)}</span>
                      <span className="tnum text-[11px] text-muted line-through">{formatPrice(offer.originalPrice)}</span>
                    </div>
                    <div className="mt-3">
                      <Countdown to={offer.endDate} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
