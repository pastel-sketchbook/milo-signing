import { Award, Hand, type LucideIcon, MessageCircleHeart, Sparkles, Type } from 'lucide-react'
import { MiloSigner } from './MiloSigner'

export type TabId = 'learn' | 'spell' | 'quiz'

const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: 'learn', label: 'Learn Signs', icon: Hand },
  { id: 'spell', label: 'Fingerspell Name', icon: Type },
  { id: 'quiz', label: 'Practice Quiz', icon: Sparkles },
]

interface MiloHeaderProps {
  activeTab: TabId
  learnedCount: number
  totalSigns: number
  speech: string
  onTabChange: (tab: TabId) => void
}

export function MiloHeader({ activeTab, learnedCount, totalSigns, speech, onTabChange }: MiloHeaderProps) {
  const progress = totalSigns === 0 ? 0 : Math.round((learnedCount / totalSigns) * 100)

  return (
    <header className="relative mb-7 overflow-hidden rounded-[2rem] border border-stone-200/70 bg-white/80 p-5 shadow-[0_30px_80px_-48px_rgba(13,148,136,0.55)] backdrop-blur-sm sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-teal-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-amber-200/40 blur-3xl"
      />

      <div className="relative">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0 rounded-[1.6rem] border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-teal-50/70 p-1.5 shadow-sm">
              <div className="h-24 w-24 sm:h-32 sm:w-32">
                <MiloSigner figure="hello" animated />
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl font-black tracking-tight text-stone-900 sm:text-3xl">
                  Sign with Milo
                </h1>
                <span className="inline-flex items-center rounded-full bg-amber-100/80 px-2.5 py-0.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                  Complete Beginner
                </span>
              </div>
              <p className="mt-1 text-sm text-stone-600 sm:text-base">
                Learn your first American Sign Language words step by step.
              </p>
            </div>
          </div>

          <div className="min-w-[15rem] rounded-2xl border border-stone-200/80 bg-white/70 px-4 py-3 shadow-sm">
            <div className="mb-1.5 flex items-center justify-between gap-3 text-xs font-bold text-stone-600">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                  <Award className="h-3.5 w-3.5" />
                </span>
                Signs Learned
              </span>
              <span className="flex items-center gap-2 whitespace-nowrap">
                <span className="font-black text-teal-700">
                  {learnedCount} / {totalSigns}
                </span>
                <span className="rounded-full bg-stone-100 px-1.5 py-0.5 text-[0.625rem] font-bold text-stone-600">
                  {progress}%
                </span>
              </span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-stone-200/80 shadow-inner"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalSigns}
              aria-valuenow={learnedCount}
              aria-label="Signs learned"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-teal-200/70 bg-gradient-to-r from-teal-50 via-teal-50/80 to-emerald-50/60 px-4 py-3.5 shadow-sm">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600/10 text-teal-700">
            <MessageCircleHeart className="h-5 w-5" />
          </span>
          <p className="text-sm leading-snug font-medium text-teal-950 sm:text-base" aria-live="polite">
            <span key={speech} className="animate-rise block">
              {speech}
            </span>
          </p>
        </div>

        <nav
          aria-label="Main sections"
          className="mt-6 flex items-center gap-2 overflow-x-auto border-t border-stone-100 pt-5"
        >
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-pressed={activeTab === id}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === id
                  ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-[0_12px_28px_-14px_rgba(13,148,136,0.9)]'
                  : 'bg-stone-100/80 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
