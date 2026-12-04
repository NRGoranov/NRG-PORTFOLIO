import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'

const SITE_NAME = 'NRG · Nikolay Goranov'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  absolute?: boolean
  index?: boolean
  image?: string
  locale?: string
}

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
  index = true,
  image,
  locale = 'en_US',
}: PageMetadataInput): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  const fullTitle = absolute ? title : `${title} | ${SITE_NAME}`
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image}`
    : `${SITE_URL}/og-image?page=home`

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website',
      locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle, type: 'image/png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  }
}
