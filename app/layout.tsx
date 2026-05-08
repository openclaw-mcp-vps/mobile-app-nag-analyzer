import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mobile App Nag Analyzer — Measure & Reduce Install Pressure Tactics',
  description: 'Analyze mobile websites for app install prompts and nag patterns. Get UX scoring and optimization suggestions to reduce friction and improve conversions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a95ba561-d387-462a-b24a-e84320910e2c"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
