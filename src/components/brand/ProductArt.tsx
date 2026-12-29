import { cn } from '@/lib/cn'
import type { ArtKind } from '@/types'

/**
 * Hand-drawn product illustrations: every product renders a real vector drawing
 * instead of a stock photo, so the catalogue stays consistent and never shows a
 * broken image.
 */
export function ProductArt({
  kind,
  className,
  animate = true,
  tone = 'default',
}: {
  kind: ArtKind
  className?: string
  animate?: boolean
  tone?: 'default' | 'flat'
}) {
  const gid = `pa-${kind}`
  return (
    <svg viewBox="0 0 400 320" className={cn('h-full w-full', className)} aria-hidden="true" role="img">
      <defs>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--bg-elev-2)" />
          <stop offset="1" stopColor="var(--bg-elev)" />
        </linearGradient>
        <linearGradient id={`${gid}-stroke`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-bright)" />
          <stop offset="1" stopColor="var(--brand)" />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="var(--brand-bright)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--brand-bright)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {tone === 'default' && <rect width="400" height="320" fill={`url(#${gid}-bg)`} />}
      <rect width="400" height="320" fill={`url(#${gid}-glow)`} />
      <g stroke="var(--border)" strokeWidth="1" opacity="0.7">
        <path d="M0 80h400M0 160h400M0 240h400M80 0v320M160 0v320M240 0v320M320 0v320" />
      </g>

      <g
        fill="none"
        stroke={`url(#${gid}-stroke)`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? 'animate-float' : undefined}
        style={{ transformOrigin: 'center' }}
      >
        {kind === 'tv' && (
          <>
            <rect x="86" y="66" width="228" height="140" rx="12" />
            <rect x="100" y="80" width="200" height="112" rx="6" stroke="var(--border-strong)" strokeWidth="3" />
            <path d="M186 122l34 24-34 24z" fill="var(--brand-bright)" stroke="none" opacity="0.85" />
            <path d="M170 228h60M200 206v22" />
            <path d="M300 100c8 8 8 20 0 28M314 88c14 14 14 38 0 52" strokeWidth="3" opacity="0.6" />
          </>
        )}
        {kind === 'fridge' && (
          <>
            <rect x="140" y="46" width="120" height="212" rx="14" />
            <path d="M140 120h120" stroke="var(--border-strong)" strokeWidth="3" />
            <path d="M232 76v28M232 140v34" strokeWidth="5" />
            <path d="M176 176h18M176 196h18" strokeWidth="3" opacity="0.7" />
            <path d="M186 84l8-8 8 8-8 8z" strokeWidth="3" fill="var(--brand-bright)" fillOpacity="0.2" />
            <path d="M268 250h-136" strokeWidth="4" opacity="0.5" />
          </>
        )}
        {kind === 'washer' && (
          <>
            <rect x="118" y="54" width="164" height="196" rx="14" />
            <circle cx="200" cy="162" r="58" />
            <circle cx="200" cy="162" r="42" strokeWidth="3" opacity="0.7" className={animate ? 'animate-spin-slow' : undefined} style={{ transformOrigin: '200px 162px' }} />
            <path d="M176 150c10-12 30-14 44-4" strokeWidth="3" opacity="0.8" />
            <circle cx="140" cy="78" r="5" fill="var(--brand-bright)" stroke="none" />
            <path d="M156 78h30" strokeWidth="3" opacity="0.6" />
            <circle cx="256" cy="78" r="7" strokeWidth="3" opacity="0.6" />
          </>
        )}
        {kind === 'ac' && (
          <>
            <rect x="74" y="92" width="252" height="76" rx="16" />
            <path d="M96 128h208" strokeWidth="3" opacity="0.55" />
            <path d="M120 150h160" strokeWidth="3" opacity="0.35" />
            <circle cx="300" cy="110" r="5" fill="var(--brand-bright)" stroke="none" className={animate ? 'animate-spark' : undefined} />
            <path d="M120 186c0 16 14 16 14 30M170 186c0 16 14 16 14 30M220 186c0 16 14 16 14 30M270 186c0 16 14 16 14 30" strokeWidth="4" opacity="0.7" />
            <path d="M200 74v-14M186 66l14-14 14 14" strokeWidth="3" opacity="0.5" />
          </>
        )}
        {kind === 'kitchen' && (
          <>
            <rect x="96" y="96" width="208" height="140" rx="14" />
            <rect x="114" y="116" width="120" height="100" rx="8" stroke="var(--border-strong)" strokeWidth="3" />
            <circle cx="272" cy="134" r="14" strokeWidth="4" />
            <circle cx="272" cy="178" r="9" strokeWidth="3" opacity="0.7" />
            <path d="M140 86c6-8 6-14 0-22M170 86c6-8 6-14 0-22M200 86c6-8 6-14 0-22" strokeWidth="4" opacity="0.55" />
            <path d="M96 236h208" strokeWidth="4" opacity="0.5" />
          </>
        )}
        {kind === 'tool' && (
          <>
            <path d="M120 120h96l40 18v34l-40 18h-96z" />
            <path d="M256 138v34l-18 6v-46z" strokeWidth="4" />
            <path d="M256 155h34l14-12v24l-14-12" strokeWidth="4" />
            <path d="M140 190v42a12 12 0 0 0 12 12h34a12 12 0 0 0 12-12v-42" />
            <path d="M150 190h58" strokeWidth="4" opacity="0.6" />
            <circle cx="146" cy="140" r="8" strokeWidth="3" opacity="0.6" />
            <path d="M300 130l10-10M300 150l10 10" strokeWidth="3" opacity="0.6" />
          </>
        )}
        {kind === 'machine' && (
          <>
            <rect x="104" y="120" width="140" height="110" rx="12" />
            <circle cx="174" cy="172" r="30" strokeWidth="4" />
            <path d="M174 150v22l14 10" strokeWidth="4" />
            <path d="M244 150h34l22-30" strokeWidth="4" opacity="0.8" />
            <path d="M300 120l8-8M312 132l8-4M304 108l2-12" strokeWidth="4" />
            <path d="M120 230h108" strokeWidth="4" opacity="0.5" />
            <circle cx="128" cy="142" r="5" fill="var(--brand-bright)" stroke="none" className={animate ? 'animate-spark' : undefined} />
          </>
        )}
        {kind === 'scooter' && (
          <>
            <circle cx="132" cy="228" r="34" />
            <circle cx="292" cy="228" r="34" />
            <circle cx="132" cy="228" r="10" strokeWidth="3" opacity="0.6" />
            <circle cx="292" cy="228" r="10" strokeWidth="3" opacity="0.6" />
            <path d="M132 228h96l40-74" strokeWidth="6" />
            <path d="M268 154h-44l-16 74" strokeWidth="5" />
            <path d="M256 140l24 14" strokeWidth="5" />
            <path d="M262 130h30" strokeWidth="5" />
            <path d="M150 194h64" strokeWidth="5" opacity="0.7" />
            <path d="M196 150l-10-28h-26" strokeWidth="4" opacity="0.6" />
          </>
        )}
        {kind === 'motorcycle' && (
          <>
            <circle cx="118" cy="222" r="38" />
            <circle cx="292" cy="222" r="38" />
            <circle cx="118" cy="222" r="12" strokeWidth="3" opacity="0.6" />
            <circle cx="292" cy="222" r="12" strokeWidth="3" opacity="0.6" />
            <path d="M118 222l52-52h56l40 52" strokeWidth="6" />
            <path d="M170 170l-24-24" strokeWidth="6" />
            <path d="M146 146h34l-8 24" strokeWidth="5" />
            <path d="M226 170l-14 52" strokeWidth="6" />
            <path d="M196 170h64" strokeWidth="6" />
            <path d="M262 158l-16-16h-30" strokeWidth="4" opacity="0.6" />
            <path d="M180 128c14-10 40-10 54 2" strokeWidth="3" opacity="0.4" />
          </>
        )}
        {kind === 'misc' && (
          <>
            <rect x="140" y="96" width="120" height="140" rx="14" />
            <path d="M176 96v-14h48v14" strokeWidth="4" />
            <path d="M200 130l-18 34h20l-12 32 34-42h-22l14-24z" fill="var(--brand-bright)" fillOpacity="0.18" strokeWidth="4" />
            <path d="M150 116h100" strokeWidth="3" opacity="0.4" />
          </>
        )}
      </g>

      <g fill="var(--brand-bright)" opacity="0.5" className={animate ? 'animate-spark' : undefined}>
        <circle cx="66" cy="60" r="3" />
        <circle cx="336" cy="256" r="4" />
      </g>
    </svg>
  )
}
