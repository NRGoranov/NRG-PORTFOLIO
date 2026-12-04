'use client'

import { useEffect } from 'react'
import { isValidEmail, isValidPhone } from '@/lib/lead-form/rules'

const widgetOrigin = 'https://app.nrgtrw.com'
export const widgetContactEvent = 'nrg-contact-prefill'
const storageKey = 'nrg-portfolio-contact-prefill'
const lifetime = 30 * 60 * 1000

type Prefill = { channel: 'email' | 'phone'; value: string; expiresAt: number }

function isContact(channel: unknown, value: unknown): value is string {
  return typeof value === 'string' &&
    ((channel === 'email' && isValidEmail(value)) ||
      (channel === 'phone' && value.length <= 32 && isValidPhone(value)))
}

export function readWidgetContact(): Prefill | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null') as Prefill | null
    if (data && Number.isFinite(data.expiresAt) && data.expiresAt > Date.now() && isContact(data.channel, data.value)) return data
    clearWidgetContact()
  } catch {
    // The form still works when storage is disabled.
  }
  return null
}

export function clearWidgetContact() {
  try {
    sessionStorage.removeItem(storageKey)
  } catch {
    // The browser may have disabled storage.
  }
}

export function WidgetContactPrefill({ widgetId }: { widgetId: string }) {
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== widgetOrigin) return
      const iframe = document.querySelector<HTMLIFrameElement>(`[data-nrg-widget-root="${widgetId}"] iframe`)
      if (!iframe || event.source !== iframe.contentWindow) return
      const data = event.data
      if (data?.type !== 'nrg-widget-contact-prefill' || !isContact(data.channel, data.value)) return
      try {
        sessionStorage.setItem(storageKey, JSON.stringify({
          channel: data.channel,
          value: data.value,
          expiresAt: Date.now() + lifetime,
        }))
      } catch {
        // Open the contact form even when its fields cannot be prefilled.
      }
      if (window.location.pathname.replace(/\/$/, '') === '/contact') {
        window.dispatchEvent(new Event(widgetContactEvent))
        document.getElementById('contact-questions')?.scrollIntoView({ block: 'start' })
      } else {
        window.location.assign('/contact')
      }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [widgetId])

  return null
}
