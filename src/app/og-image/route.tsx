import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { crmOffer } from '@/config/services'

export const runtime = 'nodejs'

/** Link-preview copy per page. Only these keys are accepted, so the image cannot be abused with arbitrary text. */
const PAGES = {
  home: {
    eyebrow: 'Web studio · Sofia',
    title: 'Websites and web apps that win clients.',
    subtitle: 'Next.js, TypeScript and React. Designed, built and shipped by NRG.',
    chips: ['Websites', 'Online stores', 'Web apps & CRM'],
  },
  services: {
    eyebrow: 'Services & pricing',
    title: 'What I build, what I fix.',
    subtitle: 'Landing pages from €2,000. Business websites €2,000–€3,500+. Online stores from €3,500. Web apps and CRMs from €10,000.',
    chips: ['From €2,000', 'Maintenance from €349/mo', 'Written quote first'],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers before we talk.',
    subtitle: 'Cost, timelines, fixing an existing site, Google visibility and how to get started.',
    chips: ['Pricing', 'Process', 'SEO'],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected work.',
    subtitle: 'Websites, stores and web apps built with Next.js, TypeScript and Tailwind CSS.',
    chips: ['Case studies', 'Live demos'],
  },
  about: {
    eyebrow: 'About',
    title: 'NRG.',
    subtitle: 'Websites, online stores, web apps and restaurant software, built in Sofia.',
    chips: ['Sofia, Bulgaria', 'nrgtrw.com'],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Send a project request.',
    subtitle: 'Short contact form with your request details — I reply promptly.',
    chips: ['info@nrgtrw.com'],
  },
  restaurant: {
    eyebrow: 'Restaurant websites',
    title: 'Restaurant websites that fill tables.',
    subtitle: 'Menus, bookings and a path to your guests, built to match your restaurant.',
    chips: ['Digital menus', 'Bookings', 'Bilingual'],
  },
  crm: {
    eyebrow: 'Restaurant technology',
    title: crmOffer.name,
    subtitle: crmOffer.eyebrow,
    chips: [`From €${crmOffer.priceFrom}/month`],
  },
} as const

type PageKey = keyof typeof PAGES

const BG = '#020817'
const FG = '#f8fafc'
const MUTED = '#94a3b8'
const BLUE = '#3b82f6'
const PINK = '#f73bde'

export async function GET(request: Request) {
  const key = new URL(request.url).searchParams.get('page') ?? 'home'
  const page = PAGES[(key in PAGES ? key : 'home') as PageKey]
  const dir = join(process.cwd(), 'assets/og-fonts')
  const [jakarta500, jakarta700, syne700, sigilSvg] = await Promise.all([
    readFile(join(dir, 'PlusJakartaSans-500.ttf')),
    readFile(join(dir, 'PlusJakartaSans-700.ttf')),
    readFile(join(dir, 'Syne-700.ttf')),
    readFile(join(process.cwd(), 'public/brand/nrg-mark-white.svg')),
  ])
  const sigil = `data:image/svg+xml;base64,${sigilSvg.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: BG, color: FG, fontFamily: 'Jakarta' }}>
        <div
          style={{
            width: 380,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            backgroundImage: `radial-gradient(circle at 50% 0%, ${PINK}40, transparent 55%), radial-gradient(circle at 50% 100%, ${BLUE}70, transparent 60%)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sigil} width={190} height={391} alt="" />
          <div style={{ display: 'flex', marginTop: 28, fontFamily: 'Syne', fontSize: 42, letterSpacing: 12, paddingLeft: 12 }}>NRG</div>
          <div style={{ display: 'flex', width: 48, height: 2, marginTop: 14, background: 'rgba(255,255,255,0.25)' }} />
          <div style={{ display: 'flex', marginTop: 14, fontSize: 14, letterSpacing: 3.5, color: MUTED }}>NIKOLAY RUMENOV GORANOV</div>
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '60px 64px 60px 24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: BLUE }}>{page.eyebrow}</div>
            <div style={{ display: 'flex', fontSize: 20, color: MUTED }}>nrgtrw.com</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                display: 'flex',
                fontFamily: 'Syne',
                fontSize: page.title.length > 32 ? 60 : 70,
                lineHeight: 1.05,
                letterSpacing: -1.5,
                backgroundImage: `linear-gradient(90deg, ${FG} 0%, ${FG} 55%, #93c5fd 100%)`,
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {page.title}
            </div>
            <div style={{ display: 'flex', marginTop: 22, fontSize: 27, lineHeight: 1.4, color: MUTED }}>{page.subtitle}</div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {page.chips.map((chip, i) => (
              <div
                key={chip}
                style={{
                  display: 'flex',
                  padding: '9px 18px',
                  borderRadius: 999,
                  fontSize: 20,
                  fontWeight: 700,
                  background: i === 0 ? BLUE : 'rgba(255,255,255,0.06)',
                  border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.14)',
                  color: FG,
                }}
              >
                {chip}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Jakarta', data: jakarta500, weight: 500, style: 'normal' },
        { name: 'Jakarta', data: jakarta700, weight: 700, style: 'normal' },
        { name: 'Syne', data: syne700, weight: 700, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400' },
    },
  )
}
