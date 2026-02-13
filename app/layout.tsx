import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://old-aberdeen.com'),
  title: {
    template: '%s | Old Aberdeen: The Pilgrimage of Wisdom',
    default: 'Old Aberdeen: The Pilgrimage of Wisdom',
  },
  description:
    'Explore Old Aberdeen, home to the University of Aberdeen founded in 1495. Discover the rich history, theological significance, and cultural treasures of this historic Scottish quarter.',
  keywords: [
    'Old Aberdeen',
    'University of Aberdeen',
    "King's College Chapel",
    'Bishop Elphinstone',
    'Scottish history',
    'cultural heritage',
    'theology',
    'historical tourism',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://old-aberdeen.com',
    siteName: 'Old Aberdeen: The Pilgrimage of Wisdom',
    title: 'Old Aberdeen: The Pilgrimage of Wisdom',
    description:
      'A historical and cultural guide to Old Aberdeen, the University of Aberdeen, King\'s College Chapel, and their connections to power and ideology.',
    images: [
      {
        url: '/og-image-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Old Aberdeen: The Pilgrimage of Wisdom',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Old Aberdeen: The Pilgrimage of Wisdom',
    description:
      'Explore the rich history and theological significance of Old Aberdeen and the University of Aberdeen.',
    images: ['/og-image-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://old-aberdeen.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1E2761" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
