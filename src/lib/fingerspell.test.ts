import { describe, expect, it } from 'bun:test'
import { MAX_FINGERSPELL_LENGTH, toLetters } from './fingerspell'

describe('toLetters', () => {
  it('uppercases and keeps only A–Z', () => {
    expect(toLetters('Milo!')).toEqual(['M', 'I', 'L', 'O'])
    expect(toLetters('hello world 123')).toEqual(['H', 'E', 'L', 'L', 'O', 'W', 'O', 'R', 'L', 'D'])
  })

  it('drops accents, emoji and punctuation', () => {
    expect(toLetters('héllo 🦖 #1')).toEqual(['H', 'L', 'L', 'O'])
  })

  it('caps the length', () => {
    expect(toLetters('abcdefghijklmnopqrstuvwxyz')).toHaveLength(MAX_FINGERSPELL_LENGTH)
    expect(toLetters('abc', 2)).toEqual(['A', 'B'])
  })

  it('returns an empty list when nothing is spellable', () => {
    expect(toLetters('')).toEqual([])
    expect(toLetters('123!?')).toEqual([])
  })
})
