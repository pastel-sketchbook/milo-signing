import { describe, expect, it } from 'bun:test'
import { ALPHABET, LETTERS } from '../data/alphabet'
import { SIGNS } from '../data/signs'
import { FIGURE_MOTION, FIGURE_SHAPE, getLetterMotion, LETTER_POSES, SIGN_STAGE } from './figures'

const FINGER_STATES = new Set(['up', 'down', 'half', 'hook'])
const THUMB_STATES = new Set(['side', 'out', 'across', 'front', 'between', 'under'])

describe('figures', () => {
  it('assigns a handshape, motion, and stage cue to every sign', () => {
    for (const sign of SIGNS) {
      expect(FIGURE_SHAPE[sign.id]).toBeDefined()
      expect(FIGURE_MOTION[sign.id]).toBeDefined()
      expect(SIGN_STAGE[sign.id]).toBeDefined()
    }
    expect(FIGURE_MOTION.hello).toBe('salute')
    expect(FIGURE_MOTION.goodbye).toBe('wave')
    expect(FIGURE_MOTION.no).toBe('beakTap')
    expect(FIGURE_MOTION.more).toBe('twoHandTap')
    expect(SIGN_STAGE.yes.head).toBe('nod')
    expect(SIGN_STAGE.no.head).toBe('shake')
  })

  it('defines exactly one pose per letter', () => {
    expect(Object.keys(LETTER_POSES).sort()).toEqual([...LETTERS].sort())

    for (const letter of LETTERS) {
      const pose = LETTER_POSES[letter]
      expect(pose.fingers).toHaveLength(4)
      for (const finger of pose.fingers) expect(FINGER_STATES.has(finger)).toBe(true)
      expect(THUMB_STATES.has(pose.thumb)).toBe(true)
    }
  })

  it('gives every letter a pose-matched description and example word', () => {
    for (const letter of LETTERS) {
      expect(ALPHABET[letter].desc.length).toBeGreaterThan(10)
      expect(ALPHABET[letter].example.length).toBeGreaterThan(2)
      expect(ALPHABET[letter].example.toUpperCase().startsWith(letter)).toBe(true)
    }
  })

  it('draws the distinctive finger patterns that beginners learn first', () => {
    expect(LETTER_POSES.I.fingers).toEqual(['down', 'down', 'down', 'up'])
    expect(LETTER_POSES.D.fingers).toEqual(['up', 'half', 'half', 'half'])
    expect(LETTER_POSES.L.fingers).toEqual(['up', 'down', 'down', 'down'])
    expect(LETTER_POSES.B.fingers).toEqual(['up', 'up', 'up', 'up'])
    expect(LETTER_POSES.Y.thumb).toBe('out')
    expect(LETTER_POSES.K.thumb).toBe('between')
    expect(LETTER_POSES.R.crossed).toBe(true)
  })

  it('keeps the two moving letters as the only ones with a motion trace', () => {
    const moving = LETTERS.filter((letter) => LETTER_POSES[letter].arrow)
    expect(moving).toEqual(['J', 'Z'])
    expect(LETTER_POSES.J.arrow).toBe('j')
    expect(LETTER_POSES.Z.arrow).toBe('z')
    expect(getLetterMotion('J')).toBe('traceJ')
    expect(getLetterMotion('Z')).toBe('traceZ')
    expect(getLetterMotion('A')).toBe('gentle')
  })

  it('rotates the sideways and downward letters', () => {
    expect(LETTER_POSES.G.rotate).toBe(-90)
    expect(LETTER_POSES.H.rotate).toBe(-90)
    expect(LETTER_POSES.P.rotate).toBe(180)
    expect(LETTER_POSES.Q.rotate).toBe(180)
  })
})
