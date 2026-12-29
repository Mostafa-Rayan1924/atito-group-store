import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Phone, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductArt } from '@/components/brand/ProductArt'
import { LogoMark } from '@/components/brand/Logo'
import { ElectricIcon } from '@/components/icons/ElectricIcon'
import { useHomeContent, useSettings } from '@/hooks/queries'
import { whatsappUrl } from '@/lib/whatsapp'
import { formatPrice } from '@/lib/format'

function CircuitBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.5]"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="circ" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-bright)" stopOpacity="0" />
          <stop offset="0.5" stopColor="var(--brand-bright)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#circ)" strokeWidth="1.4" className="circuit-lines">
        <path d="M-20 120h180l40 40h120l40-40h260" />
        <path d="M-20 560h220l60-60h180l50 50h300" />
        <path d="M980 -20v160l-50 50v140" />
        <path d="M240 720V520l60-60h160" />
        <path d="M1150 420h-120l-50-50v-90" />
      </g>
      <g fill="var(--brand-bright)">
        <circle cx="160" cy="120" r="3" className="animate-spark" />
        <circle cx="460" cy="160" r="2.4" className="animate-spark" style={{ animationDelay: '0.8s' }} />
        <circle cx="980" cy="190" r="3" className="animate-spark" style={{ animationDelay: '1.4s' }} />
        <circle cx="420" cy="520" r="2.4" className="animate-spark" style={{ animationDelay: '0.4s' }} />
        <circle cx="1030" cy="420" r="2.6" className="animate-spark" style={{ animationDelay: '1.9s' }} />
      </g>
    </svg>
  )
}

function PowerCore() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-square w-full min-w-0 max-w-[min(440px,100%)]">
      <div className="absolute inset-[6%] rounded-full border border-line" />
      <div className="absolute inset-[16%] rounded-full border border-dashed border-line opacity-70 animate-spin-slow" />
      <div className="absolute inset-[26%] rounded-full border border-line" />
      <div
        className="absolute inset-[34%] rounded-full"
        style={{ background: 'radial-gradient(circle, var(--glow), transparent 70%)' }}
      />
      <div className="absolute inset-[40%] grid place-items-center rounded-full border border-brand/40 bg-elevated/70 backdrop-blur">
        <LogoMark className="h-14 w-14" />
      </div>

      <div className={`absolute inset-0 ${reduce ? '' : 'animate-spin-slow'}`}>
        <span className="absolute left-1/2 top-[6%] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-brand-bright shadow-[0_0_18px_var(--brand-bright)]" />
        <span className="absolute bottom-[16%] right-[12%] h-2 w-2 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="absolute -right-1 top-0 w-[43%] overflow-hidden rounded-2xl border border-line bg-elevated/90 shadow-2xl backdrop-blur"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
          <ProductArt kind="tv" />
          <span className="absolute right-1.5 top-1.5 rounded-full bg-canvas/75 px-1.5 py-0.5 text-[8.5px] font-bold leading-none text-muted backdrop-blur">
            شاشات
          </span>
          <span className="tnum absolute bottom-1.5 left-1.5 rounded-full bg-canvas/85 px-2 py-0.5 text-[9px] font-black leading-none text-ink backdrop-blur">
            {formatPrice(11999)}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.68, duration: 0.8 }}
        className="absolute -left-1 top-[34%] w-[44%] overflow-hidden rounded-2xl border border-line bg-elevated/90 shadow-2xl backdrop-blur"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
          <ProductArt kind="scooter" />
          <span className="absolute right-1.5 top-1.5 rounded-full bg-canvas/75 px-1.5 py-0.5 text-[8.5px] font-bold leading-none text-muted backdrop-blur">
            سكوترات
          </span>
          <span className="tnum absolute bottom-1.5 left-1.5 rounded-full bg-canvas/85 px-2 py-0.5 text-[9px] font-black leading-none text-ink backdrop-blur">
            {formatPrice(24900)}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.85, duration: 0.7 }}
        className="absolute bottom-0 right-[18%] w-[36%] overflow-hidden rounded-2xl border border-line bg-elevated/90 shadow-2xl backdrop-blur"
      >
        <div className="aspect-[4/3] overflow-hidden bg-canvas">
          <ProductArt kind="fridge" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute left-0 top-[3%] flex items-center gap-1.5 rounded-full border border-line bg-elevated/95 px-2.5 py-1.5 shadow-xl backdrop-blur"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
          <ShieldCheck size={12} />
        </span>
        <span className="whitespace-nowrap text-[10px] font-bold text-ink">ضمان معتمد</span>
      </motion.div>
    </div>
  )
}

export function Hero() {
  const { data: content } = useHomeContent()
  const { data: settings } = useSettings()
  const reduce = useReducedMotion()
  if (!content) return <div className="h-[70vh]" />

  const words = content.heroTitle.split(' ')
  const fade = (i: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-60" />
      <div className="absolute inset-0" style={{ background: 'var(--hero-veil)' }} />
      <div className="absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[120px]" />
      <CircuitBackdrop />

      <div className="container-px relative grid items-center gap-10 pb-14 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-20 lg:pt-16">
        <div className="relative z-10 min-w-0">
          <motion.div {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11.5px] font-bold text-muted backdrop-blur">
            <Sparkles size={13} className="text-brand-bright" />
            {content.heroBadge}
          </motion.div>

          <h1 className="mt-5 text-balance font-display text-[34px] font-black leading-[1.15] tracking-tight text-ink sm:text-[44px] lg:text-[56px]">
            <span className="block">
              {words.map((w, i) => (
                <motion.span key={`${w}-${i}`} {...(reduce ? {} : fade(i + 1))} className="inline-block">
                  {w}&nbsp;
                </motion.span>
              ))}
            </span>
            <motion.span
              {...(reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.35, duration: 0.8 } })}
              className="mt-1 block glow-text"
            >
              {content.heroHighlight}
            </motion.span>
          </h1>

          <motion.p {...(reduce ? {} : fade(4))} className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            {content.heroSubtitle}
          </motion.p>

          <motion.div {...(reduce ? {} : fade(5))} className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/products" className="btn-primary group h-12 px-6 text-[14.5px]">
              {content.heroPrimaryCta}
              <ArrowLeft size={17} className="transition-transform group-hover:-translate-x-1" />
            </Link>
            {settings && (
              <a
                href={whatsappUrl(settings.whatsapp, `السلام عليكم ${settings.name}، عايز أستفسر عن منتج.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost h-12 px-5 text-[14px]"
              >
                <Phone size={16} className="text-emerald-400" />
                {content.heroSecondaryCta}
              </a>
            )}
          </motion.div>

          <motion.dl {...(reduce ? {} : fade(6))} className="mt-9 grid max-w-lg grid-cols-3 gap-3">
            {[
              { k: '+500', v: 'موديل متاح', icon: 'grid' as const },
              { k: '10', v: 'أقسام رئيسية', icon: 'bolt' as const },
              { k: '24/7', v: 'دعم على واتساب', icon: 'headset' as const },
            ].map((stat) => (
              <div key={stat.v} className="group rounded-2xl border border-line bg-surface/60 p-3 backdrop-blur">
                <ElectricIcon name={stat.icon} className="mb-2 h-5 w-5 text-brand-bright" />
                <dt className="tnum font-latin text-lg font-black text-ink">{stat.k}</dt>
                <dd className="text-[11px] font-semibold text-muted">{stat.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative z-10 min-w-0 lg:-mr-6">
          <PowerCore />
        </div>
      </div>

      <div className="relative z-10 border-y border-line bg-surface/40 backdrop-blur">
        <div className="container-px flex flex-wrap items-center justify-between gap-3 py-3 text-[11px] font-bold text-muted">
          <span className="flex items-center gap-1.5">
            <Truck size={14} className="text-brand-bright" /> توصيل لكل المحافظات
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <ShieldCheck size={14} className="text-brand-bright" /> ضمان الوكيل على كل جهاز
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={14} className="text-brand-bright" /> {settings?.phones.join(' · ')}
          </span>
        </div>
      </div>
    </section>
  )
}
