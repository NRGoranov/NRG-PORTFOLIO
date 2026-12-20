import { describe, expect, it } from 'vitest'
import { clothingItems } from '@/data/clothing'
import { projects } from '@/data/projects'
import { isMissingPage } from './missing-page'

describe('missing pages', () => {
  it('keeps every real page and refuses unknown slugs', () => {
    const real = [...projects.flatMap((p) => [`/projects/${p.slug}`, `/bg/proekti/${p.slug}`]), ...clothingItems.map((c) => `/clothing/${c.slug}`)]
    for (const path of [...real, '/projects', '/bg/proekti', '/clothing', '/clothing/wishlist', '/', '/contact', '/notes', '/bg/belezhki/hours/tiktok']) expect(isMissingPage(path), path).toBe(false)
    for (const path of ['/projects/nope', '/bg/proekti/nope', '/clothing/nope', '/notes/nope', '/bg/belezhki/hours/myspace', '/observations', '/bg/nablyudeniya']) expect(isMissingPage(path), path).toBe(true)
  })
})
