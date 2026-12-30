import { cn } from '@/lib/cn'

/** The shop's own logo, with a light-ink variant for the dark theme. */
export function LogoMark({ className, animated = true }: { className?: string; animated?: boolean }) {
  return (
    <span className={cn('inline-flex h-10 w-10 items-center justify-center', className)} aria-hidden={!animated}>
      <img src="/brand/atito-mark.png" alt="" className="h-full w-full object-contain dark:hidden" />
      <img src="/brand/atito-mark-light.png" alt="" className="hidden h-full w-full object-contain dark:block" />
    </span>
  )
}

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark />
      {!compact && (
        <span className="flex flex-col items-start leading-none">
          <span className="font-display text-[17px] font-black tracking-tight text-ink">عطيطو جروب</span>
          <span className="mt-1 font-latin text-[9.5px] font-semibold uppercase tracking-[0.22em] text-muted">
            ATITO Group
          </span>
        </span>
      )}
    </span>
  )
}
