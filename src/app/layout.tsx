import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { GlobalPillarBackground } from '@/components/GlobalPillarBackground'
import { LightPillarSettingsProvider } from '@/components/LightPillarSettings'
import { BackToTopButton } from '@/components/BackToTopButton'
import { AudienceMeasurement } from '@/components/AudienceMeasurement'
import { NavigationProgress } from '@/components/NavigationProgress'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'NRG Portfolio — Modern Web Development',
    template: '%s | NRG Portfolio',
  },
  description:
    'Portfolio of Nikolay Goranov: web development projects built with Next.js, TypeScript, and related tools.',
  keywords: ['portfolio', 'web development', 'Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Nikolay Goranov'],
  authors: [{ name: 'Nikolay Goranov', url: `${SITE_URL}/about` }],
  creator: 'Nikolay Goranov',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'icon', url: '/favicon.ico' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'NRG Portfolio — Modern Web Development',
    description:
      'Portfolio of Nikolay Goranov: web development projects built with Next.js, TypeScript, and related tools.',
    siteName: 'NRG Portfolio',
    images: [
      {
        url: '/og-image',
        width: 1200,
        height: 630,
        alt: 'NRG Portfolio — Nikolay Goranov, full-stack developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NRG Portfolio — Modern Web Development',
    description:
      'Portfolio of Nikolay Goranov: web development projects built with Next.js, TypeScript, and related tools.',
    images: ['/og-image'],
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
  // Google Search Console: add verification.google after you paste the token.
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${plusJakartaSans.variable} ${syne.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <LightPillarSettingsProvider>
            <div className="relative flex min-h-screen flex-col">
              <GlobalPillarBackground />
              <Header />
              <main id="content" tabIndex={-1} className="flex-1 outline-none">
                {children}
              </main>
              <Footer />
            </div>
            <BackToTopButton />
          </LightPillarSettingsProvider>
          <AudienceMeasurement />
        </ThemeProvider>
      </body>
    </html>
  )
}
