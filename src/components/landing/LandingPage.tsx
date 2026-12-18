import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/site/JsonLd'
import { getLanding, landingUrl, type LandingId } from '@/config/landing'
import { pageMetadata } from '@/lib/seo'
import { localizedPath, type SiteLocale } from '@/lib/site-locale'

export function landingMetadata(id: LandingId, locale: SiteLocale) {
  const p = getLanding(id, locale)
  return pageMetadata({ title: p.title, description: p.description, path: p.path, absolute: true, locale: locale === 'bg' ? 'bg_BG' : 'en_US', ...(id === 'restaurant' ? { image: '/og-image?page=restaurant' } : {}) })
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = 'font-medium text-foreground underline underline-offset-4'
  return href.startsWith('http') ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  )
}

export default function LandingPage({ id, locale }: { id: LandingId; locale: SiteLocale }) {
  const p = getLanding(id, locale)
  return (
    <div className="min-h-screen">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'NRG', item: landingUrl(localizedPath('/', locale)) },
            { '@type': 'ListItem', position: 2, name: p.h1, item: landingUrl(p.path) },
          ],
        }}
      />
      <article className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>{p.h1}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{p.intro}</p>
            {p.price && <p className="glass-panel mt-8 p-6 font-semibold">{p.price}</p>}
            {p.sections.map((s) => (
              <section key={s.heading} className={s.callout ? 'glass-panel mt-12 p-6 md:p-8' : 'mt-12'}>
                <h2 className="text-2xl font-bold md:text-3xl">{s.heading}</h2>
                {s.table && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-white/20">
                          {s.table.head.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-semibold">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r[0]} className="border-b border-white/10 align-top text-muted-foreground">
                            {r.map((c, i) => <td key={i} className={i === 1 ? 'py-3 pr-4 font-medium text-foreground' : 'py-3 pr-4'}>{c}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.paragraphs?.map((t) => <p key={t} className="mt-4 leading-relaxed text-muted-foreground">{t}</p>)}
                {s.items && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                    {s.items.map((it) => Array.isArray(it)
                      ? <li key={it[0]}><span className="text-foreground">{it[0]}:</span> {it[1]}</li>
                      : <li key={it}>{it}</li>)}
                  </ul>
                )}
                {s.links && (
                  <ul className="mt-4 space-y-2">
                    {s.links.map((l) => <li key={l.href}><A href={l.href}>{l.label}</A></li>)}
                  </ul>
                )}
              </section>
            ))}
            <Button asChild size="lg" className="mt-12">
              <Link href={p.cta.href}>{p.cta.label}</Link>
            </Button>
          </div>
        </div>
      </article>
    </div>
  )
}
