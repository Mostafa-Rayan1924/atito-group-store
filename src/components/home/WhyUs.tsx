import { useHomeContent } from '@/hooks/queries'
import { ElectricIcon, type ElectricIconName } from '@/components/icons/ElectricIcon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const iconMap: Record<string, ElectricIconName> = {
  grid: 'grid',
  tag: 'tag',
  shield: 'shield',
  tool: 'tools',
  bolt: 'bolt',
  truck: 'truck',
}

export function WhyUs() {
  const { data: content } = useHomeContent()
  if (!content) return null
  return (
    <section className="container-px py-12 sm:py-16">
      <SectionHeading
        eyebrow="ليه أطيطو"
        title="بنبيع جهاز وبنسيب معاك خدمة"
        description="مش بس سعر — ضمان، تركيب، ومتابعة لحد ما الجهاز يشتغل عندك صح."
        align="center"
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {content.whyUs.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-elevated p-5 transition hover:border-brand/60 hover:shadow-[0_24px_60px_-34px_var(--glow)]">
              <span className="tnum font-latin pointer-events-none absolute -left-2 -top-4 text-6xl font-black text-brand/10">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand-bright transition group-hover:bg-brand group-hover:text-white">
                <ElectricIcon name={iconMap[item.icon] ?? 'bolt'} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-4 text-[15px] font-black text-ink">{item.title}</h3>
              <p className="relative mt-1.5 text-[13px] leading-relaxed text-muted">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
