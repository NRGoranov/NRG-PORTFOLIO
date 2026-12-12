export type ProjectKind = 'client' | 'demo' | 'prototype' | 'concept' | 'competition'

export const kindLabels: Record<ProjectKind, { en: string; bg: string }> = {
  client: { en: 'Client project', bg: 'Клиентски проект' },
  demo: { en: 'Fictional demo', bg: 'Измислен проект' },
  prototype: { en: 'Prototype', bg: 'Прототип' },
  concept: { en: 'NRG concept', bg: 'Концепция на NRG' },
  competition: { en: 'Competition, 2nd place', bg: 'Състезание, 2-ро място' },
}

export interface Showcase {
  kind: ProjectKind
  headline: string
  /** [file id, tab label, caption]; files are public/showcase/<slug>/<id>-{d,m}.jpg */
  screens: [string, string, string][]
  /** [title, one line] for things visible in the screens */
  highlights: [string, string][]
  /** Shown under the screens when the reader needs to know how to read them. */
  note?: string
}

const demoNote = 'Names, prices, figures and reviews shown inside this demo are sample content, not real results.'

export const showcases: Record<string, Showcase> = {
  'gola-handcrafted': {
    kind: 'client',
    headline: 'A bilingual boutique site that turns handmade bags into inquiries.',
    screens: [
      ['home', 'Opening', 'The product leads: one bag, one line, two ways forward.'],
      ['collection', 'Collection', 'Signature models presented with large photography.'],
      ['product', 'Product detail', 'Photos, dimensions, price and options without leaving the page.'],
      ['inquiry', 'Inquiry', 'The inquiry form emails the founders and confirms to the customer. WhatsApp sits beside it.'],
    ],
    highlights: [
      ['English and Bulgarian', 'The whole site in both languages.'],
      ['Inquiry, not checkout', 'Built around how a made-to-order atelier actually sells.'],
      ['Product pages for search', 'Separate pages for handbags, earrings and the gift box.'],
    ],
  },
  'clever-solution': {
    kind: 'client',
    headline: 'A Bulgarian equipment catalogue built for quote requests.',
    screens: [
      ['home', 'Home', 'Four product lines introduced from the first screen.'],
      ['catalogue', 'Category', 'Kitchen equipment filtered by sub-category.'],
      ['product', 'Product page', 'Model details with a path to request a quote.'],
    ],
    highlights: [
      ['Four catalogues', 'Kitchen equipment, access control, event wristbands, cleaning.'],
      ['Validated product data', 'Drafts stay off category pages until published.'],
      ['Quote-first', 'No cart, because price depends on configuration and quantity.'],
    ],
    note: 'Screens are from the built site. Its own domain is not live yet.',
  },
  'praline-and-fig': {
    kind: 'demo',
    headline: 'A dessert shop you can browse, customise and fill a basket in.',
    screens: [
      ['home', 'Storefront', 'A Bulgarian bakery home page with a clear route to the menu.'],
      ['menu', 'Menu', 'Category filters, search and sorting.'],
      ['product', 'Product', 'Choose size and flavour, with the price following along.'],
      ['cart', 'Basket', 'Quantities and totals before a simulated checkout.'],
    ],
    highlights: [
      ['Phone-first ordering', 'The buying path works with a thumb.'],
      ['Cart and options', 'Portions, flavours and quantities.'],
      ['Custom cake request', 'A separate form for made-to-order cakes.'],
    ],
    note: 'Fictional bakery. No real orders or payments.',
  },
  'restaurant-website': {
    kind: 'demo',
    headline: 'A restaurant site that moves a guest from atmosphere to a table request.',
    screens: [
      ['home', 'Home', 'Mood first, with reservation one tap away.'],
      ['menu', 'Menu', 'Courses that filter in place.'],
      ['reservation', 'Reservation', 'A guided request that starts with party size.'],
      ['gallery', 'The space', 'The room, the bar and the food.'],
    ],
    highlights: [
      ['Guided reservation', 'One question at a time instead of a long form.'],
      ['English and Bulgarian', 'A language switch in the header.'],
      ['Its own identity', 'Type, colour and photography made for this concept.'],
    ],
    note: 'Fictional restaurant. No real venue or bookings.',
  },
  'event-hub': {
    kind: 'prototype',
    headline: 'Create an event, issue a QR ticket, check the guest in.',
    screens: [
      ['intro', 'Introduction', 'A scroll-led opening into the organiser workspace.'],
      ['setup', 'Workspace', 'Event, ticket and check-in side by side.'],
      ['ticket', 'QR ticket', 'A demo checkout issues a ticket with its code.'],
      ['checkin', 'Check-in', 'Attendance updates as soon as the code is accepted.'],
    ],
    highlights: [
      ['A working flow', 'Try it yourself in the live demo.'],
      ['Duplicate protection', 'The same ticket cannot check in twice.'],
      ['Reduced motion', 'A still poster replaces the film when requested.'],
    ],
    note: 'Prototype. Data stays in your browser and checkout is simulated.',
  },
  'matcha-shop-sofia': {
    kind: 'concept',
    headline: 'A single-page brand site for a canned matcha shop.',
    screens: [
      ['home', 'Opening', 'The can is the hero, with directions one tap away.'],
      ['story', 'Story', 'From tea tradition to a ready-to-drink format.'],
      ['product', 'Product', 'What is in the can and how it tastes.'],
      ['experience', 'Experience', 'Photography that carries the visit.'],
    ],
    highlights: [
      ['Scroll storytelling', 'One page from first sip to the shop address.'],
      ['Motion with a purpose', 'Animated entrances and falling-leaf detail.'],
      ['Visit-first actions', 'Directions and call buttons rather than a cart.'],
    ],
    note: demoNote,
  },
  'react-real-estate-platform': {
    kind: 'concept',
    headline: 'Property search with filters and a map.',
    screens: [
      ['search', 'Search', 'Location, type, bedrooms and price from the first screen.'],
      ['listings', 'Listings', 'Filters beside the results.'],
      ['map', 'Map', 'Properties placed on an interactive map.'],
    ],
    highlights: [
      ['Filter panel', 'Type, price, rooms and amenities.'],
      ['Interactive map', 'Leaflet markers for each property.'],
      ['Plain front end', 'No framework build step needed to run it.'],
    ],
    note: demoNote,
  },
  'responsive-restaurant-website': {
    kind: 'concept',
    headline: 'Fine-dining pages: menu filters, a booking calendar and a gallery.',
    screens: [
      ['gallery', 'Gallery', 'Filterable photography.'],
      ['menu', 'Menu', 'Search, dietary filters and courses.'],
      ['reservation', 'Booking', 'Party size, calendar and guest details.'],
    ],
    highlights: [
      ['Dietary filters', 'Vegetarian, vegan and gluten-free.'],
      ['Calendar picker', 'Dates chosen visually.'],
      ['Hand-built', 'HTML, CSS and JavaScript.'],
    ],
    note: demoNote,
  },
  'nonprofit-donation': {
    kind: 'demo',
    headline: 'Programmes and a donation form for a fictional charity.',
    screens: [
      ['donate', 'Donate', 'Preset or custom amounts and frequency.'],
      ['programmes', 'Programmes', 'Each cause with its own way to help.'],
      ['about', 'About', 'Who the organisation is meant to be.'],
    ],
    highlights: [
      ['Donation form', 'Amounts and frequency, with no payment taken.'],
      ['Volunteer routes', 'A second action beside every cause.'],
      ['Clear structure', 'Programmes, events and donation pages.'],
    ],
    note: 'Fictional organisation. ' + demoNote + ' No donations are collected.',
  },
  'tech-blog': {
    kind: 'concept',
    headline: 'A technical publication with filters and a dark theme.',
    screens: [
      ['articles', 'Articles', 'A featured story with category and tag filters.'],
      ['tutorials', 'Tutorials', 'Filter by level, duration and language.'],
      ['dark', 'Dark theme', 'The same layout after one tap on the theme switch.'],
    ],
    highlights: [
      ['Theme switch', 'Light, and a green-on-black dark mode.'],
      ['Faceted browsing', 'Categories, tags, level and duration.'],
      ['Card layout', 'Reads well from phone to desktop.'],
    ],
    note: demoNote,
  },
  'bnp-paribas-esg': {
    kind: 'competition',
    headline: 'A competition proposal, presented as a website.',
    screens: [
      ['cover', 'Cover', 'The opening of the presentation.'],
      ['framework', 'Framework', 'Four ESG criteria and their risk indicators.'],
      ['process', 'Scoring', 'How answers become an alignment score.'],
      ['timeline', 'Roll-out', 'The proposed phases.'],
    ],
    highlights: [
      ['Second place', 'The entry placed second in the competition.'],
      ['Dense material, readable', 'Criteria, scoring and phases as visual sections.'],
      ['One scrolling story', 'Built to be presented and explored.'],
    ],
    note: 'Not commissioned by or delivered to BNP Paribas. BNP Paribas is a trademark of its owner.',
  },
}
