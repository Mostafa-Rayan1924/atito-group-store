import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useCategories, useProducts } from '@/hooks/queries'
import { ProductArt } from '@/components/brand/ProductArt'
import { ElectricIcon, type ElectricIconName } from '@/components/icons/ElectricIcon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Skeleton } from '@/components/ui/Skeleton'
import type { ArtKind } from '@/types'

const iconFor: Record<ArtKind, ElectricIconName> = {
  tv: 'grid',
  fridge: 'cooling',
  washer: 'motor',
  ac: 'cooling',
  kitchen: 'power',
  tool: 'tools',
  machine: 'gear',
  scooter: 'scooter',
  motorcycle: 'scooter',
  misc: 'plug',
}

export function CategoriesSection() {
  const { data: categories = [], isLoading } = useCategories()
  const { data: products = [] } = useProducts()

  return (
    <section className="container-px py-14 sm:py-16">
      <SectionHeading
        eyebrow="تسوق حسب القسم"
        title="كل حاجة لبيتك وورشتك، مقسمة ومظبوطة"
        description="من الشاشات والثلاجات لحد مكن الورش والسكوترات — اختار القسم ووصل للمنتج اللي محتاجه بسرعة."
        action={
          <Link to="/products" className="btn-ghost h-10 px-4 text-[13px]">
            كل الأقسام <ArrowLeft size={15} />
          </Link>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories
            .filter((c) => c.visible)
            .map((c, i) => {
              const count = products.filter((p) => p.categoryId === c.id).length
              return (
                <Reveal key={c.id} delay={i * 0.04}>
                  <Link
                    to={`/products?category=${c.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-elevated p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_22px_50px_-28px_var(--glow)]"
                  >
                    <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-brand/10 blur-2xl transition group-hover:bg-brand/20" />
                    <span className="relative grid h-11 w-11 place-items-center rounded-xl border border-line bg-canvas text-brand-bright transition group-hover:border-brand/50">
                      <ElectricIcon name={iconFor[c.art]} className="h-6 w-6" />
                    </span>
                    <h3 className="relative mt-3 text-[13.5px] font-black leading-tight text-ink">{c.name}</h3>
                    <p className="relative mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">{c.description}</p>
                    <div className="relative mt-auto flex items-center justify-between pt-3 text-[10.5px] font-bold text-muted">
                      <span>{count} منتج</span>
                      <ArrowLeft size={14} className="text-brand-bright transition-transform group-hover:-translate-x-1" />
                    </div>
                    <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 opacity-0 transition group-hover:opacity-20">
                      <ProductArt kind={c.art} animate={false} tone="flat" />
                    </div>
                  </Link>
                </Reveal>
              )
            })}
        </div>
      )}
    </section>
  )
}
