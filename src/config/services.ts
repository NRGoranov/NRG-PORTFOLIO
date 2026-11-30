/**
 * Services and prices shown on /services, the home page teaser, the FAQ and JSON-LD.
 *
 * Pricing is scope-based (confirmed by Nikolay): a landing page with no backend starts at
 * €2,000 and everything else goes up with complexity. `priceFrom` is the published "from"
 * price in EUR (also used as schema.org minPrice); `priceNote` is shown instead of a number.
 */
export type Service = {
  id: string
  name: string
  /** One line: what the client gets. */
  summary: string
  /** What is included / what it fixes. */
  includes: string[]
  /** Published "from" price in EUR. Also used as schema.org minPrice. */
  priceFrom: number | null
  /** Shown after/instead of the number, e.g. "priced by complexity" or "Quoted by scope". */
  priceNote?: string
  /** Unit shown after the price, e.g. "per project". */
  unit: string
  /** Value of the "What do you want to build?" lead-form answer, to preselect it. */
  leadProject?: 'website' | 'online-store' | 'web-app'
  /** Preselects the "Where are you starting from?" answer. */
  leadStage?: 'scratch' | 'redesign' | 'improve'
}

export const services: Service[] = [
  {
    id: 'landing',
    name: 'Landing page',
    summary: 'One focused page that explains your offer and turns visitors into enquiries. No backend to maintain.',
    includes: [
      'Custom design for desktop and mobile',
      'Contact form with spam protection and email receipts',
      'SEO basics: titles, link previews, sitemap, structured data',
      'Fast, static hosting',
    ],
    priceFrom: 2000,
    unit: 'per project',
    leadProject: 'website',
    leadStage: 'scratch',
  },
  {
    id: 'website',
    name: 'Business website',
    summary: 'A multi-page site with a backend: content you can update, forms, bookings or an admin area.',
    includes: [
      'Custom design for desktop and mobile',
      'Contact form with spam protection and email receipts',
      'SEO basics: titles, link previews, sitemap, structured data',
      'Built with Next.js, TypeScript and Tailwind CSS',
    ],
    priceFrom: 2000,
    priceNote: 'priced by complexity',
    unit: 'per project',
    leadProject: 'website',
  },
  {
    id: 'store',
    name: 'Online store',
    summary: 'A storefront for your products with a clean path from browsing to checkout.',
    includes: [
      'Product catalogue and product pages',
      'Cart and online checkout',
      'Order and contact emails',
      'Mobile-first layout and fast loading',
    ],
    priceFrom: 2000,
    priceNote: 'priced by complexity',
    unit: 'per project',
    leadProject: 'online-store',
  },
  {
    id: 'app',
    name: 'Web app or CRM',
    summary: 'Custom dashboards, client portals and internal tools that replace spreadsheets and busywork.',
    includes: [
      'Accounts, roles and secure sign-in',
      'Database, dashboards and admin screens',
      'Integrations with email, payments and the tools you already use',
      'Built and deployed on modern infrastructure',
    ],
    priceFrom: 2000,
    priceNote: 'priced by complexity',
    unit: 'per project',
    leadProject: 'web-app',
  },
  {
    id: 'redesign',
    name: 'Redesign',
    summary: 'Keep your content and domain, replace the dated look and the slow pages.',
    includes: [
      'New design on your existing content',
      'Rebuilt on a faster, maintainable stack',
      'Redirects so you keep your search ranking',
      'Updated contact form and link previews',
    ],
    priceFrom: 2000,
    priceNote: 'priced by complexity',
    unit: 'per project',
    leadStage: 'redesign',
  },
]

/** "What I fix" — common problems on existing sites. Quoted by scope. */
export const fixes = {
  priceFrom: null as number | null,
  priceNote: 'Quoted by scope',
  unit: 'per fix',
  items: [
    { title: 'Slow pages', body: 'Heavy images, scripts and layouts that make visitors leave before the page loads.' },
    { title: 'Contact forms that do not arrive', body: 'Broken email delivery, spam floods and forms that never confirm anything to the sender.' },
    { title: 'Invisible on Google', body: 'Missing titles, descriptions, sitemaps and structured data.' },
    { title: 'Ugly link previews', body: 'Links shared in chats and social apps with no image, the wrong title or the Vercel address.' },
    { title: 'Broken on mobile', body: 'Overflowing layouts, tiny tap targets and menus that do not open.' },
    { title: 'Outdated stack', body: 'Old frameworks and dependencies that make every small change risky.' },
  ],
}

/** Real price from the NRG CRM repo (apps/web/src/lib/pricing-plans.ts, Standard plan). */
export const crmOffer = {
  name: 'NRG CRM',
  priceFrom: 249,
  unit: 'per month, per workspace, excl. VAT',
  url: 'https://app.nrgtrw.com/pricing',
  summary: 'CRM, inbox and AI assistant for restaurants and service businesses.',
}

export function formatPrice(value: number | null, unit: string, note?: string): string {
  if (value == null) return note ?? 'Quoted by scope'
  const base = `From €${value.toLocaleString('en-GB')}`
  return note ? `${base}, ${note}` : `${base} ${unit}`
}
