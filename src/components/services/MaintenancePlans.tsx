import Link from 'next/link'
import { ArrowRight, Check, Minus, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { maintenance, type MaintenanceRow, type MaintenanceTierId } from '@/config/services'


function Cell({ value }: { value: MaintenanceRow['values'][MaintenanceTierId] }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
  if (value === false) return <Minus className="mx-auto h-5 w-5 text-muted-foreground/60" aria-label="Not included" />
  return <span>{value}</span>
}

/** Monthly maintenance tiers: cards for every screen, plus a comparison table on wider screens. */
export function MaintenancePlans() {
  return (
    <section id="maintenance" className="scroll-mt-28 py-16 lg:py-24" aria-labelledby="maintenance-heading">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">Monthly maintenance</p>
            </div>
            <h2 id="maintenance-heading" className="mt-3 text-3xl font-bold md:text-4xl">
              Keep it fast, secure and up to date.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{maintenance.intro}</p>
            <p className="mt-2 text-sm text-muted-foreground">{maintenance.availability}</p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-background/40 p-6">
            <p className="text-sm font-semibold">Every plan includes</p>
            <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-5">
              {maintenance.common.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {maintenance.tiers.map((tier, i) => (
              <li
                key={tier.id}
                className={`glass-panel relative flex flex-col p-8 ${i === 1 ? 'ring-1 ring-primary/50' : ''}`}
              >
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tier.summary}</p>
                <p className="mt-5 text-2xl font-bold tracking-tight">{tier.priceLabel}</p>
                <p className="mt-1 text-xs text-muted-foreground">{tier.priceFrom != null ? 'Grows with the size of the project' : 'Quoted with your project'}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {i > 0 ? (
                    <li className="flex gap-3 font-medium">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>Everything in {maintenance.tiers[i - 1].name}</span>
                    </li>
                  ) : (
                    <li className="flex gap-3 font-medium">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>Everything listed above</span>
                    </li>
                  )}
                  {maintenance.rows
                    .filter((row) => row.values[tier.id] !== false)
                    .map((row) => {
                      const v = row.values[tier.id]
                      return (
                        <li key={row.label} className="flex gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>
                            {row.label}
                            {typeof v === 'string' ? <span className="text-muted-foreground">: {v}</span> : null}
                          </span>
                        </li>
                      )
                    })}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-white/10 md:block">
            <table className="w-full text-sm">
              <caption className="sr-only">Maintenance plans compared</caption>
              <thead className="bg-white/[0.03]">
                <tr>
                  <th scope="col" className="p-4 text-left font-semibold">Compare plans</th>
                  {maintenance.tiers.map((t) => (
                    <th key={t.id} scope="col" className="w-1/5 p-4 text-center font-semibold">
                      {t.name}
                      <span className="mt-1 block text-xs font-normal text-muted-foreground">{t.priceLabel}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {maintenance.common.map((label) => (
                  <tr key={label} className="border-t border-white/10">
                    <th scope="row" className="p-4 text-left font-normal">{label}</th>
                    {maintenance.tiers.map((t) => (
                      <td key={t.id} className="p-4 text-center"><Cell value={true} /></td>
                    ))}
                  </tr>
                ))}
                {maintenance.rows.map((row) => (
                  <tr key={row.label} className="border-t border-white/10">
                    <th scope="row" className="p-4 text-left font-normal">{row.label}</th>
                    {maintenance.tiers.map((t) => (
                      <td key={t.id} className="p-4 text-center text-muted-foreground"><Cell value={row.values[t.id]} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm text-muted-foreground">{maintenance.footnote}</p>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact?stage=improve">
                Ask about maintenance
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
