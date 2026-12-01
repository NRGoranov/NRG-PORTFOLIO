# Repo map: NRG-PORTFOLIO (nrgtrw.com)

Next.js 14 App Router, TypeScript, Tailwind. Deployed on Vercel from `main`.

## Where things live
- `src/app/` routes: home `page.tsx`, `projects/[slug]`, `services` (pricing + maintenance), `faq`, `about`, `contact`, `clothing/*` (merch wishlist), `legal`, `privacy`, `sitemap.ts`, `robots.ts`.
- `src/app/og-image/route.tsx` link-preview images (`?page=home|services|faq|projects|about|contact|crm`).
- `src/app/api/contact` lead form endpoint (validation, rate limit, Turnstile, email); `src/app/api/clothing/*` wishlist.
- `src/config/` copy and prices: `services.ts` (services, maintenance tiers, `formatPrice`), `faq.ts`, `lead-form.ts`.
- `src/data/` content: `projects.ts`, `clothing*.ts`.
- `src/lib/` helpers: `lead-form/` (rules, validate, emails, turnstile, rate limit), `mail.ts`, `seo.ts` (`pageMetadata`), `site.ts` (person, emails, `SITE_URL`), `supabase/server.ts`, `clothing/`.
- `src/components/` UI; `ui/` is shadcn (keep unused variants), `services/`, `contact/`, `home/`, `site/JsonLd`.
- `public/` static assets. `public/ResponsiveRestaurantWebsite` and `public/ReactRealEstatePlatform` are standalone demo sites served as-is.

## Rules
- Brand: the sigil (`public/brand`, OG routes) is Nikolay's tattoo. Never alter its shape.
- Public emails only: info@, nrgoranov@, support@nrgtrw.com. Never show the gmail test address.
- Minimal code (ponytail): reuse what exists, no new deps for a few lines, delete before adding.

## Commands
`npm run build` · `npx next lint` · `npx vitest run` (unit, `src/**/*.test.ts`) · `npm run test:e2e` (Playwright, `tests/`) · `npx knip` (dead code).

## Security notes
- CSP is enforced from `src/middleware.ts` (`src/lib/csp.ts`): per-request nonce + `'strict-dynamic'` for scripts, so every page renders per request. Inline `<script>` must take the `nonce` from `headers().get('x-nonce')` (see `app/layout.tsx`). Set `CSP_REPORT_ONLY=1` to switch to report-only in an emergency.
- Contact form: honeypot + minimum fill time + zod validation always; Cloudflare Turnstile turns on when `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are both set. Rate limits (`lib/lead-form/rate-limit.ts`) are in-memory per instance (per IP and per email/phone).
- Wishlist admin: signed httpOnly cookie session (`lib/clothing/admin-session.ts`), needs `CLOTHING_ADMIN_PASSWORD` and `CLOTHING_ADMIN_SESSION_SECRET`.
