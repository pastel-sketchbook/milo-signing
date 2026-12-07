import { Gauge, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Sign } from '../data/signs'
import { Milo } from './Milo'
import { MiloSigner } from './MiloSigner'

interface SignModalProps {
  sign: Sign
  learned: boolean
  onToggleLearned: (id: string) => void
  onClose: () => void
}

export function SignModal({ sign, learned, onToggleLearned, onClose }: SignModalProps) {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-sm">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-modal-title"
        className="animate-pop relative w-full max-w-md overflow-hidden rounded-[2rem] border border-stone-200/70 bg-white p-6 shadow-2xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-44 w-44 rounded-full bg-teal-100/70 blur-3xl"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-500 transition hover:bg-stone-200 hover:text-stone-800"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="relative rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold tracking-wider text-teal-700 uppercase ring-1 ring-teal-100">
          {sign.category}
        </span>
        <h2 id="sign-modal-title" className="relative mt-2 mb-4 font-display text-3xl font-black text-stone-900">
          {sign.word}
        </h2>

        <div className="relative mb-4 flex h-56 items-center justify-center rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 via-orange-50/60 to-amber-50 p-3">
          <div className="h-52 w-52">
            <MiloSigner figure={sign.id} animated slow={slow} />
          </div>
          <button
            type="button"
            onClick={() => setSlow((value) => !value)}
            aria-pressed={slow}
            className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold transition ${
              slow
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white/90 text-stone-700 ring-1 ring-stone-200/80 hover:bg-white'
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            {slow ? 'Slow Motion' : 'Normal Speed'}
          </button>
        </div>

        <div className="relative space-y-2.5 text-sm text-stone-700">
          <p>
            <strong className="font-bold text-stone-900">1. Handshape:</strong> {sign.handshape}
          </p>
          <p>
            <strong className="font-bold text-stone-900">2. Movement:</strong> {sign.movement}
          </p>
          <div className="rounded-xl border border-teal-200 bg-teal-50/80 p-3 text-teal-950">
            <div className="flex items-center gap-2 font-bold">
              <Milo size="xs" />
              Milo&apos;s Tip
            </div>
            <p className="mt-2 text-sm leading-relaxed">{sign.tip}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleLearned(sign.id)}
          aria-pressed={learned}
          className={`relative mt-5 w-full rounded-2xl py-3 text-sm font-bold transition ${
            learned
              ? 'bg-stone-200 text-stone-800'
              : 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-[0_14px_30px_-16px_rgba(13,148,136,0.9)] hover:from-teal-700 hover:to-teal-600'
          }`}
        >
          {learned ? 'Marked as Learned ✓' : 'Mark as Learned'}
        </button>
      </div>
    </div>
  )
}
