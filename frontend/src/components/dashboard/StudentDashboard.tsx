'use client'

import React, { useEffect, useState } from 'react'
import { StudentDashboardData, DashboardViewState } from '@/types/dashboard'
import { fetchStudentDashboardData } from '@/services/dashboardService'
import { DashboardHeader } from './DashboardHeader'
import { StatsStrip } from './StatsStrip'
import { ProgressOverview } from './ProgressOverview'
import { TodayLessonCard } from './TodayLessonCard'
import { RecommendedLessons } from './RecommendedLessons'
import { QuestionPracticeCard } from './QuestionPracticeCard'
import { AreaOfFocusCard } from './AreaOfFocusCard'
import { DashboardSkeleton } from './SkeletonLoader'
import { EmptyState, ErrorState } from './EmptyState'
import { StateSwitcherDemo } from './StateSwitcherDemo'

export const StudentDashboard: React.FC = () => {
  const [data, setData] = useState<StudentDashboardData | null>(null)
  const [viewState, setViewState] = useState<DashboardViewState>('loading')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const loadDashboard = async (state: DashboardViewState = 'success') => {
    setViewState('loading')
    if (state === 'loading') {
      return
    }
    try {
      const result = await fetchStudentDashboardData(state)
      setData(result)
      setViewState(state)
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to load your learning progress right now.'
      setErrorMessage(msg)
      setViewState('error')
    }
  }

  useEffect(() => {
    loadDashboard('success')
  }, [])

  return (
    <div className="space-y-6">
      {/* LOADING STATE */}
      {viewState === 'loading' && <DashboardSkeleton />}

      {/* ERROR STATE */}
      {viewState === 'error' && (
        <ErrorState message={errorMessage} onRetry={() => loadDashboard('success')} />
      )}

      {/* EMPTY STATE */}
      {viewState === 'empty' && data && (
        <div className="space-y-5">
          <DashboardHeader student={data.student} streak={data.streak} />
          <EmptyState
            title="No lesson assigned for today"
            description="Your learning streak, system progress, and personalized focus recommendations will appear here once you start your first lesson."
            actionLabel="Explore Available Courses"
            actionHref="/learn"
          />
        </div>
      )}

      {/* SUCCESS STATE */}
      {viewState === 'success' && data && (
        <div className="space-y-6">
          {/* 1. Welcome Banner + Learning Streak */}
          <DashboardHeader
            student={data.student}
            streak={data.streak}
            primaryLessonId={data.todayLesson.id}
          />

          {/* 2. Quick Insight KPI Strip (4 columns desktop, 2 columns mobile) */}
          <StatsStrip
            progress={data.progress}
            streak={data.streak}
            practice={data.practice}
          />

          {/* 3. Today's Lesson (Primary Focus) + Your Progress Overview */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.55fr_1fr] gap-5 items-stretch">
            <TodayLessonCard lesson={data.todayLesson} />
            <ProgressOverview progress={data.progress} />
          </div>

          {/* 4. Continue Learning / Recommended Videos */}
          <RecommendedLessons
            lessons={data.recommendedLessons}
            title="Continue Learning"
            subtitle="Pick up where you left off or explore related subjects."
          />

          {/* 5 & 6. Question Practice + Area of Focus */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-5 items-stretch">
            <QuestionPracticeCard practice={data.practice} />
            <AreaOfFocusCard areaOfFocus={data.areaOfFocus} />
          </div>
        </div>
      )}

      {/* Unobtrusive State Simulator Footer for Testing Loading / Empty / Error / Success */}
      <div className="pt-2">
        <StateSwitcherDemo currentState={viewState} onStateChange={loadDashboard} />
      </div>
    </div>
  )
}
