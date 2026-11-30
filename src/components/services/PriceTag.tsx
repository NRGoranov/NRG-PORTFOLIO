import { formatPrice, type Price } from '@/config/services'

/** Headline price ("From €2,000", "€2,000–€3,500+", "By inquiry") with the unit or note underneath. */
export function PriceTag({ price, unit }: { price: Price; unit?: string }) {
  const sub = price.note ?? (price.from != null ? unit : undefined)
  return (
    <div>
      <p className="text-2xl font-bold tracking-tight text-foreground">{formatPrice(price)}</p>
      {sub ? <p className="mt-1 text-sm text-muted-foreground">{sub}</p> : null}
    </div>
  )
}
