import React from 'react'

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-5 animate-pulse">
      {/* Hero Skeleton */}
      <div className="h-[196px] rounded-hero bg-brand-navy/10 border border-brand-line p-7 flex flex-col lg:flex-row justify-between gap-6">
        <div className="space-y-3 w-full max-w-md">
          <div className="h-3 w-36 rounded bg-slate-200" />
          <div className="h-7 w-64 rounded bg-slate-300" />
          <div className="h-4 w-80 rounded bg-slate-200" />
          <div className="h-9 w-40 rounded-[9px] bg-slate-300 mt-4" />
        </div>
        <div className="h-[118px] w-full lg:w-[245px] rounded-[15px] bg-slate-200/80" />
      </div>

      {/* 4-Card KPI Strip Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-[112px] rounded-card border border-brand-line bg-white p-4 space-y-3"
          >
            <div className="flex justify-between">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-8 w-8 rounded-[10px] bg-slate-200" />
            </div>
            <div className="h-6 w-20 rounded bg-slate-300" />
            <div className="h-3 w-28 rounded bg-slate-200" />
          </div>
        ))}
      </div>

      {/* Asymmetric Today Lesson + Progress Ring Skeleton */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.55fr_1fr] gap-4">
        <div className="h-[460px] rounded-card border border-brand-line bg-white overflow-hidden">
          <div className="h-[220px] bg-slate-200" />
          <div className="p-6 space-y-3">
            <div className="h-3 w-40 rounded bg-slate-200" />
            <div className="h-6 w-3/4 rounded bg-slate-300" />
            <div className="h-12 w-full rounded bg-slate-100" />
            <div className="h-9 w-36 rounded-[9px] bg-slate-300" />
          </div>
        </div>
        <div className="h-[460px] rounded-card border border-brand-line bg-white p-6 space-y-5">
          <div className="h-5 w-32 rounded bg-slate-300" />
          <div className="flex items-center gap-4">
            <div className="h-[100px] w-[100px] rounded-full bg-slate-200 shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-36 rounded bg-slate-300" />
              <div className="h-10 w-full rounded bg-slate-200" />
            </div>
          </div>
          <div className="space-y-3 pt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-5 w-full rounded bg-slate-100" />
            ))}
          </div>
        </div>
      </div>

      {/* 3-Card Recommended Lessons Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-[270px] rounded-card border border-brand-line bg-white overflow-hidden"
          >
            <div className="h-[112px] bg-slate-200" />
            <div className="p-4 space-y-3">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-5 w-4/5 rounded bg-slate-300" />
              <div className="h-2 w-full rounded bg-slate-200 mt-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
