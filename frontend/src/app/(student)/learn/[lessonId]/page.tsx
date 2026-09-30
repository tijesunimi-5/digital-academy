'use client'

import React, { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Clock, CheckCircle2, Sparkles, HelpCircle, Bookmark, Share2 } from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function LessonPlayerPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const resolvedParams = use(params)
  const { todayLesson, recommendedLessons } = MOCK_DASHBOARD_DATA

  const currentLesson =
    recommendedLessons.find((l) => l.id === resolvedParams.lessonId) || todayLesson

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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800 relative aspect-video flex items-center justify-center group">
            <video
              controls
              poster={currentLesson.thumbnailUrl}
              className="w-full h-full object-cover"
              src={currentLesson.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
            >
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-card space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 text-xs font-bold uppercase rounded-lg bg-brand-gold text-brand-navy">
                  {currentLesson.subject}
                </span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {currentLesson.topic}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-brand-navy hover:bg-slate-200 transition-colors">
                  <Bookmark className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-brand-navy hover:bg-slate-200 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl md:text-3xl font-extrabold text-brand-navy">
                {currentLesson.title}
              </h1>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  {currentLesson.durationMinutes} Minutes
                </span>
                {currentLesson.instructorName && (
                  <span>Instructor: {currentLesson.instructorName}</span>
                )}
              </div>
            </div>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              {currentLesson.description}
            </p>

            {currentLesson.highlights && currentLesson.highlights.length > 0 && (
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
                <h3 className="text-sm font-bold text-brand-navy uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  Key Learning Objectives
                </h3>
                <ul className="space-y-2">
                  {currentLesson.highlights.map((h) => (
                    <li key={h.id} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white rounded-3xl p-6 border border-brand-navy-light shadow-card space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-navy flex items-center justify-center font-bold">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Test Your Understanding</h3>
              <p className="text-xs text-slate-300 mt-1">
                Ready to apply what you learned in this video? Take a short 10-question practice set.
              </p>
            </div>
            <Link
              href="/practice"
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-navy hover:bg-brand-gold-light px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-gold-glow"
            >
              <span>Practice Questions Now</span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card space-y-4">
            <h3 className="text-base font-bold text-brand-navy">Next Lessons in this Unit</h3>
            <div className="space-y-3">
              {recommendedLessons.map((item) => (
                <Link
                  key={item.id}
                  href={`/learn/${item.id}`}
                  className="flex gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200 group"
                >
                  <div className="w-20 h-14 bg-brand-navy rounded-lg overflow-hidden relative shrink-0">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-brand-gold uppercase block">
                      {item.subject}
                    </span>
                    <h4 className="text-xs font-bold text-brand-navy truncate group-hover:text-brand-navy-light">
                      {item.title}
                    </h4>
                    <span className="text-[11px] text-slate-500">{item.durationMinutes} min</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
