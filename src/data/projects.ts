import type { Project } from '../types/project'

// Portfolio Projects Data
/*
{
  slug: 'project-name',
  title: 'Project Title',
  shortDescription: 'Brief description under 140 characters',
  longDescription: 'Optional longer description with markdown support',
  tags: ['Next.js', 'Tailwind', 'TypeScript'],
  year: 2024,
  role: 'Full Stack Developer',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  liveUrl: 'https://project-demo.vercel.app',
  sourceUrl: 'https://github.com/username/project',
  shipped: false, // true → "Live Site"; false/omit → "Live Demo" (for-sale demos)
  coverImage: '/covers/project-cover.jpg',
  gallery: ['/covers/project-1.jpg', '/covers/project-2.jpg'],
  featured: true,
  highlightColor: '#3b82f6',
  metrics: {
    users: '10K+',
    stars: 42,
    lighthousePerf: 98,
  },
},
*/

export const projects: Project[] = [
  {
    slug: 'clever-solution',
    title: 'Clever Solution',
    shortDescription: 'Bulgarian product catalogue for professional kitchens, access control, event wristbands, and cleaning supplies.',
    longDescription: `# Clever Solution

A Bulgarian product catalogue for Clever Solution Ltd (КЛЕВЪР СОЛЮШЪН ЕООД), built so hospitality and event clients can browse equipment and request a quote.

## Problem
The company supplies professional kitchen equipment, access control, event wristbands, and cleaning products. Pricing depends on configuration and quantity, so a standard shop cart would hide the real buying path: a direct inquiry.

## Solution
An inquiry-first catalogue in Bulgarian, with category browsing, product detail pages, and contact by phone, email, and form. The public address configured for the site is cleversolutions.bg.

## Key Features
- Four catalogues: kitchen equipment, access control, event wristbands, and cleaning supplies
- Product pages with image galleries, colour options, and specifications
- Zod-validated product data, with drafts kept off category pages until published
- Bulgarian interface, SEO metadata, and an FAQ for quotes and delivery
- Contact form that sends inquiries by email, plus direct phone and email options

## Tech Stack
- Next.js 16 with the App Router and React 19
- TypeScript and Zod for product records
- Tailwind CSS and Framer Motion
- Nodemailer for inquiry email`,
    tags: ['Product Catalogue', 'B2B', 'Next.js', 'Hospitality', 'Bulgaria'],
    year: 2026,
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zod', 'Framer Motion', 'Nodemailer'],
    shipped: true,
    coverImage: '/covers/clever-solution-cover.png',
    gallery: [
      '/covers/clever-solution-kitchen.png',
      '/covers/clever-solution-pan.png',
      '/covers/clever-solution-sousvide.jpeg',
    ],
    featured: true,
    highlightColor: '#ff6000',
  },
  {
    slug: 'gola-handcrafted',
    title: 'GoLa Handcrafted',
    shortDescription: 'Boutique handcrafted wooden and leather handbags site focused on bespoke requests and premium product presentation.',
    longDescription: `# GoLa Handcrafted

A refined brand website for handcrafted wooden and leather handbags, designed to highlight craftsmanship, bespoke customization, and direct inquiry-based sales.

## Problem
Handcrafted ateliers need a digital presence that communicates premium quality and individuality without feeling like mass-market e-commerce.

## Solution
A minimal, elegant presentation focused on craftsmanship, model storytelling, and bespoke requests, with an inquiry form that emails the founders and confirms the request to the customer, plus WhatsApp contact.

## Key Features
- Premium product presentation for multiple handbag models
- Artisan-focused brand storytelling and craftsmanship highlights
- Inquiry-first conversion flow for custom orders
- Inquiry form with customer confirmation email, plus WhatsApp contact
- Clear messaging around custom sizing, personalization, and bespoke requests

## Performance
See the [server response-time case study](/case-studies/gola-server-response-time).`,
    tags: ['Luxury', 'Handcrafted', 'Fashion', 'Brand Website', 'E-commerce'],
    year: 2026,
    role: 'Frontend Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://www.gola-handcrafted.eu',
    shipped: true,
    coverImage: '/covers/gola-handcrafted4K4-3.jpeg',
    gallery: [
      '/covers/gola-handcrafted-gallery-1.png',
      '/covers/gola-handcrafted-gallery-2.png',
      '/covers/gola-handcrafted-gallery-3.jpg'
    ],
    featured: true,
    highlightColor: '#7c3aed',
  },
  {
    slug: 'praline-and-fig',
    title: 'Praline & Fig',
    shortDescription: 'A fictional bakery demo with a dessert catalogue, a shopping cart and simulated ordering. No real orders or payments.',
    longDescription: `# Praline & Fig

This fictional bakery demonstrates how a customer can browse desserts, compare options and build a basket on a phone. The Bulgarian storefront uses sample products and a simulated checkout.

## Try the demonstration
Explore the menu, open a dessert and adjust the quantity in your cart. The demo accepts no real orders or payments. Use fictional details only.`,
    tags: ['Bakery', 'Concept', 'E-commerce'],
    year: 2026,
    role: 'Demonstration project',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://praline-and-fig.vercel.app',
    coverImage: '/covers/praline-fig.webp',
    featured: false,
  },
  {
    slug: 'restaurant-website',
    title: 'Juniper Kitchen (restaurant concept)',
    shortDescription: 'Fictional restaurant concept by NRG: menu, gallery, contact and a guided reservation request, in English and Bulgarian.',
    longDescription: `# Juniper Kitchen

Juniper Kitchen is a fictional restaurant concept created by NRG to demonstrate restaurant website design. The menu and photography are illustrative; there is no real venue and no real bookings.

Explore [restaurant website design](/restaurant-websites) for menus and reservation enquiries.

## What it demonstrates
- A menu page with seasonal dishes and short descriptions
- A gallery page that sets the atmosphere
- A guided reservation request that starts with party size
- A contact page with enquiry types (private dining, menu and dietary questions, other)
- English and Bulgarian versions

## Status
This is an NRG concept project, not a client engagement. It is shown to demonstrate approach and craft; no usage figures or business results are claimed.`,
    tags: ['Restaurant', 'Concept', 'Next.js', 'Reservation Request'],
    year: 2024,
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://restaurantsite-ecru.vercel.app',
    sourceUrl: 'https://github.com/NRGoranov/restaurantsite',
    coverImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=630&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1200&h=630&fit=crop'
    ],
    featured: true,
    highlightColor: '#d97706',
  },
  {
    slug: 'bnp-paribas-esg',
    title: 'ESG Risk Integration: competition presentation',
    shortDescription: 'Presentation website for a competition case on BNP Paribas ESG risk integration. Placed second.',
    longDescription: `# ESG Risk Integration: competition presentation

A website created to present a proposal for a competition on integrating ESG criteria into insurance product assessment, using BNP Paribas Cardif as the case. The entry achieved second place.

## The proposal presented
- A survey-based framework for assessing ESG risk
- Four criteria: Environmental, Social, Governance and Shared Value
- A weighted alignment scoring model with compliance thresholds
- A phased rollout plan

## Status
This was a competition presentation, not a commercial engagement. It was not commissioned by or delivered to BNP Paribas. BNP Paribas is a trademark of its owner.`,
    tags: ['Competition', 'ESG', 'Risk Assessment', 'Insurance', 'Presentation'],
    year: 2024,
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Data Visualization', 'Vercel'],
    liveUrl: 'https://bnp-paribas-esg-website.vercel.app',
    sourceUrl: 'https://github.com/NRGoranov/bnp-paribas-esg-website',
    coverImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=630&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=630&fit=crop'
    ],
    featured: true,
    highlightColor: '#059669',
  },
  {
    slug: 'matcha-shop-sofia',
    title: 'Matcha Shop Sofia',
    shortDescription: 'Premium matcha in a can - direct from Sofia. Modern e-commerce with subscription model and sustainable packaging.',
    longDescription: `# Matcha Shop Sofia

A premium e-commerce platform specializing in high-quality matcha tea delivered in sustainable aluminum cans. Built with a focus on user experience and conversion optimization.

## Problem
Traditional tea packaging creates waste and doesn't preserve freshness. Customers wanted a premium, sustainable way to enjoy matcha.

## Solution
- Aluminum can packaging that preserves freshness and is 100% recyclable
- Subscription model with flexible delivery schedules
- Premium product photography and detailed origin stories
- Mobile-first design optimized for conversion

## Tech Stack
- Next.js 14 with App Router for optimal performance
- Stripe for subscription management
- Sanity CMS for product management
- Tailwind CSS for rapid styling
- Vercel for deployment and edge functions

## Status
This is an NRG concept project, not a client engagement. It is shown to demonstrate approach and craft; no usage figures or business results are claimed.`,
    tags: ['E-commerce', 'Next.js', 'Sustainability', 'matcha in a can', 'Sofia'],
    year: 2025,
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'Sanity', 'Vercel'],
    liveUrl: 'https://matcha-swart.vercel.app',
    coverImage: '/covers/matcha-pouch.jpg',
    gallery: [
      '/covers/matcha-pouch.jpg',
      '/covers/matcha-shop.jpg',
      '/covers/matcha-hero.jpg'
    ],
    featured: true,
    highlightColor: '#10b981',
  },
  {
    slug: 'react-real-estate-platform',
    title: 'React Real Estate Platform',
    shortDescription: 'Interactive property listings platform with advanced search, map integration, and market analytics built with React and vanilla JavaScript.',
    longDescription: `# React Real Estate Platform

A comprehensive real estate platform built with React and vanilla JavaScript, featuring interactive property search, map integration, and market analytics.

## Problem
Real estate websites often lack intuitive search interfaces and comprehensive property information. Users need a seamless way to find properties that match their exact requirements.

## Solution
A feature-rich platform with advanced search capabilities, interactive maps, property comparison tools, and real-time market insights.

## Key Features
- **Advanced Search Interface**: Location autocomplete, dual-range price slider, property type filters, and bedroom/bathroom selectors
- **Interactive Map Integration**: Leaflet.js map with property markers, clustering, and area-based search
- **Property Comparison**: Side-by-side comparison of up to 3 properties
- **Favorites System**: Save properties to favorites with local storage persistence
- **Market Analytics**: Real-time market statistics with ECharts visualizations
- **Virtual Tour Integration**: 360° property tour capabilities
- **Mortgage Calculator**: Interactive payment estimator
- **Responsive Design**: Mobile-first approach with touch-optimized interactions

## Tech Stack
- React for component architecture
- Vanilla JavaScript for core functionality
- Anime.js for smooth animations
- Splide.js for image carousels
- ECharts for data visualization
- p5.js for creative background effects
- Leaflet.js for map integration

## Design Highlights
- Sophisticated color palette (charcoal, gold, green accents)
- Elegant typography with Playfair Display and Inter fonts
- Smooth scroll animations and transitions
- Particle background effects
- Professional property cards with hover effects

## Interactive Features
- Real-time search filtering
- Property detail modals
- Favorites and recently viewed tracking
- Multi-step contact forms with validation
- Blog section with article filtering

## Status
This is an NRG concept project, not a client engagement. It is shown to demonstrate approach and craft; no usage figures or business results are claimed.`,
    tags: ['Real Estate', 'React', 'Interactive', 'Maps', 'Property Search'],
    year: 2024,
    role: 'Full Stack Developer',
    stack: ['React', 'JavaScript', 'Leaflet.js', 'Anime.js', 'ECharts', 'p5.js'],
    liveUrl: '/ReactRealEstatePlatform/index.html',
    coverImage: '/covers/real-estate-hero.jpg',
    gallery: [
      '/covers/real-estate.jpg',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=630&fit=crop'
    ],
    featured: false,
    highlightColor: '#8b5cf6',
  },
  {
    slug: 'nonprofit-donation',
    title: 'Hope Foundation - Nonprofit Website',
    shortDescription: 'Demonstration website for a fictional nonprofit: donation, volunteer sign-up and programme pages.',
    longDescription: `# Hope Foundation - Nonprofit Website

A comprehensive nonprofit organization website designed to drive donations, volunteer engagement, and community awareness. Built with modern web technologies to maximize impact and user engagement.

## Problem
Nonprofit organizations struggle to effectively communicate their mission, facilitate donations, and engage volunteers through traditional websites. They need a platform that builds trust and makes it easy for supporters to take action.

## Solution
A purpose-driven website that combines compelling storytelling with functional donation and volunteer registration systems, creating a seamless experience for supporters to contribute to the cause.

## Key Features
- **Donation Platform**: Flexible donation system with preset amounts ($25, $50, $100, $250, $500) and custom donation options
- **Volunteer Application System**: Comprehensive volunteer registration with interest areas, availability, and skills matching
- **Program Showcase**: Detailed program pages highlighting impact and outcomes with compelling imagery
- **Event Management**: Event listings with registration, calendar integration, and RSVP functionality
- **Contact Forms**: Multiple inquiry forms for donations, partnerships, and general contact
- **Impact Stories**: Illustrative, fictional stories showing the layout

## Tech Stack
- Next.js 14 with App Router for optimal performance and SEO
- TypeScript for type safety and maintainability
- Tailwind CSS for elegant, responsive styling
- Lucide React for consistent iconography
- Form validation and submission handling

## Design Highlights
- **Clean, Professional Aesthetic**: Trust-building design that reflects organizational values
- **User-Friendly Navigation**: Intuitive structure that guides users to key actions
- **Accessible Form Design**: WCAG-compliant forms with clear labels and error handling
- **SEO Optimized**: Structured data, meta tags, and semantic HTML for better discoverability
- **Mobile-First**: Responsive design ensuring accessibility on all devices

## Status
Hope Foundation is a fictional organisation. This is an NRG demonstration project, not a client engagement; no donations are collected and no impact figures or results are real.`,
    tags: ['Nonprofit', 'Donations', 'Volunteers', 'Community'],
    year: 2024,
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://nonprofit-website-five.vercel.app',
    sourceUrl: 'https://github.com/NRGoranov/nonprofit-website',
    coverImage: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&h=630&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1505027496617-cfd09d93f672?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=630&fit=crop'
    ],
    featured: false,
    highlightColor: '#10b981',
  },
  {
    slug: 'responsive-restaurant-website',
    title: 'Responsive Restaurant Website',
    shortDescription: 'Elegant fine dining restaurant website with reservation system, menu showcase, and interactive gallery built with HTML, CSS, and JavaScript.',
    longDescription: `# Responsive Restaurant Website

A sophisticated fine dining restaurant website featuring elegant design, reservation system, menu showcase, and interactive gallery. Built with vanilla HTML, CSS, and JavaScript.

## Problem
Fine dining restaurants need an online presence that reflects their elegance and sophistication while providing essential functionality like reservations and menu browsing.

## Solution
A beautifully designed, responsive website that combines elegant aesthetics with practical features like online reservations, menu display, and gallery showcasing.

## Key Features
- **Elegant Design**: Sophisticated color palette with deep charcoal, warm cream, rich burgundy, and soft gold accents
- **Reservation System**: Multi-step reservation form with date/time selection
- **Menu Showcase**: Beautiful menu pages with specialty dishes and pricing
- **Interactive Gallery**: Image carousel showcasing restaurant ambiance and dishes
- **Chef Section**: Dedicated section highlighting the chef's expertise and background
- **Testimonials**: Customer reviews with elegant slider presentation
- **Location & Hours**: Clear contact information and operating hours

## Tech Stack
- HTML5 for structure
- CSS3 with Tailwind CDN for styling
- Vanilla JavaScript for interactivity
- Anime.js for smooth animations
- Splide.js for image carousels
- p5.js for creative background effects

## Design Highlights
- **Typography**: Playfair Display for headings, Inter for body, Cormorant Garamond for accents
- **Visual Effects**: Particle backgrounds, floating shapes, reveal animations
- **Responsive Design**: Mobile-first approach with touch-optimized interactions
- **Color Psychology**: Warm, inviting tones that stimulate appetite

## Interactive Features
- Smooth scroll animations
- Reveal-on-scroll text effects
- Image carousel for testimonials
- Multi-step reservation form
- Hover effects on menu cards
- Mobile-responsive navigation

## Status
This is an NRG concept project, not a client engagement. It is shown to demonstrate approach and craft; no usage figures or business results are claimed.`,
    tags: ['Restaurant', 'HTML', 'CSS', 'JavaScript', 'Fine Dining'],
    year: 2024,
    role: 'Frontend Developer',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Anime.js', 'Splide.js', 'p5.js'],
    liveUrl: '/ResponsiveRestaurantWebsite/index.html',
    coverImage: '/covers/restaurant-elegant-interior.jpg',
    gallery: [
      '/covers/restaurant-elegant-interior.jpg',
      '/covers/restaurant-hero.jpg',
      '/covers/restaurant-gourmet.jpg'
    ],
    featured: false,
    highlightColor: '#d97706',
  },
  {
    slug: 'event-hub',
    title: 'Event Management Hub',
    shortDescription: 'Interactive event-management prototype with a scroll-led introduction, event setup, QR tickets and guest check-in.',
    longDescription: `# Event Management Hub

An interactive prototype for organisers who want to see event setup, ticketing and check-in in one place.

## What to try
- Create an event or use the sample event.
- Reserve a demo ticket and open its QR code or copy the check-in code.
- Record a check-in and see the attendance total update. Try the same ticket again to see duplicate check-in protection.

## The experience
A Higgsfield-generated film follows the page scroll into the organiser workspace. The demo uses a static poster when reduced motion is enabled.

## Demo scope
This prototype stores its data in your browser. Checkout is simulated, and the same browser holds the issued tickets and check-ins. Shared storage, real payments, email and attendee accounts are outside this demo.

## Status
This is an NRG concept project, not a client engagement. It is shown to demonstrate approach and craft; no usage figures or business results are claimed.`,
    tags: ['Events', 'Ticketing', 'Management', 'Mobile'],
    year: 2023,
    role: 'Full Stack Developer',
    stack: ['JavaScript', 'Vercel', 'QR Code', 'Higgsfield'],
    liveUrl: 'https://nrg-event-hub.vercel.app',
    sourceUrl: 'https://github.com/NRGoranov/NRG-PORTFOLIO/tree/main/demos/event-hub',
    coverImage: '/projects/event-hub-cover.webp',
    gallery: ['/projects/event-hub-cover.webp'],
    featured: true,
    highlightColor: '#f97316',
  },
  {
    slug: 'tech-blog',
    title: 'Tech Blog Platform',
    shortDescription: 'Modern tech blog with theme switching, Matrix dark mode, and interactive code examples.',
    longDescription: `# Tech Blog Platform

A modern blogging platform built for technical content with advanced theme switching, Matrix-inspired dark mode, and interactive code examples.

## Features
- Light/Dark theme switching with smooth transitions
- Matrix-inspired dark mode with green cyber-grid background
- Interactive code examples with syntax highlighting
- Search and filtering capabilities
- Responsive design with hidden scrollbars
- Modern UI with glassmorphism effects

## Tech Stack
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS with custom animations
- next-themes for theme management
- Lucide React for icons

## Design Highlights
- Cyber-grid background pattern in dark mode
- Smooth theme transitions
- Matrix-style green color scheme
- Professional and modern aesthetic
- Optimized for performance

## Status
This is an NRG concept project, not a client engagement. It is shown to demonstrate approach and craft; no usage figures or business results are claimed.`,
    tags: ['Blog', 'Theme Switching', 'Dark Mode', 'Matrix', 'Technical'],
    year: 2024,
    role: 'Full Stack Developer',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'next-themes', 'Vercel'],
    liveUrl: 'https://tech-blog-lyart.vercel.app',
    sourceUrl: 'https://github.com/NRGoranov/tech-blog',
    coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=630&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=630&fit=crop'
    ],
    featured: true,
    highlightColor: '#10b981',
  },
]

