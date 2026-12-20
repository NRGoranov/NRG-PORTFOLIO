import { afterEach, describe, expect, it, vi } from 'vitest'
import { notes, resolveNotePath } from '@/config/notes'

describe('unapproved notes', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('do not exist in production, and every note has a demonstration in both languages', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    for (const n of notes) {
      expect(!!resolveNotePath([n.slug])).toBe(n.live)
      for (const d of [n.demo, n.bg.demo]) expect(d.before.length && d.after.length).toBeTruthy()
    }
    vi.stubEnv('VERCEL_ENV', 'preview')
    expect(resolveNotePath(['door'])?.note?.slug).toBe('door')
  })
})
