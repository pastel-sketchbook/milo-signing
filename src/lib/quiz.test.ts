import { describe, expect, it } from 'bun:test'
import { SIGNS } from '../data/signs'
import { buildQuiz, type Rng } from './quiz'

/** Small deterministic PRNG so quiz tests never depend on Math.random. */
function mulberry32(seed: number): Rng {
  let state = seed
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe('buildQuiz', () => {
  it('builds six questions with four unique options each by default', () => {
    const quiz = buildQuiz(SIGNS, 6, 4, mulberry32(1))
    expect(quiz).toHaveLength(6)
    for (const question of quiz) {
      expect(question.options).toHaveLength(4)
      const ids = question.options.map((option) => option.id)
      expect(new Set(ids).size).toBe(4)
      expect(ids).toContain(question.target.id)
    }
  })

  it('uses each target at most once', () => {
    const quiz = buildQuiz(SIGNS, 6, 4, mulberry32(2))
    const targetIds = quiz.map((question) => question.target.id)
    expect(new Set(targetIds).size).toBe(targetIds.length)
  })

  it('is deterministic for a given RNG seed', () => {
    const first = buildQuiz(SIGNS, 6, 4, mulberry32(42))
    const second = buildQuiz(SIGNS, 6, 4, mulberry32(42))
    expect(first.map((q) => q.target.id)).toEqual(second.map((q) => q.target.id))
    expect(first.map((q) => q.options.map((o) => o.id))).toEqual(second.map((q) => q.options.map((o) => o.id)))
  })

  it('varies with the RNG seed', () => {
    const first = buildQuiz(SIGNS, 6, 4, mulberry32(1)).map((q) => q.target.id)
    const second = buildQuiz(SIGNS, 6, 4, mulberry32(2)).map((q) => q.target.id)
    expect(first).not.toEqual(second)
  })

  it('clamps when asked for more than the pool offers', () => {
    const quiz = buildQuiz(SIGNS, 99, 99, mulberry32(3))
    expect(quiz).toHaveLength(SIGNS.length)
    for (const question of quiz) expect(question.options).toHaveLength(SIGNS.length)
  })

  it('handles an empty pool', () => {
    expect(buildQuiz([], 6, 4, mulberry32(4))).toEqual([])
  })
})
