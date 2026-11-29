import HomePageClient from '@/components/home/HomePageClient'
import { JsonLd } from '@/components/site/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { person, SITE_URL } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Nikolay Goranov — Full-Stack Developer',
  description:
    'Portfolio of Nikolay Goranov in Sofia: web development projects built with Next.js, TypeScript, and related tools. Browse the work and get in touch.',
  path: '/',
  absolute: true,
})

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'NRG Portfolio',
            url: SITE_URL,
            description:
              'Portfolio of Nikolay Goranov: modern web development projects and contact.',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: person.name,
            url: `${SITE_URL}/about`,
            email: person.email,
            telephone: person.phone,
            jobTitle: 'Full-Stack Developer',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Sofia',
              addressCountry: 'BG',
            },
            sameAs: [person.github, person.linkedin, person.instagram],
          },
        ]}
      />
      <HomePageClient />
    </>
  )
}
