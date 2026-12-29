import { useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import {
  BarChart3,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ReceiptText,
  Settings,
  Store,
  Tag,
  FileEdit,
} from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Drawer } from '@/components/ui/Drawer'
import { Toaster } from '@/components/ui/Toaster'
import { useAuthStore } from '@/stores/auth'
import { cn } from '@/lib/cn'

const LINKS = [
  { to: '/dashboard', label: 'نظرة عامة', icon: LayoutDashboard, end: true },
  { to: '/dashboard/products', label: 'المنتجات', icon: Package },
  { to: '/dashboard/categories', label: 'الأقسام', icon: FolderTree },
  { to: '/dashboard/orders', label: 'الطلبات', icon: ReceiptText },
  { to: '/dashboard/offers', label: 'العروض', icon: Tag },
  { to: '/dashboard/content', label: 'محتوى الصفحة', icon: FileEdit },
  { to: '/dashboard/analytics', label: 'الإحصائيات', icon: BarChart3 },
  { to: '/dashboard/settings', label: 'إعدادات المحل', icon: Settings },
]

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="space-y-1">
      {LINKS.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-bold transition',
              isActive ? 'bg-brand text-white shadow-[0_10px_24px_-14px_var(--glow)]' : 'text-muted hover:bg-surface hover:text-ink',
            )
          }
        >
          <l.icon size={16} />
          {l.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function DashboardLayout() {
  const isAuthed = useAuthStore((s) => s.isAuthed)
  const logout = useAuthStore((s) => s.logout)
  const email = useAuthStore((s) => s.email)
  const [menu, setMenu] = useState(false)
  const location = useLocation()

  if (!isAuthed) return <Navigate to="/dashboard/login" replace state={{ from: location.pathname }} />

  const current = LINKS.find((l) => (l.end ? location.pathname === l.to : location.pathname.startsWith(l.to)))

  return (
    <div className="min-h-dvh bg-canvas">
      <aside className="fixed inset-y-0 right-0 z-40 hidden w-[240px] flex-col border-l border-line bg-elevated px-3 py-4 lg:flex">
        <Link to="/dashboard" className="mb-6 px-2">
          <Logo />
        </Link>
        <NavList />
        <div className="mt-auto space-y-2 pt-4">
          <Link to="/" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-bold text-muted transition hover:bg-surface hover:text-ink">
            <Store size={15} /> عرض المتجر
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-bold text-rose-400 transition hover:bg-rose-500/10"
          >
            <LogOut size={15} /> تسجيل خروج
          </button>
          <div className="rounded-xl border border-line bg-surface p-2.5">
            <p className="truncate text-[11px] font-bold text-ink">{email}</p>
            <p className="text-[10px] text-muted">وضع تجريبي — بيانات وهمية</p>
          </div>
        </div>
      </aside>

      <div className="lg:mr-[240px]">
        <header className="sticky top-0 z-30 border-b border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-xl">
          <div className="flex h-14 items-center justify-between gap-2 px-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMenu(true)}
                aria-label="فتح القائمة"
                className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden"
              >
                <Menu size={17} />
              </button>
              <h1 className="text-[13.5px] font-black text-ink">{current?.label ?? 'لوحة التحكم'}</h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-500 sm:inline">
                بيانات تجريبية (Mock)
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      <Drawer open={menu} onClose={() => setMenu(false)} title="لوحة التحكم" width="max-w-[260px]">
        <NavList onNavigate={() => setMenu(false)} />
        <div className="mt-4 space-y-2 border-t border-line pt-4">
          <Link to="/" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-bold text-muted">
            <Store size={15} /> عرض المتجر
          </Link>
          <button onClick={logout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-bold text-rose-400">
            <LogOut size={15} /> تسجيل خروج
          </button>
        </div>
      </Drawer>
      <Toaster />
    </div>
  )
}
