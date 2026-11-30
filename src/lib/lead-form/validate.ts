import { z } from 'zod'
import { LEAD_FORM_MIN_FILL_MS, leadQuestions } from '@/config/lead-form'

export type LeadAnswer = { questionId: string; question: string; optionId: string; answer: string }

export type Lead = {
  name: string
  email: string | null
  phone: string | null
  note: string | null
  answers: LeadAnswer[]
}

import { isValidEmail, isValidPhone } from './rules'

export { isValidEmail, isValidPhone }

const clean = (value: string) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()

const schema = z.object({
  answers: z.record(z.string()),
  name: z.string().max(120),
  email: z.string().max(254).optional().default(''),
  phone: z.string().max(32).optional().default(''),
  note: z.string().max(1000).optional().default(''),
  website: z.string().optional().default(''),
  startedAt: z.number(),
  turnstileToken: z.string().max(4096).optional().default(''),
})

export type LeadRequest = z.infer<typeof schema>

export class LeadValidationError extends Error {}
export class LeadBotError extends Error {}

export function parseLeadRequest(body: unknown, now = Date.now()): { lead: Lead; turnstileToken: string } {
  const parsed = schema.safeParse(body)
  if (!parsed.success) throw new LeadValidationError('Some answers are missing. Please go back and try again.')
  const data = parsed.data

  // Honeypot: real people never see or fill this field.
  if (data.website.trim()) throw new LeadBotError('honeypot')

  // Time-to-submit: filled faster than a human could, or a stale/forged timestamp.
  const elapsed = now - data.startedAt
  if (!Number.isFinite(elapsed) || elapsed < LEAD_FORM_MIN_FILL_MS || elapsed > 24 * 60 * 60 * 1000) {
    throw new LeadBotError('timing')
  }

  const answers: LeadAnswer[] = leadQuestions.map((question) => {
    const optionId = data.answers[question.id]
    const option = question.options.find((o) => o.id === optionId)
    if (!option) throw new LeadValidationError('Please answer every question.')
    return { questionId: question.id, question: question.title, optionId: option.id, answer: option.label }
  })

  const name = clean(data.name)
  const email = clean(data.email)
  const phone = clean(data.phone)
  const note = data.note.replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, ' ').trim()

  if (name.length < 2) throw new LeadValidationError('Please enter your name.')
  if (!email && !phone) throw new LeadValidationError('Please leave an email or a phone number.')
  if (email && !isValidEmail(email)) throw new LeadValidationError('That email address does not look right.')
  if (phone && !isValidPhone(phone)) throw new LeadValidationError('That phone number does not look right.')

  return {
    lead: { name, email: email || null, phone: phone || null, note: note || null, answers },
    turnstileToken: data.turnstileToken,
  }
}
