import { z } from 'zod'
import {
  callTimes,
  contactMethodQuestion,
  LEAD_FORM_MIN_FILL_MS,
  leadQuestions,
  type ContactMethod,
} from '@/config/lead-form'
import { isValidEmail, isValidPhone } from './rules'
import { parseCampaign, type CampaignSource } from '@/lib/campaign-source'

export type LeadAnswer = { questionId: string; question: string; optionId: string; answer: string }

export type Lead = {
  name: string
  contactMethod: ContactMethod
  contactMethodLabel: string
  email: string | null
  phone: string | null
  callTime: string | null
  note: string | null
  answers: LeadAnswer[]
  /** Present only when the visitor arrived from a registered campaign link and accepted measurement. */
  source: CampaignSource | null
  /** The visitor's own words, optional and unverified. Never merged with the measured source. */
  heardFrom: string
  /** Language of the form the visitor used; the confirmation is written in it. */
  locale: 'en' | 'bg'
}

const schema = z.object({
  answers: z.record(z.string(), z.string()),
  contactMethod: z.string().max(20),
  name: z.string().max(120),
  email: z.string().max(254).optional().default(''),
  phone: z.string().max(32).optional().default(''),
  callTime: z.string().max(20).optional().default(''),
  note: z.string().max(1000).optional().default(''),
  website: z.string().optional().default(''),
  startedAt: z.number(),
  turnstileToken: z.string().max(4096).optional().default(''),
  source: z.record(z.string(), z.string().max(80)).optional(),
  heardFrom: z.string().trim().max(120).optional(),
  locale: z.enum(['en', 'bg']).optional().default('en'),
})

export class LeadValidationError extends Error {}
export class LeadBotError extends Error {}

const clean = (value: string) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()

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

  const method = contactMethodQuestion.options.find((o) => o.id === data.contactMethod)
  if (!method) throw new LeadValidationError('Please choose how we should reach you.')
  const wantsEmail = method.id === 'email' || method.id === 'both'
  const wantsPhone = method.id === 'phone' || method.id === 'both'

  const name = clean(data.name)
  const email = wantsEmail ? clean(data.email) : ''
  const phone = wantsPhone ? clean(data.phone) : ''
  const callTime = wantsPhone ? callTimes.find((t) => t.id === data.callTime) : undefined
  const note = data.note.replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, ' ').trim()

  if (name.length < 2) throw new LeadValidationError('Please enter your name.')
  if (wantsEmail && !isValidEmail(email)) throw new LeadValidationError('Please enter a valid email address.')
  if (wantsPhone && !isValidPhone(phone)) throw new LeadValidationError('Please enter a valid phone number.')
  if (wantsPhone && !callTime) throw new LeadValidationError('Please pick a good time to call.')

  return {
    lead: {
      name,
      contactMethod: method.id,
      contactMethodLabel: method.label,
      email: email || null,
      phone: phone || null,
      callTime: callTime ? `${callTime.label} (${callTime.description})` : null,
      note: note || null,
      answers,
      source: data.source ? parseCampaign(new URLSearchParams(data.source)) : null,
      heardFrom: (data.heardFrom ?? '').replace(/\s+/g, ' '),
      locale: data.locale,
    },
    turnstileToken: data.turnstileToken,
  }
}
