import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Phone, Search, ShoppingBag } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { ThemeToggle } from './ThemeToggle'
import { useCategories, useSettings } from '@/hooks/queries'
import { useCartDetails } from '@/hooks/useCartDetails'
import { useUiStore } from '@/stores/ui'
import { whatsappUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'

const NAV = [
  { to: '/', label: 'الرئيسية' },
  { to: '/products', label: 'المنتجات' },
  { to: '/offers', label: 'العروض' },
  { to: '/about', label: 'من نحن' },
  { to: '/contact', label: 'تواصل معنا' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const location = useLocation()
  const { count } = useCartDetails()
  const setCartOpen = useUiStore((s) => s.setCartOpen)
  const setMenuOpen = useUiStore((s) => s.setMenuOpen)
  const setSearchOpen = useUiStore((s) => s.setSearchOpen)
  const { data: categories = [] } = useCategories()
  const { data: settings } = useSettings()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMega(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-[70]">
      {settings && (
        <div className="relative overflow-hidden border-b border-line bg-[color-mix(in_srgb,var(--brand-deep)_22%,var(--bg))]">
          <div className="container-px flex h-9 items-center justify-between gap-3 text-[11.5px] font-semibold text-muted">
            <p className="flex items-center gap-2 truncate">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-bright opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-bright" />
              </span>
              <span className="truncate">{settings.deliveryInfo}</span>
            </p>
            <a href={`tel:${settings.phones[0]}`} className="hidden shrink-0 items-center gap-1.5 hover:text-ink sm:flex">
              <Phone size={12} /> {settings.phones[0]}
            </a>
          </div>
        </div>
      )}

      <div
        className={cn(
          'border-b transition-all duration-300',
          scrolled
            ? 'border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="container-px flex h-16 items-center justify-between gap-2 lg:h-[72px]">
          <div className="flex items-center gap-1">
            <Link to="/" aria-label="أطيطو جروب - الرئيسية" className="transition hover:opacity-90">
              <Logo />
            </Link>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-3.5 py-2 text-[13.5px] font-bold transition-colors',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-brand/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <div className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
              <button
                onClick={() => setMega((v) => !v)}
                aria-expanded={mega}
                className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-bold text-muted transition-colors hover:text-ink"
              >
                الأقسام
                <ChevronDown size={14} className={cn('transition-transform', mega && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {mega && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-1/2 top-full z-50 mt-2 w-[560px] translate-x-1/2 rounded-2xl border border-line bg-elevated p-2 shadow-2xl"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {categories
                        .filter((c) => c.visible)
                        .map((c) => (
                          <Link
                            key={c.id}
                            to={`/products?category=${c.slug}`}
                            className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-bold text-ink transition hover:bg-brand/10"
                          >
                            <span>{c.name}</span>
                            <span className="text-[10px] font-semibold text-muted opacity-0 transition group-hover:opacity-100">
                              عرض القسم
                            </span>
                          </Link>
                        ))}
                    </div>
                    <Link
                      to="/products"
                      className="mt-1 block rounded-xl bg-brand/10 px-3 py-2.5 text-center text-[12.5px] font-black text-brand-bright"
                    >
                      شوف كل المنتجات
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="بحث"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-brand hover:text-brand-bright"
            >
              <Search size={17} />
            </button>

            <ThemeToggle />

            <button
              onClick={() => setCartOpen(true)}
              aria-label={`سلة المشتريات، ${count} منتج`}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-brand hover:text-brand-bright"
            >
              <ShoppingBag size={17} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="tnum absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-bright px-1 text-[10px] font-black text-[#04121f]"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {settings && (
              <a
                href={whatsappUrl(settings.whatsapp, `السلام عليكم ${settings.name}، عايز أستفسر عن منتج.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary hidden h-10 px-4 text-[13px] lg:inline-flex"
              >
                <Phone size={15} /> اطلب على واتساب
              </a>
            )}

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="فتح القائمة"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-brand lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
