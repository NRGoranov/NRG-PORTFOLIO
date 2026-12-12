import { existsSync } from 'fs'
import { describe, expect, it } from 'vitest'
import { projects } from '@/data/projects'
import { showcases } from '@/data/showcase'
import { showcaseTextBg } from '@/data/showcase-bg'
import { projectsBg } from '@/data/projects-bg'
import { alternatePaths } from '@/lib/site-locale'
import { ProjectSchema } from '@/types/project'

describe('project showcase data', () => {
  it('every project is valid, has a showcase, and every screen exists on both devices', () => {
    expect(Object.keys(showcases).sort()).toEqual(projects.map((p) => p.slug).sort())
    for (const project of projects) {
      ProjectSchema.parse({ ...project, liveUrl: project.liveUrl?.startsWith('/') ? `https://nrgtrw.com${project.liveUrl}` : project.liveUrl })
      expect(existsSync(`public${project.coverImage}`), project.coverImage).toBe(true)
      for (const [id] of showcases[project.slug].screens)
        for (const d of ['d', 'm']) expect(existsSync(`public/showcase/${project.slug}/${id}-${d}.jpg`), `${project.slug}/${id}-${d}`).toBe(true)
    }
  })
  it('Bulgarian pages mirror the English ones and keep each classification explicit', () => {
    expect(Object.keys(showcaseTextBg).sort()).toEqual(Object.keys(showcases).sort())
    for (const [slug, en] of Object.entries(showcases)) {
      const bg = showcaseTextBg[slug]
      expect(bg.screens.length, slug).toBe(en.screens.length)
      expect(bg.highlights.length, slug).toBe(en.highlights.length)
      expect(Boolean(bg.note), slug).toBe(Boolean(en.note))
      const project = projectsBg.find((p) => p.slug === slug)!
      expect(project.shortDescription, slug).toMatch(/[а-я]/)
      expect(project.longDescription, slug).toMatch(/[а-я]/)
      const marker = { client: /Клиентски/, demo: /Измислен/, prototype: /Прототип/, concept: /Концепция/, competition: /2-ро място/ }[en.kind]
      expect(project.shortDescription, slug).toMatch(marker)
      expect(alternatePaths(`/bg/proekti/${slug}`)).toEqual({ en: `/projects/${slug}`, bg: `/bg/proekti/${slug}` })
      expect(alternatePaths(`/projects/${slug}`)?.bg).toBe(`/bg/proekti/${slug}`)
    }
  })
})
