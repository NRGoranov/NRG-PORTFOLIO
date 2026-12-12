import { MetadataRoute } from 'next'
import { landingIds, landingPaths } from '@/config/landing'
import { projects } from '@/data/projects'
import { SITE_URL } from '@/lib/site'
import { alternatePaths } from '@/lib/site-locale'

type Entry = MetadataRoute.Sitemap[number]

// English/Bulgarian pairs get reciprocal hreflang alternates (same pairs as the page <link> tags).
function page(path: string, extra: Partial<Entry> = {}): Entry[] {
  const alt = alternatePaths(path)
  const abs = (p: string) => (p === '/' ? SITE_URL : `${SITE_URL}${p}`)
  const pair = alt && { alternates: { languages: { en: abs(alt.en), bg: abs(alt.bg), 'x-default': abs(alt.en) } } }
  const paths = alt ? [alt.en, alt.bg] : [path]
  return paths.map((p) => ({ url: abs(p), ...extra, ...pair }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    ...page('/', { changeFrequency: 'monthly', priority: 1 }),
    ...page('/projects', { changeFrequency: 'weekly', priority: 0.9 }),
    ...page('/services', { changeFrequency: 'monthly', priority: 0.9 }),
    ...page('/faq', { changeFrequency: 'monthly', priority: 0.8 }),
    ...page('/about', { changeFrequency: 'monthly', priority: 0.7 }),
    ...page('/contact', { changeFrequency: 'monthly', priority: 0.7 }),
    ...page('/privacy', { changeFrequency: 'yearly', priority: 0.3 }),
    ...page('/legal', { changeFrequency: 'yearly', priority: 0.3 }),
  ]

  // Paired pages are emitted once with both languages; Bulgarian-only pages stand alone.
  const landingPages = landingIds.flatMap((id) => page(landingPaths[id].en ?? landingPaths[id].bg!, { changeFrequency: 'monthly', priority: 0.8 }))

  const projectPages = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Clothing stays off the public sitemap / nav; routes remain reachable by direct URL.
  return [...staticPages, ...landingPages, ...projectPages]
}
