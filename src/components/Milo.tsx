import type { ReactNode } from 'react'
import { MiloFace, type MiloMood } from './MiloFace'

const SIZES = {
  '2xs': 'h-6 w-6',
  xs: 'h-8 w-8',
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-20 w-20',
} as const

export type MiloSize = keyof typeof SIZES

interface MiloProps {
  size?: MiloSize
  /** Gently bobs up and down — used for hero and celebration placements. */
  float?: boolean
  mood?: MiloMood
  className?: string
  /** Optional corner sticker, e.g. a sparkle or party icon. */
  badge?: ReactNode
}

/** Milo's round portrait. Decorative: the surrounding copy names him. */
export function Milo({ size = 'sm', float = false, mood = 'happy', className = '', badge }: MiloProps) {
  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <span
        className={`overflow-hidden rounded-full bg-teal-50 shadow-sm ring-2 ring-white ${SIZES[size]} ${
          float ? 'animate-float motion-reduce:animate-none' : ''
        }`}
      >
        <MiloFace mood={mood} />
      </span>
      {badge && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-teal-600 text-white shadow">
          {badge}
        </span>
      )}
    </span>
  )
}

const TONES = {
  teal: 'border-teal-200/80 bg-teal-50/80 text-teal-950',
  amber: 'border-amber-200/80 bg-amber-50/80 text-amber-950',
  stone: 'border-stone-200 bg-stone-50 text-stone-800',
} as const

interface MiloNoteProps {
  children: ReactNode
  tone?: keyof typeof TONES
  mood?: MiloMood
  className?: string
}

/** A short piece of teaching copy delivered by Milo, with his face alongside. */
export function MiloNote({ children, tone = 'teal', mood = 'happy', className = '' }: MiloNoteProps) {
  return (
    <div className={`flex items-start gap-2.5 rounded-2xl border p-3 ${TONES[tone]} ${className}`}>
      <Milo size="xs" mood={mood} className="mt-0.5" />
      <div className="min-w-0 text-sm leading-relaxed">{children}</div>
    </div>
  )
}
