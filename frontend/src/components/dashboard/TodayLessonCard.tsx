import React from 'react'
import Link from 'next/link'
import { Play, Clock, CheckCircle, Sparkles, BookOpen } from 'lucide-react'
import { Lesson } from '@/types/dashboard'

interface TodayLessonCardProps {
  lesson: Lesson
}

export const TodayLessonCard: React.FC<TodayLessonCardProps> = ({ lesson }) => {
  if (!lesson || !lesson.id) return null

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse" />
          <h2 className="text-xl md:text-2xl font-bold text-brand-navy">Today&apos;s Lesson</h2>
        </div>
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full">
          Featured
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 relative min-h-[260px] md:min-h-[320px] bg-brand-navy flex items-center justify-center group overflow-hidden">
          {lesson.thumbnailUrl ? (
            <img
              src={lesson.thumbnailUrl}
              alt={lesson.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-brand-navy to-brand-navy-dark flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-brand-gold/40" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent" />

          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg bg-brand-gold text-brand-navy shadow-sm">
              {lesson.subject}
            </span>
          </div>

          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg bg-black/60 text-white backdrop-blur-md">
            <Clock className="w-3.5 h-3.5 text-brand-gold" />
            <span>{lesson.durationMinutes} min</span>
          </div>

          <Link
            href={`/learn/${lesson.id}`}
            className="absolute z-20 w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center shadow-gold-glow group-hover:scale-110 transition-transform duration-300"
            aria-label={`Watch ${lesson.title}`}
          >
            <Play className="w-7 h-7 md:w-9 md:h-9 fill-brand-navy ml-1" />
          </Link>

          {lesson.progressPercentage !== undefined && lesson.progressPercentage > 0 && (
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/50 p-2 backdrop-blur-sm flex items-center gap-3">
              <div className="flex-1 bg-white/20 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-brand-gold h-full rounded-full"
                  style={{ width: `${lesson.progressPercentage}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-brand-gold">
                {lesson.progressPercentage}% watched
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {lesson.topic}
            </p>

            <h3 className="text-xl md:text-2xl font-extrabold text-brand-navy leading-snug">
              {lesson.title}
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">{lesson.description}</p>
          </div>

          {lesson.highlights && lesson.highlights.length > 0 && (
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-navy uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>In this lesson</span>
              </div>
              <ul className="space-y-1.5">
                {lesson.highlights.map((item) => (
                  <li key={item.id} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between gap-4">
            <Link
              href={`/learn/${lesson.id}`}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-navy text-white hover:bg-brand-navy-light px-6 py-3.5 rounded-xl font-bold text-sm transition-colors shadow-sm"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Watch Lesson ({lesson.durationMinutes}m)</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
