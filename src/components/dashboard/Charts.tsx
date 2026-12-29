import { useId } from 'react'
import type { AnalyticsPoint } from '@/types'

export function AreaChart({ data, height = 180 }: { data: AnalyticsPoint[]; height?: number }) {
  const id = useId().replace(/:/g, '')
  const width = 560
  const max = Math.max(...data.map((d) => d.value), 1)
  const step = width / Math.max(data.length - 1, 1)
  const points = data.map((d, i) => [i * step, height - (d.value / max) * (height - 30) - 12])
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${width},${height} L0,${height} Z`

  return (
    <div className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" preserveAspectRatio="none" role="img" aria-label="رسم بياني للزيارات">
        <defs>
          <linearGradient id={`area-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--brand-bright)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--brand-bright)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`stroke-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--brand)" />
            <stop offset="1" stopColor="var(--brand-bright)" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={width} y1={height * f} y2={height * f} stroke="var(--border)" strokeWidth="1" strokeDasharray="4 6" />
        ))}
        <path d={area} fill={`url(#area-${id})`} />
        <path d={line} fill="none" stroke={`url(#stroke-${id})`} strokeWidth="2.5" strokeLinecap="round" className="chart-line" />
        {points.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="var(--bg-elev)" stroke="var(--brand-bright)" strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-muted">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  )
}

export function Bars({ data, height = 170 }: { data: AnalyticsPoint[]; height?: number }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="flex items-end justify-between gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={d.label} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="tnum text-[10px] font-bold text-muted opacity-0 transition group-hover:opacity-100">{d.value}</span>
          <div
            className="w-full rounded-t-lg bg-gradient-to-t from-brand/40 to-brand-bright transition-all duration-700"
            style={{ height: `${Math.max(6, (d.value / max) * 100)}%`, transitionDelay: `${i * 40}ms` }}
          />
          <span className="text-[10px] text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function Donut({
  segments,
  size = 150,
}: {
  segments: { label: string; value: number; color: string }[]
  size?: number
}) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1
  const radius = 54
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="flex items-center gap-5">
      <svg width={size} height={size} viewBox="0 0 140 140" className="-rotate-90">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--border)" strokeWidth="14" />
        {segments.map((s) => {
          const len = (s.value / total) * circumference
          const el = (
            <circle
              key={s.label}
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth="14"
              strokeDasharray={`${len} ${circumference - len}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          )
          offset += len
          return el
        })}
      </svg>
      <ul className="space-y-2 text-[11.5px]">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
            <span className="text-muted">{s.label}</span>
            <span className="tnum font-bold text-ink">{Math.round((s.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
