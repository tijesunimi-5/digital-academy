import React from 'react'
import { BookOpen, AlertCircle, RefreshCw } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No lesson assigned for today',
  description = "You don't have any lessons scheduled yet. Explore available courses to begin your learning streak.",
  actionLabel = 'Explore Courses',
  actionHref = '/learn',
}) => {
  return (
    <div className="mx-auto my-6 max-w-xl rounded-card border border-dashed border-[#D8D9DD] bg-white p-8 sm:p-10 text-center shadow-subtle">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-[14px] bg-brand-gold-tint text-brand-gold-text">
        <BookOpen className="h-7 w-7" />
      </div>
      <h3 className="text-[18px] font-bold text-brand-navy">{title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-brand-muted">{description}</p>
      <div className="mt-6">
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 rounded-[9px] bg-brand-navy px-5 py-2.5 text-[12.5px] font-bold text-white hover:bg-brand-navy-light transition-colors"
        >
          {actionLabel}
        </Link>
      </div>
    </div>
  )
}

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Unable to load your learning progress. Please try again.',
  onRetry,
}) => {
  return (
    <div className="mx-auto my-6 max-w-xl rounded-card border border-[#F5C7CA] bg-brand-red-bg p-8 text-center shadow-subtle">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-[14px] bg-white text-brand-red border border-[#F5C7CA]">
        <AlertCircle className="h-7 w-7" />
      </div>
      <h3 className="text-[18px] font-bold text-[#8E232A]">Unable to load dashboard</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-[#A72D35]">{message}</p>
      {onRetry && (
        <div className="mt-6">
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-[9px] bg-brand-red px-5 py-2.5 text-[12.5px] font-bold text-white hover:brightness-95 transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}
    </div>
  )
}
