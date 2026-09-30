'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { RecommendedLessons } from '@/components/dashboard/RecommendedLessons'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function CoursesCatalogPage() {
  const { todayLesson, recommendedLessons } = MOCK_DASHBOARD_DATA
  const allLessons = [todayLesson, ...recommendedLessons]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-navy transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <div className="bg-brand-navy text-white rounded-3xl p-6 md:p-8 shadow-card border border-brand-navy-light space-y-2">
        <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
          Curriculum Catalog
        </span>
        <h1 className="text-2xl md:text-3xl font-extrabold">All Courses & Lessons</h1>
        <p className="text-slate-300 text-sm max-w-xl">
          Browse interactive video lessons across Physics, Mathematics, Chemistry, and Biology.
        </p>
      </div>

      <RecommendedLessons lessons={allLessons} title="Available Video Lessons" />
    </div>
  )
}
