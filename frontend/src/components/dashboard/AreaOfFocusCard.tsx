import React from 'react'
import Link from 'next/link'
import { Compass, ArrowUpRight, Zap } from 'lucide-react'
import { AreaOfFocus } from '@/types/dashboard'

interface AreaOfFocusCardProps {
  areaOfFocus: AreaOfFocus
}

export const AreaOfFocusCard: React.FC<AreaOfFocusCardProps> = ({ areaOfFocus }) => {
  return (
    <div className="bg-gradient-to-br from-brand-navy-dark via-brand-navy to-brand-navy rounded-3xl p-6 md:p-8 text-white shadow-card border border-brand-navy-light/40 relative overflow-hidden flex flex-col justify-between h-full space-y-6">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl pointer-events-none" />

      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-navy flex items-center justify-center shadow-gold-glow">
            <Compass className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold bg-brand-gold/20 text-brand-gold border border-brand-gold/30 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-brand-gold" />
            <span>Recommended Focus</span>
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-gold uppercase tracking-wider">
            {areaOfFocus.subject} • {areaOfFocus.topic}
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-white">{areaOfFocus.title}</h2>
          <p className="text-slate-300 text-sm leading-relaxed pt-1">{areaOfFocus.reasoning}</p>
        </div>
      </div>

      <div className="relative z-10 pt-2">
        <Link
          href={areaOfFocus.actionRoute ? areaOfFocus.actionRoute.replace('/student', '') : '/practice'}
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-navy hover:bg-brand-gold-light px-6 py-3.5 rounded-xl font-extrabold text-sm transition-all shadow-gold-glow group"
        >
          <span>{areaOfFocus.actionLabel || 'Take Focused Action'}</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
