import type { Letter } from '../data/alphabet'
import type { SignId } from '../data/signs'

/** Handshape families drawn by HandSvg for whole-word signs. */
export type HandShape = 'open' | 'fist' | 'ily' | 'index' | 'thumbsUp' | 'beak' | 'twoBeaks'

/** Looping motion animations applied to a sign handshape. */
export type Motion = 'wave' | 'forward' | 'circle' | 'nod' | 'tap' | 'lift' | 'gentle'

/** Which handshape family each sign uses. */
export const FIGURE_SHAPE: Record<SignId, HandShape> = {
  hello: 'open',
  goodbye: 'open',
  nice: 'index',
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
  hello: 'wave',
  goodbye: 'wave',
  nice: 'forward',
  thankyou: 'forward',
  please: 'circle',
  sorry: 'circle',
  yes: 'nod',
  no: 'tap',
  dontunderstand: 'lift',
  help: 'lift',
  more: 'tap',
  ily: 'gentle',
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
