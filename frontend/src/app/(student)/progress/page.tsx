'use client'

import React from 'react'
import Link from 'next/link'
import { Video, BookOpen, Layers, HelpCircle, FileText, ArrowRight } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  video: Video,
  'book-open': BookOpen,
  layers: Layers,
  'help-circle': HelpCircle,
  'file-text': FileText,
}

const SUBJECT_SCORES = [
  { subject: 'Physics', percentage: 84, note: 'Strong in Kinematics' },
  { subject: 'Biology', percentage: 80, note: 'Consistent lesson completion' },
  { subject: 'Chemistry', percentage: 72, note: 'Complete Stoichiometry quiz' },
  { subject: 'Mathematics', percentage: 64, note: 'Focus on Differential Calculus' },
]

export default function StudentProgressPage() {
  const { progress, practice, streak } = MOCK_DASHBOARD_DATA

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-tight text-brand-navy">
            My Learning Progress
          </h2>
          <p className="mt-1 text-[13px] text-brand-muted">
            Detailed breakdown across video watching, course outlines, topics, and question practice.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="rounded-[9px] border border-brand-line bg-white px-4 py-2 text-[12px] font-bold text-brand-navy hover:border-brand-navy transition-colors"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Overall System Progress</div>
          <div className="mt-2 text-[25px] font-extrabold text-brand-navy">
            {progress.overallPercentage}%
          </div>
          <div className="mt-1 text-[11px] font-semibold text-brand-green">
            {progress.weeklyTrendText}
          </div>
        </div>
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Practice Accuracy</div>
          <div className="mt-2 text-[25px] font-extrabold text-brand-navy">
            {practice.accuracyPercentage}%
          </div>
          <div className="mt-1 text-[11px] font-semibold text-brand-green">
            {practice.completedQuestionsCount} questions solved
          </div>
        </div>
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Active Learning Streak</div>
          <div className="mt-2 text-[25px] font-extrabold text-brand-navy">
            {streak.count} days
          </div>
          <div className="mt-1 text-[11px] font-semibold text-brand-gold-dark">
            Keep momentum alive
          </div>
        </div>
        <div className="rounded-card border border-brand-line bg-white p-4 shadow-subtle">
          <div className="text-[11.5px] font-medium text-brand-muted">Tracked Dimensions</div>
          <div className="mt-2 text-[25px] font-extrabold text-brand-navy">
            {progress.dimensions.length}
          </div>
          <div className="mt-1 text-[11px] text-brand-muted">Extensible metric system</div>
        </div>
      </div>

      {/* Progress Dimensions Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {progress.dimensions.map((dim) => {
          const Icon = ICON_MAP[dim.iconName || 'video'] || Video
          return (
            <div
              key={dim.id}
              className="rounded-card border border-brand-line bg-white p-5 shadow-card flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-[11px] bg-brand-gold-tint text-brand-gold-text">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-brand-navy">{dim.title}</h3>
                    <p className="text-[11.5px] text-brand-muted">
                      {dim.completedItems} / {dim.totalItems} {dim.unit}
                    </p>
                  </div>
                </div>
                <span className="text-[18px] font-extrabold text-brand-navy">
                  {dim.percentage}%
                </span>
              </div>

              <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#ECEEF1]">
                <div
                  className="h-full rounded-full bg-brand-gold"
                  style={{ width: `${dim.percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* 2-Column Subject Performance + Action Plan (inspired by prototype Analytics) */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-5">
        <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
          <h3 className="text-[16px] font-bold text-brand-navy">Subject Performance</h3>
          <p className="mt-0.5 text-[12px] text-brand-muted">
            Combined completion and question accuracy across your subjects.
          </p>

          <div className="mt-5 space-y-4">
            {SUBJECT_SCORES.map((item) => (
              <div key={item.subject}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-bold text-brand-ink">{item.subject}</span>
                  <span className="font-extrabold text-brand-navy">{item.percentage}%</span>
                </div>
                <div className="mt-1.5 h-[6px] w-full overflow-hidden rounded-full bg-[#ECEEF1]">
                  <div
                    className={`h-full rounded-full ${
                      item.percentage >= 70 ? 'bg-brand-gold' : 'bg-brand-navy'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="mt-1 text-[11px] text-brand-muted">{item.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
          <h3 className="text-[16px] font-bold text-brand-navy">Recommended Action Plan</h3>
          <p className="mt-0.5 text-[12px] text-brand-muted">
            Focus your next study sessions where they count most.
          </p>

          <div className="mt-4 divide-y divide-[#F0F0F1]">
            {[
              {
                step: '1',
                title: 'Finish Projectile Motion lesson',
                meta: 'Physics · 45% watched',
                href: '/learn/physics-projectile-motion',
              },
              {
                step: '2',
                title: 'Complete 10 Mechanics questions',
                meta: 'Practice · Build recall accuracy',
                href: '/practice',
              },
              {
                step: '3',
                title: 'Continue Calculus Derivatives',
                meta: 'Mathematics · 22 min lesson',
                href: '/learn/math-calculus-derivatives',
              },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-3 py-3.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-brand-gold-tint text-[13px] font-extrabold text-brand-gold-text">
                  {item.step}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px] font-bold text-brand-ink">{item.title}</div>
                  <div className="text-[11px] text-brand-muted">{item.meta}</div>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-[8px] bg-brand-gold px-3 py-1.5 text-[11px] font-extrabold text-brand-navy hover:brightness-95"
                >
                  <span>Start</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assessment Results Table */}
      <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
        <h3 className="text-[16px] font-bold text-brand-navy mb-4">Recent Practice Assessments</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-brand-line bg-[#FAFAFA] text-[10.5px] uppercase tracking-wider text-brand-muted">
                <th className="px-3 py-3 font-bold">Assessment</th>
                <th className="px-3 py-3 font-bold">Questions</th>
                <th className="px-3 py-3 font-bold">Date</th>
                <th className="px-3 py-3 font-bold">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F1]">
              {(practice.recentAttempts || []).map((row) => (
                <tr key={row.id} className="hover:bg-brand-bg/50">
                  <td className="px-3 py-3.5 font-semibold text-brand-ink">
                    {row.subject}: {row.topic}
                  </td>
                  <td className="px-3 py-3.5 text-brand-muted">{row.questionsCount}</td>
                  <td className="px-3 py-3.5 text-brand-muted">{row.dateLabel}</td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10.5px] font-extrabold ${
                        row.scorePercentage >= 75
                          ? 'bg-brand-green-bg text-brand-green'
                          : 'bg-[#F2F3F5] text-[#626773]'
                      }`}
                    >
                      {row.scorePercentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
