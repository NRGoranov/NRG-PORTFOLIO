import { NextResponse, type NextRequest } from 'next/server'
import { buildCsp } from '@/lib/csp'

/**
 * Per-request CSP nonce. Next.js reads the nonce from the request's CSP header and adds it to
 * its own scripts; the root layout passes it to the inline favicon script and next-themes.
 */
export function middleware(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID())
  const csp = buildCsp(nonce, process.env.NODE_ENV !== 'production')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set(
    process.env.CSP_REPORT_ONLY === '1' ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy',
    csp,
  )
  return response
}

export const config = {
  matcher: [
    {
      // Pages only: skip API routes, the OG image, Next assets and files with an extension.
      source: '/((?!api/|og-image|_next/static|_next/image|_vercel|webmail(?:/|$)|.*\\.[a-zA-Z0-9]+$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
