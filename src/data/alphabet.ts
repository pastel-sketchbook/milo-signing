export interface AlphabetEntry {
  desc: string
  example: string
}

export const LETTERS = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
] as const

export type Letter = (typeof LETTERS)[number]

/**
 * A–Z fingerspelling reference. Each description matches the pose rendered by
 * LetterHand (see lib/figures.ts), so the picture and the words never disagree.
 */
export const ALPHABET: Record<Letter, AlphabetEntry> = {
  A: { desc: 'Closed fist with your thumb resting along the side.', example: 'Apple' },
  B: { desc: 'Four fingers straight up together; thumb folded across your palm.', example: 'Ball' },
  C: { desc: 'Curve your fingers and thumb toward each other like a big C.', example: 'Cat' },
  D: { desc: 'Index up while your other fingertips meet your thumb in a circle.', example: 'Dog' },
  E: { desc: 'Hook all four fingertips down onto your thumb.', example: 'Egg' },
  F: { desc: 'Index and thumb make a circle; your other three fingers stay up.', example: 'Fish' },
  G: { desc: 'Point your hand sideways with index and thumb extended together.', example: 'Goat' },
  H: { desc: 'Hand sideways with index and middle extended together.', example: 'Hat' },
  I: { desc: 'Fist with your pinky pointing straight up.', example: 'Ice' },
  J: { desc: 'Start with the I handshape, then trace a J in the air with your pinky.', example: 'Juice' },
  K: { desc: 'Index and middle up in a V with your thumb between them.', example: 'Kite' },
  L: { desc: 'Index up and thumb out at a right angle to make an L.', example: 'Lion' },
  M: { desc: 'Fold three fingers down over your thumb.', example: 'Moon' },
  N: { desc: 'Fold two fingers down over your thumb.', example: 'Nest' },
  O: { desc: 'All fingertips curl in to touch your thumb in an O.', example: 'Orange' },
  P: { desc: 'Make a K handshape and point it downward.', example: 'Penguin' },
  Q: { desc: 'Make a G handshape and point it downward.', example: 'Queen' },
  R: { desc: 'Index and middle up with your middle finger crossed over.', example: 'Rabbit' },
  S: { desc: 'Fist with your thumb wrapped across the front.', example: 'Sun' },
  T: { desc: 'Fist with your thumb tucked under your index finger.', example: 'Tree' },
  U: { desc: 'Index and middle pressed together, pointing up.', example: 'Umbrella' },
  V: { desc: 'Index and middle apart in a V.', example: 'Violin' },
  W: { desc: 'Three fingers up and spread like a W.', example: 'Water' },
  X: { desc: 'Fist with your index finger hooked like a claw.', example: 'Xylophone' },
  Y: { desc: 'Thumb and pinky out wide.', example: 'Yellow' },
  Z: { desc: 'Draw a Z in the air with your index finger.', example: 'Zebra' },
}
