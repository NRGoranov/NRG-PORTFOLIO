'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CheckCircle, RotateCcw, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { leadQuestions } from '@/config/lead-form'
import { isValidEmail, isValidPhone } from '@/lib/lead-form/rules'
import { cn } from '@/lib/utils'

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  reset: (id?: string) => void
  remove: (id?: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || ''
const TOTAL_STEPS = leadQuestions.length + 1

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
}

export default function LeadForm() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [contact, setContact] = useState({ name: '', email: '', phone: '', note: '', website: '' })
  const [fieldError, setFieldError] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReady, setTurnstileReady] = useState(false)
  const startedAt = useRef(0)
  const advanceTimer = useRef<ReturnType<typeof setTimeout>>()
  const turnstileEl = useRef<HTMLDivElement>(null)
  const turnstileId = useRef<string>()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
    if (SITE_KEY && window.turnstile) setTurnstileReady(true)
    return () => clearTimeout(advanceTimer.current)
  }, [])

  useEffect(() => {
    if (!SITE_KEY || !turnstileReady || !turnstileEl.current || turnstileId.current || !window.turnstile) return
    turnstileId.current = window.turnstile.render(turnstileEl.current, {
      sitekey: SITE_KEY,
      appearance: 'interaction-only',
      'refresh-expired': 'auto',
      callback: (token: string) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(''),
      'error-callback': () => setTurnstileToken(''),
    })
  }, [turnstileReady])

  useEffect(() => {
    if (step > 0) headingRef.current?.focus({ preventScroll: true })
  }, [step])

  const goTo = useCallback((next: number) => {
    setDirection(next > step ? 1 : -1)
    setFieldError('')
    setError('')
    setStep(next)
  }, [step])

  const choose = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }))
    clearTimeout(advanceTimer.current)
    advanceTimer.current = setTimeout(() => goTo(step + 1), 280)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setFieldError('')
  }

  const validateContact = (): string => {
    if (contact.name.trim().length < 2) return 'Please enter your name.'
    if (!contact.email.trim() && !contact.phone.trim()) return 'Leave an email or a phone number so I can reply.'
    if (contact.email.trim() && !isValidEmail(contact.email)) return 'That email address does not look right.'
    if (contact.phone.trim() && !isValidPhone(contact.phone)) return 'That phone number does not look right.'
    return ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const problem = validateContact()
    if (problem) {
      setFieldError(problem)
      return
    }
    if (SITE_KEY && !turnstileToken) {
      setError('Just a second, checking you are human. Please try again in a moment.')
      return
    }
    setIsSubmitting(true)
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, ...contact, startedAt: startedAt.current, turnstileToken }),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string }
      if (!response.ok || !result.ok) throw new Error(result.message || 'The message could not be sent.')
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      if (turnstileId.current && window.turnstile) {
        window.turnstile.reset(turnstileId.current)
        setTurnstileToken('')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const restart = () => {
    setAnswers({})
    setContact({ name: '', email: '', phone: '', note: '', website: '' })
    setDone(false)
    setDirection(-1)
    setStep(0)
    startedAt.current = Date.now()
  }

  const progress = done ? 100 : Math.round((step / TOTAL_STEPS) * 100)
  const question = leadQuestions[step]

  return (
    <div className="space-y-6">
      {SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setTurnstileReady(true)}
        />
      ) : null}

      {/* Progress */}
      <div className="space-y-2" aria-hidden={done}>
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <span>{done ? 'Done' : `Step ${step + 1} of ${TOTAL_STEPS}`}</span>
          <span>{progress}%</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="Form progress"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-primary/90 to-primary/70"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="relative min-h-[23rem] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center"
              role="status"
            >
              <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
              <h3 className="mb-2 text-2xl font-semibold">Thanks, {contact.name.trim().split(' ')[0]}!</h3>
              <p className="mx-auto max-w-sm text-muted-foreground">
                Your answers are on their way to me. I typically respond within 24 hours.
              </p>
              <Button type="button" variant="ghost" className="mt-6" onClick={restart}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Start over
              </Button>
            </motion.div>
          ) : question ? (
            <motion.fieldset
              key={question.id}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-5"
            >
              <legend className="sr-only">{question.title}</legend>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
                  {question.title}
                </h3>
                {question.subtitle ? <p className="mt-1 text-sm text-muted-foreground">{question.subtitle}</p> : null}
              </div>
              <div className="grid gap-3">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => choose(question.id, option.id)}
                      aria-pressed={selected}
                      className={cn(
                        'group flex w-full items-center gap-4 rounded-lg border p-4 text-left backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
                        selected
                          ? 'border-primary/60 bg-primary/15'
                          : 'border-white/10 bg-background/30 hover:border-primary/40 hover:bg-background/45'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                          selected ? 'border-primary bg-primary text-primary-foreground' : 'border-white/20 group-hover:border-primary/50'
                        )}
                      >
                        {selected ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{option.label}</span>
                        {option.description ? (
                          <span className="block text-sm text-muted-foreground">{option.description}</span>
                        ) : null}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </button>
                  )
                })}
              </div>
            </motion.fieldset>
          ) : (
            <motion.form
              key="contact"
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onSubmit={handleSubmit}
              className="space-y-5"
              noValidate
            >
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
                  Where can I reach you?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">Your name, plus an email or a phone number. Either works.</p>
              </div>

              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="lead-website">Website</label>
                <input
                  id="lead-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={contact.website}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lead-name">Name</Label>
                <Input
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  value={contact.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  maxLength={120}
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="lead-email">Email</Label>
                  <Input
                    id="lead-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={contact.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    maxLength={254}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-phone">Phone</Label>
                  <Input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={contact.phone}
                    onChange={handleChange}
                    placeholder="+359 ..."
                    maxLength={32}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-note">
                  Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
                </Label>
                <Textarea
                  id="lead-note"
                  name="note"
                  value={contact.note}
                  onChange={handleChange}
                  placeholder="A link, an idea, a deadline..."
                  rows={3}
                  maxLength={1000}
                />
              </div>

              {fieldError ? (
                <p role="alert" className="text-sm text-red-400">
                  {fieldError}
                </p>
              ) : null}

              <p className="text-xs leading-relaxed text-muted-foreground">
                Your answers and contact details are emailed to Nikolay Goranov so he can reply. They are not added
                to a mailing list.{' '}
                <Link href="/privacy" className="underline">
                  Privacy notice
                </Link>
                .
              </p>

              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                {isSubmitting ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send
                  </>
                )}
              </Button>

              {error ? (
                <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              ) : null}
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Cloudflare Turnstile (only when configured); stays invisible unless a check is needed. */}
      <div ref={turnstileEl} className={cn(done && 'hidden')} />

      {!done && step > 0 ? (
        <Button type="button" variant="ghost" size="sm" onClick={() => goTo(step - 1)} className="-ml-3">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      ) : null}
    </div>
  )
}
