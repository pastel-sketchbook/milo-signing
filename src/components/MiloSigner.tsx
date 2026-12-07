import type { Letter } from '../data/alphabet'
import type { SignId } from '../data/signs'
import { LETTER_POSES } from '../lib/figures'
import { SignHandArt } from './HandSvg'
import { LetterHandArt } from './LetterHand'
import { MiloHead, type MiloMood } from './MiloFace'

const MINT = '#A7E3D0'
const MINT_DARK = '#0F766E'
const OVERALL = '#EAD9B8'
const OVERALL_DARK = '#B08D5A'

interface MiloSignerProps {
  /** A whole-word sign to perform. Pass either `figure` or `letter`, not both. */
  figure?: SignId
  /** A fingerspelling letter to perform. Pass either `figure` or `letter`, not both. */
  letter?: Letter
  animated?: boolean
  mood?: MiloMood
  className?: string
}

/**
 * Milo performing a sign. The handshape is the hero; his face and sleeve turn
 * the drawing into a character who is actually doing the signing.
 */
export function MiloSigner({
  figure,
  letter,
  animated = false,
  mood = 'happy',
  className = 'h-full w-full',
}: MiloSignerProps) {
  const hand = letter ? (
    <LetterHandArt letter={letter} animated={animated} wrist={!LETTER_POSES[letter].rotate} />
  ) : figure ? (
    <SignHandArt figure={figure} animated={animated} wrist />
  ) : null
  const handTransform = letter ? 'translate(-14 -14) scale(1.45)' : 'translate(-6 0) scale(1.55)'

  return (
    <svg viewBox="0 0 240 200" className={`${className} overflow-visible`} aria-hidden="true">
      <ellipse cx="120" cy="194" rx="92" ry="6" fill="#0F172A" opacity="0.06" />

      <g transform="translate(196 112) scale(0.82)">
        <MiloHead mood={mood} />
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

      <path
        d="M 148 166 Q 128 180 110 176 Q 96 171 84 156"
        stroke={MINT_DARK}
        strokeWidth="30"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 148 166 Q 128 180 110 176 Q 96 171 84 156"
        stroke={MINT}
        strokeWidth="25"
        fill="none"
        strokeLinecap="round"
      />

      <g transform={handTransform}>{hand}</g>
    </svg>
  )
}
