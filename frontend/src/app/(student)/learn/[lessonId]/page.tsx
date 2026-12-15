'use client'

import React, { use, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  HelpCircle,
  Play,
  Sparkles,
  FileText,
  BookOpen,
} from 'lucide-react'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

export default function LessonPlayerPage({
  params,
}: {
  params: Promise<{ lessonId: string }>
}) {
  const resolvedParams = use(params)
  const { todayLesson, recommendedLessons } = MOCK_DASHBOARD_DATA
  const allLessons = [todayLesson, ...recommendedLessons]
  const currentLesson =
    allLessons.find((l) => l.id === resolvedParams.lessonId) || todayLesson

  const [activeTab, setActiveTab] = useState<'notes' | 'objectives' | 'resources'>('objectives')
  const [notes, setNotes] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const [markedComplete, setMarkedComplete] = useState(Boolean(currentLesson.isWatched))

  const handleSaveNotes = () => {
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 2400)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-[9px] border border-brand-line bg-white px-3.5 py-2 text-[12px] font-bold text-brand-navy hover:border-brand-navy transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-brand-gold-pill px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-brand-gold-text">
            {currentLesson.subject}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-line bg-white px-3 py-1 text-[11px] font-semibold text-brand-muted">
            <Clock className="h-3 w-3 text-brand-gold-dark" />
            {currentLesson.durationMinutes} min
          </span>
        </div>
      </div>

      {/* Main 1.6fr / 0.85fr Video Layout (inspired by .video-layout) */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_0.85fr] gap-5 items-start">
        {/* Left: Video Player + Controls + Tabbed Notes/Objectives */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-card border border-brand-navy-light/30 bg-brand-navy-dark shadow-card aspect-video">
            <video
              controls
              poster={currentLesson.thumbnailUrl}
              className="h-full w-full object-cover"
              src={currentLesson.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
            >
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          {/* Controls Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-brand-line bg-white px-5 py-4 shadow-subtle">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                {currentLesson.topic}
                {currentLesson.instructorName ? ` · ${currentLesson.instructorName}` : ''}
              </div>
              <h2 className="mt-0.5 text-[18px] sm:text-[20px] font-extrabold text-brand-navy">
                {currentLesson.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Playback speed"
                className="rounded-full border border-brand-line bg-white px-3 py-1.5 text-[11.5px] font-semibold text-brand-ink outline-none"
                defaultValue="1x"
              >
                <option value="1x">1× speed</option>
                <option value="1.25x">1.25× speed</option>
                <option value="1.5x">1.5× speed</option>
                <option value="2x">2× speed</option>
              </select>

              <button
                onClick={() => setMarkedComplete((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-[12px] font-bold transition-all ${
                  markedComplete
                    ? 'bg-brand-green-bg text-brand-green border border-brand-green/25'
                    : 'bg-brand-navy text-white hover:bg-brand-navy-light'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{markedComplete ? 'Completed' : 'Mark Complete'}</span>
              </button>
            </div>
          </div>

          {/* Tabbed Learning Panel */}
          <div className="rounded-card border border-brand-line bg-white p-5 sm:p-6 shadow-subtle">
            <div className="flex gap-2 border-b border-brand-line mb-4">
              {[
                { id: 'objectives', label: 'Key Takeaways' },
                { id: 'notes', label: 'My Notes' },
                { id: 'resources', label: 'Resources' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'notes' | 'objectives' | 'resources')}
                  className={`border-b-2 px-3 pb-2.5 text-[12.5px] transition-colors ${
                    activeTab === tab.id
                      ? 'border-brand-gold font-extrabold text-brand-navy'
                      : 'border-transparent font-medium text-brand-muted hover:text-brand-navy'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'objectives' && (
              <div className="space-y-4">
                <p className="text-[13px] leading-relaxed text-brand-muted">
                  {currentLesson.description}
                </p>
                {currentLesson.highlights && currentLesson.highlights.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-navy">
                      <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
                      <span>What you will learn</span>
                    </div>
                    <ul className="space-y-2 pt-1">
                      {currentLesson.highlights.map((h) => (
                        <li
                          key={h.id}
                          className="flex items-start gap-2.5 text-[13px] text-brand-ink"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                          <span>{h.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-3">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your own study notes for this lesson..."
                  className="min-h-[110px] w-full rounded-[10px] border border-brand-line bg-[#FAFAFA] p-3 text-[13px] text-brand-ink placeholder:text-brand-muted focus:border-brand-gold focus:bg-white focus:outline-none"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] font-medium text-brand-green">
                    {savedNotice ? 'Notes saved to this session.' : ''}
                  </span>
                  <button
                    onClick={handleSaveNotes}
                    className="rounded-[9px] bg-brand-gold px-4 py-2 text-[12px] font-extrabold text-brand-navy hover:brightness-95 transition-all"
                  >
                    Save Notes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between rounded-[11px] border border-brand-line bg-[#FAFAFC] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-brand-gold-dark" />
                    <div>
                      <div className="text-[12.5px] font-bold text-brand-navy">
                        Formula & Concept Summary Sheet
                      </div>
                      <div className="text-[11px] text-brand-muted">
                        Concise topic review outline · PDF coming soon
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#F2F3F5] px-2.5 py-1 text-[10px] font-bold text-brand-muted">
                    Preview
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[11px] border border-brand-line bg-[#FAFAFC] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-brand-gold-dark" />
                    <div>
                      <div className="text-[12.5px] font-bold text-brand-navy">
                        Related Topic Practice Questions
                      </div>
                      <div className="text-[11px] text-brand-muted">
                        Test recall right after watching
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/practice"
                    className="text-[12px] font-extrabold text-brand-gold-text hover:text-brand-navy"
                  >
                    Open →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Course Outline + Practice CTA */}
        <div className="space-y-4">
          <div className="rounded-card border border-brand-line bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-bold text-brand-navy">Up Next</h3>
                <p className="text-[11.5px] text-brand-muted">
                  {allLessons.length} lessons in your queue
                </p>
              </div>
              <span className="rounded-full bg-brand-gold-pill px-2.5 py-0.5 text-[10.5px] font-extrabold text-brand-gold-text">
                {currentLesson.progressPercentage ?? 0}%
              </span>
            </div>

            <div className="my-3 h-[6px] w-full overflow-hidden rounded-full bg-[#ECEEF1]">
              <div
                className="h-full rounded-full bg-brand-gold"
                style={{ width: `${currentLesson.progressPercentage ?? 0}%` }}
              />
            </div>

            <div className="divide-y divide-[#F0F0F1]">
              {allLessons.map((item) => {
                const isCurrent = item.id === currentLesson.id
                return (
                  <Link
                    key={item.id}
                    href={`/learn/${item.id}`}
                    className={`flex items-center gap-3 py-3 transition-colors ${
                      isCurrent
                        ? '-mx-2 rounded-[10px] bg-brand-gold-tint/70 px-2'
                        : 'hover:bg-brand-bg/60'
                    }`}
                  >
                    <div
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-[9px] ${
                        isCurrent
                          ? 'bg-brand-gold text-brand-navy'
                          : 'bg-[#F3F4F6] text-brand-navy'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-bold text-brand-navy">
                        {item.title}
                      </div>
                      <div className="text-[10.5px] text-brand-muted">
                        {item.subject} · {item.durationMinutes} min
                      </div>
                    </div>
                    {isCurrent && (
                      <span className="rounded-full bg-brand-gold-pill px-2 py-0.5 text-[10px] font-extrabold text-brand-gold-text">
                        Now
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Practice Prompt Card */}
          <div className="hero-rings rounded-card border border-brand-navy-light/30 bg-gradient-to-br from-[#071530] via-[#0B1F44] to-[#172F5E] p-5 text-white shadow-card">
            <div className="relative z-10 space-y-3">
              <div className="grid h-10 w-10 place-items-center rounded-[11px] bg-brand-gold text-brand-navy">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-white">Practice This Topic</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-300">
                  Lock in what you just watched with a quick set of topic practice questions.
                </p>
              </div>
              <Link
                href="/practice"
                className="inline-flex w-full items-center justify-center rounded-[9px] bg-brand-gold px-4 py-2.5 text-[12px] font-extrabold text-brand-navy hover:brightness-95 transition-all"
              >
                Start Practice Questions →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
