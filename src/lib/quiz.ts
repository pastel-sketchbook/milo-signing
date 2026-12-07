export type Rng = () => number

export interface QuizQuestion<T> {
  target: T
  options: T[]
}

/** Fisher–Yates shuffle using the injected RNG (never Math.random directly). */
function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    const current = copy[i] as T
    copy[i] = copy[j] as T
    copy[j] = current
  }
  return copy
}

/**
 * Builds quiz questions: unique targets, each with a unique option set that
 * always contains the target. Randomness is injected so tests are stable.
 */
export function buildQuiz<T extends { id: string }>(
  signs: readonly T[],
  questionCount = 6,
  optionCount = 4,
  rng: Rng = Math.random,
): QuizQuestion<T>[] {
  const targets = shuffle(signs, rng).slice(0, Math.min(questionCount, signs.length))
  return targets.map((target) => {
    const distractors = shuffle(
      signs.filter((sign) => sign.id !== target.id),
      rng,
    ).slice(0, Math.max(0, optionCount - 1))
    return { target, options: shuffle([target, ...distractors], rng) }
  })
}
