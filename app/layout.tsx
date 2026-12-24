import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const siteDescription = 'A platform connecting gig workers with opportunities.'

export const metadata: Metadata = {
  title: 'GigWork Site',
  description: siteDescription,
  applicationName: 'GigWork Site',
  openGraph: {
    title: 'GigWork Site',
    description: siteDescription,
    siteName: 'GigWork Site',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'GigWork Site',
    description: siteDescription,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
