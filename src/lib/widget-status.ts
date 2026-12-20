/**
 * False only while the CRM refuses the chat's settings (403: the organisation's plan does not include
 * it), so visitors are not offered a chat that opens to "unavailable". Any other answer keeps it.
 */
let cached: { at: number; value: Promise<boolean> } | null = null
let last = true
const TTL = 5 * 60 * 1000

export function chatAvailable(widgetId: string, now = Date.now()): Promise<boolean> {
  if (!cached || now - cached.at > TTL) {
    cached = {
      at: now,
      value: fetch(`https://app.nrgtrw.com/api/widget/${widgetId}/config`, { cache: 'no-store', signal: AbortSignal.timeout(1500) })
        .then((r) => (last = r.status !== 403))
        // A slow or failed check is not an answer: keep the last one and ask again next time.
        .catch(() => {
          cached = null
          return last
        }),
    }
  }
  return cached.value
}
