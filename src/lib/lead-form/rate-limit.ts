/**
 * Small in-memory sliding-window rate limiter.
 * It is per server instance (Vercel may run several), which is enough to stop one
 * client hammering an endpoint. The contact form also has a honeypot, a minimum
 * fill time and (when keys are set) Cloudflare Turnstile for distributed abuse.
 * No free durable store is configured; swap the Map for Upstash/Redis if one is added.
 */
type Bucket = { windowMs: number; max: number; hits: Map<string, number[]> }

const buckets = new Map<string, Bucket>()

function bucket(name: string, windowMs: number, max: number): Bucket {
  let b = buckets.get(name)
  if (!b) {
    b = { windowMs, max, hits: new Map() }
    buckets.set(name, b)
  }
  return b
}

export type RateLimitResult = { ok: boolean; retryAfterSeconds: number }

/** Records one hit for `key` in the named bucket and reports whether it is allowed. */
export function limit(
  name: string,
  key: string,
  opts: { windowMs: number; max: number },
  now = Date.now(),
): RateLimitResult {
  const b = bucket(name, opts.windowMs, opts.max)
  const recent = (b.hits.get(key) ?? []).filter((t) => now - t < b.windowMs)
  if (recent.length >= b.max) {
    b.hits.set(key, recent)
    return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((b.windowMs - (now - recent[0])) / 1000)) }
  }
  recent.push(now)
  b.hits.set(key, recent)
  if (b.hits.size > 5000) {
    b.hits.forEach((v, k) => {
      if (!v.some((t) => now - t < b.windowMs)) b.hits.delete(k)
    })
  }
  return { ok: true, retryAfterSeconds: 0 }
}

const CONTACT_WINDOW_MS = 10 * 60 * 1000

/** Contact form: 5 submissions per IP per 10 minutes. */
export function rateLimit(ip: string, now = Date.now()): RateLimitResult {
  return limit('contact-ip', ip, { windowMs: CONTACT_WINDOW_MS, max: 5 }, now)
}

/** Contact form: 3 submissions per email or phone per hour, whatever IP they come from. */
export function rateLimitContactIdentity(identity: string, now = Date.now()): RateLimitResult {
  return limit('contact-identity', identity.trim().toLowerCase(), { windowMs: 60 * 60 * 1000, max: 3 }, now)
}

export function clientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers.get('x-real-ip')?.trim() || 'unknown'
}
