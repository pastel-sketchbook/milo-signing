import { LETTERS, type Letter } from '../data/alphabet'

export const MAX_FINGERSPELL_LENGTH = 16

const LETTER_SET: ReadonlySet<string> = new Set(LETTERS)

/**
 * Normalizes free text into the letters A–Z that can be fingerspelled:
 * uppercase, no digits/symbols/spaces, capped at maxLength.
 */
export function toLetters(text: string, maxLength = MAX_FINGERSPELL_LENGTH): Letter[] {
  const clean = text
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, maxLength)
  return [...clean].filter((char): char is Letter => LETTER_SET.has(char))
}
