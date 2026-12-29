import { useEffect, useState } from 'react'

const pad = (n: number) => String(n).padStart(2, '0')

export function Countdown({ to, compact = false }: { to: string; compact?: boolean }) {
  const [left, setLeft] = useState(() => new Date(to).getTime() - Date.now())

  useEffect(() => {
    const id = setInterval(() => setLeft(new Date(to).getTime() - Date.now()), 1000)
    return () => clearInterval(id)
  }, [to])

  if (left <= 0) return <span className="text-[11px] font-bold text-muted">انتهى العرض</span>

  const d = Math.floor(left / 86400000)
  const h = Math.floor((left % 86400000) / 3600000)
  const m = Math.floor((left % 3600000) / 60000)
  const s = Math.floor((left % 60000) / 1000)
  const parts = [
    { v: d, l: 'يوم' },
    { v: h, l: 'ساعة' },
    { v: m, l: 'دقيقة' },
    { v: s, l: 'ثانية' },
  ]

  if (compact) {
    return (
      <span className="tnum font-latin text-[11px] font-bold text-brand-bright">
        {d > 0 ? `${d} يوم و ` : ''}
        {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    )
  }

  return (
    <div className="flex gap-1.5" dir="ltr">
      {parts.map((p) => (
        <div key={p.l} className="min-w-[42px] rounded-lg border border-line bg-canvas/70 px-1.5 py-1 text-center">
          <div className="tnum font-latin text-sm font-black text-ink">{pad(p.v)}</div>
          <div className="text-[9px] font-semibold text-muted">{p.l}</div>
        </div>
      ))}
    </div>
  )
}
