'use client'

import React, { useState } from 'react'
import { CheckCircle2, ClipboardCheck, RotateCcw, Target, AlertCircle } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

interface QuickQuestion {
  q: string
  options: string[]
  answerIndex: number
  explanation: string
}

const SAMPLE_QUESTIONS: QuickQuestion[] = [
  {
    q: 'In ideal projectile motion (ignoring air resistance), what happens to the horizontal component of velocity?',
    options: [
      'It increases linearly with time',
      'It remains constant throughout the flight',
      'It drops to zero at maximum height',
      'It reverses direction after the peak',
    ],
    answerIndex: 1,
    explanation:
      'Because gravity acts only vertically, there is no horizontal acceleration—so horizontal velocity stays constant.',
  },
  {
    q: 'At the highest point of a projectile trajectory, which statement is true?',
    options: [
      'Both horizontal and vertical velocities are zero',
      'Acceleration is zero',
      'Vertical velocity is zero while acceleration remains g downward',
      'Kinetic energy is at its maximum',
    ],
    answerIndex: 2,
    explanation:
      'Vertical velocity momentarily becomes 0 m/s at the apex, while gravitational acceleration remains 9.8 m/s² downward.',
  },
  {
    q: 'Which launch angle (on level ground, neglecting air resistance) produces the maximum horizontal range?',
    options: ['30°', '45°', '60°', '90°'],
    answerIndex: 1,
    explanation:
      'Range R = (u² sin 2θ) / g is maximized when sin 2θ = 1, which occurs at θ = 45°.',
  },
]

export default function StudentPracticePage() {
  const { practice } = MOCK_DASHBOARD_DATA
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = SAMPLE_QUESTIONS[idx]
  const progressPct = Math.round(((idx + 1) / SAMPLE_QUESTIONS.length) * 100)

  const handleCheck = () => {
    if (selected === null || checked) return
    setChecked(true)
    setAnswered((a) => a + 1)
    if (selected === current.answerIndex) {
      setCorrect((c) => c + 1)
    }
  }

  const handleNext = () => {
    if (idx < SAMPLE_QUESTIONS.length - 1) {
      setIdx((i) => i + 1)
      setSelected(null)
      setChecked(false)
    } else {
      setFinished(true)
    }
  }

  const handleReset = () => {
    setIdx(0)
    setSelected(null)
    setChecked(false)
    setCorrect(0)
    setAnswered(0)
    setFinished(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[22px] font-extrabold tracking-tight text-brand-navy">
          Question Practice
        </h2>
        <p className="mt-1 text-[13px] text-brand-muted">
          Practise topic questions and learn immediately from clear explanations.
        </p>
      </div>

      {/* 4-Card KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Questions solved</div>
          <div className="mt-2 text-[24px] font-extrabold text-brand-navy">
            {practice.completedQuestionsCount + answered}
          </div>
          <div className="mt-1 text-[11px] text-brand-muted">
            Of {practice.availableQuestionsCount} available
          </div>
        </div>
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Average accuracy</div>
          <div className="mt-2 text-[24px] font-extrabold text-brand-navy">
            {practice.accuracyPercentage}%
          </div>
          <div className="mt-1 text-[11px] font-semibold text-brand-green">
            {practice.accuracyTrendText || 'Steady progress'}
          </div>
        </div>
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Current subject</div>
          <div className="mt-2 text-[20px] font-extrabold text-brand-navy">
            {practice.currentSubject}
          </div>
          <div className="mt-1 text-[11px] text-brand-muted truncate">{practice.currentTopic}</div>
        </div>
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Recommended focus</div>
          <div className="mt-2 text-[20px] font-extrabold text-brand-navy">Mechanics</div>
          <div className="mt-1 text-[11px] font-semibold text-brand-gold-dark">
            Suggested for revision
          </div>
        </div>
      </div>

      {/* Main 2-Column Interactive Practice + Recent Attempts */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-5 items-start">
        {/* Interactive Quick Practice Card (inspired by prototype CBT card) */}
        <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[1.6px] text-brand-gold-dark">
                Quick Practice · {practice.currentSubject}
              </div>
              <h3 className="mt-1 text-[17px] font-bold text-brand-navy">
                {practice.currentTopic}
              </h3>
            </div>
            <span className="rounded-full bg-brand-gold-pill px-3 py-1 text-[10.5px] font-extrabold text-brand-gold-text">
              {finished ? 'Completed' : `Question ${idx + 1} of ${SAMPLE_QUESTIONS.length}`}
            </span>
          </div>

          <div className="my-4 h-[5px] w-full overflow-hidden rounded-full bg-[#ECEEF1]">
            <div
              className="h-full rounded-full bg-brand-gold transition-all duration-300"
              style={{ width: `${finished ? 100 : progressPct}%` }}
            />
          </div>

          {finished ? (
            <div className="space-y-4 py-4">
              <div className="rounded-[12px] bg-brand-green-bg p-4 text-[13px] text-brand-green">
                <strong className="block text-[14px] mb-1">Practice set complete!</strong>
                You answered <strong>{correct}</strong> out of{' '}
                <strong>{SAMPLE_QUESTIONS.length}</strong> questions correctly. Review any missed
                concepts and try another set.
              </div>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-[9px] bg-brand-navy px-4 py-2.5 text-[12px] font-bold text-white hover:bg-brand-navy-light transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Try Set Again</span>
              </button>
            </div>
          ) : (
            <div>
              <p className="text-[12px] text-brand-muted">Choose the best answer.</p>
              <div className="my-3.5 text-[16px] sm:text-[17px] font-bold leading-snug text-brand-navy">
                {current.q}
              </div>

              <div className="space-y-2.5">
                {current.options.map((opt, i) => {
                  const isSelected = selected === i
                  const isCorrectOpt = checked && i === current.answerIndex
                  const isWrongSelected = checked && isSelected && i !== current.answerIndex

                  return (
                    <label
                      key={i}
                      className={`flex cursor-pointer items-center gap-3 rounded-[10px] border p-3 text-[13px] transition-all ${
                        isCorrectOpt
                          ? 'border-brand-green bg-brand-green-bg text-brand-green font-semibold'
                          : isWrongSelected
                          ? 'border-brand-red bg-brand-red-bg text-brand-red font-semibold'
                          : isSelected
                          ? 'border-brand-gold bg-brand-gold-tint/60 text-brand-navy font-semibold'
                          : 'border-brand-line bg-white text-brand-ink hover:border-brand-gold/70 hover:bg-[#FFFDF5]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="practice-option"
                        checked={isSelected}
                        disabled={checked}
                        onChange={() => setSelected(i)}
                        className="accent-[#B68B11]"
                      />
                      <span>{opt}</span>
                    </label>
                  )
                })}
              </div>

              {checked && (
                <div
                  className={`mt-4 flex items-start gap-2.5 rounded-[10px] p-3.5 text-[12.5px] ${
                    selected === current.answerIndex
                      ? 'bg-brand-green-bg text-brand-green'
                      : 'bg-brand-red-bg text-[#A72D35]'
                  }`}
                >
                  {selected === current.answerIndex ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <strong>
                      {selected === current.answerIndex ? 'Correct! ' : 'Not quite. '}
                    </strong>
                    {current.explanation}
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="rounded-[9px] border border-brand-line bg-white px-4 py-2 text-[12px] font-bold text-brand-ink hover:border-brand-navy transition-colors"
                >
                  Restart
                </button>

                {!checked ? (
                  <button
                    onClick={handleCheck}
                    disabled={selected === null}
                    className="rounded-[9px] bg-brand-gold px-5 py-2 text-[12px] font-extrabold text-brand-navy hover:brightness-95 disabled:opacity-45 transition-all"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="rounded-[9px] bg-brand-navy px-5 py-2 text-[12px] font-bold text-white hover:bg-brand-navy-light transition-colors"
                  >
                    {idx < SAMPLE_QUESTIONS.length - 1 ? 'Next Question →' : 'Finish Set'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: Recent Attempts Sidebar */}
        <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[16px] font-bold text-brand-navy">Recent Attempts</h3>
              <p className="text-[12px] text-brand-muted">Quick snapshot of your practice</p>
            </div>
            <Target className="h-5 w-5 text-brand-gold-dark" />
          </div>

          <div className="divide-y divide-[#F0F0F1]">
            {(practice.recentAttempts || []).map((att) => (
              <div key={att.id} className="flex items-center gap-3 py-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-brand-gold-tint text-brand-gold-text">
                  <ClipboardCheck className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-bold text-brand-ink">
                    {att.subject} · {att.topic}
                  </div>
                  <div className="text-[11px] text-brand-muted">
                    {att.questionsCount} questions · {att.dateLabel}
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-extrabold ${
                    att.scorePercentage >= 75
                      ? 'bg-brand-green-bg text-brand-green'
                      : 'bg-[#F2F3F5] text-[#626773]'
                  }`}
                >
                  {att.scorePercentage}%
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-[11px] border border-[#F0DF9B] bg-brand-gold-tint/70 p-3.5 text-[12px]">
            <strong className="block text-brand-navy mb-0.5">Recommended next step</strong>
            <span className="text-brand-gold-text">
              Review missed questions immediately after each practice set to raise retention.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
