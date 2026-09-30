'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowLeft, Video, BookOpen, Layers, HelpCircle, CheckCircle2 } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function StudentProgressPage() {
  const { progress } = MOCK_DASHBOARD_DATA

  const detailedMetrics = [
    {
      id: 'video_watching',
      title: 'Video Watching',
      description: 'Hours watched across all subscribed subjects',
      icon: Video,
      color: 'bg-blue-500',
      percentage: 78,
      completed: 42,
      total: 54,
      unit: 'lessons completed',
      breakdown: [
        { subject: 'Physics', progress: 85 },
        { subject: 'Mathematics', progress: 70 },
        { subject: 'Chemistry', progress: 65 },
        { subject: 'Biology', progress: 90 },
      ],
    },
    {
      id: 'course_outline',
      title: 'Course Outline',
      description: 'Progress through core syllabus modules',
      icon: BookOpen,
      color: 'bg-amber-500',
      percentage: 60,
      completed: 6,
      total: 10,
      unit: 'curriculum modules',
      breakdown: [
        { subject: 'Physics - Kinematics', progress: 100 },
        { subject: 'Physics - Dynamics', progress: 60 },
        { subject: 'Math - Calculus', progress: 50 },
        { subject: 'Chemistry - Stoichiometry', progress: 75 },
      ],
    },
    {
      id: 'topic_outline',
      title: 'Topic Outline Mastery',
      description: 'Granular topic comprehension based on quiz outcomes',
      icon: Layers,
      color: 'bg-emerald-500',
      percentage: 58,
      completed: 28,
      total: 48,
      unit: 'topics mastered',
      breakdown: [
        { subject: 'Projectile Motion', progress: 92 },
        { subject: 'Newton Laws', progress: 88 },
        { subject: 'Derivatives & Limits', progress: 60 },
        { subject: 'Molar Calculations', progress: 70 },
      ],
    },
    {
      id: 'questions_practice',
      title: 'Question Practice',
      description: 'Multiple choice & structured practice question accuracy',
      icon: HelpCircle,
      color: 'bg-purple-500',
      percentage: 65,
      completed: 340,
      total: 520,
      unit: 'questions attempted',
      breakdown: [
        { subject: 'Physics Practice', progress: 84 },
        { subject: 'Math Practice', progress: 78 },
        { subject: 'Chemistry Practice', progress: 62 },
      ],
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back to Dashboard Link */}
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-navy transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Page Header */}
      <div className="bg-brand-navy text-white rounded-3xl p-6 md:p-8 shadow-card border border-brand-navy-light flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
            Comprehensive Analytics
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold">Learning Progress Breakdown</h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            Track your performance across video lectures, syllabus modules, topic mastery, and question practice.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center font-black text-2xl shadow-gold-glow">
            {progress.overallPercentage}%
          </div>
          <div>
            <span className="text-xs text-slate-300 uppercase tracking-wider block font-semibold">
              Overall System
            </span>
            <span className="text-base font-bold text-white">Curriculum Completion</span>
          </div>
        </div>
      </div>

      {/* Progress Metric Dimensions Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {detailedMetrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div
              key={metric.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${metric.color} text-white flex items-center justify-center shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-brand-navy">{metric.title}</h3>
                      <p className="text-xs text-slate-500">{metric.description}</p>
                    </div>
                  </div>
                  <span className="text-xl font-extrabold text-brand-navy">{metric.percentage}%</span>
                </div>

                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-brand-navy h-full rounded-full transition-all duration-700"
                    style={{ width: `${metric.percentage}%` }}
                  />
                </div>

                <div className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>{metric.completed} of {metric.total} {metric.unit}</span>
                  <span className="text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active Track
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                <span className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                  Subject Breakdown
                </span>
                <div className="space-y-2">
                  {metric.breakdown.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span>{item.subject}</span>
                        <span>{item.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-brand-gold h-full rounded-full"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
