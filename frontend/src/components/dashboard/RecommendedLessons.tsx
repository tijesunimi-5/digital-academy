import React from 'react'
import Link from 'next/link'
import { Clock, Play, Atom, Calculator, FlaskConical, Dna, BookOpen } from 'lucide-react'
import { Lesson } from '@/types/dashboard'

interface RecommendedLessonsProps {
  lessons: Lesson[]
  title?: string
  subtitle?: string
}

function getBannerStyle(lesson: Lesson): { gradient: string; Icon: React.ComponentType<{ className?: string }> } {
  const subj = lesson.subject.toUpperCase()
  if (subj.includes('MATH')) {
    return { gradient: 'from-[#0B1F44] to-[#2B4A82]', Icon: Calculator }
  }
  if (subj.includes('CHEM')) {
    return { gradient: 'from-[#1F2421] to-[#6B5723]', Icon: FlaskConical }
  }
  if (subj.includes('BIO')) {
    return { gradient: 'from-[#281E38] to-[#6A4C7D]', Icon: Dna }
  }
  if (subj.includes('PHYS')) {
    return { gradient: 'from-[#071530] to-[#1C3D7A]', Icon: Atom }
  }
  return { gradient: 'from-[#0B1F44] to-[#1D3668]', Icon: BookOpen }
}

export const RecommendedLessons: React.FC<RecommendedLessonsProps> = ({
  lessons,
  title = 'Continue Learning',
  subtitle = 'Recommended videos based on your current courses.',
}) => {
  if (!lessons || lessons.length === 0) return null

  return (
    <section>
      <div className="mb-3.5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-[17px] font-bold text-brand-navy">{title}</h2>
          <p className="mt-0.5 text-[12px] text-brand-muted">{subtitle}</p>
        </div>
        <Link
          href="/learn"
          className="text-[12px] font-extrabold text-brand-gold-text hover:text-brand-navy transition-colors whitespace-nowrap"
        >
          View all lessons →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lessons.map((lesson) => {
          const { gradient, Icon } = getBannerStyle(lesson)
          const pct = lesson.progressPercentage ?? 0

          return (
            <article
              key={lesson.id}
              className="group flex flex-col justify-between overflow-hidden rounded-card border border-brand-line bg-white shadow-card hover:shadow-card-hover hover:border-brand-gold/50 transition-all"
            >
              {/* Sleek Subject Banner Header (inspired by .course-banner) */}
              <Link
                href={`/learn/${lesson.id}`}
                className={`relative flex h-[116px] items-start justify-between bg-gradient-to-br ${gradient} p-4 text-white overflow-hidden`}
              >
                {lesson.thumbnailUrl && (
                  <img
                    src={lesson.thumbnailUrl}
                    alt={lesson.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                <span className="relative z-10 rounded-full bg-brand-gold-pill px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-gold-text">
                  {lesson.subject}
                </span>

                <div className="relative z-10 flex flex-col items-end gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                    <Clock className="h-2.5 w-2.5 text-brand-gold-soft" />
                    {lesson.durationMinutes} min
                  </span>
                  <Icon className="h-7 w-7 text-brand-gold-soft/90" />
                </div>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-[17px]">
                <div>
                  <div className="text-[11px] font-semibold text-brand-muted">{lesson.topic}</div>
                  <h3 className="mt-1 text-[15px] font-bold text-brand-navy leading-snug line-clamp-2 group-hover:text-brand-navy-light">
                    <Link href={`/learn/${lesson.id}`}>{lesson.title}</Link>
                  </h3>
                  <p className="mt-1.5 text-[12px] text-brand-muted line-clamp-2 leading-relaxed">
                    {lesson.description}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#ECEEF1]">
                    <div
                      className="h-full rounded-full bg-brand-gold transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-brand-muted">
                      {pct > 0 ? `${pct}% complete` : 'Not started'}
                    </span>

                    <Link
                      href={`/learn/${lesson.id}`}
                      className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[11px] font-extrabold transition-all ${
                        pct > 0
                          ? 'bg-brand-gold text-brand-navy hover:brightness-95'
                          : 'border border-brand-line bg-white text-brand-navy hover:border-brand-navy'
                      }`}
                    >
                      <Play className="h-2.5 w-2.5 fill-current" />
                      <span>{pct > 0 ? 'Continue' : 'Watch'}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
