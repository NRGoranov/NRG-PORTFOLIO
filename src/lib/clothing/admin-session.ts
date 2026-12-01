import { createHash, createHmac, timingSafeEqual } from 'crypto'

/**
 * Wishlist admin session: a signed, httpOnly cookie instead of resending the password.
 * Token = `<expiresAtMs>.<hmac>` where the HMAC (SHA-256, keyed by CLOTHING_ADMIN_SESSION_SECRET)
 * also covers a hash of the current admin password, so changing either env var logs everyone out.
 */
export const ADMIN_COOKIE = 'nrg_wl_admin'
export const ADMIN_SESSION_SECONDS = 8 * 60 * 60

function secret(): string | null {
  const value = process.env.CLOTHING_ADMIN_SESSION_SECRET?.trim()
  return value && value.length >= 32 ? value : null
}

function password(): string | null {
  return process.env.CLOTHING_ADMIN_PASSWORD?.trim() || null
}

export function isAdminConfigured(): boolean {
  return Boolean(secret() && password())
}

function sign(expiresAt: number): string | null {
  const key = secret()
  const pw = password()
  if (!key || !pw) return null
  const pwHash = createHash('sha256').update(pw).digest('hex')
  return createHmac('sha256', key).update(`wishlist-admin:${expiresAt}:${pwHash}`).digest('base64url')
}

function safeEqual(a: string, b: string): boolean {
  // Hash both sides so lengths match and the compare is constant-time.
  const ha = createHash('sha256').update(a).digest()
  const hb = createHash('sha256').update(b).digest()
  return timingSafeEqual(ha, hb)
}

export function verifyClothingAdminPassword(candidate: string): boolean {
  const expected = password()
  if (!expected || !candidate) return false
  return safeEqual(candidate, expected)
}

export function createAdminSessionToken(now = Date.now()): string | null {
  const expiresAt = now + ADMIN_SESSION_SECONDS * 1000
  const sig = sign(expiresAt)
  return sig ? `${expiresAt}.${sig}` : null
}

export function verifyAdminSessionToken(token: string | undefined | null, now = Date.now()): boolean {
  if (!token) return false
  const [expRaw, sig, extra] = token.split('.')
  if (!expRaw || !sig || extra !== undefined || !/^\d{10,16}$/.test(expRaw)) return false
  const expiresAt = Number(expRaw)
  if (!Number.isFinite(expiresAt) || expiresAt <= now) return false
  const expected = sign(expiresAt)
  if (!expected) return false
  return safeEqual(sig, expected)
}

export function readCookie(req: Request, name: string): string | null {
  const header = req.headers.get('cookie')
  if (!header) return null
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    if (part.slice(0, idx).trim() === name) return decodeURIComponent(part.slice(idx + 1).trim())
  }
  return null
}

export function isAdminRequest(req: Request): boolean {
  return verifyAdminSessionToken(readCookie(req, ADMIN_COOKIE))
}

export function adminCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge,
  }
}
