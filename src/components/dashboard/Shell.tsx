import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function DashCard({ children, className, title, action }: { children: ReactNode; className?: string; title?: string; action?: ReactNode }) {
  return (
    <section className={cn('rounded-2xl border border-line bg-elevated p-4 sm:p-5', className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-[13.5px] font-black text-ink">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = 'brand',
}: {
  label: string
  value: string | number
  hint?: string
  icon?: ReactNode
  tone?: 'brand' | 'green' | 'amber' | 'rose'
}) {
  const tones = {
    brand: 'bg-brand/10 text-brand-bright',
    green: 'bg-emerald-500/15 text-emerald-400',
    amber: 'bg-amber-500/15 text-amber-500',
    rose: 'bg-rose-500/15 text-rose-400',
  }
  return (
    <div className="rounded-2xl border border-line bg-elevated p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11.5px] font-semibold text-muted">{label}</p>
          <p className="tnum mt-1 text-2xl font-black text-ink">{value}</p>
          {hint && <p className="mt-0.5 text-[10.5px] text-muted">{hint}</p>}
        </div>
        {icon && <span className={cn('grid h-10 w-10 place-items-center rounded-xl', tones[tone])}>{icon}</span>}
      </div>
    </div>
  )
}

export function PageHead({ title, desc, action }: { title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-black text-ink sm:text-2xl">{title}</h1>
        {desc && <p className="mt-1 text-[12.5px] text-muted">{desc}</p>}
      </div>
      {action}
    </div>
  )
}
