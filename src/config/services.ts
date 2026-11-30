/**
 * Services and prices shown on /services, the home page teaser, the FAQ, the link preview and JSON-LD.
 *
 * Pricing v2 (confirmed by Nikolay):
 * - Landing page: from €2,000
 * - Business website: €2,000–€3,500+
 * - Online store: from €3,500
 * - Web app or CRM: by inquiry
 * - Redesign: from €2,000, depending on complexity and number of pages
 * Monthly maintenance (see `maintenance`) applies to business websites, online stores and web apps.
 */
export type Price = {
  /** Published "from" price in EUR. Also used as schema.org minPrice. `null` = by inquiry. */
  from: number | null
  /** Upper end of the usual range; shown as "€2,000–€3,500+". */
  to?: number
  /** Shown under the price, e.g. "depending on complexity and number of pages". */
  note?: string
  /** Replaces the headline, e.g. "Quoted by scope". */
  label?: string
}

export type Service = {
  id: string
  name: string
  /** One line: what the client gets. */
  summary: string
  /** What is included / what it fixes. */
  includes: string[]
  price: Price
  /** Unit shown after a single "from" price, e.g. "per project". */
  unit: string
  /** Whether a monthly maintenance plan is offered for this kind of project. */
  maintained?: boolean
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
    price: { from: 2000 },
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
    price: { from: 2000, to: 3500, note: 'depending on pages and features' },
    unit: 'per project',
    maintained: true,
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
    price: { from: 3500, note: 'depending on catalogue size and integrations' },
    unit: 'per project',
    maintained: true,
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
    price: { from: null, note: 'Scoped and quoted after a short call' },
    unit: 'per project',
    maintained: true,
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
    price: { from: 2000, note: 'depending on complexity and number of pages' },
    unit: 'per project',
    leadStage: 'redesign',
  },
]

const eur = (n: number) => `€${n.toLocaleString('en-GB')}`

/** Headline price: "From €2,000", "€2,000–€3,500+" or "By inquiry". */
export function formatPrice(price: Price): string {
  if (price.label) return price.label
  if (price.from == null) return 'By inquiry'
  if (price.to != null) return `${eur(price.from)}–${eur(price.to)}+`
  return `From ${eur(price.from)}`
}

/**
 * Monthly maintenance for business websites, online stores and web apps.
 * The plan grows with the project: bigger projects need a higher tier, so only
 * Essential has a published starting price.
 *
 * Rows marked `proposed: true` were added by the assistant on top of Nikolay's brief
 * and are pending his approval.
 */
export type MaintenanceTierId = 'essential' | 'business' | 'business-plus'

export type MaintenanceRow = {
  label: string
  /** `true` = included, `false` = not included, string = the amount for that tier. */
  values: Record<MaintenanceTierId, boolean | string>
  proposed?: boolean
}

export const maintenance = {
  appliesTo: services.filter((s) => s.maintained).map((s) => s.id),
  availability: 'Available for business websites, online stores and web apps or CRMs.',
  intro:
    'Business websites, online stores and web apps keep working because someone looks after them. Pick the plan that matches the size of your project: the bigger the project, the more the plan covers.',
  tiers: [
    {
      id: 'essential',
      name: 'Essential',
      priceFrom: 349 as number | null,
      priceLabel: 'From €349/month',
      summary: 'Keeps the site secure, backed up and running.',
    },
    {
      id: 'business',
      name: 'Business',
      priceFrom: null as number | null,
      priceLabel: 'Priced by project size',
      summary: 'Adds monthly content updates and faster support.',
    },
    {
      id: 'business-plus',
      name: 'Business Plus',
      priceFrom: null as number | null,
      priceLabel: 'Priced by project size',
      summary: 'Adds routine improvements and detailed reporting.',
    },
  ] satisfies { id: MaintenanceTierId; name: string; priceFrom: number | null; priceLabel: string; summary: string }[],
  /** Included in every tier. */
  common: [
    'Technical maintenance',
    'Uptime monitoring',
    'Security and dependency updates',
    'Backup management, where applicable',
    'Monthly functional checks',
  ],
  rows: [
    { label: 'Product or content updates', values: { essential: false, business: '1 batch a month, up to 15 items', 'business-plus': '2 batches a month, up to 30 items' } },
    { label: 'Support response time', values: { essential: '2 business days', business: '1 business day', 'business-plus': '4 business hours' } },
    { label: 'Routine improvement work', values: { essential: false, business: false, 'business-plus': 'Up to 2 hours a month' } },
    { label: 'Monthly report', values: { essential: false, business: 'Brief status', 'business-plus': 'Detailed status' } },
    { label: 'Domain and SSL certificate expiry monitoring', values: { essential: true, business: true, 'business-plus': true }, proposed: true },
    { label: 'Speed and SEO health check', values: { essential: false, business: 'Quarterly', 'business-plus': 'Monthly' }, proposed: true },
    { label: '30-minute monthly review call', values: { essential: false, business: false, 'business-plus': true }, proposed: true },
  ] satisfies MaintenanceRow[],
  footnote:
    'Unused update batches and improvement hours do not carry over. Larger changes and new features are quoted separately.',
}

/** "What I fix" — common problems on existing sites. Quoted by scope. */
export const fixes = {
  price: { from: null, label: 'Quoted by scope', note: 'You get a written quote first' } as Price,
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
