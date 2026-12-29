import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { LogIn, ShieldCheck } from 'lucide-react'
import { LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/auth'
import { DASHBOARD_CREDENTIALS } from '@/lib/constants'
import { useSeo } from '@/hooks/useSeo'

export default function LoginPage() {
  const isAuthed = useAuthStore((s) => s.isAuthed)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const [email, setEmail] = useState(DASHBOARD_CREDENTIALS.email)
  const [password, setPassword] = useState(DASHBOARD_CREDENTIALS.password)
  const [error, setError] = useState('')

  useSeo({ title: 'تسجيل الدخول | لوحة تحكم أطيطو' })

  if (isAuthed) return <Navigate to="/dashboard" replace />

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const res = login(email, password)
    if (res.ok) navigate('/dashboard')
    else setError(res.error ?? 'تعذر الدخول')
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 tech-grid opacity-60" />
      <div className="absolute inset-0" style={{ background: 'var(--hero-veil)' }} />
      <div className="relative w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <LogoMark className="h-14 w-14" />
          <h1 className="mt-4 text-xl font-black text-ink">لوحة تحكم أطيطو جروب</h1>
          <p className="mt-1 text-[12.5px] text-muted">إدارة المنتجات والطلبات ومحتوى الموقع</p>
        </div>

        <form onSubmit={submit} className="card space-y-4 p-6">
          <div>
            <label className="label" htmlFor="email">البريد الإلكتروني</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" dir="ltr" autoComplete="username" />
          </div>
          <div>
            <label className="label" htmlFor="password">كلمة المرور</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" dir="ltr" autoComplete="current-password" />
          </div>
          {error && <p className="rounded-lg bg-rose-500/10 p-2 text-[11.5px] font-semibold text-rose-400">{error}</p>}
          <Button type="submit" size="lg" className="w-full">
            <LogIn size={17} /> دخول
          </Button>
          <div className="rounded-xl border border-line bg-surface p-3 text-[11px] leading-relaxed text-muted">
            <p className="mb-1 flex items-center gap-1.5 font-bold text-ink"><ShieldCheck size={13} className="text-brand-bright" /> بيانات تجريبية</p>
            <p dir="ltr" className="font-latin">{DASHBOARD_CREDENTIALS.email} / {DASHBOARD_CREDENTIALS.password}</p>
            <p className="mt-1">تسجيل الدخول ده تجريبي فقط — مفيش مصادقة حقيقية في المرحلة الحالية.</p>
          </div>
          <Link to="/" className="block text-center text-[11.5px] font-bold text-brand-bright hover:underline">
            رجوع للمتجر
          </Link>
        </form>
      </div>
    </div>
  )
}
