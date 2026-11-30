import { describe, expect, it } from 'vitest'
import { LeadBotError, LeadValidationError, parseLeadRequest } from '@/lib/lead-form/validate'
import { buildOwnerEmail, buildReceiptEmail } from '@/lib/lead-form/emails'

const now = 1_000_000_000
const base = {
  answers: { project: 'website', stage: 'scratch', timeline: 'asap', budget: '5000-plus' },
  contactMethod: 'email',
  name: 'Maria',
  email: 'maria@example.com',
  startedAt: now - 10_000,
}

describe('parseLeadRequest', () => {
  it('accepts an email lead and maps answers to labels', () => {
    const { lead } = parseLeadRequest(base, now)
    expect(lead.answers).toHaveLength(4)
    expect(lead.answers[0].answer).toBe('A website')
    expect(lead.phone).toBeNull()
    expect(lead.callTime).toBeNull()
  })
  it('phone method needs phone + call time, not email', () => {
    const phoneLead = { ...base, contactMethod: 'phone', email: '', phone: '+359 88 123 4567', callTime: 'evening' }
    const { lead } = parseLeadRequest(phoneLead, now)
    expect(lead.email).toBeNull()
    expect(lead.callTime).toBe('Evening (17:00–20:00)')
    expect(() => parseLeadRequest({ ...phoneLead, callTime: '' }, now)).toThrow(LeadValidationError)
  })
  it('drops fields from the channel that was not chosen', () => {
    const { lead } = parseLeadRequest({ ...base, phone: '+359 88 123 4567', callTime: 'morning' }, now)
    expect(lead.phone).toBeNull()
  })
  it('both needs both', () => {
    expect(() => parseLeadRequest({ ...base, contactMethod: 'both' }, now)).toThrow(LeadValidationError)
  })
  it('requires the chosen channel and a method', () => {
    expect(() => parseLeadRequest({ ...base, email: '' }, now)).toThrow(LeadValidationError)
    expect(() => parseLeadRequest({ ...base, contactMethod: 'fax' }, now)).toThrow(LeadValidationError)
  })
  it('rejects unknown options', () => {
    expect(() => parseLeadRequest({ ...base, answers: { ...base.answers, budget: 'x' } }, now)).toThrow(LeadValidationError)
  })
  it('flags honeypot and too-fast submits as bots', () => {
    expect(() => parseLeadRequest({ ...base, website: 'spam' }, now)).toThrow(LeadBotError)
    expect(() => parseLeadRequest({ ...base, startedAt: now - 500 }, now)).toThrow(LeadBotError)
  })
})

describe('emails', () => {
  it('include answers, contact details and escape html', () => {
    const { lead } = parseLeadRequest(
      { ...base, contactMethod: 'both', phone: '+359 88 123 4567', callTime: 'morning', note: '<b>hi</b>' },
      now
    )
    const owner = buildOwnerEmail(lead)
    expect(owner.text).toContain('Best time to call: Morning (9:00–12:00)')
    expect(owner.html).toContain('&lt;b&gt;hi&lt;/b&gt;')
    const receipt = buildReceiptEmail(lead, 'nrgoranov@nrgtrw.com')
    expect(receipt.text).toContain('A website')
    expect(receipt.text).toContain('maria@example.com')
  })
})
