import React from 'react'
import Link from 'next/link'
import { TrendingUp, BookOpen, ClipboardCheck, Flame } from 'lucide-react'
import { LearningStreak, SystemProgress, QuestionPracticeSummary } from '@/types/dashboard'

interface StatsStripProps {
  progress: SystemProgress
  streak: LearningStreak
  practice: QuestionPracticeSummary
}

export const StatsStrip: React.FC<StatsStripProps> = ({ progress, streak, practice }) => {
  const videoDim = progress.dimensions.find((d) => d.id === 'video_watching')
  const completedLessons = videoDim?.completedItems ?? 0
  const totalLessons = videoDim?.totalItems ?? 0
  const remainingLessons = Math.max(0, totalLessons - completedLessons)

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {/* Stat 1: System Progress */}
      <Link
        href="/progress"
        className="group rounded-card border border-brand-line bg-white p-4 sm:p-[18px] shadow-subtle hover:border-brand-gold/60 hover:shadow-card-hover transition-all"
      >
        <div className="flex items-center justify-between text-[11.5px] font-medium text-brand-muted">
          <span>System progress</span>
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand-gold-tint text-brand-gold-text">
            <TrendingUp className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-3 text-[24px] sm:text-[26px] font-extrabold tracking-tight text-brand-navy leading-none">
          {progress.overallPercentage}%
        </div>
        <div className="mt-1.5 text-[11px] font-semibold text-brand-green">
          {progress.weeklyTrendText || 'View full breakdown →'}
        </div>
      </Link>

      {/* Stat 2: Lessons Completed */}
      <Link
        href="/learn"
        className="group rounded-card border border-brand-line bg-white p-4 sm:p-[18px] shadow-subtle hover:border-brand-gold/60 hover:shadow-card-hover transition-all"
      >
        <div className="flex items-center justify-between text-[11.5px] font-medium text-brand-muted">
          <span>Lessons watched</span>
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand-gold-tint text-brand-gold-text">
            <BookOpen className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-3 text-[24px] sm:text-[26px] font-extrabold tracking-tight text-brand-navy leading-none">
          {completedLessons}{' '}
          <span className="text-[13px] font-medium text-brand-muted">/ {totalLessons}</span>
        </div>
        <div className="mt-1.5 text-[11px] font-medium text-brand-muted">
          {remainingLessons} lessons remaining
        </div>
      </Link>

      {/* Stat 3: Practice Accuracy */}
      <Link
        href="/practice"
        className="group rounded-card border border-brand-line bg-white p-4 sm:p-[18px] shadow-subtle hover:border-brand-gold/60 hover:shadow-card-hover transition-all"
      >
        <div className="flex items-center justify-between text-[11.5px] font-medium text-brand-muted">
          <span>Practice accuracy</span>
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand-gold-tint text-brand-gold-text">
            <ClipboardCheck className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-3 text-[24px] sm:text-[26px] font-extrabold tracking-tight text-brand-navy leading-none">
          {practice.accuracyPercentage}%
        </div>
        <div className="mt-1.5 text-[11px] font-semibold text-brand-green">
          {practice.accuracyTrendText || `${practice.completedQuestionsCount} solved`}
        </div>
      </Link>

      {/* Stat 4: Learning Streak */}
      <div className="rounded-card border border-brand-line bg-white p-4 sm:p-[18px] shadow-subtle">
        <div className="flex items-center justify-between text-[11.5px] font-medium text-brand-muted">
          <span>Learning streak</span>
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand-gold-tint text-brand-gold-text">
            <Flame className="h-4 w-4 fill-brand-gold text-brand-gold" />
          </span>
        </div>
        <div className="mt-3 text-[24px] sm:text-[26px] font-extrabold tracking-tight text-brand-navy leading-none">
          {streak.count} <span className="text-[14px] font-bold text-brand-navy/80">days</span>
        </div>
        <div className="mt-1.5 text-[11px] font-semibold text-brand-gold-dark">
          {streak.isCompletedToday ? 'Completed today · Keep going!' : 'Complete a lesson today'}
        </div>
      </div>
    </section>
  )
}
