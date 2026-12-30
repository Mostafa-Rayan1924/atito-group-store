import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Instagram, Phone, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LogoMark } from '@/components/brand/Logo'
import { ElectricIcon } from '@/components/icons/ElectricIcon'
import { useHomeContent, useSettings } from '@/hooks/queries'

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

function HeroCard({
  src,
  alt,
  label,
  delay,
  floatDelay = 0,
  ringDelay = 0,
  className,
  scaleIn = false,
}: {
  src: string
  alt: string
  label: string
  delay: number
  floatDelay?: number
  ringDelay?: number
  className?: string
  scaleIn?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={scaleIn ? { opacity: 0, scale: 0.9 } : { opacity: 0, y: 24 }}
      animate={scaleIn ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <div className={reduce ? '' : 'animate-float'} style={{ animationDelay: `${floatDelay}s` }}>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[26px] opacity-90 blur-xl"
            style={{ background: 'radial-gradient(circle at 50% 50%, var(--glow), transparent 72%)' }}
          />
          <figure className="relative overflow-hidden rounded-[18px] bg-[#08192b] ring-1 ring-inset ring-brand-bright/25 shadow-[0_0_26px_-2px_rgba(56,182,255,.55),0_22px_60px_-26px_var(--glow)]">
            <span
              aria-hidden="true"
              className="hero-ring pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[230%] -translate-x-1/2 -translate-y-1/2 opacity-80 blur-[5px]"
              style={{ animationDelay: `${ringDelay}s` }}
            />
            <span
              aria-hidden="true"
              className="hero-ring pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[230%] -translate-x-1/2 -translate-y-1/2"
              style={{ animationDelay: `${ringDelay}s` }}
            />
            <div className="relative m-[2px] overflow-hidden rounded-[16px] bg-[#03070d]">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="aspect-[4/3] w-full scale-[1.02] object-cover transition-transform duration-700 hover:scale-[1.08]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_35%,rgba(2,7,14,.55)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02070e]/80 via-[#02070e]/5 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(56,182,255,.22),transparent_45%,rgba(56,182,255,.18))] mix-blend-soft-light" />
              <div className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-inset ring-white/20" />
              <span className="absolute bottom-2 right-2 rounded-full border border-brand-bright/40 bg-[#02070e]/75 px-2 py-0.5 text-[8.5px] font-bold leading-tight text-white/90 shadow-[0_0_12px_-2px_rgba(56,182,255,.7)] backdrop-blur">
                {label}
              </span>
            </div>
          </figure>
        </div>
      </div>
    </motion.div>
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

      <HeroCard
        delay={0.5}
        floatDelay={0}
        ringDelay={0}
        className="absolute -right-1 top-0 w-[43%]"
        src="/products/hero-tv.jpg"
        alt="شاشة سمارت 4K"
        label="شاشات"
      />

      <HeroCard
        delay={0.68}
        floatDelay={1.2}
        ringDelay={-2.5}
        className="absolute -left-1 top-[34%] w-[44%]"
        src="/products/hero-scooter.jpg"
        alt="سكوتر كهربائي"
        label="سكوترات"
      />

      <HeroCard
        delay={0.85}
        floatDelay={2.4}
        ringDelay={-5}
        className="absolute bottom-0 right-[18%] w-[36%]"
        src="/products/hero-fridge.jpg"
        alt="ثلاجة إنفرتر"
        label="ثلاجات"
        scaleIn
      />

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
              <a href={settings.instagram} target="_blank" rel="noreferrer" className="btn-ghost h-12 px-5 text-[14px]">
                <Instagram size={16} className="text-brand-bright" />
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
