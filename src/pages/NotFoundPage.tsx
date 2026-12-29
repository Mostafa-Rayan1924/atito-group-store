import { Link } from 'react-router-dom'
import { LogoMark } from '@/components/brand/Logo'

export default function NotFoundPage() {
  return (
    <div className="container-px flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <LogoMark className="h-14 w-14" />
      <p className="font-latin mt-6 text-5xl font-black text-brand-bright">404</p>
      <h1 className="mt-2 text-xl font-black text-ink">الصفحة مش موجودة</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">يمكن اللينك قديم أو الصفحة اتشالت. ارجع للرئيسية وكمّل من هناك.</p>
      <Link to="/" className="btn-primary mt-5 h-11 px-6">رجوع للرئيسية</Link>
    </div>
  )
}
