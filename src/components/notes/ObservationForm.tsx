'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { storedCampaignFields } from '@/lib/campaign-source'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || ''

export default function ObservationForm({ locale }: { locale: SiteLocale }) {
  const s = (en: string, bg: string) => siteText(locale, en, bg)
  const failed = s('The request could not be sent. Please try again later.', 'Заявката не беше изпратена. Проверете полетата и опитайте отново.')
  const startedAt = useRef(0)
  const check = useRef<HTMLDivElement>(null)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSending(true)
    setError('')
    try {
      const response = await fetch('/api/observations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: data.get('url'),
          email: data.get('email'),
          worry: data.get('worry'),
          consent: data.get('consent') === 'on',
          website: data.get('website'),
          turnstileToken: data.get('cf-turnstile-response') ?? '',
          startedAt: startedAt.current,
          source: storedCampaignFields(),
          locale,
        }),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string }
      if (!response.ok || !result.ok) throw new Error(result.message)
      setDone(s('Thank you. We reply when we have looked properly.', 'Благодарим ви. Ще отговорим, след като разгледаме внимателно.'))
    } catch (err) {
      setError((locale === 'en' && err instanceof Error && err.message) || failed)
      window.turnstile?.reset()
    } finally {
      setSending(false)
    }
  }

  if (done) return <p role="status" className="glass-panel p-6 font-medium">{done}</p>

  return (
    <form onSubmit={submit} className="glass-panel space-y-5 p-6 md:p-8">
      {SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => {
            window.turnstile?.render(check.current!, { sitekey: SITE_KEY, appearance: 'interaction-only', language: locale === 'bg' ? 'bg-bg' : 'en' })
          }}
        />
      ) : null}
      <div className="space-y-2">
        <Label htmlFor="obs-url">{s('Your website address', 'Адрес на сайта ви')}</Label>
        <Input id="obs-url" name="url" inputMode="url" autoComplete="url" maxLength={200} placeholder="yourplace.bg" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="obs-email">{s('Your email', 'Вашият имейл')}</Label>
        <Input id="obs-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="obs-worry">{s('What worries you about it?', 'Какво ви притеснява в него?')} <span className="font-normal text-muted-foreground">{s('(optional)', '(по желание)')}</span></Label>
        <Textarea id="obs-worry" name="worry" rows={3} maxLength={500} />
      </div>
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="obs-website">{s('Leave empty', 'Оставете празно')}</label>
        <input id="obs-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex min-h-11 items-center gap-3">
        <input type="checkbox" name="consent" required className="h-5 w-5 shrink-0" />
        <span>{s('Send me this one email.', 'Изпратете ми този един имейл.')}</span>
      </label>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {s('Your address is used to send that reply and is deleted 90 days later unless you write back.', 'Адресът ви се използва само за този отговор и се изтрива 90 дни по-късно, освен ако не ни пишете.')}{' '}
        <Link href={localizedPath('/privacy', locale)} className="underline">{s('Privacy notice', 'Бележка за поверителност (на английски)')}</Link>.
      </p>
      <div ref={check} />
      <Button type="submit" size="lg" className="w-full" disabled={sending}>{sending ? s('Sending...', 'Изпращане...') : s('Ask for three observations', 'Поискайте три наблюдения')}</Button>
      {error ? <p role="alert" className="text-sm text-red-400">{error}</p> : null}
    </form>
  )
}
