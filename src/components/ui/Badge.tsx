import { cn } from '@/lib/cn'

const tones = {
  brand: 'bg-brand/15 text-brand-bright border-brand/40',
  green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
  red: 'bg-rose-500/15 text-rose-400 border-rose-500/40',
  amber: 'bg-amber-500/15 text-amber-500 border-amber-500/40',
  cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40',
  violet: 'bg-violet-500/15 text-violet-400 border-violet-500/40',
  sky: 'bg-sky-500/15 text-sky-400 border-sky-500/40',
  neutral: 'bg-surface text-muted border-line',
} as const

export type BadgeTone = keyof typeof tones

export function Badge({ children, tone = 'neutral', className }: { children: React.ReactNode; tone?: BadgeTone; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
