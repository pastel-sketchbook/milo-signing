import type { CSSProperties, ReactNode } from 'react'
import type { SignId } from '../data/signs'
import { FIGURE_MOTION, FIGURE_SHAPE, type HandShape, type Motion } from '../lib/figures'

const SKIN = '#FDBA74'
const SKIN_ALT = '#FED7AA'
const OUTLINE = '#9A3412'
const TEAL = '#0D9488'

const STANDALONE_MOTION_CLASS: Record<Motion, string> = {
  salute: 'animate-salute',
  wave: 'animate-wave-hand',
  meetPoint: '',
  chinForward: 'animate-chin-forward',
  circle: 'animate-circle',
  nod: 'animate-nod',
  beakTap: '',
  flickUp: 'animate-flick-hand',
  lift: 'animate-lift',
  twoHandTap: '',
  gentle: 'animate-gentle',
}

/**
 * When embedded in MiloSigner (`rigged`), macro arm sweeps (salute, chinForward,
 * circle, lift) run on the connected forearm+hand rig so the sleeve never detaches.
 * Here we keep only local wrist tilts and finger articulations.
 */
const RIGGED_HAND_CLASS: Record<Motion, string> = {
  salute: 'animate-salute-wrist',
  wave: 'animate-wave-hand',
  meetPoint: '',
  chinForward: 'animate-chin-wrist',
  circle: '',
  nod: 'animate-nod',
  beakTap: '',
  flickUp: 'animate-flick-hand',
  lift: '',
  twoHandTap: '',
  gentle: 'animate-gentle',
}

function getHandOriginStyle(motion: Motion, animated: boolean): CSSProperties | undefined {
  if (!animated) return undefined
  if (motion === 'nod' || motion === 'salute' || motion === 'chinForward') {
    return { transformBox: 'fill-box', transformOrigin: '50% 82%' }
  }
  return { transformBox: 'fill-box', transformOrigin: '50% 50%' }
}

function renderShape(shape: HandShape, motion: Motion, animated: boolean): ReactNode {
  switch (shape) {
    case 'open': {
      const curling = animated && motion === 'wave'
      return (
        <>
          <rect x="38" y="48" width="44" height="44" rx="14" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <g
            className={curling ? 'animate-wave-fingers motion-reduce:animate-none' : undefined}
            style={curling ? { transformBox: 'fill-box', transformOrigin: '50% 95%' } : undefined}
          >
            <rect x="40" y="18" width="9" height="34" rx="4.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="50" y="12" width="9" height="40" rx="4.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="60" y="15" width="9" height="37" rx="4.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="70" y="23" width="9" height="30" rx="4.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          </g>
          <rect
            x="24"
            y="54"
            width="18"
            height="10"
            rx="5"
            transform="rotate(-25 24 54)"
            fill={SKIN}
            stroke={OUTLINE}
            strokeWidth="2.5"
          />
        </>
      )
    }

    case 'fist':
      return (
        <>
          <rect x="36" y="42" width="48" height="46" rx="16" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="39" y="38" width="10" height="18" rx="5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="50" y="36" width="10" height="20" rx="5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="61" y="37" width="10" height="19" rx="5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="72" y="40" width="9" height="16" rx="4.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="34" y="56" width="24" height="10" rx="5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
        </>
      )

    case 'ily':
      return (
        <>
          <rect x="38" y="48" width="42" height="44" rx="14" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="40" y="14" width="10" height="38" rx="5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="51" y="44" width="9" height="18" rx="4.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="61" y="44" width="9" height="18" rx="4.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="71" y="20" width="9" height="34" rx="4.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect
            x="20"
            y="50"
            width="22"
            height="10"
            rx="5"
            transform="rotate(-25 20 50)"
            fill={SKIN}
            stroke={OUTLINE}
            strokeWidth="2.5"
          />
        </>
      )

    case 'index': {
      const flicking = animated && motion === 'flickUp'
      return (
        <>
          <rect x="38" y="48" width="42" height="44" rx="14" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <g
            className={flicking ? 'animate-flick-finger motion-reduce:animate-none' : undefined}
            style={flicking ? { transformBox: 'fill-box', transformOrigin: '50% 94%' } : undefined}
          >
            <rect x="40" y="12" width="10" height="40" rx="5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          </g>
          <rect x="51" y="45" width="9" height="16" rx="4.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="61" y="46" width="9" height="15" rx="4.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="71" y="48" width="8" height="14" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="34" y="58" width="20" height="9" rx="4.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
        </>
      )
    }

    case 'meetPoint':
      return (
        <>
          {/* Supporting flat palm cue ("nice") underneath the two meeting index hands */}
          <rect
            x="22"
            y="81"
            width="76"
            height="13"
            rx="6.5"
            fill={SKIN_ALT}
            stroke={OUTLINE}
            strokeWidth="2.2"
            opacity="0.9"
          />
          <g
            className={animated ? 'animate-meet-left motion-reduce:animate-none' : undefined}
            style={animated ? { transformBox: 'fill-box', transformOrigin: '50% 80%' } : undefined}
          >
            <rect x="20" y="48" width="32" height="36" rx="11" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2.3" />
            <rect x="40" y="18" width="9" height="34" rx="4.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2.3" />
            <rect x="24" y="44" width="7" height="13" rx="3.5" fill={SKIN} stroke={OUTLINE} strokeWidth="1.8" />
            <rect x="32" y="44" width="7" height="13" rx="3.5" fill={SKIN} stroke={OUTLINE} strokeWidth="1.8" />
            <rect x="34" y="56" width="16" height="8" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          </g>
          <g
            className={animated ? 'animate-meet-right motion-reduce:animate-none' : undefined}
            style={animated ? { transformBox: 'fill-box', transformOrigin: '50% 80%' } : undefined}
          >
            <rect x="66" y="48" width="34" height="36" rx="11" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="68" y="16" width="9.5" height="36" rx="4.75" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="79" y="44" width="7" height="13" rx="3.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="1.8" />
            <rect x="87" y="45" width="7" height="12" rx="3.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="1.8" />
            <rect x="64" y="56" width="16" height="8" rx="4" fill={SKIN} stroke={OUTLINE} strokeWidth="2.2" />
          </g>
        </>
      )

    case 'thumbsUp':
      return (
        <>
          {/* Opposite upward open palm supporting the thumbs-up hand */}
          <rect x="20" y="83" width="58" height="14" rx="7" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="70" y="84" width="28" height="11" rx="5.5" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="28" y="78" width="18" height="8" rx="4" fill={SKIN} stroke={OUTLINE} strokeWidth="2" />

          {/* Thumbs-up fist */}
          <rect x="38" y="42" width="44" height="42" rx="14" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="42" y="16" width="11" height="30" rx="5.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="56" y="46" width="22" height="8" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="56" y="56" width="22" height="8" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="56" y="66" width="20" height="8" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <path
            d="M100 62 L100 38 M94 44 L100 38 L106 44"
            stroke={TEAL}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      )

    case 'beak':
      return (
        <>
          <rect x="38" y="50" width="42" height="40" rx="14" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="62" y="47" width="8" height="14" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />
          <rect x="70" y="49" width="8" height="13" rx="4" fill={SKIN_ALT} stroke={OUTLINE} strokeWidth="2" />

          {/* Upper beak: index & middle fingers */}
          <g
            className={animated ? 'animate-beak-upper motion-reduce:animate-none' : undefined}
            style={animated ? { transformBox: 'fill-box', transformOrigin: '75% 92%' } : undefined}
          >
            <path
              d="M42 52 L30 24 L40 21 L52 50 Z"
              fill={SKIN}
              stroke={OUTLINE}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M51 50 L43 22 L53 20 L61 50 Z"
              fill={SKIN}
              stroke={OUTLINE}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>

          {/* Lower beak: thumb */}
          <g
            className={animated ? 'animate-beak-lower motion-reduce:animate-none' : undefined}
            style={animated ? { transformBox: 'fill-box', transformOrigin: '85% 90%' } : undefined}
          >
            <path
              d="M38 64 L20 38 L28 32 L44 54 Z"
              fill={SKIN}
              stroke={OUTLINE}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>

          <circle
            cx="24"
            cy="33"
            r="5.5"
            fill="none"
            stroke={TEAL}
            strokeWidth="2.5"
            className={animated ? 'animate-beak-ring motion-reduce:animate-none' : 'opacity-65'}
            style={animated ? { transformBox: 'fill-box', transformOrigin: 'center' } : undefined}
          />
        </>
      )

    case 'twoBeaks':
      return (
        <>
          <g
            className={animated ? 'animate-tap-left motion-reduce:animate-none' : undefined}
            style={animated ? { transformBox: 'fill-box', transformOrigin: '30% 80%' } : undefined}
          >
            <rect x="16" y="48" width="28" height="34" rx="10" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M42 51 L56 58 L42 68 Z" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          <g
            className={animated ? 'animate-tap-right motion-reduce:animate-none' : undefined}
            style={animated ? { transformBox: 'fill-box', transformOrigin: '70% 80%' } : undefined}
          >
            <rect x="76" y="48" width="28" height="34" rx="10" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
            <path d="M78 51 L64 58 L78 68 Z" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          <circle
            cx="60"
            cy="58"
            r="6"
            fill="none"
            stroke={TEAL}
            strokeWidth="2.5"
            className={animated ? 'animate-tap-ring motion-reduce:animate-none' : 'opacity-60'}
            style={animated ? { transformBox: 'fill-box', transformOrigin: 'center' } : undefined}
          />
        </>
      )
  }
}

function renderArrows(figure: SignId, animated: boolean): ReactNode {
  const flowClass = animated ? 'animate-dash-flow motion-reduce:animate-none' : undefined

  switch (figure) {
    case 'hello':
      return (
        <>
          <path
            d="M86 30 Q100 30 106 44"
            stroke={TEAL}
            strokeWidth="3"
            strokeDasharray="6 4"
            className={flowClass}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M101 44 L106 47 L108 40"
            stroke={TEAL}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )

    case 'goodbye':
      return (
        <path
          d="M28 24 Q35 16 42 22 M84 22 Q91 16 98 24"
          stroke={TEAL}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity={animated ? '0.9' : '0.65'}
        />
      )

    case 'nice':
      return (
        <>
          <path
            d="M36 30 L52 30 M82 30 L66 30"
            stroke={TEAL}
            strokeWidth="2.8"
            strokeDasharray="5 3"
            className={flowClass}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M22 72 L96 72 M90 66 L96 72 L90 78"
            stroke={TEAL}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )

    case 'thankyou':
      return (
        <>
          <path
            d="M84 70 Q96 78 102 90"
            stroke={TEAL}
            strokeWidth="3"
            strokeDasharray="6 4"
            className={flowClass}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M94 90 L102 91 L103 82"
            stroke={TEAL}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )

    case 'please':
      return (
        <circle
          cx="60"
          cy="68"
          r="25"
          stroke={TEAL}
          strokeWidth="2.5"
          strokeDasharray="6 4"
          className={flowClass}
          fill="none"
        />
      )

    case 'sorry':
      return (
        <circle
          cx="60"
          cy="66"
          r="25"
          stroke={TEAL}
          strokeWidth="2.5"
          strokeDasharray="6 4"
          className={flowClass}
          fill="none"
        />
      )

    case 'yes':
      return (
        <path
          d="M94 42 L94 64 M88 58 L94 64 L100 58"
          stroke={TEAL}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )

    case 'no':
      return <path d="M18 16 L28 23" stroke={TEAL} strokeWidth="3" strokeLinecap="round" />

    case 'dontunderstand':
      return (
        <g
          className={animated ? 'animate-flick-burst motion-reduce:animate-none' : undefined}
          style={animated ? { transformBox: 'fill-box', transformOrigin: 'center' } : undefined}
        >
          <path
            d="M28 24 L20 12 M45 8 L45 2 M62 20 L70 10"
            stroke={TEAL}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )

    case 'more':
      return <path d="M48 34 L57 44 M72 34 L63 44" stroke={TEAL} strokeWidth="3" strokeLinecap="round" />

    case 'ily':
      return (
        <g
          className={animated ? 'animate-heart-pulse motion-reduce:animate-none' : undefined}
          style={animated ? { transformBox: 'fill-box', transformOrigin: 'center' } : undefined}
        >
          <path
            d="M22 22 C22 17 28 17 28 21 C28 17 34 17 34 22 C34 27 28 31 28 31 C28 31 22 27 22 22 Z"
            fill="#EC4899"
          />
          <path d="M90 14 L92 19 L97 21 L92 23 L90 28 L88 23 L83 21 L88 19 Z" fill="#F59E0B" opacity="0.85" />
        </g>
      )

    case 'help':
      return null
  }
}

export function SignMotionArrows({ figure, animated = false }: { figure: SignId; animated?: boolean }) {
  return <>{renderArrows(figure, animated)}</>
}

interface SignHandArtProps {
  figure: SignId
  animated?: boolean
  /** Adds a wrist stub so the hand can be attached to Milo's sleeve. */
  wrist?: boolean
  /** Set when embedded inside MiloSigner's arm rig so macro sweeps run on the arm+hand together. */
  rigged?: boolean
  showArrows?: boolean
}

/** The bare handshape group, embeddable inside another SVG (used by MiloSigner). */
export function SignHandArt({
  figure,
  animated = false,
  wrist = false,
  rigged = false,
  showArrows = true,
}: SignHandArtProps) {
  const motion = FIGURE_MOTION[figure]
  const shape = FIGURE_SHAPE[figure]
  const motionClass = rigged ? RIGGED_HAND_CLASS[motion] : STANDALONE_MOTION_CLASS[motion]
  const showSingleWrist = wrist && shape !== 'twoBeaks' && shape !== 'meetPoint'

  return (
    <>
      <g
        className={animated && motionClass ? `${motionClass} motion-reduce:animate-none` : undefined}
        style={getHandOriginStyle(motion, animated && Boolean(motionClass))}
      >
        {showSingleWrist && (
          <rect x="47" y="78" width="26" height="32" rx="8" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
        )}
        {renderShape(shape, motion, animated)}
      </g>
      {showArrows && renderArrows(figure, animated)}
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
