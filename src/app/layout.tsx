import type { Metadata } from 'next'
import { Playfair_Display, Poppins, Great_Vibes } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-heading', display: 'swap' })
const poppins = Poppins({ subsets: ['latin'], weight: ['300','400','500','600','700'], variable: '--font-body', display: 'swap' })
const greatVibes = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://nimantran.in'),
  title: {
    default: 'Nimantran — Beautiful Digital Invitations for Every Indian Celebration',
    template: '%s | Nimantran',
  },
  description: 'Create stunning digital wedding, birthday & celebration invitations. 200+ handcrafted templates in 15+ Indian languages. Share via WhatsApp in seconds.',
  keywords: ['digital invitation', 'wedding card online', 'shaadi card', 'WhatsApp invitation', 'Indian wedding invitation', 'nimantran', 'digital wedding card'],
  authors: [{ name: 'Nimantran' }],
  creator: 'Nimantran',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Nimantran',
    title: 'Nimantran — Beautiful Digital Invitations for Every Indian Celebration',
    description: 'Create stunning digital wedding, birthday & celebration invitations. 200+ handcrafted templates in 15+ Indian languages. Share via WhatsApp in seconds.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nimantran — Digital Invitations' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nimantran — Beautiful Digital Invitations',
    description: 'Create stunning digital invitations. 200+ templates, 15+ Indian languages, share via WhatsApp.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} ${greatVibes.variable}`} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#8B1A1A" />
      </head>
      <body className="antialiased">
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  )
}
