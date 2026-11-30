import Link from 'next/link'
import { ArrowRight, Check, Code2, Globe, LayoutTemplate, RefreshCw, ShoppingBag, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/site/JsonLd'
import { FaqList } from '@/components/services/FaqList'
import { PriceTag } from '@/components/services/PriceTag'
import { faqs } from '@/config/faq'
import { crmOffer, fixes, services } from '@/config/services'
import { pageMetadata } from '@/lib/seo'
import { person, SITE_URL } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Services and pricing',
  description:
    'Websites, online stores, web apps and redesigns by Nikolay Goranov in Sofia, plus fixes for slow pages, broken contact forms, poor Google visibility and bad link previews.',
  path: '/services',
  image: '/og-image?page=services',
})

const ICONS: Record<string, typeof Globe> = { landing: LayoutTemplate, website: Globe, store: ShoppingBag, app: Code2, redesign: RefreshCw }

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'NRG — Nikolay Goranov',
  url: `${SITE_URL}/services`,
  email: person.email,
  telephone: person.phone,
  areaServed: 'Worldwide',
  address: { '@type': 'PostalAddress', addressLocality: 'Sofia', addressCountry: 'BG' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web development services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.summary },
      ...(s.priceFrom != null
        ? {
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: s.priceFrom,
              priceCurrency: 'EUR',
            },
          }
        : {}),
    })),
  },
}

function contactHref(project?: string, stage?: string) {
  const params = new URLSearchParams()
  if (project) params.set('project', project)
  if (stage) params.set('stage', stage)
  const q = params.toString()
  return `/contact${q ? `?${q}` : ''}`
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={serviceJsonLd} />

      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Services &amp; pricing</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl" style={{ lineHeight: 1.1 }}>
              What I build,{' '}
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                what I fix
              </span>
              .
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
              Pricing follows the scope: a landing page starts at €2,000, and everything else is priced by complexity. You get a written quote before work starts.
            </p>
          </div>

          <ul className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = ICONS[s.id] ?? Globe
              return (
                <li key={s.id} id={s.id} className="glass-panel flex scroll-mt-28 flex-col p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/25">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold">{s.name}</h2>
                  <p className="mt-2 text-muted-foreground">{s.summary}</p>
                  <div className="mt-5">
                    <PriceTag value={s.priceFrom} unit={s.unit} note={s.priceNote} />
                  </div>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-8 w-full sm:w-auto" size="lg">
                    <Link href={contactHref(s.leadProject, s.leadStage)}>
                      Get a quote
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="fixes-heading">
        <div className="container">
          <div className="glass-panel mx-auto max-w-6xl p-8 md:p-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 text-primary">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                  <p className="text-sm font-semibold uppercase tracking-[0.2em]">What I fix</p>
                </div>
                <h2 id="fixes-heading" className="mt-3 text-3xl font-bold md:text-4xl">
                  Already have a site? Fix what is costing you clients.
                </h2>
              </div>
              <PriceTag value={fixes.priceFrom} unit={fixes.unit} note={fixes.priceNote} />
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fixes.items.map((f) => (
                <li key={f.title} className="rounded-2xl border border-white/10 bg-background/40 p-6">
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" size="lg" className="mt-10">
              <Link href={contactHref(undefined, 'improve')}>
                Tell me what is broken
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="crm-heading">
        <div className="container">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl border border-primary/30 bg-primary/[0.07] p-8 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">For restaurants &amp; service businesses</p>
              <h2 id="crm-heading" className="mt-3 text-3xl font-bold">{crmOffer.name}</h2>
              <p className="mt-3 text-muted-foreground">{crmOffer.summary}</p>
              <p className="mt-4 font-semibold">
                From €{crmOffer.priceFrom} <span className="font-normal text-muted-foreground">{crmOffer.unit}</span>
              </p>
            </div>
            <Button asChild size="lg">
              <a href={crmOffer.url}>
                See CRM plans
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="services-faq">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 id="services-faq" className="text-3xl font-bold md:text-4xl">Common questions</h2>
            <div className="mt-8">
              <FaqList items={faqs.slice(0, 4)} />
            </div>
            <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-primary hover:underline">
              All questions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
