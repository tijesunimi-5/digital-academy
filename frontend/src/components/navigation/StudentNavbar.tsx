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
} from 'lucide-react'
import { APP_CONFIG } from '@/lib/constants'

export const StudentNavbar: React.FC = () => {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
    { label: 'Courses', href: '/student/learn', icon: BookOpen },
    { label: 'Practice', href: '/student/practice', icon: HelpCircle },
    { label: 'Progress', href: '/student/progress', icon: TrendingUp },
    { label: 'Profile', href: '/student/profile', icon: User },
  ]

  const isActive = (href: string) => {
    if (href === '/student/dashboard' && (pathname === '/' || pathname === '/student/dashboard')) {
      return true
    }
    return pathname.startsWith(href) && href !== '/student/dashboard'
  }

  return (
    <>
      {/* Top Navigation Header for Desktop & Tablet */}
      <header className="sticky top-0 z-40 bg-brand-navy border-b border-brand-navy-light/40 text-white shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link href="/student/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-brand-gold text-brand-navy flex items-center justify-center font-black shadow-gold-glow group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-white leading-none">
                {APP_CONFIG.name}
              </span>
              <span className="text-[10px] text-brand-gold uppercase tracking-widest font-semibold pt-0.5">
                Student Portal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-white/10 text-white border border-brand-gold/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-brand-gold' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right Profile & Notifications */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Notifications"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white relative transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
            </button>

            <Link
              href="/student/profile"
              className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-white/5 transition-colors border border-white/10"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-gold/20 text-brand-gold border border-brand-gold/40 font-bold text-xs flex items-center justify-center uppercase">
                TA
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-white">Tijesunimi</span>
            </Link>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-navy-dark border-t border-white/10 px-4 py-4 space-y-2 animate-in slide-in-from-top duration-200">
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-brand-navy text-white border border-brand-gold/40'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'text-brand-gold' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>
        )}
      </header>

      {/* Mobile Fixed Bottom Navigation Bar */}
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
    </>
  )
}
