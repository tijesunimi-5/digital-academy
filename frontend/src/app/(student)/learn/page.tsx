'use client'

import React, { useState } from 'react'
import { RecommendedLessons } from '@/components/dashboard/RecommendedLessons'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function CoursesCatalogPage() {
  const { todayLesson, recommendedLessons } = MOCK_DASHBOARD_DATA
  const allLessons = [todayLesson, ...recommendedLessons]
  const [filter, setFilter] = useState<string>('ALL')

  const subjects = ['ALL', 'PHYSICS', 'MATHEMATICS', 'CHEMISTRY', 'BIOLOGY']

  const visibleLessons =
    filter === 'ALL'
      ? allLessons
      : allLessons.filter((l) => l.subject.toUpperCase() === filter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-tight text-brand-navy">
            Courses & Lessons
          </h2>
          <p className="mt-1 text-[13px] text-brand-muted">
            Structured video lessons across your active subjects. Pick up right where you left off.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setFilter(sub)}
              className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition-all ${
                filter === sub
                  ? 'bg-brand-navy text-white'
                  : 'border border-brand-line bg-white text-brand-muted hover:border-brand-navy/40 hover:text-brand-navy'
              }`}
            >
              {sub === 'ALL' ? 'All Subjects' : sub.charAt(0) + sub.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <RecommendedLessons
        lessons={visibleLessons}
        title={filter === 'ALL' ? 'All Available Lessons' : `${filter.charAt(0) + filter.slice(1).toLowerCase()} Lessons`}
        subtitle={`${visibleLessons.length} lesson${visibleLessons.length === 1 ? '' : 's'} ready to watch`}
      />
    </div>
  )
}
