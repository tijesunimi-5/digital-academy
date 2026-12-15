import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SystemProgress } from '@/types/dashboard'

interface ProgressOverviewProps {
  progress: SystemProgress
}

export const ProgressOverview: React.FC<ProgressOverviewProps> = ({ progress }) => {
  const percentage = Math.min(100, Math.max(0, progress.overallPercentage))

  return (
    <div className="flex h-full flex-col justify-between rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-card">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-brand-navy">Your Progress</h2>
            <p className="mt-0.5 text-[12px] text-brand-muted">Overall curriculum completion</p>
          </div>
          <span className="rounded-full bg-brand-gold-pill px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-gold-text">
            {progress.headline}
          </span>
        </div>

        {/* Conic Gradient Circular Progress Ring (inspired by prototype) */}
        <div className="my-5 flex items-center gap-5">
          <Link
            href="/progress"
            className="group relative grid h-[104px] w-[104px] shrink-0 place-items-center rounded-full transition-transform hover:scale-[1.03]"
            style={{
              background: `conic-gradient(#D4AF37 0 ${percentage}%, #ECEEF1 ${percentage}% 100%)`,
            }}
            aria-label={`Overall progress ${percentage}%, click to view details`}
          >
            <div className="grid h-[78px] w-[78px] place-items-center rounded-full bg-white shadow-inner">
              <div className="text-center">
                <span className="block text-[21px] font-black tracking-tight text-brand-navy leading-none">
                  {percentage}%
                </span>
                <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-wider text-brand-muted">
                  Done
                </span>
              </div>
            </div>
          </Link>

          <div className="min-w-0 space-y-1.5">
            <strong className="block text-[13.5px] font-bold text-brand-navy">
              {percentage >= 60 ? "You're making steady progress" : 'Build your daily rhythm'}
            </strong>
            <p className="text-[12px] leading-relaxed text-brand-muted">
              {progress.supportingText}
            </p>
          </div>
        </div>

        {/* Dimension Bars */}
        {progress.dimensions && progress.dimensions.length > 0 && (
          <div className="space-y-3 border-t border-brand-line pt-4">
            {progress.dimensions.slice(0, 4).map((dim) => (
              <div key={dim.id}>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-brand-ink">{dim.title}</span>
                  <span className="font-bold text-brand-navy">
                    {dim.percentage}%{' '}
                    <span className="text-[10.5px] font-normal text-brand-muted">
                      ({dim.completedItems}/{dim.totalItems})
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-[6px] w-full overflow-hidden rounded-full bg-[#ECEEF1]">
                  <div
                    className="h-full rounded-full bg-brand-gold transition-all duration-700"
                    style={{ width: `${dim.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Route to /progress */}
      <div className="mt-5 pt-4 border-t border-brand-line">
        <Link
          href="/progress"
          className="inline-flex w-full items-center justify-center gap-2 rounded-[9px] border border-brand-line bg-white px-4 py-2.5 text-[12px] font-bold text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white transition-all group"
        >
          <span>View Detailed Progress</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
