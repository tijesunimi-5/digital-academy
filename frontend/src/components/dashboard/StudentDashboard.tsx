'use client'

import React, { useEffect, useState } from 'react'
import { StudentDashboardData, DashboardViewState } from '@/types/dashboard'
import { fetchStudentDashboardData } from '@/services/dashboardService'
import { DashboardHeader } from './DashboardHeader'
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
    try {
      if (state === 'loading') {
        // Keep loading state active for manual demo
        return
      }

      const result = await fetchStudentDashboardData(state)
      setData(result)
      setViewState(state)
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to fetch student learning dashboard data.')
      setViewState('error')
    }
  }

  useEffect(() => {
    loadDashboard('success')
  }, [])

  const handleStateToggle = (newState: DashboardViewState) => {
    loadDashboard(newState)
  }

  return (
    <div className="min-h-screen bg-brand-bg pb-20 md:pb-12 text-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-8">
        {/* Interactive State Simulator Bar for Testing Requirements */}
        <StateSwitcherDemo currentState={viewState} onStateChange={handleStateToggle} />

        {/* LOADING STATE */}
        {viewState === 'loading' && <DashboardSkeleton />}

        {/* ERROR STATE */}
        {viewState === 'error' && (
          <ErrorState message={errorMessage} onRetry={() => loadDashboard('success')} />
        )}

        {/* EMPTY STATE */}
        {viewState === 'empty' && data && (
          <div className="space-y-8">
            <DashboardHeader student={data.student} streak={data.streak} />
            <EmptyState
              title="No learning activity recorded yet"
              description="Your streak and course progress will appear here as soon as you watch your first lesson or take a quiz."
              actionLabel="Explore Recommended Courses"
              actionHref="/student/learn"
            />
          </div>
        )}

        {/* SUCCESS / HAPPY PATH STATE */}
        {viewState === 'success' && data && (
          <main className="space-y-8 animate-in fade-in duration-300">
            {/* SECTION 1: WELCOME & LEARNING STREAK */}
            <DashboardHeader student={data.student} streak={data.streak} />

            {/* SECTION 2: SYSTEM PROGRESS */}
            <ProgressOverview progress={data.progress} />

            {/* SECTION 3: TODAY'S LESSON (High Visual Priority) */}
            <TodayLessonCard lesson={data.todayLesson} />

            {/* SECTION 4: RECOMMENDED LESSONS */}
            <RecommendedLessons lessons={data.recommendedLessons} title="Continue Learning" />

            {/* SECTIONS 5 & 6: QUESTION PRACTICE & AREA OF FOCUS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              <QuestionPracticeCard practice={data.practice} />
              <AreaOfFocusCard areaOfFocus={data.areaOfFocus} />
            </div>
          </main>
        )}
      </div>
    </div>
  )
}
