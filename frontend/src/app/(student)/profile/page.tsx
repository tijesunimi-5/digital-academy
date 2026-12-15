'use client'

import React, { useState } from 'react'
import { Flame, Award } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function StudentProfilePage() {
  const { student, streak, progress } = MOCK_DASHBOARD_DATA
  const [prefs, setPrefs] = useState({
    reminders: true,
    lowData: true,
    weeklySummary: false,
  })
  const [saved, setSaved] = useState(false)

  const toggle = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[22px] font-extrabold tracking-tight text-brand-navy">
          Profile & Preferences
        </h2>
        <p className="mt-1 text-[13px] text-brand-muted">
          Manage your student profile and personalize your learning experience.
        </p>
      </div>

      {/* Student Identity Summary */}
      <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#F6E8B1] text-[22px] font-black text-[#59440A] ring-2 ring-brand-gold/40">
          {student.firstName.charAt(0)}
          {student.lastName.charAt(0)}
        </div>
        <div className="text-center sm:text-left space-y-1.5">
          <h3 className="text-[20px] font-extrabold text-brand-navy">
            {student.firstName} {student.lastName}
          </h3>
          <p className="text-[13px] font-medium text-brand-muted">{student.gradeOrCohort}</p>
          <p className="text-[11.5px] text-brand-muted">Joined {student.joinedDate}</p>
          <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold-tint border border-[#F0DF9B] px-3 py-1 text-[11px] font-bold text-brand-gold-text">
              <Flame className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
              {streak.count} Day Learning Streak
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-bg px-3 py-1 text-[11px] font-bold text-brand-green">
              <Award className="h-3.5 w-3.5" />
              {progress.overallPercentage}% System Progress
            </span>
          </div>
        </div>
      </div>

      {/* 2-Column Settings Grid (inspired by prototype .settings-grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
          <h3 className="text-[16px] font-bold text-brand-navy mb-2">Learning Preferences</h3>
          <div className="divide-y divide-[#F0F0F1]">
            {[
              {
                key: 'reminders' as const,
                title: 'Daily study reminders',
                desc: 'Gentle nudge to keep your learning streak alive',
              },
              {
                key: 'lowData' as const,
                title: 'Low-data video playback',
                desc: 'Prefer 480p stream automatically on mobile networks',
              },
              {
                key: 'weeklySummary' as const,
                title: 'Weekly progress summary',
                desc: 'Receive an email breakdown of completed topics',
              },
            ].map((row) => {
              const on = prefs[row.key]
              return (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-0"
                >
                  <div>
                    <div className="text-[13px] font-bold text-brand-ink">{row.title}</div>
                    <div className="text-[12px] text-brand-muted">{row.desc}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    onClick={() => toggle(row.key)}
                    className={`relative h-[22px] w-[40px] shrink-0 rounded-full transition-colors ${
                      on ? 'bg-brand-gold' : 'bg-[#D5D7DC]'
                    }`}
                  >
                    <span
                      className={`absolute top-[3px] h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                        on ? 'left-[21px]' : 'left-[3px]'
                      }`}
                    />
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        <form
          onSubmit={handleSave}
          className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card space-y-4"
        >
          <h3 className="text-[16px] font-bold text-brand-navy">Account Details</h3>

          <div className="space-y-1.5">
            <label className="block text-[11.5px] font-bold text-brand-navy">Display name</label>
            <input
              type="text"
              defaultValue={`${student.firstName} ${student.lastName}`}
              className="w-full rounded-[9px] border border-brand-line bg-white px-3.5 py-2.5 text-[13px] text-brand-ink focus:border-brand-gold focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11.5px] font-bold text-brand-navy">
              Daily study target
            </label>
            <select
              defaultValue="30"
              className="w-full rounded-[9px] border border-brand-line bg-white px-3.5 py-2.5 text-[13px] text-brand-ink focus:border-brand-gold focus:outline-none"
            >
              <option value="20">20 minutes / day</option>
              <option value="30">30 minutes / day (Recommended)</option>
              <option value="45">45 minutes / day</option>
              <option value="60">60 minutes / day</option>
            </select>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <span className="text-[12px] font-semibold text-brand-green">
              {saved ? 'Preferences saved.' : ''}
            </span>
            <button
              type="submit"
              className="rounded-[9px] bg-brand-gold px-5 py-2.5 text-[12px] font-extrabold text-brand-navy hover:brightness-95 transition-all"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
