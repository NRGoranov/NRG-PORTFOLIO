import { siteBg } from './site-bg'

export type SiteLocale = 'en' | 'bg'

const bulgarianPaths: Record<string, string> = {
  '/': '/bg',
  '/services': '/bg/uslugi',
  '/projects': '/bg/proekti',
  '/about': '/bg/za-men',
  '/faq': '/bg/vaprosi',
  '/contact': '/bg/kontakt',
  '/privacy': '/bg/poveritelnost',
  '/restaurant-websites': '/bg/sait-za-restoranti',
  '/case-studies/gola-server-response-time': '/bg/kazusi/gola-vreme-za-otgovor',
  '/notes': '/bg/belezhki',
  '/observations': '/bg/nablyudeniya',
}

export function localeForPath(path: string): SiteLocale {
  return path === '/bg' || path.startsWith('/bg/') ? 'bg' : 'en'
}

// Project and note pages exist in both languages, so they pair by prefix instead of one entry each.
const bulgarianPrefixes: [string, string][] = [['/projects/', '/bg/proekti/'], ['/notes/', '/bg/belezhki/']]

function bulgarianPath(path: string): string | undefined {
  if (bulgarianPaths[path]) return bulgarianPaths[path]
  const pair = bulgarianPrefixes.find(([en]) => path.startsWith(en))
  return pair && path.replace(pair[0], pair[1])
}

export function localizedPath(path: string, locale: SiteLocale): string {
  const [base] = path.split(/[?#]/, 1)
  const bg = locale === 'bg' ? bulgarianPath(base) : undefined
  return bg ? bg + path.slice(base.length) : path
}

export function alternatePaths(path: string) {
  const pair = bulgarianPrefixes.find(([, bg]) => path.startsWith(bg))
  const en = pair ? path.replace(pair[1], pair[0]) : (Object.keys(bulgarianPaths).find((key) => key === path || bulgarianPaths[key] === path) ?? path)
  const bg = bulgarianPath(en)
  return bg ? { en, bg } : undefined
}

export function siteText(locale: SiteLocale, en: string, bg: string): string {
  return locale === 'bg' ? bg : en
}

export function translate(locale: SiteLocale, text: string): string {
  return locale === 'bg' ? siteBg[text] ?? text : text
}
