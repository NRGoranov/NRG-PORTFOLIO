import { NextResponse } from 'next/server'
import { z } from 'zod'
import {
  addWishlistEntry,
  countWishlistEntries,
  isEmailOnWishlist,
  listWishlistEntries,
  removeWishlistEntry,
} from '@/lib/clothing/wishlist-store'
import { isAdminRequest } from '@/lib/clothing/admin-session'
import { clientIp, limit } from '@/lib/lead-form/rate-limit'
import { getClothingItem } from '@/data/clothing'

export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 4 * 1024
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const bodySchema = z.object({
  intent: z.enum(['join', 'status', 'withdraw']).optional().default('join'),
  slug: z.string().trim().min(1).max(80),
  email: z.string().trim().toLowerCase().max(254),
  name: z.string().trim().max(120).optional(),
  website: z.string().max(200).optional().default(''),
  consent: z.boolean().optional(),
})

const tooMany = (retryAfterSeconds: number) =>
  NextResponse.json(
    { ok: false, message: 'Too many requests. Please try again in a few minutes.' },
    { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } },
  )

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const slug = searchParams.get('slug')?.trim()

    if (!slug || slug.length > 80 || !getClothingItem(slug)) {
      return NextResponse.json({ ok: false, message: 'Missing slug.' }, { status: 400 })
    }

    if (isAdminRequest(req)) {
      const entries = await listWishlistEntries(slug)
      return NextResponse.json(
        {
          ok: true,
          admin: true,
          count: entries.length,
          entries: entries.map((entry) => ({
            id: entry.id,
            email: entry.email,
            name: entry.name,
            createdAt: entry.createdAt,
          })),
        },
        { headers: { 'Cache-Control': 'private, no-store' } },
      )
    }

    const read = limit('wishlist-read', clientIp(req), { windowMs: 60 * 1000, max: 60 })
    if (!read.ok) return tooMany(read.retryAfterSeconds)

    const count = await countWishlistEntries(slug)
    return NextResponse.json({ ok: true, count })
  } catch (error) {
    console.error('Wishlist read failed', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ ok: false, message: 'Unable to load the wishlist.' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const ip = clientIp(req)
  const byIp = limit('wishlist-write-ip', ip, { windowMs: 10 * 60 * 1000, max: 10 })
  if (!byIp.ok) return tooMany(byIp.retryAfterSeconds)

  try {
    const raw = await req.text()
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, message: 'Invalid submission.' }, { status: 413 })
    }
    let json: unknown
    try {
      json = JSON.parse(raw)
    } catch {
      return NextResponse.json({ ok: false, message: 'Invalid submission.' }, { status: 400 })
    }

    const parsed = bodySchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Slug and a valid email are required.' }, { status: 400 })
    }
    const body = parsed.data

    if (body.website) {
      return NextResponse.json({ ok: false, message: 'Invalid submission.' }, { status: 400 })
    }

    const item = getClothingItem(body.slug)
    if (!item) {
      return NextResponse.json({ ok: false, message: 'Unknown item.' }, { status: 400 })
    }
    const { slug, email } = body

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, message: 'Invalid email format.' }, { status: 400 })
    }

    const byEmail = limit('wishlist-write-email', email, { windowMs: 60 * 60 * 1000, max: 6 })
    if (!byEmail.ok) return tooMany(byEmail.retryAfterSeconds)

    if (body.intent === 'status') {
      const onList = await isEmailOnWishlist(slug, email)
      return NextResponse.json({ ok: true, onList })
    }

    if (body.intent === 'withdraw') {
      await removeWishlistEntry(slug, email)
      return NextResponse.json({
        ok: true,
        message: 'If that email was on the list, it has been removed.',
      })
    }

    if (body.consent !== true) {
      return NextResponse.json(
        { ok: false, message: 'Consent to this email is required.' },
        { status: 400 },
      )
    }

    await addWishlistEntry({
      slug,
      email,
      name: body.name || null,
      consentAt: new Date().toISOString(),
    })

    const message =
      item.status === 'interest-gated'
        ? 'Interest signal received. The counter just moved — thank you.'
        : 'You are on the wishlist. We will email you when the drop is ready.'

    return NextResponse.json({ ok: true, message })
  } catch (error) {
    console.error('Wishlist write failed', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ ok: false, message: 'Unable to update the wishlist.' }, { status: 500 })
  }
}
