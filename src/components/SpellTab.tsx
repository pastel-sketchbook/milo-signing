import { BookOpen, ChevronDown, Pause, Play, Sparkles, Type } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ALPHABET, LETTERS } from '../data/alphabet'
import { MAX_FINGERSPELL_LENGTH, toLetters } from '../lib/fingerspell'
import { LetterHand } from './LetterHand'
import { MiloSigner } from './MiloSigner'

const SLOW_INTERVAL_MS = 1600
const NORMAL_INTERVAL_MS = 950

export function SpellTab() {
  const [text, setText] = useState('MILO')
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [slow, setSlow] = useState(true)
  const [showAlphabet, setShowAlphabet] = useState(false)

  const letters = useMemo(() => toLetters(text), [text])
  const safeIndex = letters.length === 0 ? 0 : index % letters.length
  const activeLetter = letters.length === 0 ? null : letters[safeIndex]
  // Repeated letters are allowed, so a letter card's identity is letter + position.
  const letterCards = useMemo(
    () => letters.map((letter, position) => ({ letter, position, key: `${letter}-${position}` })),
    [letters],
  )

  useEffect(() => {
    if (!playing || letters.length === 0) return
    const timer = window.setInterval(
      () => {
        setIndex((current) => (current + 1) % letters.length)
      },
      slow ? SLOW_INTERVAL_MS : NORMAL_INTERVAL_MS,
    )
    return () => window.clearInterval(timer)
  }, [playing, slow, letters])

  return (
    <section className="space-y-5">
      <div className="rounded-[2rem] border border-stone-200/70 bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:p-6">
        <div>
          <label htmlFor="spell-input" className="mb-1.5 block text-sm font-bold text-stone-800">
            Type your name or any word to fingerspell in ASL:
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
            <input
              id="spell-input"
              type="text"
              maxLength={MAX_FINGERSPELL_LENGTH}
              value={text}
              onChange={(event) => {
                setText(event.target.value)
                setIndex(0)
                setPlaying(false)
              }}
              placeholder="Type letters A–Z..."
              className="w-full min-w-0 flex-1 rounded-2xl border border-stone-300/80 bg-stone-50/80 px-4 py-3 text-lg font-bold tracking-[0.15em] text-stone-900 uppercase shadow-inner focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30 focus:outline-none"
            />
            <div className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setPlaying((value) => !value)}
                disabled={letters.length === 0}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-500 px-5 text-sm font-bold text-white shadow-[0_14px_30px_-16px_rgba(13,148,136,0.9)] transition hover:from-teal-700 hover:to-teal-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{playing ? 'Pause' : 'Play Sequence'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSlow((value) => !value)}
                className="inline-flex items-center justify-center rounded-2xl bg-stone-100 px-4 text-sm font-bold text-stone-700 transition hover:bg-stone-200"
              >
                Speed: {slow ? 'Slow' : 'Normal'}
              </button>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-stone-600">Letters A–Z only · up to {MAX_FINGERSPELL_LENGTH} characters</p>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div
            className="flex flex-col rounded-2xl border border-amber-200/90 bg-white p-4 shadow-sm ring-1 ring-amber-100/70 sm:p-5"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-800 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Spotlight
              </span>
              <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600">
                {letters.length > 0 ? `Letter ${safeIndex + 1} of ${letters.length}` : 'No letters yet'}
              </span>
            </div>

            <div className="mt-2 flex flex-1 flex-col items-center justify-center gap-1.5 text-center">
              <div className="h-64 w-64 sm:h-80 sm:w-80">
                {activeLetter ? (
                  <MiloSigner letter={activeLetter} stepKey={safeIndex} animated slow={slow} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-display text-6xl font-black text-stone-300">?</span>
                  </div>
                )}
              </div>

              <span className="text-[0.6875rem] font-bold tracking-[0.18em] text-teal-700 uppercase">
                Milo is signing
              </span>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-3xl font-bold text-stone-900 shadow-sm ring-1 ring-stone-200">
                  {activeLetter ?? '—'}
                </span>
                {activeLetter && (
                  <span className="rounded-full bg-amber-100/80 px-2.5 py-1 text-xs font-bold text-amber-900">
                    as in {ALPHABET[activeLetter].example}
                  </span>
                )}
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-stone-700">
                {activeLetter ? ALPHABET[activeLetter].desc : "Type a name above and I'll show you each letter!"}
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl border border-stone-200/80 bg-stone-50/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-stone-600 uppercase">
                <Type className="h-3.5 w-3.5" />
                Your word
              </span>
              <span className="text-xs font-bold text-stone-600">
                {letters.length > 0 ? `${letters.length} ${letters.length === 1 ? 'letter' : 'letters'}` : 'Empty'}
              </span>
            </div>

            {letters.length > 0 ? (
              <div className="mt-3 flex flex-1 flex-wrap content-start justify-center gap-2">
                {letterCards.map(({ letter, position, key }) => {
                  const active = position === safeIndex
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setPlaying(false)
                        setIndex(position)
                      }}
                      aria-pressed={active}
                      aria-label={`Letter ${letter}`}
                      className={`w-32 rounded-2xl border p-3 text-center transition ${
                        active
                          ? 'border-teal-600 bg-gradient-to-br from-teal-600 to-teal-500 text-white shadow-[0_14px_30px_-18px_rgba(13,148,136,0.9)]'
                          : 'border-stone-200/80 bg-white text-stone-800 hover:-translate-y-0.5 hover:border-teal-300'
                      }`}
                    >
                      <span className="mx-auto mb-2 flex h-24 w-24 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-stone-200/80">
                        <span className="h-20 w-20">
                          <LetterHand letter={letter} animated={active} slow={slow} />
                        </span>
                      </span>
                      <span className="block font-display text-xl font-black">{letter}</span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-1 py-4 text-center">
                <div className="h-32 w-32">
                  <MiloSigner figure="hello" animated />
                </div>
                <p className="text-sm text-stone-600">Your letter cards will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-stone-200/70 bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:p-6">
        <button
          type="button"
          onClick={() => setShowAlphabet((value) => !value)}
          aria-expanded={showAlphabet}
          aria-controls="alphabet-reference"
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
              <BookOpen className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-base font-extrabold text-stone-900">
                Milo&apos;s A–Z alphabet
              </span>
              <span className="block text-xs text-stone-600">26 handshapes, each with a beginner example word.</span>
            </span>
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-stone-600 transition-transform ${showAlphabet ? 'rotate-180' : ''}`}
          />
        </button>

        <div
          id="alphabet-reference"
          className={showAlphabet ? 'mt-4 grid grid-cols-[repeat(auto-fit,minmax(4.5rem,1fr))] gap-2' : 'hidden'}
        >
          {LETTERS.map((letter) => (
            <div
              key={letter}
              title={`${letter}: ${ALPHABET[letter].desc}`}
              className="rounded-xl border border-stone-200/80 bg-stone-50/70 px-1.5 py-2 text-center"
            >
              <div className="mx-auto h-11 w-11">
                <LetterHand letter={letter} animated={showAlphabet && (letter === 'J' || letter === 'Z')} />
              </div>
              <div className="mt-0.5 font-display text-sm font-black text-stone-900">{letter}</div>
              <div className="truncate text-xs font-medium text-stone-600">{ALPHABET[letter].example}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
