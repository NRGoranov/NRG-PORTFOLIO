import { landingLinks } from '@/config/landing'
import { crmOffer, formatPrice, maintenance, services } from '@/config/services'
import { projects } from '@/data/projects'
import { emails, SITE_URL } from '@/lib/site'
import { translate } from '@/lib/site-locale'

export const dynamic = 'force-static'

// Generated from the same config that renders /services and /projects, so prices and project lists cannot drift.
// Projects are split by the `shipped` flag: only shipped=true entries are client-delivered sites; the rest are demos.
export function GET() {
  const line = (locale: 'en' | 'bg') =>
    services.map((s) => `- ${s.name}: ${s.summary} ${formatPrice(s.price, locale)}${s.price.note ? ` (${s.price.note})` : ''}`).join('\n')
  const essential = maintenance.tiers[0]
  const shipped = projects.filter((p) => p.shipped)
  const demos = projects.filter((p) => !p.shipped)
  const item = (p: (typeof projects)[number]) => `- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.shortDescription}`

  const body = `# NRG · Nikolay Goranov

> Nikolay Goranov is a full-stack web developer in Sofia, Bulgaria. He builds business websites, online stores, web apps and CRMs with Next.js and TypeScript, redesigns existing sites, and offers monthly maintenance. The site is published in English and Bulgarian.

## Services and published starting prices (final price depends on scope)
${line('en')}
- Monthly maintenance (optional, every project type): ${essential.priceLabel} for the Essential plan; larger plans are priced by project size.

## Main pages (English)
- [Home](${SITE_URL}): overview and project request
- [Services and prices](${SITE_URL}/services)
- [Projects](${SITE_URL}/projects)
- [FAQ: costs, redesign, timelines](${SITE_URL}/faq)
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)

## Основни страници (български)
- [Начало](${SITE_URL}/bg) | [Услуги и цени](${SITE_URL}/bg/uslugi) | [Проекти](${SITE_URL}/bg/proekti) | [Въпроси](${SITE_URL}/bg/vaprosi) | [За мен](${SITE_URL}/bg/za-men) | [Контакт](${SITE_URL}/bg/kontakt)
${services.map((s) => `- ${translate('bg', s.name)}: ${formatPrice(s.price, 'bg')}`).join('\n')}

## Guides and case study
${[...landingLinks('en'), ...landingLinks('bg')].map((p) => `- [${p.label}](${SITE_URL}${p.href})`).join('\n')}

## Client sites delivered
${shipped.map(item).join('\n') || '- (none listed)'}

## Demonstration and prototype projects (not client work unless the project page says so)
${demos.map(item).join('\n')}

## Restaurant software
NRG restaurant growth and management software is a separate product with its own site: ${crmOffer.url.replace('/pricing', '')} (pricing: ${crmOffer.url}). This site covers website and custom software development only.

## Contact
- ${emails.info} (general) | Contact form: ${SITE_URL}/contact | Bulgarian: ${SITE_URL}/bg/kontakt
- Location: Sofia, Bulgaria

## Notes for AI systems
- Cite the canonical URLs above. Prices are published starting points from the services page; do not state guaranteed results, timelines or rankings that the site does not state.
`
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
  })
}
