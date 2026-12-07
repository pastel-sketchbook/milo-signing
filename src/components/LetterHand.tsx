import type { CSSProperties } from 'react'
import type { Letter } from '../data/alphabet'
import { type FingerState, getLetterMotion, type HandPose, LETTER_POSES, type ThumbState } from '../lib/figures'

const SKIN = '#FDBA74'
const OUTLINE = '#9A3412'
const MOTION = '#0D9488'

/** Horizontal centre of each finger, index → pinky. */
const FINGER_X = [42, 54, 66, 78] as const
/** Tip height when a finger is fully extended (natural cascade). */
const FINGER_UP_TIP_Y = [22, 16, 20, 28] as const
/** Tip height when a finger is half-curled. */
const FINGER_HALF_TIP_Y = [34, 30, 32, 40] as const
/** Fan direction used by V and W. */
const SPREAD_DX = [-6, -3, 3, 7] as const
/** Pinky first so the middle finger sits on top of the index when crossed (R). */
const DRAW_ORDER = [3, 2, 0, 1] as const

const THUMB_PATH: Record<ThumbState, string> = {
  side: 'M 42 90 Q 34 84 35 62',
  out: 'M 42 88 Q 28 84 14 80',
  across: 'M 40 90 Q 56 84 72 76',
  front: 'M 42 94 Q 30 76 54 52',
  between: 'M 48 92 Q 49 66 48 42',
  under: 'M 40 86 Q 52 78 64 70',
}

/** Thumb [fill, outline] widths — the opposed thumb reads wider than a finger. */
const THUMB_WIDTH: Record<ThumbState, readonly [number, number]> = {
  side: [11, 15],
  out: [11, 15],
  across: [11, 15],
  front: [11, 15],
  between: [7.5, 10.5],
  under: [9, 12],
}

function fingerPath(index: number, state: FingerState, pose: HandPose): string {
  const x = FINGER_X[index]
  const crossed = pose.crossed === true && (index === 0 || index === 1)
  const tipX = crossed ? x + (index === 0 ? 14 : -14) : x + (pose.spread ? SPREAD_DX[index] : 0)

  if (state === 'up') return `M ${x} 66 L ${tipX} ${FINGER_UP_TIP_Y[index]}`
  // A slight bow keeps half-curled fingers from looking like short straight ones.
  if (state === 'half') {
    return `M ${x} 66 Q ${x} ${FINGER_HALF_TIP_Y[index] + 8} ${tipX} ${FINGER_HALF_TIP_Y[index]}`
  }
  if (state === 'hook') return `M ${x} 66 Q ${x} 42 ${x + 6} 46`
  // Folded down: only the knuckle peeks above the palm.
  return `M ${x} 65 L ${x} 57`
}

export function LetterMotionTrace({ kind, animated }: { kind: 'j' | 'z'; animated: boolean }) {
  const path = kind === 'j' ? 'M 82 28 C 102 44 102 96 74 102 Q 54 106 46 92' : 'M 18 8 L 100 8 L 22 44 L 102 44'
  const head = kind === 'j' ? 'M 54 96 L 46 92 L 52 84' : 'M 94 38 L 102 44 L 94 50'

  return (
    <g opacity={animated ? '0.85' : '0.7'}>
      <path d={path} stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path
        d={path}
        stroke={MOTION}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className={animated ? 'animate-dash-flow motion-reduce:animate-none' : undefined}
        fill="none"
      />
      <path d={head} stroke="#FFFFFF" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={head} stroke={MOTION} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

interface LetterHandProps {
  letter: Letter
  animated?: boolean
  slow?: boolean
  className?: string
}

/** The bare fingerspelling hand group, embeddable inside another SVG. */
export function LetterHandArt({
  letter,
  animated = false,
  wrist = true,
  rigged = false,
  showTrace = true,
  stepKey,
}: Omit<LetterHandProps, 'className' | 'slow'> & {
  wrist?: boolean
  rigged?: boolean
  showTrace?: boolean
  stepKey?: string | number
}) {
  const pose = LETTER_POSES[letter]
  const motion = getLetterMotion(letter)
  const fingers = DRAW_ORDER.map((index) => ({ index, d: fingerPath(index, pose.fingers[index], pose) }))

  const motionClass =
    !animated || rigged
      ? ''
      : motion === 'traceJ'
        ? 'animate-trace-j'
        : motion === 'traceZ'
          ? 'animate-trace-z'
          : 'animate-letter-idle'

  return (
    <g transform={pose.rotate ? `rotate(${pose.rotate} 60 60)` : undefined}>
      <g
        key={animated ? (stepKey ?? letter) : 'static'}
        className={animated ? 'animate-letter-present motion-reduce:animate-none' : undefined}
        style={animated ? { transformBox: 'fill-box', transformOrigin: '50% 65%' } : undefined}
      >
        <g
          className={motionClass ? `${motionClass} motion-reduce:animate-none` : undefined}
          style={motionClass ? { transformBox: 'fill-box', transformOrigin: '50% 60%' } : undefined}
        >
          {wrist && <rect x="46" y="96" width="28" height="20" rx="8" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />}

          {fingers.map(({ index, d }) => (
            <path
              key={`outline-${index}`}
              d={d}
              stroke={OUTLINE}
              strokeWidth="10.5"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          {fingers.map(({ index, d }) => (
            <path key={`fill-${index}`} d={d} stroke={SKIN} strokeWidth="7.5" strokeLinecap="round" fill="none" />
          ))}

          <rect x="34" y="62" width="52" height="42" rx="14" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />

          <path
            d={THUMB_PATH[pose.thumb]}
            stroke={OUTLINE}
            strokeWidth={THUMB_WIDTH[pose.thumb][1]}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={THUMB_PATH[pose.thumb]}
            stroke={SKIN}
            strokeWidth={THUMB_WIDTH[pose.thumb][0]}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>
      {showTrace && pose.arrow && <LetterMotionTrace kind={pose.arrow} animated={animated} />}
    </g>
  )
}

/**
 * Parametric fingerspelling hand: every letter is drawn from its own pose in
 * LETTER_POSES, so the picture, the letter card, and the description agree.
 */
export function LetterHand({ letter, animated = false, slow = false, className = 'h-full w-full' }: LetterHandProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} overflow-visible`}
      style={slow ? ({ '--sign-speed': '1.8' } as CSSProperties) : undefined}
      aria-hidden="true"
    >
      <LetterHandArt letter={letter} animated={animated} />
    </svg>
  )
}
