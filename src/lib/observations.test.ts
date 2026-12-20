import { describe, expect, it } from 'vitest'
import { parseObservationRequest } from './observations'
import { LeadBotError, LeadValidationError } from './lead-form/validate'

const now = 1_000_000
const good = { url: 'example.com', email: 'owner@example.com', consent: true, startedAt: now - 60_000 }

describe('observation request', () => {
  it('accepts a website, an email and the consent box', () => {
    const r = parseObservationRequest({ ...good, source: { utm_source: 'tiktok', utm_medium: 'organic_social', utm_campaign: 'nrg_launch', utm_content: 'hours' } }, now)
    expect(r.url).toBe('https://example.com/')
    expect(r.source?.content).toBe('hours')
  })

  it('refuses what it cannot answer and hides bot rejections', () => {
    for (const bad of [{ consent: false }, { email: 'nope' }, { url: 'javascript:alert(1)' }, { url: 'localhost' }, { url: 'my site.com' }]) {
      expect(() => parseObservationRequest({ ...good, ...bad }, now)).toThrow(LeadValidationError)
    }
    expect(() => parseObservationRequest({ ...good, website: 'x' }, now)).toThrow(LeadBotError)
    expect(() => parseObservationRequest({ ...good, startedAt: now }, now)).toThrow(LeadBotError)
  })
})
