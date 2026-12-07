import { useState } from 'react'
import { LearnTab } from './components/LearnTab'
import { MiloHeader, type TabId } from './components/MiloHeader'
import { QuizTab } from './components/QuizTab'
import { SpellTab } from './components/SpellTab'
import { SIGNS } from './data/signs'
import { celebrate } from './lib/celebrate'
import { loadLearned, saveLearned } from './lib/storage'

const WELCOME =
  "Hi! I'm Milo. Never signed before? You're in the right place—tap any card below to see the handshape and movement!"

const TAB_SPEECH: Record<TabId, string> = {
  learn: "Tap any sign card to see its step-by-step guide, and mark the ones you've practiced!",
  spell: 'Type your name below and hit Play Sequence to learn how to fingerspell it!',
  quiz: 'Quiz time! Read the clue, watch the motion, and pick the matching ASL sign.',
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('learn')
  const [learned, setLearned] = useState<Set<string>>(() => loadLearned())
  const [speech, setSpeech] = useState(WELCOME)

  const changeTab = (tab: TabId) => {
    setActiveTab(tab)
    setSpeech(TAB_SPEECH[tab])
  }

  const toggleLearned = (id: string) => {
    const sign = SIGNS.find((entry) => entry.id === id)
    const wasLearned = learned.has(id)
    const next = new Set(learned)
    if (wasLearned) next.delete(id)
    else next.add(id)
    setLearned(next)
    saveLearned(next)
    if (!wasLearned && sign) {
      setSpeech(`Awesome! You learned "${sign.word}" (${next.size}/${SIGNS.length} complete)!`)
      if (next.size === SIGNS.length) celebrate()
    }
  }

  return (
    <div className="min-h-screen antialiased selection:bg-teal-200 selection:text-teal-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <MiloHeader
          activeTab={activeTab}
          learnedCount={learned.size}
          totalSigns={SIGNS.length}
          speech={speech}
          onTabChange={changeTab}
        />

        {activeTab === 'learn' && <LearnTab learned={learned} onToggleLearned={toggleLearned} onSpeech={setSpeech} />}
        {activeTab === 'spell' && <SpellTab />}
        {activeTab === 'quiz' && <QuizTab onSpeech={setSpeech} />}

        <footer className="mt-10 text-center text-xs text-stone-600">
          Made with <span className="text-rose-400">♥</span> for beginner signers · Learn at your own pace with Milo
        </footer>
      </div>
    </div>
  )
}
