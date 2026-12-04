import ContactPageClient from '@/components/contact/ContactPageClient'
import { JsonLd } from '@/components/site/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { person, SITE_URL } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Contact — Send a project request',
  description:
    'Send a project request to Nikolay Goranov or get in touch by email and phone. Sofia-based full-stack developer for websites, stores, and web apps.',
  path: '/contact',
  image: '/og-image?page=contact',
})

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact — Send a project request | Get In Touch',
          url: `${SITE_URL}/contact`,
          description:
            'Send a project request to Nikolay Goranov or get in touch by email and phone.',
          mainEntity: {
            '@type': 'Person',
            name: person.name,
            email: person.email,
            telephone: person.phone,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Sofia',
              addressCountry: 'BG',
            },
            url: `${SITE_URL}/about`,
          },
        }}
      />
      <ContactPageClient />
    </>
  )
}
