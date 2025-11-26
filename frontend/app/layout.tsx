import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Assignment - Task Management Dashboard',
  description: 'A scalable web app with authentication and dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

