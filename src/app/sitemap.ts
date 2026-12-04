import { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/projects`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/services`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/bg` },
    { url: `${SITE_URL}/bg/uslugi` },
    { url: `${SITE_URL}/bg/proekti` },
    { url: `${SITE_URL}/bg/za-men` },
    { url: `${SITE_URL}/bg/vaprosi` },
    { url: `${SITE_URL}/bg/kontakt` },
    { url: `${SITE_URL}/faq`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const projectPages = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Clothing stays off the public sitemap / nav; routes remain reachable by direct URL.
  return [...staticPages, ...projectPages]
}
