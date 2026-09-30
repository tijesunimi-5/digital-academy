import type { Metadata } from 'next'
import './globals.css'
import { APP_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: `${APP_CONFIG.name} — Student Dashboard`,
  description: 'A modern, premium educational platform designed to empower student learning block by block.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-brand-bg text-brand-charcoal">
        {children}
      </body>
    </html>
  )
}
