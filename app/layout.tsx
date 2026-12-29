import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Trade Flow Booking',
  description: 'Book local home service pros where demand exceeds supply',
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
