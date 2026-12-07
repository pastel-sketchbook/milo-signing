import confetti from 'canvas-confetti'

interface CelebrateOptions {
  particleCount?: number
  spread?: number
  y?: number
}

/** Fires a confetti burst; purely decorative, never lets a failure break a lesson. */
export function celebrate({ particleCount = 70, spread = 60, y = 0.7 }: CelebrateOptions = {}): void {
  try {
    confetti({ particleCount, spread, origin: { y } })
  } catch {
    // No canvas / blocked context: skip the celebration.
  }
}
