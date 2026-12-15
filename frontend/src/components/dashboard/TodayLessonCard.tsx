import React from 'react'
import Link from 'next/link'
import { Play, Clock, CheckCircle2, Sparkles, BookOpen } from 'lucide-react'
import { Lesson } from '@/types/dashboard'

interface TodayLessonCardProps {
  lesson: Lesson
}

export const TodayLessonCard: React.FC<TodayLessonCardProps> = ({ lesson }) => {
  if (!lesson || !lesson.id) return null

  const progress = lesson.progressPercentage ?? 0

  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-card border border-brand-line bg-white shadow-card hover:shadow-card-hover transition-shadow">
      {/* Top Media Banner */}
      <div className="relative h-[220px] sm:h-[245px] w-full overflow-hidden bg-brand-navy group">
        {lesson.thumbnailUrl ? (
          <img
            src={lesson.thumbnailUrl}
            alt={lesson.title}
            className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-navy to-brand-navy-dark">
            <BookOpen className="h-14 w-14 text-brand-gold/40" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/35 to-brand-navy/10" />

        {/* Top Badges */}
        <div className="absolute left-4 top-4 right-4 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand-gold-pill px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-gold-text shadow-sm">
              Today&apos;s Lesson
            </span>
            <span className="rounded-full bg-brand-navy/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm border border-white/15">
              {lesson.subject}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Clock className="h-3 w-3 text-brand-gold" />
            {lesson.durationMinutes} min
          </span>
        </div>

        {/* Center Play Circle */}
        <Link
          href={`/learn/${lesson.id}`}
          aria-label={`Watch ${lesson.title}`}
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 grid h-[60px] w-[60px] place-items-center rounded-full bg-brand-gold text-brand-navy shadow-gold-glow transition-transform duration-200 group-hover:scale-110"
        >
          <Play className="h-6 w-6 fill-brand-navy ml-0.5" />
        </Link>

        {/* Bottom Progress Strip inside media */}
        {progress > 0 && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-brand-navy-dark/80 px-4 py-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-200 mb-1.5">
              <span>
                {lesson.resumeTimestamp ? `Resume at ${lesson.resumeTimestamp}` : 'In progress'}
              </span>
              <span className="text-brand-gold-soft">{progress}% watched</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-brand-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
            {lesson.topic}
            {lesson.instructorName ? ` · ${lesson.instructorName}` : ''}
          </div>
          <h3 className="text-[19px] sm:text-[21px] font-extrabold tracking-tight text-brand-navy leading-snug">
            {lesson.title}
          </h3>
          <p className="text-[13px] leading-relaxed text-brand-muted">{lesson.description}</p>
        </div>

        {/* In this lesson highlights */}
        {lesson.highlights && lesson.highlights.length > 0 && (
          <div className="rounded-[12px] border border-brand-line bg-[#FAFAFC] p-4">
            <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-navy">
              <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
              <span>In this lesson</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {lesson.highlights.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2 text-[12px] text-brand-ink/85 leading-snug"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Primary Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Link
            href={`/learn/${lesson.id}`}
            className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-[9px] bg-brand-navy px-5 py-2.5 text-[12.5px] font-bold text-white hover:bg-brand-navy-light transition-colors"
          >
            <Play className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
            <span>{progress > 0 ? 'Resume Lesson' : 'Watch Lesson'}</span>
          </Link>

          <Link
            href="/practice"
            className="text-[12px] font-bold text-brand-gold-text hover:text-brand-navy transition-colors"
          >
            Jump to topic questions →
          </Link>
        </div>
      </div>
    </div>
  )
}
