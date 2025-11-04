import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Devine AI Code',
  description: 'AI-powered code generation and assistance',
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
