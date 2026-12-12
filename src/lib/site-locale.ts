import { siteBg } from './site-bg'

export type SiteLocale = 'en' | 'bg'

const bulgarianPaths: Record<string, string> = {
  '/': '/bg',
  '/services': '/bg/uslugi',
  '/projects': '/bg/proekti',
  '/about': '/bg/za-men',
  '/faq': '/bg/vaprosi',
  '/contact': '/bg/kontakt',
  '/restaurant-websites': '/bg/sait-za-restoranti',
  '/case-studies/gola-server-response-time': '/bg/kazusi/gola-vreme-za-otgovor',
}

export function localeForPath(path: string): SiteLocale {
  return path === '/bg' || path.startsWith('/bg/') ? 'bg' : 'en'
}

export function localizedPath(path: string, locale: SiteLocale): string {
  const [base] = path.split(/[?#]/, 1)
  return locale === 'bg' && bulgarianPaths[base] ? bulgarianPaths[base] + path.slice(base.length) : path
}

export function alternatePaths(path: string) {
  const match = Object.entries(bulgarianPaths).find(([en, bg]) => path === en || path === bg)
  return match ? { en: match[0], bg: match[1] } : undefined
}

export function siteText(locale: SiteLocale, en: string, bg: string): string {
  return locale === 'bg' ? bg : en
}

export function translate(locale: SiteLocale, text: string): string {
  return locale === 'bg' ? siteBg[text] ?? text : text
}
