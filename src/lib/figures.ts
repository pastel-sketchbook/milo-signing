import type { Letter } from '../data/alphabet'
import type { SignId } from '../data/signs'

/** Handshape families drawn by HandSvg for whole-word signs. */
export type HandShape = 'open' | 'fist' | 'ily' | 'index' | 'meetPoint' | 'thumbsUp' | 'beak' | 'twoBeaks'

/** Looping motion animations applied to a sign handshape. */
export type Motion =
  | 'salute'
  | 'wave'
  | 'meetPoint'
  | 'chinForward'
  | 'circle'
  | 'nod'
  | 'beakTap'
  | 'flickUp'
  | 'lift'
  | 'twoHandTap'
  | 'gentle'

/** Subtle head expression cue Milo pairs with each sign (ASL non-manual markers). */
export type HeadMotion = 'none' | 'nod' | 'shake' | 'tilt' | 'sway'

/** Spatial placement of Milo's signing hand relative to his neutral signing space. */
export interface SignStage {
  dx: number
  dy: number
  head: HeadMotion
}

/** Which handshape family each sign uses. */
export const FIGURE_SHAPE: Record<SignId, HandShape> = {
  hello: 'open',
  goodbye: 'open',
  nice: 'meetPoint',
  thankyou: 'open',
  please: 'open',
  sorry: 'fist',
  yes: 'fist',
  no: 'beak',
  dontunderstand: 'index',
  help: 'thumbsUp',
  more: 'twoBeaks',
  ily: 'ily',
}

/** Which motion each sign performs. */
export const FIGURE_MOTION: Record<SignId, Motion> = {
  hello: 'salute',
  goodbye: 'wave',
  nice: 'meetPoint',
  thankyou: 'chinForward',
  please: 'circle',
  sorry: 'circle',
  yes: 'nod',
  no: 'beakTap',
  dontunderstand: 'flickUp',
  help: 'lift',
  more: 'twoHandTap',
  ily: 'gentle',
}

/** Where Milo places each sign (forehead, chin, chest, neutral) and how his head moves. */
export const SIGN_STAGE: Record<SignId, SignStage> = {
  hello: { dx: 8, dy: -6, head: 'tilt' },
  goodbye: { dx: 0, dy: -2, head: 'tilt' },
  nice: { dx: -2, dy: 2, head: 'tilt' },
  thankyou: { dx: 10, dy: 4, head: 'tilt' },
  please: { dx: 10, dy: 10, head: 'sway' },
  sorry: { dx: 10, dy: 10, head: 'sway' },
  yes: { dx: 2, dy: 0, head: 'nod' },
  no: { dx: 4, dy: -2, head: 'shake' },
  dontunderstand: { dx: 10, dy: -6, head: 'shake' },
  help: { dx: 2, dy: 4, head: 'none' },
  more: { dx: -2, dy: 4, head: 'none' },
  ily: { dx: 0, dy: -2, head: 'tilt' },
}

/** Motion performed by a fingerspelling letter. */
export type LetterMotion = 'gentle' | 'traceJ' | 'traceZ'

/** Returns the motion style for any fingerspelled letter. */
export function getLetterMotion(letter: Letter): LetterMotion {
  const arrow = LETTER_POSES[letter].arrow
  if (arrow === 'j') return 'traceJ'
  if (arrow === 'z') return 'traceZ'
  return 'gentle'
}

/** State of one finger in a fingerspelling pose (index → pinky). */
export type FingerState = 'up' | 'down' | 'half' | 'hook'

/** Position of the thumb in a fingerspelling pose. */
export type ThumbState = 'side' | 'out' | 'across' | 'front' | 'between' | 'under'

export interface HandPose {
  /** Index, middle, ring, pinky. */
  fingers: readonly [FingerState, FingerState, FingerState, FingerState]
  thumb: ThumbState
  /** Fans the fingers apart (V, W). */
  spread?: boolean
  /** Crosses the middle finger over the index (R). */
  crossed?: boolean
  /** Rotates the whole hand, in degrees (G/H sideways, P/Q pointing down). */
  rotate?: number
  /** Draws a motion trace for letters that move (J, Z). */
  arrow?: 'j' | 'z'
}

/**
 * One pose per letter. The poses are the single source of truth for the
 * fingerspelling drawings; ALPHABET descriptions are written to match them.
 */
export const LETTER_POSES: Record<Letter, HandPose> = {
  A: { fingers: ['down', 'down', 'down', 'down'], thumb: 'side' },
  B: { fingers: ['up', 'up', 'up', 'up'], thumb: 'across' },
  C: { fingers: ['half', 'half', 'half', 'half'], thumb: 'front' },
  D: { fingers: ['up', 'half', 'half', 'half'], thumb: 'front' },
  E: { fingers: ['hook', 'hook', 'hook', 'hook'], thumb: 'across' },
  F: { fingers: ['half', 'up', 'up', 'up'], thumb: 'front' },
  G: { fingers: ['up', 'down', 'down', 'down'], thumb: 'out', rotate: -90 },
  H: { fingers: ['up', 'up', 'down', 'down'], thumb: 'out', rotate: -90 },
  I: { fingers: ['down', 'down', 'down', 'up'], thumb: 'across' },
  J: { fingers: ['down', 'down', 'down', 'up'], thumb: 'across', arrow: 'j' },
  K: { fingers: ['up', 'up', 'down', 'down'], thumb: 'between' },
  L: { fingers: ['up', 'down', 'down', 'down'], thumb: 'out' },
  M: { fingers: ['half', 'half', 'half', 'down'], thumb: 'across' },
  N: { fingers: ['half', 'half', 'down', 'down'], thumb: 'across' },
  O: { fingers: ['hook', 'hook', 'hook', 'hook'], thumb: 'front' },
  P: { fingers: ['up', 'up', 'down', 'down'], thumb: 'between', rotate: 180 },
  Q: { fingers: ['up', 'down', 'down', 'down'], thumb: 'out', rotate: 180 },
  R: { fingers: ['up', 'up', 'down', 'down'], thumb: 'across', crossed: true },
  S: { fingers: ['down', 'down', 'down', 'down'], thumb: 'across' },
  T: { fingers: ['down', 'down', 'down', 'down'], thumb: 'under' },
  U: { fingers: ['up', 'up', 'down', 'down'], thumb: 'across' },
  V: { fingers: ['up', 'up', 'down', 'down'], thumb: 'across', spread: true },
  W: { fingers: ['up', 'up', 'up', 'down'], thumb: 'across', spread: true },
  X: { fingers: ['hook', 'down', 'down', 'down'], thumb: 'across' },
  Y: { fingers: ['down', 'down', 'down', 'up'], thumb: 'out' },
  Z: { fingers: ['up', 'down', 'down', 'down'], thumb: 'across', arrow: 'z' },
}
