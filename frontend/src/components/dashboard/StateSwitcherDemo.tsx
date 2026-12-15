import React from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { DashboardViewState } from '@/types/dashboard'

interface StateSwitcherDemoProps {
  currentState: DashboardViewState
  onStateChange: (state: DashboardViewState) => void
}

const STATES: { key: DashboardViewState; label: string }[] = [
  { key: 'success', label: 'Success' },
  { key: 'loading', label: 'Loading' },
  { key: 'empty', label: 'Empty' },
  { key: 'error', label: 'Error' },
]

export const StateSwitcherDemo: React.FC<StateSwitcherDemoProps> = ({
  currentState,
  onStateChange,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-brand-line bg-white px-4 py-2.5 text-[11.5px] shadow-subtle">
      <div className="flex items-center gap-2 text-brand-muted">
        <SlidersHorizontal className="h-3.5 w-3.5 text-brand-gold-dark" />
        <span className="font-semibold text-brand-navy">Preview UI State:</span>
        <span className="hidden sm:inline">Sample student data · test all dashboard states</span>
      </div>

      <div className="flex items-center gap-1.5">
        {STATES.map((st) => {
          const active = currentState === st.key
          return (
            <button
              key={st.key}
              onClick={() => onStateChange(st.key)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                active
                  ? 'bg-brand-navy text-white'
                  : 'border border-brand-line bg-[#FAFAFA] text-brand-muted hover:border-brand-navy/30 hover:text-brand-navy'
              }`}
            >
              {st.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
