import { projects } from '@/data/projects'
import { projectsBg } from '@/data/projects-bg'
import { localizedPath } from '@/lib/site-locale'
import { person, SITE_URL } from '@/lib/site'

const WEBSITE_DESCRIPTION = {
  en: 'Custom websites, web apps and redesign work by full-stack developer Nikolay Goranov in Sofia.',
  bg: 'Фирмени сайтове, уеб приложения и редизайн от Николай Горанов, уеб разработчик в София.',
} as const

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  url: `${SITE_URL}/about`,
  email: person.email,
  telephone: person.phone,
  jobTitle: 'Full-Stack Developer',
  address: { '@type': 'PostalAddress', addressLocality: 'Sofia', addressCountry: 'BG' },
  sameAs: [person.github, person.linkedin, person.instagram],
}

export function websiteSchema(locale: 'en' | 'bg') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NRG · Nikolay Goranov',
    url: locale === 'bg' ? `${SITE_URL}/bg` : SITE_URL,
    inLanguage: locale,
    description: WEBSITE_DESCRIPTION[locale],
  }
}

/** Project index as a CollectionPage; entries link to the existing project detail pages. */
export function projectsCollectionSchema(locale: 'en' | 'bg') {
  const path = locale === 'bg' ? '/bg/proekti' : '/projects'
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: `${SITE_URL}${path}`,
    inLanguage: locale,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: (locale === 'bg' ? projectsBg : projects).map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.title,
        url: `${SITE_URL}${localizedPath(`/projects/${p.slug}`, locale)}`,
      })),
    },
  }
}
