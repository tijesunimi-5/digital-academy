'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowLeft, Flame, Award } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function StudentProfilePage() {
  const { student, streak, progress } = MOCK_DASHBOARD_DATA

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-navy transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-card flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-24 h-24 rounded-2xl bg-brand-navy text-brand-gold font-extrabold text-2xl flex items-center justify-center border-4 border-white shadow-lg shrink-0">
          {student.firstName.charAt(0)}
          {student.lastName.charAt(0)}
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-brand-navy">
            {student.firstName} {student.lastName}
          </h1>
          <p className="text-sm font-semibold text-slate-500">{student.gradeOrCohort}</p>
          <p className="text-xs text-slate-400">Student Member since {student.joinedDate}</p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
            <span className="bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-brand-gold fill-brand-gold" />
              {streak.count} Day Streak
            </span>
            <span className="bg-blue-50 text-blue-900 border border-blue-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-600" />
              {progress.overallPercentage}% System Progress
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-card space-y-6">
        <h2 className="text-xl font-bold text-brand-navy">Account Settings & Preferences</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-brand-navy">Notification Reminders</h4>
              <p className="text-xs text-slate-500">Receive daily streak notifications</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-brand-navy rounded" />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-brand-navy">Learning Goal Target</h4>
              <p className="text-xs text-slate-500">20 minutes per day recommended</p>
            </div>
            <span className="text-xs font-bold text-brand-navy bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              20 mins/day
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
