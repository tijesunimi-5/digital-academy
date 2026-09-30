import React from 'react'
import Link from 'next/link'
import { Play, Clock, ChevronRight } from 'lucide-react'
import { Lesson } from '@/types/dashboard'

interface RecommendedLessonsProps {
  lessons: Lesson[]
  title?: string
}

export const RecommendedLessons: React.FC<RecommendedLessonsProps> = ({
  lessons,
  title = 'Continue Learning',
}) => {
  if (!lessons || lessons.length === 0) return null

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-bold text-brand-navy">{title}</h2>
        <Link
          href="/learn"
          className="text-xs md:text-sm font-semibold text-brand-navy hover:text-brand-gold flex items-center gap-1 transition-colors"
        >
          <span>View All Lessons</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
          >
            <div className="relative h-44 bg-brand-navy overflow-hidden">
              {lesson.thumbnailUrl ? (
                <img
                  src={lesson.thumbnailUrl}
                  alt={lesson.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
              ) : (
                <div className="w-full h-full bg-brand-navy-dark" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute top-3 left-3 z-10">
                <span className="px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-md bg-white text-brand-navy shadow-sm">
                  {lesson.subject}
                </span>
              </div>

              <div className="absolute top-3 right-3 z-10 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/60 text-white backdrop-blur-sm flex items-center gap-1">
                <Clock className="w-3 h-3 text-brand-gold" />
                <span>{lesson.durationMinutes} min</span>
              </div>

              <Link
                href={`/learn/${lesson.id}`}
                className="absolute inset-0 flex items-center justify-center bg-brand-navy/30 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center shadow-gold-glow transform scale-90 group-hover:scale-100 transition-transform">
                  <Play className="w-5 h-5 fill-brand-navy ml-0.5" />
                </div>
              </Link>

              {lesson.progressPercentage !== undefined && lesson.progressPercentage > 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                  <div
                    className="bg-brand-gold h-full"
                    style={{ width: `${lesson.progressPercentage}%` }}
                  />
                </div>
              )}
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  {lesson.topic}
                </p>
                <h3 className="text-base font-bold text-brand-navy line-clamp-2 leading-snug group-hover:text-brand-navy-light transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {lesson.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">
                  {lesson.progressPercentage && lesson.progressPercentage > 0
                    ? `${lesson.progressPercentage}% watched`
                    : 'Not started'}
                </span>
                <Link
                  href={`/learn/${lesson.id}`}
                  className="font-bold text-brand-navy hover:text-brand-gold flex items-center gap-1"
                >
                  <span>Play</span>
                  <Play className="w-3 h-3 fill-current" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
