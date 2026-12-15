import React from 'react'
import Link from 'next/link'
import { Compass, ArrowUpRight, Sparkles } from 'lucide-react'
import { AreaOfFocus } from '@/types/dashboard'

interface AreaOfFocusCardProps {
  areaOfFocus: AreaOfFocus
}

export const AreaOfFocusCard: React.FC<AreaOfFocusCardProps> = ({ areaOfFocus }) => {
  const safeRoute = areaOfFocus.actionRoute
    ? areaOfFocus.actionRoute.replace('/student', '')
    : '/practice'

  return (
    <div className="hero-rings flex h-full flex-col justify-between rounded-card border border-brand-navy-light/30 bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#172F5E] p-5 sm:p-6 text-white shadow-card">
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-[11px] bg-gradient-to-br from-brand-gold-soft to-[#B68B11] text-brand-navy shadow-gold-glow">
            <Compass className="h-5 w-5" />
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-gold/35 bg-brand-gold/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-gold-soft">
            <Sparkles className="h-3 w-3" />
            Area of Focus
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-[1.4px] text-brand-gold">
            {areaOfFocus.subject} · {areaOfFocus.topic}
          </div>
          <h2 className="text-[20px] font-extrabold tracking-tight text-white leading-snug">
            {areaOfFocus.title}
          </h2>
          <p className="pt-1 text-[13px] leading-relaxed text-slate-300">
            {areaOfFocus.reasoning}
          </p>
        </div>

        <div className="rounded-[12px] border border-white/10 bg-white/[0.06] px-4 py-3 text-[12px] text-slate-200">
          <span className="font-bold text-brand-gold-soft">Why this matters: </span>
          Reinforcing lessons with active recall within 24 hours dramatically improves retention.
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-white/10">
        <Link
          href={safeRoute}
          className="inline-flex w-full items-center justify-center gap-2 rounded-[9px] bg-brand-gold px-4 py-2.5 text-[12.5px] font-extrabold text-brand-navy hover:brightness-95 transition-all shadow-gold-glow group"
        >
          <span>{areaOfFocus.actionLabel || 'Start Focused Practice'}</span>
          <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
