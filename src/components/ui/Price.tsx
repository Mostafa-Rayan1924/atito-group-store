import { discountPercent, formatPrice } from '@/lib/format'
import { cn } from '@/lib/cn'

export function Price({
  price,
  compareAtPrice,
  size = 'md',
  className,
}: {
  price?: number | null
  compareAtPrice?: number | null
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const off = discountPercent(price, compareAtPrice)
  const sizeCls = size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-[15px]' : 'text-xl'

  if (!price) {
    return (
      <span className={cn('inline-flex items-center gap-1.5 font-bold text-brand-bright', size === 'lg' ? 'text-xl' : 'text-sm', className)}>
        السعر عند التواصل
      </span>
    )
  }

  return (
    <span className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span className={cn('tnum font-black tracking-tight text-ink', sizeCls)}>{formatPrice(price)}</span>
      {off > 0 && (
        <>
          <span className="tnum text-xs font-semibold text-muted line-through">{formatPrice(compareAtPrice)}</span>
          <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] font-black text-rose-400">-{off}%</span>
        </>
      )}
    </span>
  )
}
