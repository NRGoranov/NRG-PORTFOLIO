'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Monitor, Smartphone } from 'lucide-react'
import type { Showcase } from '@/data/showcase'
import { siteText, type SiteLocale } from '@/lib/site-locale'

export function ProjectShowcase({ slug, title, screens, locale }: { slug: string; title: string; screens: Showcase['screens']; locale: SiteLocale }) {
  const t = (en: string, bg: string) => siteText(locale, en, bg)
  const [active, setActive] = useState(0)
  // null = follow the reader's own screen size until they choose.
  const [device, setDevice] = useState<'d' | 'm' | null>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [id, label, caption] = screens[active]

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + screens.length) % screens.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  const deviceButton = (value: 'd' | 'm', name: string, Icon: typeof Monitor) => {
    // Until chosen, CSS decides which frame shows, so the pressed style follows the breakpoint.
    const style =
      device === value
        ? 'bg-foreground text-background'
        : device === null
          ? value === 'm'
            ? 'max-md:bg-foreground max-md:text-background'
            : 'md:bg-foreground md:text-background'
          : ''
    return (
      <button type="button" aria-pressed={device === value} onClick={() => setDevice(value)} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium ${style}`}>
        <Icon className="h-4 w-4" aria-hidden="true" />
        {name}
      </button>
    )
  }

  return (
    <section aria-label={t(`${title} screens`, `Екрани от ${title}`)}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label={t('Screens', 'Екрани')} className="flex flex-wrap gap-2" onKeyDown={onKey}>
          {screens.map(([screenId, name], i) => (
            <button
              key={screenId}
              ref={(el) => { tabs.current[i] = el }}
              type="button"
              role="tab"
              id={`tab-${screenId}`}
              aria-selected={i === active}
              aria-controls="showcase-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${i === active ? 'border-brand bg-brand text-brand-foreground' : 'border-white/15 bg-background/40 hover:border-white/40'}`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex rounded-full border border-white/15 bg-background/40 p-1">
          {deviceButton('d', t('Desktop', 'Компютър'), Monitor)}
          {deviceButton('m', t('Phone', 'Телефон'), Smartphone)}
        </div>
      </div>

      <div id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${id}`}>
        {device !== 'm' && (
          <div className={`overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl ${device === null ? 'hidden md:block' : ''}`}>
            <div className="flex gap-1.5 border-b border-white/10 bg-zinc-900 px-4 py-3" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
            </div>
            <Image key={id} src={`/showcase/${slug}/${id}-d.jpg`} alt={t(`${title}, ${label} on desktop`, `${title}, ${label} на компютър`)} width={1280} height={800} priority={active === 0} sizes="(max-width: 1152px) 100vw, 1088px" className="h-auto w-full animate-fade-in motion-reduce:animate-none" />
          </div>
        )}
        {device !== 'd' && (
          <div className={`mx-auto w-full max-w-[320px] overflow-hidden rounded-[2.5rem] border-[10px] border-zinc-800 bg-black shadow-2xl ${device === null ? 'md:hidden' : ''}`}>
            <Image key={id} src={`/showcase/${slug}/${id}-m.jpg`} alt={t(`${title}, ${label} on a phone`, `${title}, ${label} на телефон`)} width={780} height={1560} sizes="320px" className="h-auto w-full animate-fade-in motion-reduce:animate-none" />
          </div>
        )}
        <p className="mt-4 text-center text-base text-foreground/90" aria-live="polite">{caption}</p>
      </div>
    </section>
  )
}
