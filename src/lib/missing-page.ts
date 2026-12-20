import { observationsState, resolveNotePath } from '@/config/notes'
import { getClothingItem } from '@/data/clothing'
import { projects } from '@/data/projects'

/**
 * Detail addresses with nothing behind them. The root loading screen sends 200 before a page can call
 * notFound(), so the middleware has to decide this for the response to be a real 404.
 */
export function isMissingPage(pathname: string): boolean {
  // Unknown note paths, and the observations pages while the pilot is closed.
  const note = /^\/(?:notes|bg\/belezhki)(\/.*)?$/.exec(pathname)
  if (note) return !resolveNotePath(note[1]?.split('/').filter(Boolean))
  if (/^\/(?:observations|bg\/nablyudeniya)\/?$/.test(pathname)) return observationsState() === 'off'
  const project = /^\/(?:projects|bg\/proekti)\/([^/]+)\/?$/.exec(pathname)
  if (project) return !projects.some((p) => p.slug === project[1])
  const clothing = /^\/clothing\/([^/]+)\/?$/.exec(pathname)
  return clothing !== null && clothing[1] !== 'wishlist' && !getClothingItem(clothing[1])
}
