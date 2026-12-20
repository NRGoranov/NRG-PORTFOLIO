import { NextResponse } from 'next/server'
import { observationsState } from '@/config/notes'
import { isSmtpConfigured, sendOwnerEmail } from '@/lib/mail'
import { clientIp, rateLimit, rateLimitContactIdentity } from '@/lib/lead-form/rate-limit'
import { verifyTurnstile } from '@/lib/lead-form/turnstile'
import { LeadBotError, LeadValidationError } from '@/lib/lead-form/validate'
import { parseObservationRequest } from '@/lib/observations'

export const dynamic = 'force-dynamic'

const reply = (message: string, status = 200) => NextResponse.json({ ok: status === 200, message }, { status })
const RECEIVED = 'Thank you. We reply when we have looked properly.'
const FAILED = 'The request could not be sent. Please try again later.'

// The visitor gets no automatic email: they agreed to one email, the observations themselves.
export async function POST(req: Request) {
  const state = observationsState()
  if (state === 'off') return reply('Not found.', 404)
  if (state === 'full') return reply("This week's places are taken. Try again Monday.", 409)
  if (!(req.headers.get('content-type') ?? '').includes('application/json')) return reply('Invalid request.', 415)

  const ip = clientIp(req)
  if (!rateLimit(ip).ok) return reply('Too many requests. Please try again in a few minutes.', 429)

  try {
    const raw = await req.text()
    if (raw.length > 8 * 1024) return reply('Invalid request.', 413)
    const request = parseObservationRequest(JSON.parse(raw))
    if (!rateLimitContactIdentity(request.email).ok) return reply('Too many requests. Please try again later.', 429)
    if (!(await verifyTurnstile(request.turnstileToken, ip))) return reply('We could not verify you are human. Please refresh and try again.', 400)
    if (!isSmtpConfigured()) return reply(FAILED, 503)

    const { source } = request
    await sendOwnerEmail({
      subject: `[Observations] ${new URL(request.url).hostname}`,
      replyTo: request.email,
      text: [
        `Website: ${request.url}`,
        `Email: ${request.email}`,
        `Asked in: ${request.locale === 'bg' ? 'Bulgarian' : 'English'}`,
        ...(request.worry ? ['', 'What worries them:', request.worry] : []),
        ...(source ? ['', `Source (visitor accepted): ${source.source} / ${source.medium} / ${source.campaign}${source.content ? ` / ${source.content}` : ''}`] : []),
        '',
        'They asked for one email with three observations. Delete this request 90 days after replying unless they write back.',
      ].join('\n'),
    })
    return reply(RECEIVED)
  } catch (error) {
    if (error instanceof LeadBotError) return reply(RECEIVED)
    if (error instanceof LeadValidationError) return reply(error.message, 400)
    if (error instanceof SyntaxError) return reply('Invalid request.', 400)
    console.error('Observation request failed', error instanceof Error ? error.message : error)
    return reply(FAILED, 500)
  }
}
