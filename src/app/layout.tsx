import { chatAvailable } from '@/lib/widget-status'
import Script from 'next/script'
import { WidgetContactPrefill } from '@/components/contact/WidgetContactPrefill'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { headers } from 'next/headers'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { GlobalPillarBackground } from '@/components/GlobalPillarBackground'
import { LightPillarSettingsProvider } from '@/components/LightPillarSettings'
import { BackToTopButton } from '@/components/BackToTopButton'
import { AudienceMeasurement } from '@/components/AudienceMeasurement'
import { CampaignConsent } from '@/components/site/CampaignConsent'
import { NavigationProgress } from '@/components/NavigationProgress'
import { SITE_URL } from '@/lib/site'
import { localizedPath, siteText } from '@/lib/site-locale'
import Link from 'next/link'
import { THEME_FAVICON_JS } from '@/lib/theme-favicon'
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
    default: 'NRG — Websites, Online Stores and Web Apps',
    template: '%s | NRG',
  },
  description:
    'NRG builds websites, online stores, web apps and fixes for existing sites in Sofia, with Next.js and TypeScript.',
  applicationName: 'NRG',
  keywords: ['web developer Sofia', 'website development', 'online store', 'web app', 'website redesign', 'portfolio', 'web development', 'Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
  authors: [{ name: 'NRG', url: `${SITE_URL}/about` }],
  creator: 'NRG',
  icons: {
    // SVG first (adapts to light/dark tabs); the ICO is the fallback. sizes="32x32" on the ICO
    // stops Chromium from preferring it over the SVG.
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
      { url: '/icon-light.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'NRG — Websites, Online Stores and Web Apps',
    description:
      'Websites, online stores, web apps and fixes for existing sites. Built with Next.js and TypeScript by NRG in Sofia.',
    siteName: 'NRG',
    images: [
      {
        url: '/og-image?page=home',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'NRG — websites, online stores and web apps',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NRG — Websites, Online Stores and Web Apps',
    description:
      'Websites, online stores, web apps and fixes for existing sites. Built with Next.js and TypeScript by NRG in Sofia.',
    images: ['/og-image?page=home'],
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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#020817',
}

const portfolioWidgetId = '3325a8b31de643bfbbba9300a8a5f3c7'

// Always resolve headers()/nonce per request so the SSR HTML and the hydrated tree share one value.
export const dynamic = 'force-dynamic'

function readRequestNonce(): string | undefined {
  const headerStore = headers()
  const direct = headerStore.get('x-nonce')
  if (direct) return direct
  // Fallback: middleware also puts the nonce on the request CSP Next forwards.
  const csp = headerStore.get('content-security-policy') ?? ''
  return csp.match(/'nonce-([^']+)'/)?.[1]
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const nonce = readRequestNonce()
  const locale = headers().get('x-site-locale') === 'bg' ? 'bg' : 'en'
  const chat = await chatAvailable(portfolioWidgetId)
  // Only set nonce when present — `nonce=""` hydrates as Server "" vs Client "<value>".
  const nonceProps = nonce ? { nonce } : {}
  return (
    // Theme is dark-only; class on <html> avoids next-themes' inline script (CSP nonce mismatch → React #418).
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className={`${plusJakartaSans.variable} ${syne.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {/* Keep out of <head>: Next can hoist/dedupe head scripts and drop the nonce attribute. */}
        <script
          {...nonceProps}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: THEME_FAVICON_JS }}
        />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
        >
          {locale === 'bg' ? 'Към съдържанието' : 'Skip to content'}
        </a>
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
          <BackToTopButton label={locale === 'bg' ? 'Нагоре' : 'Back to top'} />
        </LightPillarSettingsProvider>
        <AudienceMeasurement />
        <CampaignConsent locale={locale} />
        {chat && (
          <>
            <WidgetContactPrefill widgetId={portfolioWidgetId} />
            {/* The chat frame is over half of a page's weight, so it waits until the page has loaded. */}
            <Script
              {...nonceProps}
              strategy="lazyOnload"
              src="https://app.nrgtrw.com/widget.js"
              data-nrg-widget={portfolioWidgetId}
              data-nrg-contact-prefill=""
              data-nrg-primary="#3B82F6"
              data-nrg-surface="#0B1220"
            />
          </>
        )}
        {/* Chat is refused by the CRM: offer the contact page instead of a dead button. */}
        {!chat && (
          <Link
            href={localizedPath('/contact', locale)}
            className="fixed bottom-4 right-16 z-40 inline-flex min-h-11 items-center rounded-full border border-white/20 bg-[#0B1220] px-4 text-sm text-white shadow-lg hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {siteText(locale, 'Message us', 'Пишете ни')}
          </Link>
        )}
      </body>
    </html>
  )
}
