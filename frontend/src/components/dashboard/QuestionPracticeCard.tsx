import React from 'react'
import Link from 'next/link'
import { HelpCircle, ArrowRight, Target, Clock } from 'lucide-react'
import { QuestionPracticeSummary } from '@/types/dashboard'

interface QuestionPracticeCardProps {
  practice: QuestionPracticeSummary
}

export const QuestionPracticeCard: React.FC<QuestionPracticeCardProps> = ({ practice }) => {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between h-full space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-brand-navy text-brand-gold flex items-center justify-center shadow-sm">
            <HelpCircle className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-brand-gold" />
            <span>{practice.accuracyPercentage}% Accuracy</span>
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-xl md:text-2xl font-bold text-brand-navy">Practice Your Knowledge</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Test yourself with questions from the topics you&apos;re currently learning in {practice.currentSubject}.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
              Available Questions
            </span>
            <span className="text-lg font-extrabold text-brand-navy">
              {practice.availableQuestionsCount}
            </span>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
              Questions Solved
            </span>
            <span className="text-lg font-extrabold text-brand-navy">
              {practice.completedQuestionsCount}
            </span>
          </div>
        </div>

        <div className="text-xs text-slate-500 flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Estimated time: ~{practice.estimatedTimeMinutes} mins</span>
        </div>
      </div>

      <Link
        href="/practice"
        className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy text-white hover:bg-brand-navy-light px-6 py-3.5 rounded-xl font-bold text-sm transition-colors shadow-sm group"
      >
        <span>Practice Questions</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  )
}
