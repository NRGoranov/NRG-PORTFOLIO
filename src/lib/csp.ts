/**
 * Content-Security-Policy for the portfolio.
 * Scripts: nonce + 'strict-dynamic' (Next chunks, the favicon theme script, chat widget, and scripts
 * they load such as Vercel Analytics and Cloudflare Turnstile). Styles keep 'unsafe-inline' because
 * framer-motion and next/font write inline styles.
 */
export function buildCsp(nonce: string, dev = false): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https:${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' https://challenges.cloudflare.com https://*.vercel-insights.com https://vitals.vercel-insights.com${dev ? ' ws:' : ''}`,
    'frame-src https://challenges.cloudflare.com https://app.nrgtrw.com',
    "worker-src 'self' blob:",
    "media-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')
}
