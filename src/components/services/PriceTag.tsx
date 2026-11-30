import { formatPrice } from '@/config/services'

/** "From €2,000 per project", "From €2,000, priced by complexity" or "Quoted by scope". */
export function PriceTag({ value, unit, note }: { value: number | null; unit: string; note?: string }) {
  return <p className="text-lg font-semibold text-foreground">{formatPrice(value, unit, note)}</p>
}
