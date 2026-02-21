import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Skill-Badge Quest | Learning Adventures for Every Child',
  description: 'Gamified learning platform for neuro-diverse kids with blockchain skill badges and personalized quest maps.',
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
