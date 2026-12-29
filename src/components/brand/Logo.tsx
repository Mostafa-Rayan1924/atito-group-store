import { cn } from '@/lib/cn'

export function LogoMark({ className, animated = true }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('h-10 w-10', className)} aria-hidden="true">
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-bright)" />
          <stop offset="1" stopColor="var(--brand)" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="64" height="64" rx="16" fill="var(--bg-elev)" stroke="var(--border)" />
      <path
        d="M20 30 32 18l12 12"
        fill="none"
        stroke="url(#logo-grad)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M25 46 32 26l7 20" fill="none" stroke="var(--text)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28.5 38.5h7" stroke="var(--text)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M16 34v3a5 5 0 0 0 5 5h1" fill="none" stroke="var(--brand-bright)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14.5 34h9" stroke="var(--brand-bright)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M16.8 31v3M21.2 31v3" stroke="var(--brand-bright)" strokeWidth="2.2" strokeLinecap="round" />
      <g fill="var(--brand-bright)" className={animated ? 'animate-spark' : undefined}>
        <rect x="46" y="22" width="3" height="3" rx="0.6" />
        <rect x="51" y="18" width="2.4" height="2.4" rx="0.5" opacity="0.7" />
        <rect x="48" y="28" width="2" height="2" rx="0.4" opacity="0.5" />
      </g>
      <circle cx="42" cy="44" r="2.4" fill="var(--brand)" className={animated ? 'animate-spark' : undefined} />
    </svg>
  )
}

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[17px] font-black tracking-tight text-ink">أطيطو جروب</span>
          <span className="font-latin text-[9.5px] font-semibold uppercase tracking-[0.22em] text-muted">
            ATITO Group
          </span>
        </span>
      )}
    </span>
  )
}
