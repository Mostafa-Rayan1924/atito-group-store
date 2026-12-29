import { useEffect, useState } from 'react'
import { Loader2, Save } from 'lucide-react'
import { useSettings, useUpdateSettings } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { Button } from '@/components/ui/Button'
import { useToastStore } from '@/stores/toast'
import type { StoreSettings } from '@/types'

export default function SettingsPage() {
  const { data: settings } = useSettings()
  const update = useUpdateSettings()
  const push = useToastStore((s) => s.push)
  const [form, setForm] = useState<StoreSettings | null>(null)

  useEffect(() => {
    if (settings && !form) setForm(settings)
  }, [settings, form])

  if (!form) return <p className="text-sm text-muted">بنجهز الإعدادات…</p>

  const set = <K extends keyof StoreSettings>(key: K, value: StoreSettings[K]) => setForm({ ...form, [key]: value })

  const submit = async () => {
    await update.mutateAsync(form)
    push('تم حفظ إعدادات المحل — التغييرات ظاهرة على الموقع')
  }

  return (
    <div>
      <PageHead title="إعدادات المحل" desc="البيانات دي بتظهر في الهيدر والفوتر وصفحة التواصل وأرقام الطلبات" />

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
          <h2 className="mb-3 text-[13px] font-black text-ink">بيانات المحل</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label">اسم المحل</label>
              <input className="field" value={form.name} onChange={(e) => set('name', e.target.value)} />
            </div>
            <div>
              <label className="label">الاسم بالإنجليزي</label>
              <input className="field" dir="ltr" value={form.latinName} onChange={(e) => set('latinName', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">الوصف المختصر</label>
              <input className="field" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">العنوان</label>
              <input className="field" value={form.address} onChange={(e) => set('address', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">رابط خرائط جوجل</label>
              <input className="field" dir="ltr" value={form.mapsUrl} onChange={(e) => set('mapsUrl', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">مواعيد العمل</label>
              <input className="field" value={form.workingHours} onChange={(e) => set('workingHours', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">معلومات التوصيل</label>
              <textarea rows={2} className="field resize-none" value={form.deliveryInfo} onChange={(e) => set('deliveryInfo', e.target.value)} />
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-3 text-[13px] font-black text-ink">أرقام التواصل والطلب</h2>
            <div className="grid gap-3">
              <div>
                <label className="label">رقم واتساب الطلبات</label>
                <input className="field tnum" dir="ltr" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
                <p className="mt-1 text-[10.5px] text-amber-500">افتراضيًا 01156581025 — عدّله لو رقم الطلبات مختلف.</p>
              </div>
              <div>
                <label className="label">أرقام التليفون (بفاصلة)</label>
                <input
                  className="field tnum"
                  dir="ltr"
                  value={form.phones.join(', ')}
                  onChange={(e) => set('phones', e.target.value.split(',').map((p) => p.trim()).filter(Boolean))}
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-3 text-[13px] font-black text-ink">السوشيال ميديا</h2>
            <div className="grid gap-3">
              {(['facebook', 'instagram', 'tiktok'] as const).map((k) => (
                <div key={k}>
                  <label className="label">{k === 'facebook' ? 'فيسبوك' : k === 'instagram' ? 'إنستجرام' : 'تيك توك'}</label>
                  <input className="field" dir="ltr" value={form[k]} onChange={(e) => set(k, e.target.value)} />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-1 text-[13px] font-black text-ink">ألوان الهوية</h2>
            <p className="mb-3 text-[11px] text-muted">الألوان دي بتتحكم في أزرار الموقع والهايلايت والجلو.</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">اللون الأساسي</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={form.theme.primary} onChange={(e) => set('theme', { ...form.theme, primary: e.target.value })} className="h-10 w-12 rounded-lg border border-line bg-transparent" />
                  <input className="field" dir="ltr" value={form.theme.primary} onChange={(e) => set('theme', { ...form.theme, primary: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="label">اللون المضيء</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={form.theme.accent} onChange={(e) => set('theme', { ...form.theme, accent: e.target.value })} className="h-10 w-12 rounded-lg border border-line bg-transparent" />
                  <input className="field" dir="ltr" value={form.theme.accent} onChange={(e) => set('theme', { ...form.theme, accent: e.target.value })} />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-4 flex gap-2 rounded-2xl border border-line bg-elevated/95 p-3 backdrop-blur">
        <Button onClick={submit} disabled={update.isPending} size="lg" className="flex-1 sm:flex-none sm:px-8">
          {update.isPending ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />} حفظ الإعدادات
        </Button>
      </div>
    </div>
  )
}
