import { Link } from 'react-router-dom'
import { ChevronLeft, Phone } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { useUiStore } from '@/stores/ui'
import { useCategories, useSettings } from '@/hooks/queries'
import { whatsappUrl } from '@/lib/whatsapp'
import { ElectricIcon } from '@/components/icons/ElectricIcon'

const LINKS = [
  { to: '/', label: 'الرئيسية' },
  { to: '/products', label: 'كل المنتجات' },
  { to: '/offers', label: 'العروض' },
  { to: '/about', label: 'من نحن' },
  { to: '/contact', label: 'تواصل معنا' },
]

export function MobileMenu() {
  const open = useUiStore((s) => s.menuOpen)
  const setOpen = useUiStore((s) => s.setMenuOpen)
  const { data: categories = [] } = useCategories()
  const { data: settings } = useSettings()

  return (
    <Drawer open={open} onClose={() => setOpen(false)} title="القائمة" width="max-w-sm">
      <nav className="space-y-1">
        {LINKS.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-bold text-ink transition hover:bg-surface"
          >
            {l.label}
            <ChevronLeft size={16} className="text-muted" />
          </Link>
        ))}
      </nav>

      <div className="my-4 hairline" />

      <p className="mb-2 px-1 text-xs font-black uppercase tracking-wider text-muted">الأقسام</p>
      <div className="grid grid-cols-2 gap-2">
        {categories
          .filter((c) => c.visible)
          .map((c) => (
            <Link
              key={c.id}
              to={`/products?category=${c.slug}`}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-2 rounded-xl border border-line bg-surface p-2.5 text-xs font-bold text-ink transition hover:border-brand"
            >
              <ElectricIcon name={c.art === 'scooter' || c.art === 'motorcycle' ? 'scooter' : c.art === 'ac' ? 'cooling' : 'plug'} className="h-5 w-5 text-brand-bright" />
              <span className="leading-tight">{c.name}</span>
            </Link>
          ))}
      </div>

      <div className="my-4 hairline" />

      {settings && (
        <div className="space-y-2">
          <a
            href={whatsappUrl(settings.whatsapp, `السلام عليكم ${settings.name}، عايز أستفسر عن منتج.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary h-11 w-full"
          >
            <Phone size={16} /> اطلب على واتساب
          </a>
          <p className="text-center text-xs text-muted">{settings.workingHours}</p>
        </div>
      )}
    </Drawer>
  )
}
