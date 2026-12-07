import { describe, expect, it } from 'bun:test'
import { loadLearned, parseLearned, STORAGE_KEY, type StorageLike, saveLearned } from './storage'

function fakeStorage(initial: string | null = null): StorageLike & { read: () => string | null } {
  let value = initial
  return {
    getItem: (key) => (key === STORAGE_KEY ? value : null),
    setItem: (key, next) => {
      if (key === STORAGE_KEY) value = next
    },
    read: () => value,
  }
}

describe('parseLearned', () => {
  it('returns an empty set for missing or malformed values', () => {
    expect(parseLearned(null)).toEqual(new Set())
    expect(parseLearned('not json')).toEqual(new Set())
    expect(parseLearned('{"hello":true}')).toEqual(new Set())
  })

  it('keeps only string entries', () => {
    expect(parseLearned('["hello", 3, null, "yes"]')).toEqual(new Set(['hello', 'yes']))
  })
})

describe('loadLearned / saveLearned', () => {
  it('round-trips through storage', () => {
    const storage = fakeStorage()
    saveLearned(new Set(['hello', 'ily']), storage)
    expect(loadLearned(storage)).toEqual(new Set(['hello', 'ily']))
  })

  it('reads previously persisted progress', () => {
    expect(loadLearned(fakeStorage('["yes"]'))).toEqual(new Set(['yes']))
  })

  it('never throws when storage is missing or broken', () => {
    expect(loadLearned(undefined)).toEqual(new Set())
    expect(() => saveLearned(new Set(['hello']), undefined)).not.toThrow()

    const broken: StorageLike = {
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {
        throw new Error('blocked')
      },
    }
    expect(loadLearned(broken)).toEqual(new Set())
    expect(() => saveLearned(new Set(['hello']), broken)).not.toThrow()
  })
})
