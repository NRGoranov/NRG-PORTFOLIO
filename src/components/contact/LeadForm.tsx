'use client'

import { translate, type SiteLocale, localizedPath } from '@/lib/site-locale'
import { clearWidgetContact, readWidgetContact, widgetContactEvent } from './WidgetContactPrefill'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, CheckCircle, Mail, MessageSquare, Phone, RotateCcw, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { callTimes, contactMethodQuestion, leadQuestions, type ContactMethod } from '@/config/lead-form'
import { isValidEmail, isValidPhone } from '@/lib/lead-form/rules'
import { cn } from '@/lib/utils'
import { storedCampaignFields } from '@/lib/campaign-source'
import { CONTACT_SENT_EVENT } from '@/lib/contact-click'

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
const CONTACT_STEP = leadQuestions.length
const NAME_STEP = leadQuestions.length + 1
const TOTAL_STEPS = leadQuestions.length + 2
const methodIcons = { email: Mail, phone: Phone, both: MessageSquare } as const

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
}

const reveal = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: 'auto' },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.25, ease: 'easeOut' },
}

type Contact = { name: string; email: string; phone: string; callTime: string; note: string; website: string; heardFrom: string }
const emptyContact: Contact = { name: '', email: '', phone: '', callTime: '', note: '', website: '', heardFrom: '' }

export default function LeadForm({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [answers, setAnswers] = useState<Record<string, string>>((): Record<string, string> => {
    // Preselect answers when arriving from the services page (/contact?project=web-app&stage=improve).
    if (typeof window === 'undefined') return {}
    const params = new URLSearchParams(window.location.search)
    const preset: Record<string, string> = {}
    for (const q of leadQuestions) {
      const value = params.get(q.id)
      if (value && q.options.some((o) => o.id === value)) preset[q.id] = value
    }
    return preset
  })
  const [method, setMethod] = useState<ContactMethod | ''>('')
  const [contact, setContact] = useState<Contact>(emptyContact)
  const [fieldError, setFieldError] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [done, setDone] = useState<{ receiptSent: boolean } | null>(null)
  const [turnstileToken, setTurnstileToken] = useState('')
  const startedAt = useRef(0)
  const advanceTimer = useRef<ReturnType<typeof setTimeout>>()
  const turnstileEl = useRef<HTMLDivElement>(null)
  const turnstileId = useRef<string>()
  const headingRef = useRef<HTMLHeadingElement>(null)

  const wantsEmail = method === 'email' || method === 'both'
  const wantsPhone = method === 'phone' || method === 'both'

  const renderTurnstile = useCallback(() => {
    if (!SITE_KEY || !turnstileEl.current || turnstileId.current || !window.turnstile) return
    turnstileId.current = window.turnstile.render(turnstileEl.current, {
      sitekey: SITE_KEY,
      appearance: 'interaction-only',
      language: locale === 'bg' ? 'bg-bg' : 'en',
      'refresh-expired': 'auto',
      callback: (token: string) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(''),
      'error-callback': () => setTurnstileToken(''),
    })
  }, [locale])

  useEffect(() => {
    startedAt.current = Date.now()
    function applyPrefill() {
      const prefill = readWidgetContact()
      if (!prefill) return
      setMethod((current) => current || prefill.channel)
      setContact((current) => ({ ...current, [prefill.channel]: current[prefill.channel] || prefill.value }))
    }
    applyPrefill()
    window.addEventListener(widgetContactEvent, applyPrefill)
    renderTurnstile()
    return () => {
      clearTimeout(advanceTimer.current)
      window.removeEventListener(widgetContactEvent, applyPrefill)
    }
  }, [renderTurnstile])

  useEffect(() => {
    if (step > 0) headingRef.current?.focus({ preventScroll: true })
  }, [step])

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > step ? 1 : -1)
      setFieldError('')
      setError('')
      setStep(next)
    },
    [step]
  )

  const choose = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }))
    clearTimeout(advanceTimer.current)
    advanceTimer.current = setTimeout(() => goTo(step + 1), 280)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setFieldError('')
  }

  const validateChannel = (): string => {
    if (!method) return 'Pick how you would like to be reached.'
    if (wantsEmail && !isValidEmail(contact.email)) return 'Please enter a valid email address.'
    if (wantsPhone && !isValidPhone(contact.phone)) return 'Please enter a valid phone number.'
    if (wantsPhone && !contact.callTime) return 'Pick a time that suits you for a call.'
    return ''
  }

  const continueFromContact = (e: React.FormEvent) => {
    e.preventDefault()
    const problem = validateChannel()
    if (problem) {
      setFieldError(problem)
      return
    }
    goTo(NAME_STEP)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (contact.name.trim().length < 2) {
      setFieldError('Please enter your name.')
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
        body: JSON.stringify({
          answers,
          contactMethod: method,
          name: contact.name,
          email: wantsEmail ? contact.email : '',
          phone: wantsPhone ? contact.phone : '',
          callTime: wantsPhone ? contact.callTime : '',
          note: contact.note,
          heardFrom: contact.heardFrom.trim() || undefined,
          website: contact.website,
          startedAt: startedAt.current,
          turnstileToken,
          source: storedCampaignFields(),
          locale,
        }),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; receiptSent?: boolean }
      if (!response.ok || !result.ok) throw new Error(result.message || 'The message could not be sent.')
      clearWidgetContact()
      window.dispatchEvent(new Event(CONTACT_SENT_EVENT))
      setDone({ receiptSent: Boolean(result.receiptSent) })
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
    setMethod('')
    setContact(emptyContact)
    setDone(null)
    setDirection(-1)
    setStep(0)
    startedAt.current = Date.now()
  }

  const progress = done ? 100 : Math.round((step / TOTAL_STEPS) * 100)
  const question = step < CONTACT_STEP ? leadQuestions[step] : undefined

  const optionClass = (selected: boolean) =>
    cn(
      'group flex w-full items-center gap-4 rounded-lg border p-4 text-left backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
      selected
        ? 'border-foreground/35 bg-secondary'
        : 'border-white/10 bg-background/30 hover:border-foreground/25 hover:bg-background/45'
    )

  const radioDot = (selected: boolean) => (
    <span
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
        selected
          ? 'border-foreground bg-foreground text-background'
          : 'border-white/20 group-hover:border-foreground/40'
      )}
    >
      {selected ? <Check className="h-3.5 w-3.5" /> : null}
    </span>
  )

  return (
    <div id="contact-questions" className="scroll-mt-24 space-y-6">
      {SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderTurnstile}
        />
      ) : null}

      {/* Progress */}
      <div className="space-y-2" aria-hidden={Boolean(done)}>
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <span>{done ? t('Done') : locale === 'bg' ? `Стъпка ${step + 1} от ${TOTAL_STEPS}` : `Step ${step + 1} of ${TOTAL_STEPS}`}</span>
          <span>{progress}%</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={t('Form progress')}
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
              <h3 className="mb-2 text-2xl font-semibold">{locale === 'bg' ? 'Благодаря' : 'Thanks'}, {contact.name.trim().split(' ')[0]}!</h3>
              <p className="mx-auto max-w-sm text-muted-foreground">
                {done.receiptSent
                  ? locale === 'bg' ? `Запитването ви е изпратено. Изпратихме потвърждение на ${contact.email.trim()}.` : `Your answers are on their way to me, and a confirmation is in your inbox at ${contact.email.trim()}.`
                  : t('Your answers are on their way to me.')}{' '}
                {wantsPhone && contact.callTime
                  ? locale === 'bg' ? 'Ще ви се обадя в избрания час.' : `I will call you in the ${callTimes.find((t) => t.id === contact.callTime)?.label.toLowerCase() ?? ''}.`
                  : t('We will reply by email or phone.')}
              </p>
              <Button type="button" variant="ghost" className="mt-6" onClick={restart}>
                <RotateCcw className="mr-2 h-4 w-4" />{t("Start over")}</Button>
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
              className="min-w-0 space-y-5"
            >
              <legend className="sr-only">{t(question.title)}</legend>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
                  {t(question.title)}
                </h3>
                {question.subtitle ? <p className="mt-1 text-sm text-muted-foreground">{t(question.subtitle)}</p> : null}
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
                      className={optionClass(selected)}
                    >
                      {radioDot(selected)}
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{t(option.label)}</span>
                        {option.description ? (
                          <span className="block text-sm text-muted-foreground">{t(option.description)}</span>
                        ) : null}
                      </span>
</button>
                  )
                })}
              </div>
            </motion.fieldset>
          ) : step === CONTACT_STEP ? (
            <motion.form
              key="contact-method"
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onSubmit={continueFromContact}
              className="space-y-5"
              noValidate
            >
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
                  {t(contactMethodQuestion.title)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(contactMethodQuestion.subtitle)}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={t(contactMethodQuestion.title)}>
                {contactMethodQuestion.options.map((option) => {
                  const selected = method === option.id
                  const Icon = methodIcons[option.id]
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setMethod(option.id)
                        setFieldError('')
                      }}
                      className={cn(optionClass(selected), 'sm:flex-col sm:items-start sm:gap-2')}
                    >
                      <span className="flex items-center gap-3">
                        {radioDot(selected)}
                        <Icon className="h-4 w-4 text-foreground sm:hidden" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 font-medium">
                          <Icon className="hidden h-4 w-4 text-foreground sm:inline" />
                          {t(option.label)}
                        </span>
                        <span className="block text-sm text-muted-foreground">{t(option.description)}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <AnimatePresence initial={false}>
                {wantsEmail ? (
                  <motion.div key="email-field" {...reveal} className="overflow-hidden">
                    <div className="space-y-2 pt-1">
                      <Label htmlFor="lead-email">{t("Your email")}</Label>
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
                      <p className="text-xs text-muted-foreground">{t("We send a short confirmation here.")}</p>
                    </div>
                  </motion.div>
                ) : null}
                {wantsPhone ? (
                  <motion.div key="phone-field" {...reveal} className="overflow-hidden">
                    <div className="space-y-4 pt-1">
                      <div className="space-y-2">
                        <Label htmlFor="lead-phone">{t("Your phone number")}</Label>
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
                      <div className="space-y-2">
                        <p className="text-sm font-medium leading-none" id="call-time-label">{t("Best time to call")}<span className="font-normal text-muted-foreground">{t("(Sofia time)")}</span>
                        </p>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-labelledby="call-time-label">
                          {callTimes.map((time) => {
                            const selected = contact.callTime === time.id
                            return (
                              <button
                                key={time.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => {
                                  setContact((prev) => ({ ...prev, callTime: time.id }))
                                  setFieldError('')
                                }}
                                className={cn(
                                  'rounded-lg border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                  selected
                                    ? 'border-foreground/35 bg-secondary'
                                    : 'border-white/10 bg-background/30 hover:border-foreground/25 hover:bg-background/45'
                                )}
                              >
                                <span className="block font-medium">{t(time.label)}</span>
                                <span className="block text-xs text-muted-foreground">{t(time.description)}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {fieldError ? (
                <p role="alert" className="text-sm text-red-400">
                  {t(fieldError)}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full" disabled={!method}>{t("Continue")}</Button>
            </motion.form>
          ) : (
            <motion.form
              key="name"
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
                <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">{t("Last thing: what's your name?")}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t("So I know who I'm talking to.")}</p>
              </div>

              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="lead-website">{t("Website")}</label>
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
                <Label htmlFor="lead-name">{t("Name")}</Label>
                <Input
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  value={contact.name}
                  onChange={handleChange}
                  placeholder={t("Your name")}
                  maxLength={120}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-note">{t("Anything else?")}<span className="font-normal text-muted-foreground">{t("(optional)")}</span>
                </Label>
                <Textarea
                  id="lead-note"
                  name="note"
                  value={contact.note}
                  onChange={handleChange}
                  placeholder={t("A link, an idea, a deadline...")}
                  rows={3}
                  maxLength={1000}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-heard">{t("How did you hear about NRG?")}<span className="font-normal text-muted-foreground">{t("(optional)")}</span>
                </Label>
                <Input
                  id="lead-heard"
                  name="heardFrom"
                  value={contact.heardFrom}
                  onChange={handleChange}
                  placeholder={t("A post, a search, a recommendation...")}
                  maxLength={120}
                />
              </div>

              {fieldError ? (
                <p role="alert" className="text-sm text-red-400">
                  {t(fieldError)}
                </p>
              ) : null}

              <p className="text-xs leading-relaxed text-muted-foreground">
                {locale === 'bg'
                  ? `Отговорите и данните ви за контакт се изпращат на Николай Горанов, за да може да ви отговори${wantsEmail ? ', а на имейла си получавате кратко потвърждение' : ''}. Данните ви не се добавят към пощенски списък.`
                  : `Your answers and contact details are emailed to Nikolay Goranov so he can reply${wantsEmail ? ', and a short confirmation is sent to your email' : ''}. They are not added to a mailing list.`}{' '}
                <Link href={localizedPath("/privacy", locale)} className="underline">{t("Privacy notice")}</Link>
                .
              </p>

              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                {isSubmitting ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white" />{t("Sending...")}</>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />{t("Send")}</>
                )}
              </Button>

              {error ? (
                <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-400">
                  {locale === 'bg' ? t('Something went wrong. Please try again.') : error}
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
          <ArrowLeft className="mr-2 h-4 w-4" />{t("Back")}</Button>
      ) : null}
    </div>
  )
}
