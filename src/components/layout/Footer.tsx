import { Link } from 'react-router-dom'
import { Facebook, Instagram, MapPin, Music2, Phone } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { useCategories, useSettings } from '@/hooks/queries'
import { whatsappUrl } from '@/lib/whatsapp'

export function Footer() {
  const { data: settings } = useSettings()
  const { data: categories = [] } = useCategories()
  if (!settings) return null

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-line bg-[color-mix(in_srgb,var(--bg-elev)_60%,var(--bg))]">
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-40" />
      <div className="container-px relative py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {settings.name} — أجهزة كهربائية ومنزلية، معدات ورش، وسكوترات. بنوفر لك كل اللي بيتحتاجه بيتك أو ورشتك بضمان
              وتوصيل.
            </p>
            <div className="mt-4 flex gap-2">
              <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand-bright">
                <Facebook size={16} />
              </a>
              <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="إنستجرام" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand-bright">
                <Instagram size={16} />
              </a>
              <a href={settings.tiktok} target="_blank" rel="noreferrer" aria-label="تيك توك" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand-bright">
                <Music2 size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-black text-ink">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {[
                { to: '/products', label: 'كل المنتجات' },
                { to: '/offers', label: 'العروض والخصومات' },
                { to: '/about', label: 'من نحن' },
                { to: '/contact', label: 'تواصل معنا' },
                { to: '/dashboard', label: 'لوحة التحكم' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition hover:text-brand-bright">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-black text-ink">الأقسام</h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {categories.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to={`/products?category=${c.slug}`} className="transition hover:text-brand-bright">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-black text-ink">تواصل معنا</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-bright" />
                <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="transition hover:text-brand-bright">
                  {settings.address}
                </a>
              </li>
              {settings.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2">
                  <Phone size={15} className="shrink-0 text-brand-bright" />
                  <a href={`tel:${phone}`} className="tnum transition hover:text-brand-bright" dir="ltr">
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl(settings.whatsapp, 'السلام عليكم، عايز أستفسر عن منتج.')}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex text-sm font-bold text-emerald-400 hover:underline"
                >
                  كلمنا على واتساب
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.name}. جميع الحقوق محفوظة.
          </p>
          <p className="text-center sm:text-left">{settings.workingHours}</p>
        </div>
      </div>
    </footer>
  )
}
