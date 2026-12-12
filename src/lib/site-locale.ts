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
  '/legal': '/bg/pravna-informatsiya',
  '/restaurant-websites': '/bg/sait-za-restoranti',
  '/case-studies/gola-server-response-time': '/bg/kazusi/gola-vreme-za-otgovor',
}

export function localeForPath(path: string): SiteLocale {
  return path === '/bg' || path.startsWith('/bg/') ? 'bg' : 'en'
}

// Every project page exists in both languages, so they pair by slug instead of one entry each.
function bulgarianPath(path: string): string | undefined {
  return bulgarianPaths[path] ?? (path.startsWith('/projects/') ? path.replace('/projects/', '/bg/proekti/') : undefined)
}

export function localizedPath(path: string, locale: SiteLocale): string {
  const [base] = path.split(/[?#]/, 1)
  const bg = locale === 'bg' ? bulgarianPath(base) : undefined
  return bg ? bg + path.slice(base.length) : path
}

export function alternatePaths(path: string) {
  const en = path.startsWith('/bg/proekti/')
    ? path.replace('/bg/proekti/', '/projects/')
    : (Object.keys(bulgarianPaths).find((key) => key === path || bulgarianPaths[key] === path) ?? path)
  const bg = bulgarianPath(en)
  return bg ? { en, bg } : undefined
}

export function siteText(locale: SiteLocale, en: string, bg: string): string {
  return locale === 'bg' ? bg : en
}

export function translate(locale: SiteLocale, text: string): string {
  return locale === 'bg' ? siteBg[text] ?? text : text
}
