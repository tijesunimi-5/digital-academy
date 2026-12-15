'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  User,
  Bell,
  Menu,
  X,
  Search,
  Flame,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import { APP_CONFIG } from '@/lib/constants'
import { MOCK_DASHBOARD_DATA } from '@/services/dashboardService'

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const LEARNING_NAV: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Courses & Lessons', href: '/learn', icon: BookOpen },
  { label: 'Question Practice', href: '/practice', icon: ClipboardCheck },
  { label: 'My Progress', href: '/progress', icon: TrendingUp },
]

const ACCOUNT_NAV: NavItem[] = [
  { label: 'Profile & Settings', href: '/profile', icon: User },
]

function getRouteMeta(pathname: string): { crumb: string; title: string } {
  if (pathname === '/' || pathname === '/dashboard') {
    return { crumb: 'OVERVIEW', title: 'Student Dashboard' }
  }
  if (pathname.startsWith('/learn/')) {
    return { crumb: 'LEARNING · PLAYER', title: 'Lesson Player' }
  }
  if (pathname.startsWith('/learn')) {
    return { crumb: 'LEARNING', title: 'Courses & Lessons' }
  }
  if (pathname.startsWith('/practice')) {
    return { crumb: 'ASSESSMENTS', title: 'Question Practice' }
  }
  if (pathname.startsWith('/progress')) {
    return { crumb: 'ANALYTICS', title: 'My Progress' }
  }
  if (pathname.startsWith('/profile')) {
    return { crumb: 'ACCOUNT', title: 'Profile & Settings' }
  }
  return { crumb: 'OVERVIEW', title: 'Student Dashboard' }
}

export const StudentSidebar: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const { student, streak } = MOCK_DASHBOARD_DATA
  const initials = `${student.firstName.charAt(0)}${student.lastName.charAt(0)}`.toUpperCase()
  const meta = getRouteMeta(pathname)

  const showToast = (msg: string) => {
    setToastMsg(msg)
    window.setTimeout(() => setToastMsg(null), 2800)
  }

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/' || pathname === '/dashboard'
    }
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchQuery.trim().toLowerCase()
    if (!q) return

    if (q.includes('quiz') || q.includes('practice') || q.includes('question') || q.includes('cbt')) {
      router.push('/practice')
    } else if (q.includes('progress') || q.includes('score') || q.includes('report')) {
      router.push('/progress')
    } else if (q.includes('profile') || q.includes('setting')) {
      router.push('/profile')
    } else if (q.includes('projectile') || q.includes('physics')) {
      router.push('/learn/physics-projectile-motion')
    } else {
      router.push('/learn')
    }
    setSearchQuery('')
  }

  const renderNavSection = (label: string, items: NavItem[], isMobile = false) => (
    <div className="space-y-0.5">
      {(!collapsed || isMobile) && (
        <div className="px-3 pt-4 pb-1.5 text-[10px] font-semibold uppercase tracking-[1.6px] text-slate-400/75">
          {label}
        </div>
      )}
      {items.map((item) => {
        const Icon = item.icon
        const active = isActive(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => isMobile && setMobileOpen(false)}
            title={collapsed && !isMobile ? item.label : undefined}
            className={`group relative flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13px] font-medium transition-all ${
              active
                ? 'bg-white/[0.11] text-white shadow-[inset_3px_0_0_#D4AF37]'
                : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
            } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`}
          >
            <Icon
              className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                active ? 'text-brand-gold' : 'text-slate-400 group-hover:text-slate-200'
              }`}
            />
            {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
          </Link>
        )
      })}
    </div>
  )

  return (
    <div className="flex min-h-screen bg-brand-bg text-brand-ink">
      {/* MOBILE DRAWER BACKDROP */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-brand-navy-dark/60 backdrop-blur-[2px] md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* MOBILE SLIDE-OVER SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[256px] flex-col bg-brand-navy px-4 py-6 text-white shadow-modal transition-transform duration-200 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-2 pb-6">
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="grid h-10 w-10 place-items-center rounded-[12px] bg-gradient-to-br from-brand-gold-soft to-[#B68B11] text-base font-black text-brand-navy shadow-gold-glow">
              {APP_CONFIG.shortMark}
            </div>
            <div>
              <div className="text-[14px] font-extrabold tracking-wide text-white uppercase">
                {APP_CONFIG.name}
              </div>
              <div className="text-[10px] tracking-[1.4px] text-slate-300/80 uppercase">
                {APP_CONFIG.tagline}
              </div>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto">
          {renderNavSection('Learning', LEARNING_NAV, true)}
          {renderNavSection('Account', ACCOUNT_NAV, true)}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-4 px-2 text-[11px] text-slate-300/80">
          <strong className="block text-[12px] font-semibold text-white mb-0.5">
            {student.firstName} {student.lastName}
          </strong>
          <span>{student.gradeOrCohort}</span>
        </div>
      </aside>

      {/* DESKTOP / TABLET PERSISTENT LEFT SIDEBAR */}
      <aside
        className={`hidden md:flex md:flex-col sticky top-0 h-screen shrink-0 bg-brand-navy text-white border-r border-white/[0.06] transition-all duration-200 ${
          collapsed ? 'w-[76px] px-3 py-6' : 'w-[248px] px-4 py-6'
        }`}
      >
        {/* Brand Header */}
        <div className={`flex items-center ${collapsed ? 'justify-center pb-6' : 'justify-between px-2 pb-6'}`}>
          <Link href="/dashboard" className="flex items-center gap-3 min-w-0">
            <div className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] bg-gradient-to-br from-brand-gold-soft to-[#B68B11] text-[15px] font-black text-brand-navy shadow-gold-glow">
              {APP_CONFIG.shortMark}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-[14px] font-extrabold tracking-[0.3px] text-white uppercase">
                  {APP_CONFIG.name}
                </div>
                <div className="truncate text-[10px] tracking-[1.4px] text-slate-300/75 uppercase">
                  {APP_CONFIG.tagline}
                </div>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto space-y-1">
          {renderNavSection('Learning', LEARNING_NAV)}
          {renderNavSection('Account', ACCOUNT_NAV)}
        </nav>

        {/* Sidebar Footer + Collapse Toggle */}
        <div className="mt-auto border-t border-white/10 pt-4 space-y-3">
          {!collapsed && (
            <div className="rounded-[12px] bg-white/[0.06] px-3 py-3 text-[11px] text-slate-300/85">
              <div className="flex items-center justify-between mb-1">
                <strong className="text-[12px] font-semibold text-white truncate">
                  {student.firstName} {student.lastName}
                </strong>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/20 px-2 py-0.5 text-[10px] font-bold text-brand-gold-soft">
                  <Flame className="h-3 w-3 fill-brand-gold text-brand-gold" />
                  {streak.count}d
                </span>
              </div>
              <p className="truncate text-[11px] text-slate-400">{student.gradeOrCohort}</p>
            </div>
          )}

          <button
            onClick={() => setCollapsed((prev) => !prev)}
            className={`flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-[12px] font-medium text-slate-300 hover:bg-white/[0.08] hover:text-white transition-colors ${
              collapsed ? 'justify-center px-0' : ''
            }`}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4 text-brand-gold" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4 text-slate-400" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* MAIN COLUMN: STICKY WHITE TOPBAR + CONTENT */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[68px] md:h-[76px] items-center justify-between gap-4 border-b border-brand-line bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[11px] border border-brand-line bg-white text-brand-navy hover:bg-brand-bg md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <div className="truncate text-[11px] font-medium tracking-wide text-brand-muted uppercase">
                {APP_CONFIG.name} / <span className="text-brand-navy/80 font-semibold">{meta.crumb}</span>
              </div>
              <h1 className="truncate text-[17px] md:text-[20px] font-extrabold tracking-tight text-brand-navy leading-tight">
                {meta.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search input (Desktop/Tablet) */}
            <form onSubmit={handleSearchSubmit} className="relative hidden lg:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-brand-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lessons, subjects..."
                className="w-[230px] rounded-[10px] border border-brand-line bg-[#FAFAFA] py-2 pl-9 pr-3 text-[12px] text-brand-ink placeholder:text-brand-muted focus:border-brand-gold focus:bg-white focus:outline-none transition-colors"
              />
            </form>

            {/* Quick Streak Pill */}
            <div
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#F0DF9B] bg-brand-gold-tint px-3 py-1.5 text-[11px] font-bold text-brand-gold-text"
              title={`${streak.count} ${streak.unit}`}
            >
              <Flame className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
              <span>{streak.count} day streak</span>
            </div>

            {/* Notifications Button */}
            <button
              onClick={() => showToast('You are all caught up on your learning reminders!')}
              className="relative grid h-[38px] w-[38px] place-items-center rounded-[11px] border border-brand-line bg-white text-brand-navy hover:border-brand-navy/30 hover:bg-brand-bg transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-[17px] w-[17px]" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-brand-gold" />
            </button>

            {/* Circular Warm-Gold Avatar */}
            <Link
              href="/profile"
              className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#F6E8B1] text-[12px] font-extrabold text-[#59440A] ring-1 ring-brand-gold/40 hover:ring-brand-gold transition-all"
              title={`${student.firstName} ${student.lastName}`}
            >
              {initials}
            </Link>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>

      {/* Subtle Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 rounded-[10px] bg-brand-navy px-4 py-3 text-[12px] font-medium text-white shadow-modal border border-brand-gold/30">
          {toastMsg}
        </div>
      )}
    </div>
  )
}
