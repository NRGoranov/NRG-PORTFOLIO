import HomePageClient from '@/components/home/HomePageClient'
import { JsonLd } from '@/components/site/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { person, SITE_URL } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Web Development & Website Redesign in Sofia | NRG',
  description:
    'Custom business websites, online stores, web apps and website redesigns by Nikolay Goranov in Sofia. Browse projects, starting prices and ongoing support.',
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
            name: 'NRG · Nikolay Goranov',
            url: SITE_URL,
            description:
              'Custom websites, web apps and redesign work by full-stack developer Nikolay Goranov in Sofia.',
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
