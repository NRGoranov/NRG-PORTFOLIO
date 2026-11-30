import type { CSSProperties } from 'react'

/**
 * The NRG sigil, traced faithfully from Nikolay's mark (public/brand/nrg-mark-white.svg).
 * Rendered as a CSS mask so it takes the current text colour. Size it with a height class.
 */
export function Sigil({ className = 'h-9', style }: { className?: string; style?: CSSProperties }) {
  const mask = 'url(/brand/nrg-mark-white.svg) center / contain no-repeat'
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ aspectRatio: '588 / 1210', mask, WebkitMask: mask, ...style }}
    />
  )
}

/** Primary logo (approved option 2): sigil above wide-spaced NRG, a thin rule and the full name. */
export function LogoStacked({ className = 'h-32' }: { className?: string }) {
  const mask = 'url(/brand/nrg-logo-white.svg) center / contain no-repeat'
  return (
    <span
      role="img"
      aria-label="NRG — Nikolay Rumenov Goranov"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ aspectRatio: '600 / 710', mask, WebkitMask: mask }}
    />
  )
}
