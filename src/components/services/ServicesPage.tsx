import { localizedPath, translate, type SiteLocale } from '@/lib/site-locale'
import { landingLinks } from '@/config/landing'
import Link from 'next/link'
import { Check, Code2, Globe, Hammer, LayoutTemplate, RefreshCw, ShoppingBag, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/site/JsonLd'
import { FaqList } from '@/components/services/FaqList'
import { PriceTag } from '@/components/services/PriceTag'
import { faqs } from '@/config/faq'
import { faqsBg } from '@/config/faq-bg'
import { crmOffer, fixes, formatPrice, maintenance, services } from '@/config/services'
import { MaintenancePlans } from '@/components/services/MaintenancePlans'
import { person, SITE_URL } from '@/lib/site'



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
    itemListElement: [
      ...services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.summary },
        priceCurrency: 'EUR',
        ...(s.price.from != null
          ? {
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: s.price.from,
                priceCurrency: 'EUR',
              },
            }
          : { description: 'Priced by inquiry' }),
      })),
      ...maintenance.tiers.map((t) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${t.name} maintenance`,
          description: `${t.summary} Monthly maintenance available for every project.`,
        },
        priceCurrency: 'EUR',
        ...(t.priceFrom != null
          ? {
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                minPrice: t.priceFrom,
                priceCurrency: 'EUR',
                unitCode: 'MON',
                unitText: 'month',
              },
            }
          : { description: 'Priced by project size' }),
      })),
    ],
  },
}

function contactHref(locale: SiteLocale, project?: string, stage?: string) {
  const params = new URLSearchParams()
  if (project) params.set('project', project)
  if (stage) params.set('stage', stage)
  const q = params.toString()
  return localizedPath(`/contact${q ? `?${q}` : ''}`, locale)
}

export default function ServicesPage({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  const guides = landingLinks(locale)
  return (
    <div className="min-h-screen">
      <JsonLd data={locale === 'bg' ? { ...serviceJsonLd, url: `${SITE_URL}/bg/uslugi`, hasOfferCatalog: { ...serviceJsonLd.hasOfferCatalog, name: 'Услуги за уеб разработка', itemListElement: serviceJsonLd.hasOfferCatalog.itemListElement.map((offer) => ({ ...offer, itemOffered: { ...offer.itemOffered, name: t(offer.itemOffered.name), description: t(offer.itemOffered.description) } })) } } : serviceJsonLd} />

      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-3 text-brand">
              <Hammer className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">{t("What I build")}</p>
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{t("Website design and development in Sofia")}</h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {t('Compare starting prices for business websites, online stores, redesigns and custom web apps.')}{' '}
              {t('See the')} <Link href={localizedPath("/projects", locale)} className="underline">{t("project portfolio")}</Link>{' '}{t('for examples of what I build.')}
              {guides.filter(p => p.id === 'pricing').map(p => (
                <Link key={p.id} href={p.href} className="mt-2 block w-fit font-medium text-foreground underline underline-offset-4">{p.label}</Link>
              ))}
            </p>
          </div>

          <ul className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = ICONS[s.id] ?? Globe
              return (
                <li key={s.id} id={s.id} className="glass-panel flex scroll-mt-28 flex-col p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-foreground ring-1 ring-brand/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold">{t(s.name)}</h2>
                  <p className="mt-2 text-muted-foreground">{t(s.summary)}</p>
                  <div className="mt-5">
                    <PriceTag locale={locale} price={s.price} unit={s.unit} />
                  </div>
                  {s.maintained ? (
                    <a href="#maintenance" className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-foreground/20 bg-secondary px-3 py-1 text-xs font-medium text-foreground hover:bg-secondary">{t("Maintenance plans available")}</a>
                  ) : null}
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                  {guides.filter(p => p.id === (s.id === 'website' ? 'restaurant' : s.id)).map(p => (
                    <Link key={p.id} href={p.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">{p.label}</Link>
                  ))}
                  <Button asChild className="mt-8 w-full sm:w-auto" size="lg">
                    <Link href={contactHref(locale, s.leadProject, s.leadStage)}>{t("Get a quote")}</Link>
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
                <div className="flex items-center gap-3 text-brand">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                  <p className="text-sm font-semibold uppercase tracking-[0.2em]">{t("What I fix")}</p>
                </div>
                <h2 id="fixes-heading" className="mt-3 text-3xl font-bold md:text-4xl">{t("Already have a site? Fix what is costing you clients.")}</h2>
              </div>
              <PriceTag locale={locale} price={fixes.price} />
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fixes.items.map((f) => (
                <li key={f.title} className="rounded-2xl border border-white/10 bg-background/40 p-6">
                  <h3 className="text-lg font-semibold">{t(f.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(f.body)}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
              {t('If an existing web app or CRM is slowing your team down, I can review the code, data and integrations before you decide whether to fix one workflow, upgrade in stages or rebuild.')}
              {' '}<Link href={contactHref(locale, 'web-app', 'improve')} className="font-medium text-foreground underline underline-offset-4">{t("Discuss an existing web app")}</Link>.
            </p>
            <Button asChild size="lg" className="mt-10">
              <Link href={contactHref(locale, undefined, 'improve')}>{t("Tell me what is broken")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <MaintenancePlans locale={locale} />

      <section className="py-16 lg:py-24" aria-labelledby="crm-heading">
        <div className="container">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl border border-foreground/20 bg-secondary/60 p-8 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">{t(crmOffer.eyebrow)}</p>
              <h2 id="crm-heading" className="mt-3 text-3xl font-bold">{crmOffer.name}</h2>
              <p className="mt-4 font-semibold">
                {formatPrice({ from: crmOffer.priceFrom }, locale)}{' '}
                <span className="font-normal text-muted-foreground">{t(crmOffer.unit)}</span>
              </p>
            </div>
            <Button asChild size="lg">
              <a href={locale === 'bg' ? 'https://app.nrgtrw.com/bg/pricing' : crmOffer.url} target="_blank" rel="noopener noreferrer">{t("See NRG plans")}<span className="sr-only">{t("(opens in a new tab)")}</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      {guides.filter(p => p.id === 'golaSpeed').map(p => (
        <p key={p.id} className="container text-sm">
          GoLa Handcrafted · <Link href={p.href} className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">{p.label}</Link>
        </p>
      ))}

      <section className="py-16 lg:py-24" aria-labelledby="services-faq">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 id="services-faq" className="text-3xl font-bold md:text-4xl">{t("Common questions")}</h2>
            <div className="mt-8">
              <FaqList items={(locale === 'bg' ? faqsBg : faqs).slice(0, 4)} />
            </div>
            <Link href={localizedPath("/faq", locale)} className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-foreground hover:underline">{t("All questions")}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
