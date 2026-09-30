'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  TrendingUp,
  User,
  Bell,
  Menu,
  X,
  GraduationCap,
  Flame,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
} from 'lucide-react'
import { APP_CONFIG } from '@/lib/constants'

export const StudentSidebar: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Courses', href: '/learn', icon: BookOpen },
    { label: 'Practice', href: '/practice', icon: HelpCircle },
    { label: 'Progress', href: '/progress', icon: TrendingUp },
    { label: 'Profile', href: '/profile', icon: User },
  ]

  const isActive = (href: string) => {
    if (href === '/dashboard' && (pathname === '/' || pathname === '/dashboard' || pathname === '/student/dashboard')) {
      return true
    }
    return pathname.startsWith(href) && href !== '/dashboard'
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-charcoal flex flex-col md:flex-row">
      {/* MOBILE TOP BAR (Visible only on mobile devices) */}
      <header className="md:hidden sticky top-0 z-40 bg-brand-navy text-white px-4 py-3 border-b border-brand-navy-light/40 flex items-center justify-between shadow-subtle">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center font-black shadow-gold-glow">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-base tracking-tight text-white">{APP_CONFIG.name}</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Quick Streak Badge */}
          <div className="flex items-center gap-1 bg-white/10 text-brand-gold px-2.5 py-1 rounded-full text-xs font-extrabold border border-white/10">
            <Flame className="w-3.5 h-3.5 fill-brand-gold" />
            <span>12</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE SLIDE-OVER DRAWER OVERLAY */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Sidebar Content */}
          <div className="relative flex-1 max-w-xs w-full bg-brand-navy text-white p-6 flex flex-col justify-between z-10 space-y-6 shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center font-black">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="font-extrabold text-lg text-white">{APP_CONFIG.name}</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Student info card in drawer */}
              <div className="bg-white/10 rounded-2xl p-4 border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/20 text-brand-gold font-bold text-sm flex items-center justify-center border border-brand-gold/40">
                  TA
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Tijesunimi</h4>
                  <p className="text-xs text-brand-gold font-semibold">🔥 12 Day Streak</p>
                </div>
              </div>

              {/* Nav links */}
              <nav className="space-y-1.5">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  const active = isActive(link.href)
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                        active
                          ? 'bg-white/15 text-white border border-brand-gold/40 shadow-sm'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${active ? 'text-brand-gold' : 'text-slate-400'}`} />
                      <span>{link.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
              <p>Digital Academy Student Portal</p>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP / TABLET PERSISTENT LEFT SIDEBAR */}
      <aside
        className={`hidden md:flex flex-col justify-between bg-brand-navy text-white border-r border-brand-navy-light/40 sticky top-0 h-screen z-30 transition-all duration-300 ${
          collapsed ? 'w-20 p-3' : 'w-64 lg:w-72 p-6'
        }`}
      >
        <div className="space-y-8">
          {/* Top Brand Logo */}
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center font-black shadow-gold-glow shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              {!collapsed && (
                <div className="flex flex-col min-w-0">
                  <span className="font-extrabold text-base lg:text-lg tracking-tight text-white leading-none truncate">
                    {APP_CONFIG.name}
                  </span>
                  <span className="text-[10px] text-brand-gold uppercase tracking-widest font-semibold pt-1">
                    Student Portal
                  </span>
                </div>
              )}
            </Link>

            {/* Collapse toggle button */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Student Profile Quick Badge */}
          {!collapsed ? (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/20 text-brand-gold font-bold text-sm flex items-center justify-center border border-brand-gold/40 shrink-0">
                  TA
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">Tijesunimi</h4>
                  <p className="text-[11px] text-slate-300 truncate">Physical Sciences</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-bold">
                <span className="text-slate-300">Learning Streak</span>
                <span className="text-brand-gold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-brand-gold" />
                  12 Days
                </span>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/20 text-brand-gold font-bold text-xs flex items-center justify-center border border-brand-gold/40 shadow-gold-glow">
                12🔥
              </div>
            </div>
          )}

          {/* Main Navigation Menu */}
          <nav className="space-y-2">
            {!collapsed && (
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 block mb-2">
                Main Menu
              </span>
            )}
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  title={collapsed ? link.label : undefined}
                  className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                    active
                      ? 'bg-white/15 text-white border border-brand-gold/40 shadow-sm'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-brand-gold' : 'text-slate-400'}`} />
                  {!collapsed && <span className="truncate">{link.label}</span>}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          {!collapsed ? (
            <div className="bg-brand-navy-dark rounded-2xl p-3 border border-brand-navy-light/40 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span className="font-semibold">Curriculum v2.4</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
          ) : (
            <div className="flex justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE AREA */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <main className="flex-1 pb-20 md:pb-12">{children}</main>
      </div>

      {/* MOBILE FIXED BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-navy border-t border-white/10 px-2 py-1 flex justify-around items-center backdrop-blur-lg">
        {navLinks.map((link) => {
          const Icon = link.icon
          const active = isActive(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl text-[10px] font-bold transition-all ${
                active ? 'text-brand-gold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${active ? 'text-brand-gold scale-110' : ''}`} />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
