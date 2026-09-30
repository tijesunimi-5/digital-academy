'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Play, Filter } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function StudentPracticePage() {
  const { practice } = MOCK_DASHBOARD_DATA
  const [selectedSubject, setSelectedSubject] = useState<string>('All')

  const practiceSets = [
    {
      id: 'quiz-physics-projectile',
      subject: 'Physics',
      topic: 'Projectile Motion & Kinematics',
      questionsCount: 15,
      durationMinutes: 12,
      difficulty: 'Medium',
      completedCount: 12,
      accuracy: 84,
      recommended: true,
    },
    {
      id: 'quiz-math-calculus-1',
      subject: 'Mathematics',
      topic: 'Limits & Derivatives',
      questionsCount: 20,
      durationMinutes: 15,
      difficulty: 'Hard',
      completedCount: 18,
      accuracy: 78,
      recommended: false,
    },
    {
      id: 'quiz-chem-stoich-1',
      subject: 'Chemistry',
      topic: 'Mole Concept & Stoichiometry',
      questionsCount: 12,
      durationMinutes: 10,
      difficulty: 'Easy',
      completedCount: 12,
      accuracy: 90,
      recommended: false,
    },
    {
      id: 'quiz-bio-genetics',
      subject: 'Biology',
      topic: 'Cellular Respiration & ATP',
      questionsCount: 18,
      durationMinutes: 14,
      difficulty: 'Medium',
      completedCount: 0,
      accuracy: 0,
      recommended: false,
    },
  ]

  const subjects = ['All', 'Physics', 'Mathematics', 'Chemistry', 'Biology']

  const filteredSets =
    selectedSubject === 'All'
      ? practiceSets
      : practiceSets.filter((s) => s.subject === selectedSubject)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-navy transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <div className="bg-brand-navy text-white rounded-3xl p-6 md:p-8 shadow-card border border-brand-navy-light flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
            Interactive Practice Engine
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold">Question Practice Hub</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Consolidate lesson concepts by tackling targeted problem sets with step-by-step solutions.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[120px]">
            <span className="text-2xl font-black text-white block">{practice.completedQuestionsCount}</span>
            <span className="text-[10px] text-slate-300 font-semibold uppercase">Questions Solved</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[120px]">
            <span className="text-2xl font-black text-brand-gold block">{practice.accuracyPercentage}%</span>
            <span className="text-[10px] text-slate-300 font-semibold uppercase">Accuracy Rate</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
        {subjects.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubject(sub)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedSubject === sub
                ? 'bg-brand-navy text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSets.map((set) => (
          <div
            key={set.id}
            className={`bg-white rounded-3xl p-6 border shadow-card flex flex-col justify-between space-y-6 relative overflow-hidden ${
              set.recommended ? 'border-brand-gold/60 ring-2 ring-brand-gold/20' : 'border-slate-200/80'
            }`}
          >
            {set.recommended && (
              <div className="absolute top-0 right-0 bg-brand-gold text-brand-navy text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-xl shadow-sm">
                Recommended For Today
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-md bg-slate-100 text-slate-800">
                  {set.subject}
                </span>
                <span className="text-[10px] font-bold uppercase text-slate-400">
                  {set.difficulty}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-brand-navy">{set.topic}</h3>

              <div className="flex items-center gap-4 text-xs font-medium text-slate-500 pt-1">
                <span>{set.questionsCount} Questions</span>
                <span>~{set.durationMinutes} Minutes</span>
                {set.accuracy > 0 && <span className="text-emerald-600 font-bold">{set.accuracy}% Prev Accuracy</span>}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => alert(`Starting Quiz Set: ${set.topic}`)}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy text-white hover:bg-brand-navy-light px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-sm"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Start Practice Quiz</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
