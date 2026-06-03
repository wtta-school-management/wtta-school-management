import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WTTA School Management',
  description: 'Attendance, marks, and class activity tracking for WTTA.'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
