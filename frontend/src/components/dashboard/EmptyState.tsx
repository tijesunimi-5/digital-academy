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
  title = 'No active lessons assigned',
  description = "You don't have any lessons scheduled for today yet. Explore our courses or check back later.",
  actionLabel = 'Explore Courses',
  actionHref = '/learn',
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12 text-center max-w-2xl mx-auto shadow-sm my-8">
      <div className="w-16 h-16 rounded-full bg-brand-navy/5 text-brand-navy flex items-center justify-center mx-auto mb-4 border border-brand-navy/10">
        <BookOpen className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-brand-navy mb-2">{title}</h3>
      <p className="text-slate-600 mb-6 text-sm md:text-base leading-relaxed">{description}</p>
      <Link
        href={actionHref}
        className="inline-flex items-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-brand-navy-light transition-colors shadow-sm"
      >
        {actionLabel}
      </Link>
    </div>
  )
}

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Unable to load your learning dashboard. Please check your network connection.',
  onRetry,
}) => {
  return (
    <div className="bg-red-50 rounded-2xl border border-red-200 p-8 text-center max-w-2xl mx-auto shadow-sm my-8">
      <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4 border border-red-200">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-red-900 mb-2">Something went wrong</h3>
      <p className="text-red-700 mb-6 text-sm leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-red-700 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-red-800 transition-colors shadow-sm"
        >
          <RefreshCw className="w-4 h-4" /> Try Again
        </button>
      )}
    </div>
  )
}
