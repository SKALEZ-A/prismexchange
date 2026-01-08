import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CEX Dashboard - Crypto Exchange',
  description: 'Professional cryptocurrency exchange dashboard',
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
