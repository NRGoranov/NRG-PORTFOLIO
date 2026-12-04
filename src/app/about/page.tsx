import AboutPageClient from '@/components/about/AboutPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Nikolay Goranov — Web Developer in Sofia',
  description:
    'Nikolay Goranov builds business websites, online stores, custom web apps and NRG CRM from Sofia. See how he scopes and delivers website projects.',
  path: '/about',
  image: '/og-image?page=about',
})

export default function AboutPage() {
  return <AboutPageClient />
}
