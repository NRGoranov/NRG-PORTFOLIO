import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import { alternatePaths } from '@/lib/site-locale'

const SITE_NAME = 'NRG · Nikolay Goranov'
const TITLE_SUFFIX = 'NRG' // short on purpose: the long form pushed titles past Google's ~60 characters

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
  const alternates = alternatePaths(path)
  const fullTitle = absolute ? title : `${title} | ${TITLE_SUFFIX}`
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image}`
    : `${SITE_URL}/og-image?page=home`

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(alternates && {
        languages: {
          en: alternates.en === '/' ? SITE_URL : `${SITE_URL}${alternates.en}`,
          bg: `${SITE_URL}${alternates.bg}`,
          'x-default': alternates.en === '/' ? SITE_URL : `${SITE_URL}${alternates.en}`,
        },
      }),
    },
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
