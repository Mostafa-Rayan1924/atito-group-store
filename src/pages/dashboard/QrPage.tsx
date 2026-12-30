import { Download, ExternalLink, Printer } from 'lucide-react'
import { DashCard, PageHead } from '@/components/dashboard/Shell'
import { Logo } from '@/components/brand/Logo'
import { useSettings } from '@/hooks/queries'

const SITE_URL = 'https://atito-group-store.vercel.app'

export default function QrPage() {
  const { data: settings } = useSettings()

  return (
    <div className="space-y-5">
      <PageHead
        title="كود QR للموقع"
        desc="امسح الكود من أي موبايل ويفتح المتجر على طول — اطبعه وحطه في المحل أو على الكروت."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <DashCard title="الكود">
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-2xl border border-line bg-white p-4">
              <img src="/qr-site.png" alt="QR كود الموقع" className="h-56 w-56" />
            </div>
            <p dir="ltr" className="font-latin text-[12px] font-semibold text-muted">
              {SITE_URL}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <a href="/qr-site.png" download="atito-group-qr.png" className="btn-primary h-10 px-4 text-[12.5px]">
                <Download size={15} /> تحميل الصورة
              </a>
              <button onClick={() => window.print()} className="btn-ghost h-10 px-4 text-[12.5px]">
                <Printer size={15} /> طباعة
              </button>
              <a href={SITE_URL} target="_blank" rel="noreferrer" className="btn-ghost h-10 px-4 text-[12.5px]">
                <ExternalLink size={15} /> فتح الموقع
              </a>
            </div>
          </div>
        </DashCard>

        <DashCard title="نسخة للطباعة">
          <div className="rounded-2xl border border-dashed border-line bg-canvas p-6 text-center">
            <Logo className="justify-center" />
            <p className="mt-3 text-[13px] font-bold text-ink">امسح الكود وشوف كل الأجهزة</p>
            <p className="mt-1 text-[11.5px] text-muted">{settings?.tagline ?? 'أجهزة البيت والورشة في مكان واحد'}</p>
            <div className="mt-4 flex justify-center">
              <img src="/qr-site.png" alt="QR كود الموقع" className="h-32 w-32 rounded-xl bg-white p-2" />
            </div>
            <p dir="ltr" className="mt-3 font-latin text-[11px] font-bold text-brand-bright">
              atito-group-store.vercel.app
            </p>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            الكود بيشتغل مع أي كاميرا موبايل عادي، من غير تطبيق.
          </p>
        </DashCard>
      </div>
    </div>
  )
}
