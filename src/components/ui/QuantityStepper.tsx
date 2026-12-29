import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

export function QuantityStepper({
  value,
  onChange,
  max = 99,
  min = 1,
  size = 'md',
}: {
  value: number
  onChange: (v: number) => void
  max?: number
  min?: number
  size?: 'sm' | 'md'
}) {
  const btn =
    'grid place-items-center rounded-full border border-line text-ink transition hover:border-brand hover:bg-brand/10 disabled:opacity-40'
  const dim = size === 'sm' ? 'h-7 w-7' : 'h-9 w-9'
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-1.5 py-1">
      <button type="button" className={cn(btn, dim)} onClick={() => onChange(Math.max(min, value - 1))} aria-label="تقليل الكمية">
        <Minus size={14} />
      </button>
      <span className="tnum min-w-6 text-center text-sm font-bold">{value}</span>
      <button
        type="button"
        className={cn(btn, dim)}
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="زيادة الكمية"
        disabled={value >= max}
      >
        <Plus size={14} />
      </button>
    </div>
  )
}
