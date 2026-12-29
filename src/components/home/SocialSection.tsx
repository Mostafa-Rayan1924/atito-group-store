import { Facebook, Instagram, MapPin, MessageCircle, Music2 } from 'lucide-react'
import { useSettings } from '@/hooks/queries'
import { Reveal } from '@/components/ui/Reveal'
import { whatsappUrl } from '@/lib/whatsapp'
import { ElectricIcon } from '@/components/icons/ElectricIcon'

export function SocialSection() {
  const { data: settings } = useSettings()
  if (!settings) return null

  const socials = [
    { href: settings.facebook, label: 'فيسبوك', icon: <Facebook size={18} />, desc: 'تابع العروض اليومية' },
    { href: settings.instagram, label: 'إنستجرام', icon: <Instagram size={18} />, desc: 'صور وفيديوهات المنتجات' },
    { href: settings.tiktok, label: 'تيك توك', icon: <Music2 size={18} />, desc: 'فيديوهات تشغيل وتجارب' },
  ]

  return (
    <section className="container-px py-12 sm:py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-[color-mix(in_srgb,var(--brand-deep)_22%,var(--bg-elev))] p-6 sm:p-10">
          <div className="pointer-events-none absolute inset-0 tech-grid opacity-30" />
          <div className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-brand/25 blur-[110px]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas/60 px-3 py-1 text-[11px] font-bold text-muted">
                <ElectricIcon name="plug" className="h-3.5 w-3.5 text-brand-bright" /> إحنا موجودين على السوشيال
              </span>
              <h2 className="mt-4 text-2xl font-black leading-tight text-ink sm:text-3xl">
                تابعنا وشوف كل جديد قبل ما ينزل المخزن
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                بننزل فيديوهات تشغيل، مقارنات أسعار، وعروض محدودة على صفحتنا. ولو محتاج تسأل عن منتج، واتساب أسرع طريق.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={whatsappUrl(settings.whatsapp, `السلام عليكم ${settings.name}، عايز أستفسر عن منتج.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary h-11 px-5 text-[13px]"
                >
                  <MessageCircle size={16} /> واتساب المحل
                </a>
                <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="btn-ghost h-11 px-5 text-[13px]">
                  <MapPin size={16} /> موقع المحل
                </a>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-line bg-elevated/70 p-3.5 transition hover:border-brand/60 hover:bg-elevated"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand-bright transition group-hover:bg-brand group-hover:text-white">
                    {s.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-black text-ink">{s.label}</span>
                    <span className="block truncate text-[11px] text-muted">{s.desc}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
