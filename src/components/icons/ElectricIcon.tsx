import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type ElectricIconName =
  | 'plug'
  | 'circuit'
  | 'power'
  | 'cooling'
  | 'motor'
  | 'scooter'
  | 'tools'
  | 'shield'
  | 'truck'
  | 'headset'
  | 'grid'
  | 'tag'
  | 'bolt'
  | 'spark'
  | 'wave'
  | 'gear'

/**
 * Custom icon set drawn for ATITO: plugs, circuits, power, cooling, motors,
 * scooters and workshop tools. Strokes inherit currentColor; the small accent
 * nodes carry their own animation so icons feel alive without noise.
 */
const paths: Record<ElectricIconName, ReactNode> = {
  plug: (
    <>
      <path d="M9 3v5M15 3v5" />
      <path d="M6 8h12v3a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8Z" />
      <path d="M12 17v4" className="ei-cable" />
      <circle cx="12" cy="21" r="1.4" className="ei-node" />
    </>
  ),
  circuit: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7 7h4v4H7zM14 13h4v4h-4z" />
      <path d="M11 9h2v4M9 13v2h3" className="ei-trace" />
      <circle cx="17" cy="7" r="1.3" className="ei-node" />
    </>
  ),
  power: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6" className="ei-trace" />
      <path d="M9 10a4.5 4.5 0 1 0 6 0" />
    </>
  ),
  cooling: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5" />
      <path d="M12 6.5 9.6 4.6M12 6.5l2.4-1.9M12 17.5l-2.4 1.9M12 17.5l2.4 1.9" className="ei-trace" />
      <circle cx="12" cy="12" r="1.6" className="ei-node" />
    </>
  ),
  motor: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3c3 3 3 6 0 9-3-3-3-6 0-9ZM21 12c-3 3-6 3-9 0 3-3 6-3 9 0ZM12 21c-3-3-3-6 0-9 3 3 3 6 0 9ZM3 12c3-3 6-3 9 0-3 3-6 3-9 0Z" className="ei-rotor" />
      <circle cx="12" cy="12" r="1.8" className="ei-node" />
    </>
  ),
  scooter: (
    <>
      <circle cx="6" cy="17" r="3" />
      <circle cx="18" cy="17" r="3" />
      <path d="M6 17h6l3-6M15 11h3l1.5 6" />
      <path d="M12 11V7h3" className="ei-trace" />
      <circle cx="18" cy="17" r="1" className="ei-node" />
    </>
  ),
  tools: (
    <>
      <path d="M14.5 4.5a4 4 0 0 0 5 5L10 19a2.5 2.5 0 0 1-3.5-3.5Z" />
      <path d="M4 20 7 17" className="ei-trace" />
      <path d="M17 14l3 3M14 17l3 3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z" />
      <path d="m9 12 2.2 2.2L15.5 10" className="ei-trace" />
    </>
  ),
  truck: (
    <>
      <path d="M3 16V7h10v9" />
      <path d="M13 10h4l4 4v2h-8" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M3 16h2M9 16h6" className="ei-trace" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <path d="M4 13h2v5H5a1 1 0 0 1-1-1Zm16 0h-2v5h1a1 1 0 0 0 1-1Z" />
      <path d="M18 18v1a3 3 0 0 1-3 3h-2" className="ei-trace" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.6" />
      <rect x="14" y="3" width="7" height="7" rx="1.6" />
      <rect x="3" y="14" width="7" height="7" rx="1.6" />
      <rect x="14" y="14" width="7" height="7" rx="1.6" className="ei-node" />
    </>
  ),
  tag: (
    <>
      <path d="M20 12.5 12.5 20a2 2 0 0 1-2.8 0L4 14.3V4h10.3l5.7 5.7a2 2 0 0 1 0 2.8Z" />
      <circle cx="8.5" cy="8.5" r="1.4" className="ei-node" />
      <path d="M12 10.5 14.5 13" className="ei-trace" />
    </>
  ),
  bolt: (
    <>
      <path d="M13 2 5 13h5l-1 9 8-11h-5Z" />
      <path d="M13 2 5 13" className="ei-trace" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" className="ei-trace" />
      <path d="M12 8a4 4 0 0 1 0 8 4 4 0 0 1 0-8Z" />
      <circle cx="12" cy="12" r="1.4" className="ei-node" />
    </>
  ),
  wave: (
    <>
      <path d="M2 12c2.5-6 4.5 6 7 0s4.5 6 7 0 3.5 0 6 0" className="ei-trace" />
      <circle cx="2" cy="12" r="1" className="ei-node" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v3M12 18.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" className="ei-rotor" />
    </>
  ),
}

export function ElectricIcon({
  name,
  className,
  strokeWidth = 1.6,
  animated = true,
}: {
  name: ElectricIconName
  className?: string
  strokeWidth?: number
  animated?: boolean
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('ei', animated && 'ei-animated', className)}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
