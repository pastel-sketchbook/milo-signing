import type { CSSProperties } from 'react'
import type { Letter } from '../data/alphabet'
import type { SignId } from '../data/signs'
import { FIGURE_MOTION, getLetterMotion, type HeadMotion, LETTER_POSES, type Motion, SIGN_STAGE } from '../lib/figures'
import { SignHandArt, SignMotionArrows } from './HandSvg'
import { LetterHandArt, LetterMotionTrace } from './LetterHand'
import { MiloHead, type MiloMood } from './MiloFace'

const MINT = '#A7E3D0'
const MINT_DARK = '#0F766E'
const OVERALL = '#EAD9B8'
const OVERALL_DARK = '#B08D5A'

const ARM_CLASS_FOR_SIGN: Record<Motion, string> = {
  salute: 'animate-arm-salute',
  wave: 'animate-arm-gentle',
  meetPoint: 'animate-arm-gentle',
  chinForward: 'animate-arm-chin',
  circle: 'animate-circle',
  nod: 'animate-arm-nod',
  beakTap: 'animate-arm-gentle',
  flickUp: 'animate-arm-gentle',
  lift: 'animate-arm-lift',
  twoHandTap: 'animate-arm-gentle',
  gentle: 'animate-arm-gentle',
}

const HEAD_CLASS: Record<HeadMotion, string> = {
  none: '',
  nod: 'animate-head-nod',
  shake: 'animate-head-shake',
  tilt: 'animate-head-tilt',
  sway: 'animate-head-sway',
}

interface ArmGeometry {
  handTransform: string
  upperArmPath: string
  forearmPath: string
  elbowOrigin: string
}

function getLetterArmGeometry(rotate?: number): ArmGeometry {
  if (rotate === -90) {
    // G, H: hand points sideways with wrist on the right edge (138, 73).
    return {
      handTransform: 'translate(-14 -14) scale(1.45)',
      upperArmPath: 'M 154 166 Q 146 138 138 118',
      forearmPath: 'M 138 118 Q 138 96 138 74',
      elbowOrigin: '138px 118px',
    }
  }
  if (rotate === 180) {
    // P, Q: hand points downward with wrist bent over at the top (74, 30).
    return {
      handTransform: 'translate(-14 8) scale(1.45)',
      upperArmPath: 'M 154 166 Q 144 128 134 96',
      forearmPath: 'M 134 96 Q 116 42 74 30',
      elbowOrigin: '134px 96px',
    }
  }
  return {
    handTransform: 'translate(-14 -14) scale(1.45)',
    upperArmPath: 'M 154 166 Q 134 178 116 178',
    forearmPath: 'M 116 178 Q 92 168 73 148',
    elbowOrigin: '116px 178px',
  }
}

interface MiloSignerProps {
  /** A whole-word sign to perform. Pass either `figure` or `letter`, not both. */
  figure?: SignId
  /** A fingerspelling letter to perform. Pass either `figure` or `letter`, not both. */
  letter?: Letter
  /** Changes on every sequence step so repeated letters (e.g. M -> M) re-trigger the bounce. */
  stepKey?: string | number
  animated?: boolean
  slow?: boolean
  mood?: MiloMood
  className?: string
}

/**
 * Milo performing a sign. His connected sleeve, handshape, and head cues move
 * together so each sign reads clearly and naturally.
 */
export function MiloSigner({
  figure,
  letter,
  stepKey,
  animated = false,
  slow = false,
  mood = 'happy',
  className = 'h-full w-full',
}: MiloSignerProps) {
  const stage = figure ? SIGN_STAGE[figure] : { dx: 0, dy: 0, head: 'none' as HeadMotion }
  const signMotion = figure ? FIGURE_MOTION[figure] : null
  const letterMotion = letter ? getLetterMotion(letter) : null
  const letterPose = letter ? LETTER_POSES[letter] : null

  const signWristX = 87 + stage.dx
  const signWristY = 154 + stage.dy
  const signMidX = Math.round((116 + signWristX) / 2) - 4
  const signMidY = Math.round((178 + signWristY) / 2) + 4

  const arm: ArmGeometry = letter
    ? getLetterArmGeometry(letterPose?.rotate)
    : {
        handTransform: `translate(${-6 + stage.dx} ${stage.dy}) scale(1.55)`,
        upperArmPath: 'M 154 166 Q 134 178 116 178',
        forearmPath: `M 116 178 Q ${signMidX} ${signMidY} ${signWristX} ${signWristY}`,
        elbowOrigin: '116px 178px',
      }

  const armAnimClass = !animated
    ? ''
    : signMotion
      ? ARM_CLASS_FOR_SIGN[signMotion]
      : letterMotion === 'traceJ' && !letterPose?.rotate
        ? 'animate-arm-trace-j'
        : letterMotion === 'traceZ' && !letterPose?.rotate
          ? 'animate-arm-trace-z'
          : 'animate-arm-gentle'

  const armAnimStyle: CSSProperties | undefined =
    animated && armAnimClass ? { transformBox: 'view-box', transformOrigin: arm.elbowOrigin } : undefined

  const headAnimClass = animated && stage.head !== 'none' ? HEAD_CLASS[stage.head] : ''

  const hand = letter ? (
    <LetterHandArt letter={letter} animated={animated} wrist rigged showTrace={false} stepKey={stepKey} />
  ) : figure ? (
    <SignHandArt figure={figure} animated={animated} wrist rigged showArrows={false} />
  ) : null

  return (
    <svg
      viewBox="0 0 240 200"
      className={`${className} overflow-visible`}
      style={slow ? ({ '--sign-speed': '1.8' } as CSSProperties) : undefined}
      aria-hidden="true"
    >
      <ellipse cx="120" cy="194" rx="92" ry="6" fill="#0F172A" opacity="0.06" />

      <g transform="translate(196 112) scale(0.82)">
        <g
          className={headAnimClass ? `${headAnimClass} motion-reduce:animate-none` : undefined}
          style={headAnimClass ? { transformBox: 'fill-box', transformOrigin: '50% 92%' } : undefined}
        >
          <MiloHead mood={mood} />
        </g>
      </g>

      <path
        d="M 140 200 L 144 177 Q 148 158 168 152 L 210 152 Q 229 158 232 177 L 236 200 Z"
        fill={MINT}
        stroke={MINT_DARK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 181 152 L 203 152 L 192 166 Z" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1.5" />
      <path d="M 185 155 L 192 161 L 199 155" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
      <path d="M 170 170 L 212 170 L 214 200 L 168 200 Z" fill={OVERALL} stroke={OVERALL_DARK} strokeWidth="2.5" />
      <rect x="167" y="148" width="9" height="27" rx="3" fill={OVERALL} stroke={OVERALL_DARK} strokeWidth="2" />
      <rect x="206" y="148" width="9" height="27" rx="3" fill={OVERALL} stroke={OVERALL_DARK} strokeWidth="2" />
      <circle cx="171.5" cy="172" r="2.6" fill="#B45309" />
      <circle cx="210.5" cy="172" r="2.6" fill="#B45309" />
      <rect x="183" y="175" width="17" height="13" rx="3" fill="none" stroke={OVERALL_DARK} strokeWidth="2" />

      {/* Layer 1: Seamless arm outlines (upper arm + animated forearm) */}
      <path d={arm.upperArmPath} stroke={MINT_DARK} strokeWidth="30" fill="none" strokeLinecap="round" />
      <g className={armAnimClass ? `${armAnimClass} motion-reduce:animate-none` : undefined} style={armAnimStyle}>
        <path d={arm.forearmPath} stroke={MINT_DARK} strokeWidth="30" fill="none" strokeLinecap="round" />
      </g>

      {/* Layer 2: Seamless mint fills */}
      <path d={arm.upperArmPath} stroke={MINT} strokeWidth="25" fill="none" strokeLinecap="round" />
      <g className={armAnimClass ? `${armAnimClass} motion-reduce:animate-none` : undefined} style={armAnimStyle}>
        <path d={arm.forearmPath} stroke={MINT} strokeWidth="25" fill="none" strokeLinecap="round" />
      </g>

      {/* Layer 3: Connected hand rig */}
      <g className={armAnimClass ? `${armAnimClass} motion-reduce:animate-none` : undefined} style={armAnimStyle}>
        <g transform={arm.handTransform}>{hand}</g>
      </g>

      {/* Layer 4: Stationary motion guide trails so moving hands sweep along them */}
      {figure && (
        <g transform={arm.handTransform}>
          <SignMotionArrows figure={figure} animated={animated} />
        </g>
      )}
      {letter && letterPose?.arrow && (
        <g transform={arm.handTransform}>
          <LetterMotionTrace kind={letterPose.arrow} animated={animated} />
        </g>
      )}
    </svg>
  )
}
