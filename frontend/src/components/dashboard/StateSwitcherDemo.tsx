import React from 'react'
import { Sliders, RefreshCw, AlertCircle, CheckCircle, Database } from 'lucide-react'
import { DashboardViewState } from '@/types/dashboard'

interface StateSwitcherDemoProps {
  currentState: DashboardViewState
  onStateChange: (state: DashboardViewState) => void
}

export const StateSwitcherDemo: React.FC<StateSwitcherDemoProps> = ({
  currentState,
  onStateChange,
}) => {
  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-700 max-w-7xl mx-auto my-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
      <div className="flex items-center gap-2">
        <Sliders className="w-4 h-4 text-brand-gold" />
        <span className="font-bold uppercase tracking-wider text-slate-300">
          State Simulator Mode:
        </span>
        <span className="text-slate-400 hidden sm:inline">
          (Test all UI states required in prompt)
        </span>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <button
          onClick={() => onStateChange('success')}
          className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
            currentState === 'success'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <CheckCircle className="w-3.5 h-3.5" />
          <span>Success Path</span>
        </button>

        <button
          onClick={() => onStateChange('loading')}
          className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
            currentState === 'loading'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          <span>Loading State</span>
        </button>

        <button
          onClick={() => onStateChange('empty')}
          className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
            currentState === 'empty'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>Empty State</span>
        </button>

        <button
          onClick={() => onStateChange('error')}
          className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
            currentState === 'error'
              ? 'bg-red-600 text-white shadow-sm'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Error State</span>
        </button>
      </div>
    </div>
  )
}
