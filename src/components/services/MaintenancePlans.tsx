import { localizedPath, translate, type SiteLocale } from '@/lib/site-locale'
import Link from 'next/link'
import { Check, Minus, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { maintenance, type MaintenanceRow, type MaintenanceTierId } from '@/config/services'


function Cell({ value, locale }: { locale: SiteLocale; value: MaintenanceRow['values'][MaintenanceTierId] }) {
  const t = (text: string) => translate(locale, text)
  if (value === true) return <Check className="mx-auto h-5 w-5 text-foreground" aria-label={t('Included')} />
  if (value === false) return <Minus className="mx-auto h-5 w-5 text-muted-foreground/60" aria-label={t('Not included')} />
  return <span>{t(value)}</span>
}

/** Monthly maintenance tiers: cards for every screen, plus a comparison table on wider screens. */
export function MaintenancePlans({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  return (
    <section id="maintenance" className="scroll-mt-28 py-16 lg:py-24" aria-labelledby="maintenance-heading">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-brand">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">{t("Monthly maintenance")}</p>
            </div>
            <h2 id="maintenance-heading" className="mt-3 text-3xl font-bold md:text-4xl">{t("Keep it fast, secure and up to date.")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t(maintenance.intro)}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t(maintenance.availability)}</p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-background/40 p-6">
            <p className="text-sm font-semibold">{t("Every plan includes")}</p>
            <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-5">
              {maintenance.common.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {maintenance.tiers.map((tier, i) => (
              <li
                key={tier.id}
                className={`glass-panel relative flex flex-col p-8 ${i === 1 ? 'ring-1 ring-foreground/20' : ''}`}
              >
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(tier.summary)}</p>
                <p className="mt-5 text-2xl font-bold tracking-tight">{t(tier.priceLabel)}</p>
                <p className="mt-1 text-xs text-muted-foreground">{t(tier.priceFrom != null ? 'Grows with the size of the project' : 'Quoted with your project')}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {i > 0 ? (
                    <li className="flex gap-3 font-medium">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                      <span>{t('Everything in')} {maintenance.tiers[i - 1].name}</span>
                    </li>
                  ) : (
                    <li className="flex gap-3 font-medium">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                      <span>{t("Everything listed above")}</span>
                    </li>
                  )}
                  {maintenance.rows
                    .filter((row) => row.values[tier.id] !== false)
                    .map((row) => {
                      const v = row.values[tier.id]
                      return (
                        <li key={row.label} className="flex gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                          <span>
                            {t(row.label)}
                            {typeof v === 'string' ? <span className="text-muted-foreground">: {t(v)}</span> : null}
                          </span>
                        </li>
                      )
                    })}
                </ul>
              </li>
            ))}
          </ul>

          <div className="glass-panel mt-10 hidden overflow-hidden md:block">
            <table className="w-full text-sm">
              <caption className="sr-only">{t("Maintenance plans compared")}</caption>
              <thead className="bg-background/40">
                <tr>
                  <th scope="col" className="p-4 text-left font-semibold">{t("Compare plans")}</th>
                  {maintenance.tiers.map((tier) => (
                    <th key={tier.id} scope="col" className="w-1/5 p-4 text-center font-semibold">
                      {tier.name}
                      <span className="mt-1 block text-xs font-normal text-muted-foreground">{t(tier.priceLabel)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {maintenance.common.map((label) => (
                  <tr key={label} className="border-t border-white/10">
                    <th scope="row" className="p-4 text-left font-normal text-foreground">{t(label)}</th>
                    {maintenance.tiers.map((tier) => (
                      <td key={tier.id} className="p-4 text-center"><Cell locale={locale} value={true} /></td>
                    ))}
                  </tr>
                ))}
                {maintenance.rows.map((row) => (
                  <tr key={row.label} className="border-t border-white/10">
                    <th scope="row" className="p-4 text-left font-normal text-foreground">{t(row.label)}</th>
                    {maintenance.tiers.map((tier) => (
                      <td key={tier.id} className="p-4 text-center text-muted-foreground"><Cell locale={locale} value={row.values[tier.id]} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm text-muted-foreground">{t(maintenance.footnote)}</p>
            <Button asChild size="lg">
              <Link href={localizedPath("/contact?stage=improve", locale)}>{t("Ask about maintenance")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
