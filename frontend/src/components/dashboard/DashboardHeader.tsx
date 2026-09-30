import React from 'react'
import { Flame, Calendar, Award } from 'lucide-react'
import { StudentProfile, LearningStreak } from '@/types/dashboard'

interface DashboardHeaderProps {
  student: StudentProfile
  streak: LearningStreak
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ student, streak }) => {
  const currentDateFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="bg-gradient-to-r from-brand-navy via-brand-navy-dark to-brand-navy rounded-3xl p-6 md:p-8 text-white shadow-card relative overflow-hidden border border-brand-navy-light/30">
      {/* Subtle background glow effect */}
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        {/* Welcome Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-brand-gold">
            <Calendar className="w-3.5 h-3.5" />
            <span>{currentDateFormatted}</span>
          </div>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">
            Welcome back, <span className="text-white underline decoration-brand-gold decoration-2 underline-offset-4">{student.firstName}</span>
          </h1>

          <p className="text-slate-300 text-sm md:text-base max-w-xl">
            {student.gradeOrCohort || 'Digital Academy Student'} • Ready to continue your learning journey today?
          </p>
        </div>

        {/* Learning Streak Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 md:p-5 flex items-center gap-4 hover:bg-white/15 transition-all">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-gold-glow shrink-0">
            <Flame className="w-7 h-7 md:w-8 md:h-8 text-brand-navy fill-brand-navy" />
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl md:text-3xl font-extrabold text-white">{streak.count}</span>
              <span className="text-xs font-medium text-brand-gold uppercase tracking-wider">Days</span>
            </div>
            <p className="text-xs font-semibold text-slate-200">{streak.unit}</p>

            {/* Weekly activity pills */}
            {streak.weeklyHistory && streak.weeklyHistory.length > 0 && (
              <div className="flex items-center gap-1 pt-1.5">
                {streak.weeklyHistory.map((item, idx) => (
                  <div
                    key={idx}
                    title={`${item.day}: ${item.active ? 'Completed activity' : 'No activity'}`}
                    className={`w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center ${
                      item.active
                        ? 'bg-brand-gold text-brand-navy shadow-sm'
                        : 'bg-white/20 text-slate-400'
                    }`}
                  >
                    {item.day.charAt(0)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
