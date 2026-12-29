import type { ProductSpec } from '@/types'

export function SpecsTable({ specs }: { specs: ProductSpec[] }) {
  if (specs.length === 0) return <p className="text-sm text-muted">مفيش مواصفات مسجلة للمنتج ده.</p>
  return (
    <dl className="overflow-hidden rounded-2xl border border-line">
      {specs.map((spec, i) => (
        <div
          key={spec.id}
          className={`grid grid-cols-[40%_60%] gap-3 px-4 py-3 text-[13px] ${i % 2 ? 'bg-surface/40' : 'bg-transparent'}`}
        >
          <dt className="font-semibold text-muted">{spec.label}</dt>
          <dd className="font-bold text-ink">{spec.value}</dd>
        </div>
      ))}
    </dl>
  )
}
