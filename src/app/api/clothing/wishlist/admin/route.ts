import { NextResponse } from 'next/server'
import {
  ADMIN_COOKIE,
  ADMIN_SESSION_SECONDS,
  adminCookieOptions,
  createAdminSessionToken,
  isAdminConfigured,
  isAdminRequest,
  verifyClothingAdminPassword,
} from '@/lib/clothing/admin-session'
import { clientIp, limit } from '@/lib/lead-form/rate-limit'

export const dynamic = 'force-dynamic'

const noStore = { 'Cache-Control': 'no-store' }

/** Is this browser signed in as wishlist admin? */
export async function GET(req: Request) {
  return NextResponse.json({ ok: true, admin: isAdminRequest(req) }, { headers: noStore })
}

/** Sign in: checks the admin password once and sets a signed httpOnly session cookie. */
export async function POST(req: Request) {
  const attempt = limit('wishlist-admin-login', clientIp(req), { windowMs: 15 * 60 * 1000, max: 5 })
  if (!attempt.ok) {
    return NextResponse.json(
      { ok: false, message: 'Too many attempts. Try again later.' },
      { status: 429, headers: { ...noStore, 'Retry-After': String(attempt.retryAfterSeconds) } },
    )
  }
  if (!isAdminConfigured()) {
    return NextResponse.json({ ok: false, message: 'Admin access is not configured.' }, { status: 503, headers: noStore })
  }

  let password = ''
  try {
    const body = (await req.json()) as { password?: unknown }
    password = typeof body.password === 'string' ? body.password.trim().slice(0, 256) : ''
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400, headers: noStore })
  }

  if (!verifyClothingAdminPassword(password)) {
    return NextResponse.json({ ok: false, message: 'Invalid admin password.' }, { status: 401, headers: noStore })
  }

  const token = createAdminSessionToken()
  if (!token) {
    return NextResponse.json({ ok: false, message: 'Admin access is not configured.' }, { status: 503, headers: noStore })
  }
  const res = NextResponse.json({ ok: true, admin: true }, { headers: noStore })
  res.cookies.set(ADMIN_COOKIE, token, adminCookieOptions(ADMIN_SESSION_SECONDS))
  return res
}

/** Sign out. */
export async function DELETE() {
  const res = NextResponse.json({ ok: true, admin: false }, { headers: noStore })
  res.cookies.set(ADMIN_COOKIE, '', adminCookieOptions(0))
  return res
}
