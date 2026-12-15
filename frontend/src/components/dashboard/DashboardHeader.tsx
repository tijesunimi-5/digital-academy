import React from 'react'
import Link from 'next/link'
import { ArrowRight, Flame, Check } from 'lucide-react'
import { StudentProfile, LearningStreak } from '@/types/dashboard'

interface DashboardHeaderProps {
  student: StudentProfile
  streak: LearningStreak
  primaryLessonId?: string
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  student,
  streak,
  primaryLessonId,
}) => {
  const ctaHref = primaryLessonId ? `/learn/${primaryLessonId}` : '/learn'

  return (
    <section className="hero-rings rounded-hero bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#1D3668] p-6 sm:p-7 lg:px-8 lg:py-7 text-white shadow-card border border-brand-navy-light/30">
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Welcome Identity & Primary Action */}
        <div className="max-w-[580px] space-y-2.5">
          <div className="text-[10px] font-extrabold uppercase tracking-[1.7px] text-brand-gold">
            {student.gradeOrCohort || 'YOUR LEARNING JOURNEY'}
          </div>

          <h2 className="text-[22px] sm:text-[26px] lg:text-[28px] font-extrabold leading-[1.15] tracking-tight text-white">
            Welcome back, {student.firstName}.
          </h2>

          <p className="text-[13px] sm:text-[13.5px] leading-relaxed text-slate-300 max-w-[520px]">
            Small consistent steps today build mastery tomorrow. Continue today&apos;s lesson or sharpen your skills with targeted practice.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-[9px] bg-brand-gold px-4 py-2.5 text-[12.5px] font-extrabold text-brand-navy hover:brightness-95 transition-all shadow-gold-glow"
            >
              <span>{primaryLessonId ? "Continue Today's Lesson" : 'Explore Courses'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-[9px] border border-white/20 bg-white/[0.08] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-white/[0.14] transition-colors"
            >
              Practice Questions
            </Link>
          </div>
        </div>

        {/* Right: Learning Streak Widget */}
        <div className="w-full lg:w-auto lg:min-w-[245px] rounded-[15px] border border-white/15 bg-white/[0.08] backdrop-blur-md p-4 sm:p-5">
          <div className="flex items-center gap-3.5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-gradient-to-br from-brand-gold-soft to-[#B68B11] text-brand-navy shadow-gold-glow">
              <Flame className="h-6 w-6 fill-brand-navy text-brand-navy" />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[26px] font-black leading-none tracking-tight text-white">
                  {streak.count}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold-soft">
                  {streak.count === 1 ? 'Day' : 'Days'}
                </span>
              </div>
              <div className="mt-1 text-[12px] font-semibold text-slate-200">{streak.unit}</div>
            </div>
          </div>

          {streak.weeklyHistory && streak.weeklyHistory.length > 0 && (
            <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-1.5">
              {streak.weeklyHistory.map((item) => (
                <div
                  key={item.day}
                  title={`${item.day}: ${item.active ? 'Qualifying activity completed' : 'No activity yet'}`}
                  className="flex flex-col items-center gap-1"
                >
                  <div
                    className={`grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold ${
                      item.active
                        ? 'bg-brand-gold text-brand-navy'
                        : 'bg-white/15 text-slate-400'
                    }`}
                  >
                    {item.active ? <Check className="h-3 w-3 stroke-[3]" /> : item.day.charAt(0)}
                  </div>
                  <span className="text-[9px] font-medium text-slate-300/80">
                    {item.day.slice(0, 1)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
