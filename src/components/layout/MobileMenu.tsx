import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronLeft, Instagram } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { useUiStore } from '@/stores/ui'
import { useCategories, useSettings } from '@/hooks/queries'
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
  const { pathname, search } = useLocation()

  // A route change always closes the menu, however the navigation started.
  useEffect(() => {
    setOpen(false)
  }, [pathname, search, setOpen])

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
            href={settings.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-primary h-11 w-full"
          >
            <Instagram size={16} /> تواصل معانا على الإنستجرام
          </a>
          <p className="text-center text-xs text-muted">{settings.workingHours}</p>
        </div>
      )}
    </Drawer>
  )
}
