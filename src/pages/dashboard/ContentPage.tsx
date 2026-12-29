import { useEffect, useState } from 'react'
import { Loader2, Save } from 'lucide-react'
import { useHomeContent, useUpdateContent } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { Button } from '@/components/ui/Button'
import { useToastStore } from '@/stores/toast'
import type { HomeContent } from '@/types'

const SECTION_LABELS: { key: keyof HomeContent['sections']; label: string }[] = [
  { key: 'categories', label: 'قسم الأقسام' },
  { key: 'featured', label: 'المنتجات المميزة' },
  { key: 'offers', label: 'العروض' },
  { key: 'bestSellers', label: 'الأكثر طلبًا' },
  { key: 'latest', label: 'وصل حديثًا' },
  { key: 'whyUs', label: 'ليه أطيطو' },
  { key: 'social', label: 'السوشيال ميديا' },
]

export default function ContentPage() {
  const { data: content } = useHomeContent()
  const update = useUpdateContent()
  const push = useToastStore((s) => s.push)
  const [form, setForm] = useState<HomeContent | null>(null)

  useEffect(() => {
    if (content && !form) setForm(content)
  }, [content, form])

  if (!form) return <p className="text-sm text-muted">بنجهز المحتوى…</p>

  const submit = async () => {
    await update.mutateAsync(form)
    push('تم حفظ محتوى الصفحة الرئيسية')
  }

  return (
    <div>
      <PageHead title="محتوى الصفحة الرئيسية" desc="النصوص اللي بتظهر في الهيرو والأقسام — التغيير بيظهر على الموقع فورًا" />

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
          <h2 className="mb-3 text-[13px] font-black text-ink">الهيرو</h2>
          <div className="space-y-3">
            <div>
              <label className="label">الشارة العلوية</label>
              <input className="field" value={form.heroBadge} onChange={(e) => setForm({ ...form, heroBadge: e.target.value })} />
            </div>
            <div>
              <label className="label">العنوان الرئيسي</label>
              <input className="field" value={form.heroTitle} onChange={(e) => setForm({ ...form, heroTitle: e.target.value })} />
            </div>
            <div>
              <label className="label">السطر المميز (باللون)</label>
              <input className="field" value={form.heroHighlight} onChange={(e) => setForm({ ...form, heroHighlight: e.target.value })} />
            </div>
            <div>
              <label className="label">الوصف</label>
              <textarea rows={3} className="field resize-none" value={form.heroSubtitle} onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">زر المتجر</label>
                <input className="field" value={form.heroPrimaryCta} onChange={(e) => setForm({ ...form, heroPrimaryCta: e.target.value })} />
              </div>
              <div>
                <label className="label">زر واتساب</label>
                <input className="field" value={form.heroSecondaryCta} onChange={(e) => setForm({ ...form, heroSecondaryCta: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="label">شريط الإعلان العلوي</label>
              <input className="field" value={form.announcement} onChange={(e) => setForm({ ...form, announcement: e.target.value })} />
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-3 text-[13px] font-black text-ink">ظهور الأقسام</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {SECTION_LABELS.map((s) => (
                <label key={s.key} className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5">
                  <span className="text-[12px] font-semibold text-ink">{s.label}</span>
                  <input
                    type="checkbox"
                    checked={form.sections[s.key]}
                    onChange={(e) => setForm({ ...form, sections: { ...form.sections, [s.key]: e.target.checked } })}
                    className="h-4 w-4 accent-[var(--brand)]"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-3 text-[13px] font-black text-ink">قسم «ليه أطيطو»</h2>
            <div className="space-y-3">
              {form.whyUs.map((item, i) => (
                <div key={i} className="rounded-xl border border-line p-3">
                  <input
                    className="field mb-2"
                    value={item.title}
                    onChange={(e) => {
                      const next = [...form.whyUs]
                      next[i] = { ...item, title: e.target.value }
                      setForm({ ...form, whyUs: next })
                    }}
                  />
                  <textarea
                    rows={2}
                    className="field resize-none"
                    value={item.text}
                    onChange={(e) => {
                      const next = [...form.whyUs]
                      next[i] = { ...item, text: e.target.value }
                      setForm({ ...form, whyUs: next })
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 mt-4 flex gap-2 rounded-2xl border border-line bg-elevated/95 p-3 backdrop-blur">
        <Button onClick={submit} disabled={update.isPending} size="lg" className="flex-1 sm:flex-none sm:px-8">
          {update.isPending ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />} حفظ المحتوى
        </Button>
      </div>
    </div>
  )
}
