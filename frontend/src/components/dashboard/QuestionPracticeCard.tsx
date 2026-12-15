import React from 'react'
import Link from 'next/link'
import { ArrowRight, ClipboardCheck, Clock, Target } from 'lucide-react'
import { QuestionPracticeSummary } from '@/types/dashboard'

interface QuestionPracticeCardProps {
  practice: QuestionPracticeSummary
}

export const QuestionPracticeCard: React.FC<QuestionPracticeCardProps> = ({ practice }) => {
  return (
    <div className="flex h-full flex-col justify-between rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-brand-navy">Practice Your Knowledge</h2>
            <p className="mt-0.5 text-[12px] text-brand-muted">
              Test yourself on {practice.currentSubject} · {practice.currentTopic}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-green-bg px-2.5 py-1 text-[10.5px] font-extrabold text-brand-green">
            <Target className="h-3 w-3" />
            {practice.accuracyPercentage}% avg
          </span>
        </div>

        {/* Summary Metrics Row */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-[11px] border border-brand-line bg-[#FAFAFC] px-3 py-2.5">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
              Available
            </span>
            <span className="mt-0.5 block text-[17px] font-extrabold text-brand-navy">
              {practice.availableQuestionsCount}
            </span>
          </div>
          <div className="rounded-[11px] border border-brand-line bg-[#FAFAFC] px-3 py-2.5">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
              Completed
            </span>
            <span className="mt-0.5 block text-[17px] font-extrabold text-brand-navy">
              {practice.completedQuestionsCount}
            </span>
          </div>
          <div className="rounded-[11px] border border-brand-line bg-[#FAFAFC] px-3 py-2.5">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
              Est. Time
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[17px] font-extrabold text-brand-navy">
              {practice.estimatedTimeMinutes}m
            </span>
          </div>
        </div>

        {/* Recent Attempts List (inspired by prototype's .lesson-list) */}
        {practice.recentAttempts && practice.recentAttempts.length > 0 && (
          <div className="mt-4 divide-y divide-[#F0F0F1]">
            {practice.recentAttempts.map((attempt) => (
              <div key={attempt.id} className="flex items-center gap-3 py-3 first:pt-2 last:pb-0">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-brand-gold-tint text-brand-gold-text">
                  <ClipboardCheck className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-bold text-brand-ink">
                    {attempt.subject} · {attempt.topic}
                  </div>
                  <div className="text-[11px] text-brand-muted">
                    {attempt.questionsCount} questions · {attempt.dateLabel}
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-extrabold ${
                    attempt.scorePercentage >= 75
                      ? 'bg-brand-green-bg text-brand-green'
                      : 'bg-[#F2F3F5] text-[#626773]'
                  }`}
                >
                  {attempt.scorePercentage}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-line pt-4">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-brand-muted">
          <Clock className="h-3.5 w-3.5" />
          Quick {practice.estimatedTimeMinutes}-min set ready
        </span>
        <Link
          href="/practice"
          className="inline-flex items-center gap-2 rounded-[9px] bg-brand-navy px-4 py-2.5 text-[12px] font-bold text-white hover:bg-brand-navy-light transition-colors group"
        >
          <span>Practice Questions</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
