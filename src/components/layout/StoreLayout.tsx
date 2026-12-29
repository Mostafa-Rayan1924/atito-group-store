import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CartDrawer } from './CartDrawer'
import { MobileMenu } from './MobileMenu'
import { SearchOverlay } from './SearchOverlay'
import { Toaster } from '@/components/ui/Toaster'
import { useSettings } from '@/hooks/queries'
import { whatsappUrl } from '@/lib/whatsapp'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

export function StoreLayout() {
  const { data: settings } = useSettings()
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <MobileMenu />
      <SearchOverlay />
      <Toaster />
      {settings && pathname !== '/checkout' && (
        <a
          href={whatsappUrl(settings.whatsapp, `السلام عليكم ${settings.name}، عايز أستفسر عن منتج.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="تواصل واتساب"
          className="fixed bottom-5 left-5 z-[60] flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-black text-white shadow-[0_14px_40px_-12px_rgba(16,185,129,.8)] transition hover:scale-105 hover:bg-emerald-400"
        >
          <MessageCircle size={18} />
          <span className="hidden sm:inline">واتساب</span>
        </a>
      )}
    </div>
  )
}
