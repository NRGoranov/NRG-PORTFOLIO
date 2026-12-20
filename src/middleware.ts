import { NextResponse, type NextRequest } from 'next/server'
import { observationsState, resolveNotePath } from '@/config/notes'
import { buildCsp } from '@/lib/csp'
import { localeForPath } from '@/lib/site-locale'

/**
 * Per-request CSP nonce. Next.js reads the nonce from the request's CSP header and adds it to
 * its own scripts; the root layout passes it to the favicon script and the chat widget embed.
 */
export function middleware(request: NextRequest) {
  // URL-safe nonce (no +/ that can break CSP token parsing in some browsers).
  const nonce = crypto.randomUUID().replace(/-/g, '')
  const isDev = process.env.NODE_ENV !== 'production'
  const csp = buildCsp(nonce, isDev)

  const requestHeaders = new Headers(request.headers)
  // Next reads the request CSP / x-nonce and stamps its own scripts; the root layout reads x-nonce.
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('x-site-locale', localeForPath(request.nextUrl.pathname))
  requestHeaders.set('Content-Security-Policy', csp)

  // The root loading screen sends 200 before a page can refuse, so unknown note paths and the closed
  // pilot are sent to an unmatched address here to get a real 404.
  const [section, ...rest] = request.nextUrl.pathname.split('/').filter(Boolean)
  const missing = (section === 'notes' && !resolveNotePath(rest)) || (section === 'observations' && observationsState() === 'off')
  const init = { request: { headers: requestHeaders } }
  const response = missing ? NextResponse.rewrite(new URL('/_missing', request.url), init) : NextResponse.next(init)
  response.headers.set(
    process.env.CSP_REPORT_ONLY === '1' ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy',
    csp,
  )
  return response
}

export const config = {
  matcher: [
    // Pages + RSC document requests. Skip assets, API, OG, and prefetch-only traffic.
    {
      source: '/((?!api/|og-image|_next/static|_next/image|_vercel|webmail(?:/|$)|.*\\.[a-zA-Z0-9]+$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
