import { useState } from 'react'
import { Clock, Facebook, Instagram, MapPin, MessageCircle, Music2, Phone, Send } from 'lucide-react'
import { useSettings } from '@/hooks/queries'
import { useSeo } from '@/hooks/useSeo'
import { whatsappUrl } from '@/lib/whatsapp'
import { Button } from '@/components/ui/Button'

export default function ContactPage() {
  const { data: settings } = useSettings()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  useSeo({
    title: 'تواصل معنا | أطيطو جروب',
    description: 'أرقام أطيطو جروب، العنوان، مواعيد العمل، وروابط السوشيال — كلمنا على واتساب أو زورنا في المحل.',
  })

  if (!settings) return null

  const send = () => {
    const text = `السلام عليكم ${settings.name} 👋\nأنا ${name || 'عميل'}\n\n${message || 'عايز أستفسر عن منتج.'}`
    window.open(whatsappUrl(settings.whatsapp, text), '_blank', 'noopener')
  }

  return (
    <div className="container-px py-10">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-black text-ink sm:text-3xl">تواصل معنا</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          أي سؤال عن منتج أو سعر أو تركيب — كلمنا على واتساب أو اتصل بينا مباشرة. بنرد خلال ساعات العمل.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          <a href={whatsappUrl(settings.whatsapp, `السلام عليكم ${settings.name}، عايز أستفسر عن منتج.`)} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-elevated p-4 transition hover:border-emerald-500/60">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400"><MessageCircle size={18} /></span>
            <span>
              <span className="block text-[13px] font-black text-ink">واتساب المحل</span>
              <span className="tnum block text-[12px] text-muted" dir="ltr">{settings.whatsapp}</span>
            </span>
          </a>

          {settings.phones.map((p) => (
            <a key={p} href={`tel:${p}`} className="flex items-center gap-3 rounded-2xl border border-line bg-elevated p-4 transition hover:border-brand/60">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand-bright"><Phone size={18} /></span>
              <span>
                <span className="block text-[13px] font-black text-ink">اتصال مباشر</span>
                <span className="tnum block text-[12px] text-muted" dir="ltr">{p}</span>
              </span>
            </a>
          ))}

          <div className="rounded-2xl border border-line bg-elevated p-4">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand-bright"><MapPin size={18} /></span>
              <div>
                <p className="text-[13px] font-black text-ink">العنوان</p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{settings.address}</p>
                <a href={settings.mapsUrl} target="_blank" rel="noreferrer" className="mt-1.5 inline-block text-[12px] font-bold text-brand-bright hover:underline">
                  افتح على خرائط جوجل
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-elevated p-4">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand-bright"><Clock size={18} /></span>
              <div>
                <p className="text-[13px] font-black text-ink">مواعيد العمل</p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{settings.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <a href={settings.facebook} target="_blank" rel="noreferrer" className="btn-ghost h-10 flex-1 text-[12.5px]"><Facebook size={15} /> فيسبوك</a>
            <a href={settings.instagram} target="_blank" rel="noreferrer" className="btn-ghost h-10 flex-1 text-[12.5px]"><Instagram size={15} /> إنستجرام</a>
            <a href={settings.tiktok} target="_blank" rel="noreferrer" className="btn-ghost h-10 flex-1 text-[12.5px]"><Music2 size={15} /> تيك توك</a>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-elevated p-5">
          <h2 className="text-sm font-black text-ink">ابعت لنا رسالة سريعة</h2>
          <p className="mt-1 text-[12px] text-muted">اكتب استفسارك وهيفتح واتساب برسالة جاهزة — أسهل وأسرع.</p>
          <div className="mt-4 space-y-3">
            <div>
              <label className="label" htmlFor="c-name">اسمك</label>
              <input id="c-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: أحمد سمير" />
            </div>
            <div>
              <label className="label" htmlFor="c-msg">استفسارك</label>
              <textarea id="c-msg" rows={5} className="field resize-none" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="عايز أعرف سعر غسالة 9 كيلو والتوصيل للإسماعيلية…" />
            </div>
            <Button onClick={send} className="w-full" size="lg">
              <Send size={16} /> ابعت على واتساب
            </Button>
            <p className="text-center text-[10.5px] text-muted">مش بنحفظ رسائلك على سيرفر — الرسالة بتتفتح في واتساب مباشرة.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
