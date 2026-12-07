import { ArrowRight, PartyPopper, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { SIGNS, type Sign } from '../data/signs'
import { celebrate } from '../lib/celebrate'
import { buildQuiz, type QuizQuestion } from '../lib/quiz'
import { Milo } from './Milo'
import { MiloSigner } from './MiloSigner'

interface QuizTabProps {
  onSpeech: (text: string) => void
}

interface AnswerState {
  chosenId: string
  correct: boolean
}

export function QuizTab({ onSpeech }: QuizTabProps) {
  const [questions, setQuestions] = useState<QuizQuestion<Sign>[]>(() => buildQuiz(SIGNS))
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answer, setAnswer] = useState<AnswerState | null>(null)
  const [finished, setFinished] = useState(false)

  const question = questions[questionIndex]

  const restart = () => {
    setQuestions(buildQuiz(SIGNS))
    setQuestionIndex(0)
    setScore(0)
    setAnswer(null)
    setFinished(false)
    onSpeech('Fresh quiz! Read the clue, watch the motion, and pick the matching ASL sign.')
  }

  const choose = (option: Sign) => {
    if (answer || !question) return
    const correct = option.id === question.target.id
    setScore((current) => (correct ? current + 1 : current))
    setAnswer({ chosenId: option.id, correct })
    if (correct) onSpeech(`Spot on! You recognized "${question.target.word}"!`)
    else onSpeech(`Good try! Keep practicing "${question.target.word}"—you've got this!`)
  }

  const next = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1)
      setAnswer(null)
    } else {
      setFinished(true)
      onSpeech(`Way to go! You finished the quiz with ${score}/${questions.length}!`)
      if (score >= 4) celebrate({ particleCount: 80, spread: 70, y: 0.65 })
    }
  }

  return (
    <section>
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-stone-200/70 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-8">
        {finished ? (
          <div className="animate-rise space-y-4 py-8 text-center">
            <div className="relative mx-auto h-56 w-56">
              <MiloSigner figure="ily" animated mood="cheer" />
              <span className="absolute top-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-teal-600 text-white shadow">
                <PartyPopper className="h-4 w-4" />
              </span>
            </div>
            <h2 className="font-display text-3xl font-black text-stone-900">Quiz Complete!</h2>
            <p className="mx-auto max-w-md text-base text-stone-600">
              You scored <strong className="text-teal-700">{score}</strong> out of {questions.length} — I&apos;m proud
              of you!
            </p>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-16px_rgba(13,148,136,0.9)] transition hover:from-teal-700 hover:to-teal-600"
            >
              <RotateCcw className="h-4 w-4" />
              Play New Quiz
            </button>
          </div>
        ) : (
          question && (
            <>
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold tracking-wider text-teal-700 uppercase ring-1 ring-teal-100">
                  Question {questionIndex + 1} of {questions.length}
                </span>
                <span className="text-sm font-bold text-stone-700">Score: {score}</span>
              </div>

              <div className="mb-5 flex flex-col items-center gap-4 rounded-2xl border border-stone-200/80 bg-gradient-to-br from-stone-50 to-white p-5 sm:flex-row sm:p-6">
                <div className="h-40 w-40 shrink-0">
                  <MiloSigner figure={question.target.id} animated />
                </div>
                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-teal-700 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                    Milo&apos;s clue
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed font-medium text-stone-600">
                    {question.target.movement}
                  </p>
                </div>
              </div>

              <h2 className="mb-4 text-center font-display text-xl font-extrabold text-stone-900">
                Which ASL sign does this show?
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {question.options.map((option) => {
                  const isTarget = option.id === question.target.id
                  const isChosen = answer?.chosenId === option.id
                  const stateClass = !answer
                    ? 'border-stone-200 bg-white text-stone-800 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50'
                    : isTarget
                      ? 'border-teal-600 bg-teal-600 text-white shadow-sm'
                      : isChosen
                        ? 'border-rose-300 bg-rose-100 text-rose-900'
                        : 'border-stone-200 bg-white text-stone-400'
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => choose(option)}
                      disabled={answer !== null}
                      className={`w-full rounded-2xl border px-4 py-3.5 text-left font-bold transition ${stateClass}`}
                    >
                      {option.word}
                    </button>
                  )
                })}
              </div>

              {answer && (
                <div
                  className={`mt-5 flex items-start gap-2.5 rounded-2xl p-4 text-sm font-medium ${
                    answer.correct ? 'bg-teal-50 text-teal-900' : 'bg-rose-50 text-rose-900'
                  }`}
                >
                  <Milo size="xs" mood={answer.correct ? 'cheer' : 'oops'} className="mt-0.5" />
                  <p>
                    {answer.correct
                      ? `Nice job! That's "${question.target.word}". ${question.target.tip}`
                      : `Close! That sign is "${question.target.word}" (${question.target.handshape}).`}
                  </p>
                </div>
              )}

              <div className="mt-5 flex justify-end">
                {answer && (
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 px-5 py-2.5 text-sm font-bold text-white transition hover:from-teal-700 hover:to-teal-600"
                  >
                    <span>{questionIndex === questions.length - 1 ? 'See Results' : 'Next Question'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          )
        )}
      </div>
    </section>
  )
}
