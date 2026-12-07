import { Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES, type CategoryFilter, SIGNS, type Sign } from '../data/signs'
import { Milo, MiloNote } from './Milo'
import { SignCard } from './SignCard'
import { SignModal } from './SignModal'

const GOLDEN_RULES = [
  {
    title: 'Clear Beats Fast',
    body: 'Slow, clear handshapes are always easier to understand than rushing.',
  },
  {
    title: 'Use Your Face',
    body: "Smile for greetings, raise eyebrows for yes/no questions—it's part of ASL grammar!",
  },
  {
    title: 'Signing Space',
    body: 'Keep most signs comfortably between your chest and the top of your head.',
  },
  {
    title: 'Dominant Hand',
    body: 'Use the hand you write with as your main active hand—right or left is totally fine.',
  },
  {
    title: "Don't Panic",
    body: 'Forgot a sign? You can always fingerspell a word or point naturally.',
  },
]

interface LearnTabProps {
  learned: ReadonlySet<string>
  onToggleLearned: (id: string) => void
  onSpeech: (text: string) => void
}

export function LearnTab({ learned, onToggleLearned, onSpeech }: LearnTabProps) {
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [animateAll, setAnimateAll] = useState(false)
  const [openSign, setOpenSign] = useState<Sign | null>(null)

  const filtered = category === 'All' ? SIGNS : SIGNS.filter((sign) => sign.category === category)

  const openDetails = (sign: Sign) => {
    setOpenSign(sign)
    onSpeech(`Let's practice "${sign.word}"! ${sign.tip}`)
  }

  return (
    <main className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                category === cat
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'border border-stone-200/80 bg-white/80 text-stone-600 hover:border-stone-300 hover:bg-white hover:text-stone-900'
              }`}
            >
              {cat === 'All' ? `All (${SIGNS.length})` : cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAnimateAll((value) => !value)}
          aria-pressed={animateAll}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3.5 py-1.5 text-xs font-bold text-amber-900 ring-1 ring-amber-200 transition hover:bg-amber-200/80 sm:text-sm"
        >
          {animateAll ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{animateAll ? 'Pause Motions' : 'Animate Motions'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((sign) => (
          <SignCard
            key={sign.id}
            sign={sign}
            learned={learned.has(sign.id)}
            animated={animateAll}
            onToggleLearned={onToggleLearned}
            onOpen={openDetails}
          />
        ))}
      </div>

      <section className="rounded-[2rem] border border-stone-200/70 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-7">
        <h2 className="mb-1 flex items-center gap-3 font-display text-lg font-extrabold text-stone-900 sm:text-xl">
          <Milo size="sm" />
          Milo&apos;s 5 Golden Rules for Complete Beginners
        </h2>
        <p className="mb-4 text-sm text-stone-600">Little habits that make signing click faster.</p>
        <MiloNote className="mb-5">
          Try one rule each day — small, steady practice beats one long session. I&apos;ll be right here with you!
        </MiloNote>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {GOLDEN_RULES.map((rule, index) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-stone-100 bg-gradient-to-br from-stone-50 to-white p-4 transition hover:border-teal-200 hover:shadow-sm"
            >
              <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-sm font-black text-teal-700">
                {index + 1}
              </div>
              <div className="mb-1 font-display text-sm font-extrabold text-teal-900">{rule.title}</div>
              <p className="text-xs leading-relaxed text-stone-600">{rule.body}</p>
            </div>
          ))}
        </div>
      </section>

      {openSign && (
        <SignModal
          sign={openSign}
          learned={learned.has(openSign.id)}
          onToggleLearned={onToggleLearned}
          onClose={() => setOpenSign(null)}
        />
      )}
    </main>
  )
}
