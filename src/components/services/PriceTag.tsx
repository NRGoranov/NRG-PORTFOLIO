import { translate, type SiteLocale } from '@/lib/site-locale'
import { formatPrice, type Price } from '@/config/services'

/** Headline price ("From €2,000", "€2,000–€3,500+", "By inquiry") with the unit or note underneath. */
export function PriceTag({ price, unit, locale = 'en' }: { price: Price; unit?: string; locale?: SiteLocale }) {
  const sub = price.note ?? (price.from != null ? unit : undefined)
  return (
    <div>
      <p className="text-2xl font-bold tracking-tight text-foreground">{formatPrice(price, locale)}</p>
      {sub ? <p className="mt-1 text-sm text-muted-foreground">{translate(locale, sub)}</p> : null}
    </div>
  )
}
