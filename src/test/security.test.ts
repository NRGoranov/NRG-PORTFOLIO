import { describe, expect, it, beforeEach } from 'vitest'
import {
  createAdminSessionToken,
  verifyAdminSessionToken,
  verifyClothingAdminPassword,
} from '@/lib/clothing/admin-session'
import { limit } from '@/lib/lead-form/rate-limit'
import { buildCsp } from '@/lib/csp'

describe('wishlist admin session', () => {
  beforeEach(() => {
    process.env.CLOTHING_ADMIN_PASSWORD = 'correct horse'
    process.env.CLOTHING_ADMIN_SESSION_SECRET = 'x'.repeat(48)
  })

  it('checks the password', () => {
    expect(verifyClothingAdminPassword('correct horse')).toBe(true)
    expect(verifyClothingAdminPassword('correct hors')).toBe(false)
    expect(verifyClothingAdminPassword('')).toBe(false)
  })

  it('accepts its own token and rejects tampered or expired ones', () => {
    const now = Date.now()
    const token = createAdminSessionToken(now)!
    expect(verifyAdminSessionToken(token, now)).toBe(true)
    const [exp, sig] = token.split('.')
    expect(verifyAdminSessionToken(`${Number(exp) + 1}.${sig}`, now)).toBe(false)
    expect(verifyAdminSessionToken(`${exp}.${sig}x`, now)).toBe(false)
    expect(verifyAdminSessionToken(token, Number(exp) + 1)).toBe(false)
  })

  it('invalidates sessions when the password changes', () => {
    const token = createAdminSessionToken()!
    process.env.CLOTHING_ADMIN_PASSWORD = 'new password'
    expect(verifyAdminSessionToken(token)).toBe(false)
  })

  it('refuses to sign without a long secret', () => {
    process.env.CLOTHING_ADMIN_SESSION_SECRET = 'short'
    expect(createAdminSessionToken()).toBeNull()
  })
})

describe('rate limiter', () => {
  it('blocks after max hits within the window', () => {
    const opts = { windowMs: 1000, max: 2 }
    expect(limit('t', 'a', opts, 0).ok).toBe(true)
    expect(limit('t', 'a', opts, 10).ok).toBe(true)
    expect(limit('t', 'a', opts, 20).ok).toBe(false)
    expect(limit('t', 'b', opts, 20).ok).toBe(true)
    expect(limit('t', 'a', opts, 1500).ok).toBe(true)
  })
})

describe('csp', () => {
  it('uses a nonce and no unsafe-inline scripts in production', () => {
    const csp = buildCsp('abc')
    expect(csp).toContain("'nonce-abc'")
    expect(csp).toContain("'strict-dynamic'")
    expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/)
    expect(csp).not.toContain('unsafe-eval')
    expect(csp).toContain("frame-ancestors 'none'")
  })
})
