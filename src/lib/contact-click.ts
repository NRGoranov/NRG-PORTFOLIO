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
