import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  absolute?: boolean
  index?: boolean
  image?: string
}

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
  index = true,
  image,
}: PageMetadataInput): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image}`
    : `${SITE_URL}/og-image`

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: 'NRG Portfolio',
      type: 'website',
      locale: 'en_US',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}
