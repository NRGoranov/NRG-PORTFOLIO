import { z } from 'zod'
import { LEAD_FORM_MIN_FILL_MS } from '@/config/lead-form'
import { parseCampaign } from '@/lib/campaign-source'
import { isValidEmail } from '@/lib/lead-form/rules'
import { LeadBotError, LeadValidationError } from '@/lib/lead-form/validate'

const schema = z.object({
  url: z.string().trim().max(200),
  email: z.string().trim().max(254),
  worry: z.string().max(500).optional().default(''),
  consent: z.boolean(),
  locale: z.enum(['en', 'bg']).optional().default('en'),
  website: z.string().optional().default(''),
  startedAt: z.number(),
  turnstileToken: z.string().max(4096).optional().default(''),
  source: z.record(z.string(), z.string().max(80)).optional(),
})

/** A public web address only; "example.com" is read as https://example.com. */
function publicUrl(value: string): string | null {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return url.hostname.includes('.') && !url.username && !/\s/.test(value) ? url.href : null
  } catch {
    return null
  }
}

export function parseObservationRequest(body: unknown, now = Date.now()) {
  const parsed = schema.safeParse(body)
  if (!parsed.success) throw new LeadValidationError('Please fill in your website and email address.')
  const data = parsed.data
  const elapsed = now - data.startedAt
  if (data.website.trim() || elapsed < LEAD_FORM_MIN_FILL_MS || elapsed > 24 * 60 * 60 * 1000) throw new LeadBotError('bot')

  const url = publicUrl(data.url)
  if (!url) throw new LeadValidationError('Please enter your website address.')
  if (!isValidEmail(data.email)) throw new LeadValidationError('Please enter a valid email address.')
  if (!data.consent) throw new LeadValidationError('Please tick the box so we may send you the email.')

  return {
    url,
    email: data.email,
    locale: data.locale,
    worry: data.worry.replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, ' ').trim(),
    source: data.source ? parseCampaign(new URLSearchParams(data.source)) : null,
    turnstileToken: data.turnstileToken,
  }
}
