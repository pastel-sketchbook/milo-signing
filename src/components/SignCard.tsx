import { CheckCircle2, Circle, Lightbulb } from 'lucide-react'
import { useState } from 'react'
import type { Sign, SignCategory } from '../data/signs'
import { MiloSigner } from './MiloSigner'

const CATEGORY_STYLES: Record<SignCategory, string> = {
  Greetings: 'bg-teal-50 text-teal-700 ring-teal-100',
  Polite: 'bg-rose-50 text-rose-700 ring-rose-100',
  Responses: 'bg-violet-50 text-violet-700 ring-violet-100',
  Everyday: 'bg-amber-50 text-amber-700 ring-amber-100',
}

interface SignCardProps {
  sign: Sign
  learned: boolean
  animated: boolean
  onToggleLearned: (id: string) => void
  onOpen: (sign: Sign) => void
}

export function SignCard({ sign, learned, animated, onToggleLearned, onOpen }: SignCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group flex flex-col justify-between rounded-[1.75rem] border bg-white/90 p-5 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        learned ? 'border-teal-300 ring-2 ring-teal-100' : 'border-stone-200/70'
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-bold tracking-wider uppercase ring-1 ${CATEGORY_STYLES[sign.category]}`}
          >
            {sign.category}
          </span>
          <button
            type="button"
            onClick={() => onToggleLearned(sign.id)}
            aria-pressed={learned}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
              learned
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-teal-50 hover:text-teal-700'
            }`}
          >
            {learned ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
            {learned ? 'Learned' : 'Mark Learned'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpen(sign)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          aria-label={`Open details for ${sign.word}`}
          className="mb-4 flex h-48 w-full cursor-pointer items-center justify-center rounded-2xl border border-amber-100/80 bg-gradient-to-br from-amber-50 via-orange-50/70 to-amber-50 p-2 transition group-hover:border-amber-200 hover:from-amber-100/80"
        >
          <div className="h-44 w-44 transition-transform duration-200 group-hover:scale-[1.03]">
            <MiloSigner figure={sign.id} animated={animated || hovered} />
          </div>
        </button>

        <h3 className="mb-1 font-display text-xl font-extrabold text-stone-900">{sign.word}</h3>
        <p className="mb-2 text-xs leading-relaxed text-stone-600">
          <strong className="font-bold text-stone-700">Handshape:</strong> {sign.handshape}
        </p>
        <p className="text-sm leading-snug text-stone-700">{sign.movement}</p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
        <span className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-teal-700">
          <Lightbulb className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Tip: {sign.tip}</span>
        </span>
        <button
          type="button"
          onClick={() => onOpen(sign)}
          className="shrink-0 text-xs font-bold text-teal-700 underline underline-offset-2 hover:text-teal-900"
        >
          Details
        </button>
      </div>
    </article>
  )
}
