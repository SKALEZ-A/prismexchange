import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Binance - Cryptocurrency Exchange',
  description: 'Buy, sell and trade cryptocurrency on the world\'s leading cryptocurrency exchange',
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
