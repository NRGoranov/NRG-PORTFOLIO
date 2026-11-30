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
