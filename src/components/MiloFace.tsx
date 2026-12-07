import type { ReactNode } from 'react'

export type MiloMood = 'happy' | 'cheer' | 'oops'

const SKIN = '#FDBA74'
const OUTLINE = '#9A3412'
const HAIR = '#6B4226'
const HAIR_DARK = '#472A16'
const HAIR_LIGHT = '#8A5A34'
const MINT = '#A7E3D0'
const MINT_DARK = '#0F766E'
const OVERALL = '#EAD9B8'
const OVERALL_DARK = '#B08D5A'

interface MiloHeadProps {
  mood?: MiloMood
}

/** Milo's head in local coordinates, centred on (0, 0). Shared by the avatar and signer. */
export function MiloHead({ mood = 'happy' }: MiloHeadProps) {
  const cheering = mood === 'cheer'
  const worried = mood === 'oops'

  return (
    <g>
      <circle cx="-38" cy="3" r="8.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />
      <circle cx="38" cy="3" r="8.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />

      <path
        d="M -11 27 L -11 48 Q 0 55 11 48 L 11 27 Z"
        fill={SKIN}
        stroke={OUTLINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <ellipse cx="0" cy="0" rx="36" ry="39" fill={SKIN} stroke={OUTLINE} strokeWidth="2.5" />

      <circle cx="-25" cy="12" r="5.5" fill="#FB7185" opacity="0.3" />
      <circle cx="25" cy="12" r="5.5" fill="#FB7185" opacity="0.3" />

      <g fill="#B45309" opacity="0.65">
        <circle cx="-29" cy="8" r="0.9" />
        <circle cx="-25" cy="6" r="0.9" />
        <circle cx="-23" cy="10" r="0.9" />
        <circle cx="29" cy="8" r="0.9" />
        <circle cx="25" cy="6" r="0.9" />
        <circle cx="23" cy="10" r="0.9" />
      </g>

      {cheering ? (
        <g stroke={HAIR_DARK} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M -23 -1 Q -14 -9 -5 -1" />
          <path d="M 5 -1 Q 14 -9 23 -1" />
        </g>
      ) : (
        <g>
          <ellipse cx="-13" cy="-1" rx="8.5" ry="10.5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.5" />
          <ellipse cx="13" cy="-1" rx="8.5" ry="10.5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.5" />
          <ellipse cx="-13" cy="0" rx="6" ry="6.5" fill="#7C4A2A" />
          <ellipse cx="13" cy="0" rx="6" ry="6.5" fill="#7C4A2A" />
          <circle cx="-13" cy="0" r="3" fill="#3B2314" />
          <circle cx="13" cy="0" r="3" fill="#3B2314" />
          <circle cx="-15.5" cy="-3" r="1.8" fill="#FFFFFF" />
          <circle cx="10.5" cy="-3" r="1.8" fill="#FFFFFF" />
        </g>
      )}

      {worried ? (
        <g stroke={HAIR_DARK} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M -22 -17 Q -14 -19 -6 -14" />
          <path d="M 6 -14 Q 14 -19 22 -17" />
        </g>
      ) : (
        <g stroke={HAIR_DARK} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d={cheering ? 'M -22 -20 Q -14 -25 -6 -20' : 'M -22 -17 Q -14 -21 -6 -17'} />
          <path d={cheering ? 'M 6 -20 Q 14 -25 22 -20' : 'M 6 -17 Q 14 -21 22 -17'} />
        </g>
      )}

      <path d="M -2 7 Q 2 10 -1 11" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" fill="none" />

      {worried ? (
        <ellipse cx="0" cy="21" rx="4.5" ry="5.5" fill="#7C2D12" />
      ) : (
        <g>
          <path
            d={
              cheering
                ? 'M -13 14 Q 0 19 13 14 Q 12 30 0 30 Q -12 30 -13 14 Z'
                : 'M -11 14 Q 0 18 11 14 Q 10 27 0 27 Q -10 27 -11 14 Z'
            }
            fill="#7C2D12"
          />
          <path
            d={
              cheering
                ? 'M -11 16 Q 0 20 11 16 L 10 20 Q 0 23 -10 20 Z'
                : 'M -9 16 Q 0 19 9 16 L 8 19.5 Q 0 22 -8 19.5 Z'
            }
            fill="#FFFFFF"
          />
          <ellipse cx="0" cy={cheering ? 26 : 23} rx="4" ry="2.6" fill="#FB7185" />
        </g>
      )}

      <path
        d="M -33 8 C -42 1 -43 -10 -36 -17 C -41 -24 -39 -35 -31 -38 C -34 -46 -26 -52 -18 -49 C -19 -57 -8 -58 -3 -52 C 3 -59 16 -57 19 -49 C 28 -54 39 -45 36 -37 C 46 -33 49 -22 42 -15 C 49 -7 44 3 35 5 C 36 -2 31 -12 23 -16 C 13 -23 0 -24 -8 -19 C -15 -15 -20 -5 -22 4 C -27 12 -32 14 -33 8 Z"
        fill={HAIR}
        stroke={HAIR_DARK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g stroke={HAIR_LIGHT} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M -30 -30 Q -22 -38 -13 -32" />
        <path d="M -8 -44 Q 1 -51 10 -45" />
        <path d="M 18 -36 Q 27 -35 29 -27" />
      </g>
    </g>
  )
}

interface MiloFaceProps {
  mood?: MiloMood
  className?: string
}

/** A round portrait of Milo for avatars and notes. */
export function MiloFace({ mood = 'happy', className = 'h-full w-full' }: MiloFaceProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="59" fill="#F0FDFA" />
      <circle cx="60" cy="60" r="58" fill="none" stroke="#99F6E4" strokeWidth="1.5" />
      <path
        d="M 14 120 C 15 104 26 93 44 90 L 76 90 C 94 93 105 104 106 120 Z"
        fill={MINT}
        stroke={MINT_DARK}
        strokeWidth="2.5"
      />
      <path d="M 50 91 L 70 91 L 66 101 L 54 101 Z" fill={OVERALL} stroke={OVERALL_DARK} strokeWidth="2" />
      <g transform="translate(60 54) scale(0.84)">
        <MiloHead mood={mood} />
      </g>
    </svg>
  )
}

/** Small decorative sparkle used around excited Milo moments. */
export function MiloSparkle({ className = 'h-4 w-4' }: { className?: string }): ReactNode {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" fill="#F59E0B" />
    </svg>
  )
}
