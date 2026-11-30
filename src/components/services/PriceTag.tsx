import { formatPrice } from '@/config/services'

/** Shows a "from" price, or a clearly marked placeholder while the price is not confirmed. */
export function PriceTag({ value, unit }: { value: number | null; unit: string }) {
  const label = formatPrice(value, unit)
  if (label) {
    return <p className="text-lg font-semibold text-foreground">{label}</p>
  }
  return (
    <p
      className="inline-flex items-center gap-2 rounded-full border border-dashed border-amber-400/60 bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-200"
      title="Placeholder: set priceFrom in src/config/services.ts"
    >
      From €— {unit} · price pending
    </p>
  )
}
