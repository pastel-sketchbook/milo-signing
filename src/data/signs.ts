export type SignCategory = 'Greetings' | 'Polite' | 'Responses' | 'Everyday'

/** Shape of one curriculum entry; the concrete list narrows the ids. */
export interface SignData {
  id: string
  word: string
  category: SignCategory
  handshape: string
  movement: string
  tip: string
}

/**
 * The 12-sign beginner curriculum, ported from the design prototype.
 * Adding a sign = adding one entry here (plus a figure mapping in lib/figures.ts).
 */
export const SIGNS = [
  {
    id: 'hello',
    word: 'Hello',
    category: 'Greetings',
    handshape: 'Flat open hand (all 5 fingers extended, together)',
    movement: 'Touch your thumb/index edge near your forehead and sweep outward like a friendly salute.',
    tip: 'Pair it with a warm smile! A small wave also works naturally for casual greetings.',
  },
  {
    id: 'goodbye',
    word: 'Goodbye',
    category: 'Greetings',
    handshape: 'Open flat hand facing forward',
    movement: 'Bend your four fingers down toward your palm and back up in a gentle wave.',
    tip: 'Keep your wrist relaxed and smile as you sign.',
  },
  {
    id: 'nice',
    word: 'Nice to Meet You',
    category: 'Greetings',
    handshape: 'Flat hand + index fingers pointing up',
    movement:
      'Slide one flat palm across the other ("nice"), bring both index fingers together ("meet"), then point to the person ("you").',
    tip: 'ASL drops filler words like "to", so it flows as: NICE + MEET + YOU.',
  },
  {
    id: 'thankyou',
    word: 'Thank You',
    category: 'Polite',
    handshape: 'Flat open hand (fingers together)',
    movement: 'Touch your fingertips to your chin, then move your hand forward and slightly down toward the person.',
    tip: 'Never touch your nose—start right at the chin and smile!',
  },
  {
    id: 'please',
    word: 'Please',
    category: 'Polite',
    handshape: 'Flat open hand (fingers together)',
    movement: 'Place your palm flat on the center of your chest and rub in a gentle circle.',
    tip: 'Keep your face friendly and polite—it softens any request.',
  },
  {
    id: 'sorry',
    word: 'Sorry',
    category: 'Polite',
    handshape: 'Closed fist (thumb wrapped across the front)',
    movement: 'Place your fist on the center of your chest and rub in a gentle circle.',
    tip: 'Notice it uses the same chest circle as "Please", just with a fist and a sincere, apologetic face!',
  },
  {
    id: 'yes',
    word: 'Yes',
    category: 'Responses',
    handshape: 'Closed fist',
    movement: 'Bob your fist up and down at the wrist, just like a nodding head.',
    tip: 'Nod your head slightly along with your hand for natural emphasis.',
  },
  {
    id: 'no',
    word: 'No',
    category: 'Responses',
    handshape: 'Index finger, middle finger, and thumb extended',
    movement: 'Tap your index and middle fingertips down onto your thumb, like a little bird beak closing.',
    tip: 'A gentle head shake pairs naturally with this sign.',
  },
  {
    id: 'dontunderstand',
    word: "I Don't Understand",
    category: 'Responses',
    handshape: 'Index finger',
    movement: 'Flick your index finger upward near your forehead while shaking your head slightly.',
    tip: 'Use a puzzled or questioning facial expression—super helpful when you need someone to slow down!',
  },
  {
    id: 'help',
    word: 'Help',
    category: 'Everyday',
    handshape: 'Thumbs-up fist resting on an open flat palm',
    movement: 'Place your thumbs-up hand on your opposite upward palm and lift both hands up together.',
    tip: 'You can move it slightly toward someone to mean "help you" or toward yourself for "help me".',
  },
  {
    id: 'more',
    word: 'More',
    category: 'Everyday',
    handshape: 'Both hands in pinched, flattened O-shapes',
    movement: 'Tap the pinched fingertips of both hands together twice.',
    tip: 'One of the most useful everyday signs for food, time, or repeating something!',
  },
  {
    id: 'ily',
    word: 'I Love You',
    category: 'Everyday',
    handshape: 'Thumb, index finger, and pinky extended; middle & ring fingers down',
    movement: 'Hold the handshape up warmly toward the person (a single iconic gesture).',
    tip: 'It blends the ASL letters I (pinky), L (thumb + index), and Y (thumb + pinky) into one sign!',
  },
] as const satisfies readonly SignData[]

/** One concrete curriculum entry. */
export type Sign = (typeof SIGNS)[number]

/** Ids of the signs that have a handshape figure. */
export type SignId = Sign['id']

export const CATEGORIES = ['All', 'Greetings', 'Polite', 'Responses', 'Everyday'] as const

export type CategoryFilter = (typeof CATEGORIES)[number]
