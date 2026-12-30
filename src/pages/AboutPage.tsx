import { Link } from 'react-router-dom'
import { ArrowLeft, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { useSettings } from '@/hooks/queries'
import { useSeo } from '@/hooks/useSeo'
import { ProductArt } from '@/components/brand/ProductArt'
import { ElectricIcon } from '@/components/icons/ElectricIcon'
import { Reveal } from '@/components/ui/Reveal'

export default function AboutPage() {
  const { data: settings } = useSettings()
  useSeo({
    title: 'من نحن | عطيطو جروب',
    description: 'عطيطو جروب — محل أجهزة كهربائية ومنزلية ومعدات وسكوترات في الإسماعيلية، بضمان وخدمة توصيل وتركيب.',
  })

  return (
    <div className="container-px py-10">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-bold text-muted">
            <Sparkles size={13} className="text-brand-bright" /> من 2015 للسوق
          </span>
          <h1 className="mt-4 text-balance text-3xl font-black leading-tight text-ink sm:text-4xl">
            بنجهّز البيت والورشة بكل اللي بيحتاجوه
          </h1>
          <p className="mt-4 text-sm leading-loose text-muted">
            {settings?.name} بدأ كمعرض صغير للأجهزة المنزلية، وكبر مع الوقت ليكون مكان واحد لكل احتياجات البيت: شاشات،
            ثلاجات، غسالات، تكييفات، أدوات كهربائية، مكن ورش، وسكوترات كهربائية.
          </p>
          <p className="mt-3 text-sm leading-loose text-muted">
            بنشتغل على إن العميل يعرف بالظبط بيشتري إيه: مواصفات واضحة، ضمان مكتوب، وسعر صريح. ولو منتج سعره بيتغير
            باستمرار (زي السكوترات والمكن) بنقولك السعر النهاردة على واتساب قبل ما تحجز.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary h-11 px-5 text-[13.5px]">
              اتفرج على المنتجات <ArrowLeft size={15} />
            </Link>
            <a href={settings?.mapsUrl} target="_blank" rel="noreferrer" className="btn-ghost h-11 px-5 text-[13.5px]">
              <MapPin size={15} /> موقع المحل
            </a>
          </div>
        </div>

        <Reveal>
          <div className="grid grid-cols-2 gap-3">
            {(['tv', 'washer', 'scooter', 'machine'] as const).map((k) => (
              <div key={k} className="overflow-hidden rounded-2xl border border-line bg-elevated">
                <ProductArt kind={k} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-3">
        {[
          { icon: 'shield' as const, t: 'ضمان مكتوب', d: 'كل جهاز بيجي بضمان الوكيل أو ضمان المحل حسب المنتج.' },
          { icon: 'truck' as const, t: 'توصيل لكل المحافظات', d: 'بنوصل لكل محافظات مصر، ومصاريف التوصيل بتتحدد حسب المنطقة.' },
          { icon: 'headset' as const, t: 'متابعة بعد البيع', d: 'أي مشكلة بعد الشراء بتتحل معانا على واتساب.' },
        ].map((f) => (
          <div key={f.t} className="group rounded-2xl border border-line bg-elevated p-5 transition hover:border-brand/60">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand-bright">
              <ElectricIcon name={f.icon} className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-sm font-black text-ink">{f.t}</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{f.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-4 rounded-3xl border border-line bg-elevated p-6 sm:grid-cols-3">
        {[
          { n: '+500', l: 'موديل متاح', i: <ShieldCheck size={16} /> },
          { n: '10', l: 'أقسام رئيسية', i: <Sparkles size={16} /> },
          { n: '24/7', l: 'دعم واتساب', i: <Truck size={16} /> },
        ].map((s) => (
          <div key={s.l} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand-bright">{s.i}</span>
            <div>
              <p className="tnum font-latin text-xl font-black text-ink">{s.n}</p>
              <p className="text-[11.5px] text-muted">{s.l}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
