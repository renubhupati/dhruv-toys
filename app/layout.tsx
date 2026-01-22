import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dhruv Toys - Learning Through Play',
  description: 'A fun learning app for toddlers to learn animals, letters, and words through sound and interaction',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Dhruv Toys',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="theme-color" content="#FFF8E7" />
      </head>
      <body className="no-select">
        <main className="fullscreen-container safe-area-padding">
          {children}
        </main>
      </body>
    </html>
  )
}
