import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SystemProgress } from '@/types/dashboard'

interface ProgressOverviewProps {
  progress: SystemProgress
}

export const ProgressOverview: React.FC<ProgressOverviewProps> = ({ progress }) => {
  const percentage = Math.min(100, Math.max(0, progress.overallPercentage))
  const circumference = 2 * Math.PI * 36
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="36"
                className="stroke-slate-100"
                strokeWidth="7"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="36"
                className="stroke-brand-navy transition-all duration-1000 ease-out"
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl md:text-2xl font-black text-brand-navy leading-none">
                {percentage}%
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
              <h2 className="text-lg md:text-xl font-bold text-brand-navy">{progress.headline}</h2>
            </div>
            <p className="text-slate-600 text-xs md:text-sm font-medium max-w-md">
              {progress.supportingText}
            </p>
          </div>
        </div>

        <Link
          href="/progress"
          className="inline-flex items-center justify-center gap-2 bg-slate-100 text-brand-navy hover:bg-brand-navy hover:text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 group shrink-0"
        >
          <span>View Progress Breakdown</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {progress.dimensions && progress.dimensions.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
          {progress.dimensions.slice(0, 4).map((dim) => (
            <div
              key={dim.id}
              className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-semibold text-slate-700 truncate">{dim.title}</span>
                <span className="font-bold text-brand-navy">{dim.percentage}%</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-brand-gold h-full rounded-full transition-all duration-500"
                  style={{ width: `${dim.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
