import type { ReactNode } from 'react'
import type { SignId } from '../data/signs'
import { FIGURE_MOTION, FIGURE_SHAPE, type HandShape, type Motion } from '../lib/figures'

const MOTION_CLASS: Record<Motion, string> = {
  wave: 'animate-wave',
  forward: 'animate-forward',
  circle: 'animate-circle',
  nod: 'animate-nod',
  tap: 'animate-tap',
  lift: 'animate-lift',
  gentle: 'animate-gentle',
}

const SHAPES: Record<HandShape, ReactNode> = {
  open: (
    <>
      <rect x="38" y="48" width="44" height="44" rx="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="40" y="18" width="9" height="34" rx="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="50" y="12" width="9" height="40" rx="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="60" y="15" width="9" height="37" rx="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="70" y="23" width="9" height="30" rx="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect
        x="24"
        y="54"
        width="18"
        height="10"
        rx="5"
        transform="rotate(-25 24 54)"
        fill="#FDBA74"
        stroke="#9A3412"
        strokeWidth="2.5"
      />
    </>
  ),
  fist: (
    <>
      <rect x="36" y="42" width="48" height="46" rx="16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="39" y="38" width="10" height="18" rx="5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="50" y="36" width="10" height="20" rx="5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="61" y="37" width="10" height="19" rx="5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="72" y="40" width="9" height="16" rx="4.5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="34" y="56" width="24" height="10" rx="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
    </>
  ),
  ily: (
    <>
      <rect x="38" y="48" width="42" height="44" rx="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="40" y="14" width="10" height="38" rx="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="51" y="44" width="9" height="18" rx="4.5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="61" y="44" width="9" height="18" rx="4.5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="71" y="20" width="9" height="34" rx="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect
        x="20"
        y="50"
        width="22"
        height="10"
        rx="5"
        transform="rotate(-25 20 50)"
        fill="#FDBA74"
        stroke="#9A3412"
        strokeWidth="2.5"
      />
    </>
  ),
  index: (
    <>
      <rect x="38" y="48" width="42" height="44" rx="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="40" y="12" width="10" height="40" rx="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="51" y="45" width="9" height="16" rx="4.5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="61" y="46" width="9" height="15" rx="4.5" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="71" y="48" width="8" height="14" rx="4" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
      <rect x="34" y="58" width="20" height="9" rx="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
    </>
  ),
  thumbsUp: (
    <>
      <rect x="38" y="46" width="44" height="42" rx="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="42" y="20" width="11" height="30" rx="5.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="22" y="88" width="76" height="10" rx="5" fill="#0D9488" opacity="0.85" />
      <path
        d="M98 62 L98 40 M92 46 L98 40 L104 46"
        stroke="#0D9488"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  beak: (
    <>
      <rect x="38" y="50" width="42" height="40" rx="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <path
        d="M42 52 L32 24 L42 22 L52 50 Z"
        fill="#FDBA74"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M52 50 L45 22 L55 21 L62 50 Z"
        fill="#FDBA74"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M38 64 L22 36 L30 31 L44 54 Z"
        fill="#FDBA74"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="24" r="4" fill="#0D9488" opacity="0.7" />
    </>
  ),
  twoBeaks: (
    <>
      <rect x="18" y="48" width="28" height="34" rx="10" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <path d="M44 52 L56 58 L44 68 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <rect x="74" y="48" width="28" height="34" rx="10" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <path d="M76 52 L64 58 L76 68 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
      <circle cx="60" cy="59" r="5" fill="#0D9488" opacity="0.6" />
    </>
  ),
}

const ARROWS: Partial<Record<SignId, ReactNode>> = {
  hello: (
    <>
      <path d="M84 32 Q98 32 104 44" stroke="#0D9488" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M100 44 L105 46 L106 40" stroke="#0D9488" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  goodbye: (
    <path
      d="M22 24 Q30 16 38 24 M82 24 Q90 16 98 24"
      stroke="#0D9488"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
    />
  ),
  thankyou: (
    <path
      d="M84 74 L102 90 M94 90 L102 90 L102 82"
      stroke="#0D9488"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  please: <circle cx="60" cy="68" r="24" stroke="#0D9488" strokeWidth="2.5" strokeDasharray="6 4" fill="none" />,
  sorry: <circle cx="60" cy="66" r="24" stroke="#0D9488" strokeWidth="2.5" strokeDasharray="6 4" fill="none" />,
  yes: (
    <path
      d="M94 42 L94 64 M88 58 L94 64 L100 58"
      stroke="#0D9488"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  no: <path d="M24 16 L34 22" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />,
  more: <path d="M48 36 L58 46 M72 36 L62 46" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />,
  ily: <path d="M24 22 L28 16 L32 22 L28 26 Z" fill="#EC4899" opacity="0.8" />,
  nice: (
    <path d="M22 72 L96 72 M90 66 L96 72 L90 78" stroke="#0D9488" strokeWidth="3" fill="none" strokeLinecap="round" />
  ),
  dontunderstand: <path d="M26 24 L20 14 M94 24 L100 14" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />,
}

interface SignHandArtProps {
  figure: SignId
  animated?: boolean
  /** Adds a wrist stub so the hand can be attached to Milo's sleeve. */
  wrist?: boolean
}

/** The bare handshape group, embeddable inside another SVG (used by MiloSigner). */
export function SignHandArt({ figure, animated = false, wrist = false }: SignHandArtProps) {
  const motion = FIGURE_MOTION[figure]

  return (
    <>
      <g
        className={animated ? `${MOTION_CLASS[motion]} motion-reduce:animate-none` : undefined}
        style={animated ? { transformOrigin: 'center' } : undefined}
      >
        {wrist && (
          <rect x="47" y="78" width="26" height="32" rx="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
        )}
        {SHAPES[FIGURE_SHAPE[figure]]}
      </g>
      {ARROWS[figure]}
    </>
  )
}

interface HandSvgProps {
  figure: SignId
  animated?: boolean
  className?: string
}

/** Inline SVG handshape with an optional looping motion animation. */
export function HandSvg({ figure, animated = false, className = 'h-full w-full' }: HandSvgProps) {
  return (
    <svg viewBox="0 0 120 110" className={`${className} overflow-visible`} aria-hidden="true">
      <SignHandArt figure={figure} animated={animated} />
    </svg>
  )
}
