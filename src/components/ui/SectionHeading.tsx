import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'start',
}: {
  eyebrow?: string
  title: ReactNode
  description?: string
  action?: ReactNode
  align?: 'start' | 'center'
}) {
  return (
    <Reveal>
      <div
        className={`mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between ${
          align === 'center' ? 'text-center sm:flex-col sm:items-center' : ''
        }`}
      >
        <div className={align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
          {eyebrow && (
            <span className="mb-2 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-brand-bright">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
              {eyebrow}
            </span>
          )}
          <h2 className="text-balance text-2xl font-black leading-tight text-ink sm:text-3xl lg:text-[34px]">{title}</h2>
          {description && <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </Reveal>
  )
}
