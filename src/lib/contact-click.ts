/** Which contact channel a clicked element opens, or null. Only the channel name is ever recorded. */
export function contactChannel(el: Element): 'email' | 'phone' | 'whatsapp' | 'viber' | 'chat' | null {
  const hit = el.closest('a[href], button[aria-expanded="false"]')
  if (!hit) return null
  // The chat launcher is added by widget.js; its label is the only stable handle.
  if (hit.tagName === 'BUTTON') return /^(Open chat|Отвори чата)$/.test(hit.getAttribute('aria-label') ?? '') ? 'chat' : null
  const href = hit.getAttribute('href') ?? ''
  if (href.startsWith('mailto:')) return 'email'
  if (href.startsWith('tel:')) return 'phone'
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp'
  if (href.startsWith('viber:')) return 'viber'
  return null
}

/** Fired by the contact form after the server accepts an enquiry. */
export const CONTACT_SENT_EVENT = 'nrg:contact-sent'

export type Arrival = 'search' | 'ai' | 'social' | 'other-site' | 'direct' | 'internal'

/**
 * What kind of site brought the visitor, from the referrer the browser already sends.
 * Client-side navigation keeps the landing referrer, so a later click still shows where the visit began;
 * after a full reload the referrer is our own page ("internal": origin unknown). Nothing is stored.
 */
export function arrivalKind(referrer: string, ownHost: string): Arrival {
  if (!referrer) return 'direct'
  if (referrer.startsWith('android-app://com.google.android.googlequicksearchbox')) return 'search'
  let host: string
  try {
    host = new URL(referrer).hostname.replace(/^www\./, '')
  } catch {
    return 'other-site'
  }
  if (host === ownHost.replace(/^www\./, '')) return 'internal'
  const is = (re: RegExp) => re.test(host)
  // Checked before search: gemini.google.com and copilot.microsoft.com are assistants, not result pages.
  if (is(/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|chat\.deepseek\.com|grok\.com)$/)) return 'ai'
  if (is(/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com|yandex\.[a-z]+|ecosia\.org|search\.brave\.com|startpage\.com|qwant\.com)$/)) return 'search'
  if (is(/(^|\.)(facebook\.com|fb\.me|instagram\.com|t\.co|x\.com|twitter\.com|linkedin\.com|lnkd\.in|youtube\.com|tiktok\.com|reddit\.com|threads\.net|pinterest\.com)$/)) return 'social'
  return 'other-site'
}
