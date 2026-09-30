import React from 'react'

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-8 animate-pulse p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header Skeleton */}
      <div className="bg-brand-navy/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-200">
        <div className="space-y-3 w-full md:w-1/2">
          <div className="h-4 w-24 bg-slate-200 rounded"></div>
          <div className="h-9 w-64 bg-slate-300 rounded-lg"></div>
          <div className="h-4 w-48 bg-slate-200 rounded"></div>
        </div>
        <div className="h-24 w-full md:w-56 bg-slate-200 rounded-xl"></div>
      </div>

      {/* Progress Overview Skeleton */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="w-24 h-24 rounded-full bg-slate-200"></div>
          <div className="space-y-2">
            <div className="h-6 w-36 bg-slate-300 rounded"></div>
            <div className="h-4 w-56 bg-slate-200 rounded"></div>
          </div>
        </div>
        <div className="h-10 w-36 bg-slate-200 rounded-lg w-full md:w-auto"></div>
      </div>

      {/* Today Lesson Skeleton */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 h-64 bg-slate-200 rounded-xl"></div>
        <div className="lg:col-span-5 space-y-4">
          <div className="h-5 w-24 bg-slate-200 rounded"></div>
          <div className="h-8 w-full bg-slate-300 rounded"></div>
          <div className="h-16 w-full bg-slate-200 rounded"></div>
          <div className="space-y-2 pt-4">
            <div className="h-4 w-full bg-slate-200 rounded"></div>
            <div className="h-4 w-4/5 bg-slate-200 rounded"></div>
            <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
          </div>
          <div className="h-12 w-40 bg-slate-300 rounded-lg pt-2"></div>
        </div>
      </div>

      {/* Recommended Lessons Grid Skeleton */}
      <div className="space-y-4">
        <div className="h-6 w-48 bg-slate-200 rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-64 bg-slate-200 rounded-xl"></div>
          <div className="h-64 bg-slate-200 rounded-xl"></div>
          <div className="h-64 bg-slate-200 rounded-xl"></div>
        </div>
      </div>

      {/* Bottom Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-56 bg-slate-200 rounded-xl"></div>
        <div className="h-56 bg-slate-200 rounded-xl"></div>
      </div>
    </div>
  )
}
