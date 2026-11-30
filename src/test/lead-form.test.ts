import { describe, expect, it } from 'vitest'
import { LeadBotError, LeadValidationError, parseLeadRequest } from '@/lib/lead-form/validate'

const now = 1_000_000_000
const base = {
  answers: { project: 'website', stage: 'scratch', timeline: 'asap', budget: '5000-plus' },
  name: 'Maria',
  email: 'maria@example.com',
  startedAt: now - 10_000,
}

describe('parseLeadRequest', () => {
  it('accepts a full lead and maps answers to labels', () => {
    const { lead } = parseLeadRequest(base, now)
    expect(lead.answers).toHaveLength(4)
    expect(lead.answers[0].answer).toBe('A website')
    expect(lead.phone).toBeNull()
  })
  it('accepts phone only', () => {
    expect(parseLeadRequest({ ...base, email: '', phone: '+359 88 123 4567' }, now).lead.phone).toBe('+359 88 123 4567')
  })
  it('requires email or phone', () => {
    expect(() => parseLeadRequest({ ...base, email: '' }, now)).toThrow(LeadValidationError)
  })
  it('rejects unknown options', () => {
    expect(() => parseLeadRequest({ ...base, answers: { ...base.answers, budget: 'x' } }, now)).toThrow(LeadValidationError)
  })
  it('flags honeypot and too-fast submits as bots', () => {
    expect(() => parseLeadRequest({ ...base, website: 'spam' }, now)).toThrow(LeadBotError)
    expect(() => parseLeadRequest({ ...base, startedAt: now - 500 }, now)).toThrow(LeadBotError)
  })
})
