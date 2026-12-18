import AboutPageClient from '@/components/about/AboutPageClient'
import { JsonLd } from '@/components/site/JsonLd'
import { personSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About NRG — Web Developer in Sofia',
  description:
    'NRG builds business websites, online stores, custom web apps and the NRG restaurant platform from Sofia. See how projects are scoped and delivered.',
  path: '/about',
  image: '/og-image?page=about',
})

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personSchema} />
      <AboutPageClient />
    </>
  )
}
