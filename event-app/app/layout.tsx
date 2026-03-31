import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ToucanEvents',
  description: 'Event management for Toucan India',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
