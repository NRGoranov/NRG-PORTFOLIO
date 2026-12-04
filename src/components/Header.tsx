'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Sigil } from '@/components/site/Sigil'
import { Menu, Sparkles, X } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Button } from '@/components/ui/button'
import { BackgroundSettingsPanel } from '@/components/BackgroundSettingsPanel'
import { useLightPillarSettings } from '@/components/LightPillarSettings'
import { MobileNavWheel } from '@/components/MobileNavWheel'
import type { LightPillarQuality } from '@/types/light-pillar'
import { cn } from '@/lib/utils'
import { alternatePaths, localizedPath, localeForPath, siteText } from '@/lib/site-locale'

const navigation = [
  { name: 'Home', bg: 'Начало', href: '/' },
  { name: 'Projects', bg: 'Проекти', href: '/projects' },
  { name: 'Services', bg: 'Услуги', href: '/services' },
  { name: 'FAQ', bg: 'Въпроси', href: '/faq' },
  { name: 'About', bg: 'За мен', href: '/about' },
  { name: 'Contact', bg: 'Контакт', href: '/contact' },
]

const SCROLL_START = 40
const SCROLL_RANGE = 140
const SPRING = { stiffness: 260, damping: 36, mass: 0.7 }

function desktopNavLinkClass(isActive: boolean) {
  return cn(
    'relative inline-flex min-h-11 cursor-pointer items-center rounded-md px-2.5 text-sm font-medium transition-[color,background-color] duration-200 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0.5 after:h-px after:rounded-full after:bg-brand after:transition-[transform,opacity] after:duration-200 after:ease-out after:origin-left',
    isActive
      ? 'text-foreground after:scale-x-100 after:opacity-90'
      : 'text-muted-foreground after:scale-x-0 after:opacity-0 hover:bg-foreground/[0.04] hover:text-foreground hover:after:scale-x-100 hover:after:opacity-80',
  )
}

function isNavActive(pathname: string, href: string) {
  return href === '/' || href === '/bg' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
}

function LogoLink({ href, onClick }: { href: string; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group/logo flex cursor-pointer items-center gap-1.5 rounded-md transition-[background-color,transform] duration-200 hover:bg-foreground/[0.04] active:scale-[0.99]"
    >
      <Sigil className="h-9 text-foreground transition-transform duration-200 ease-out group-hover/logo:scale-[1.04]" />
      <span className="font-display text-base font-bold tracking-[0.28em] transition-colors duration-200 group-hover/logo:text-foreground">
        NRG
      </span>
      <span className="sr-only">Nikolay Goranov, home</span>
    </Link>
  )
}

function BackgroundSettingsTrigger({
  open,
  onOpenChange,
  topColor,
  bottomColor,
  backgroundQuality,
  setTopColor,
  setBottomColor,
  setBackgroundQuality,
  resetColors,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  topColor: string
  bottomColor: string
  backgroundQuality: LightPillarQuality
  setTopColor: (value: string) => void
  setBottomColor: (value: string) => void
  setBackgroundQuality: (value: LightPillarQuality) => void
  resetColors: () => void
}) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [panelPosition, setPanelPosition] = useState({ top: 0, right: 16 })

  useEffect(() => {
    setMounted(true)
  }, [])

  const updatePanelPosition = useCallback(() => {
    const trigger = triggerRef.current
    if (!trigger) return

    const rect = trigger.getBoundingClientRect()
    const panelWidth = 288
    const margin = 16
    const right = Math.min(
      Math.max(margin, window.innerWidth - rect.right),
      window.innerWidth - panelWidth - margin,
    )

    setPanelPosition({
      top: rect.bottom + 8,
      right,
    })
  }, [])

  useLayoutEffect(() => {
    if (!open) return

    updatePanelPosition()
    window.addEventListener('resize', updatePanelPosition)
    window.addEventListener('scroll', updatePanelPosition, true)

    return () => {
      window.removeEventListener('resize', updatePanelPosition)
      window.removeEventListener('scroll', updatePanelPosition, true)
    }
  }, [open, updatePanelPosition])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return
      onOpenChange(false)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  const overlay = mounted
    ? createPortal(
        <AnimatePresence>
          {open ? (
            <>
              <motion.button
                type="button"
                key="background-settings-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-[60] cursor-default bg-background/25 backdrop-blur-[2px]"
                aria-label="Close background settings"
                onClick={() => onOpenChange(false)}
              />
              <motion.div
                key="background-settings-panel"
                ref={panelRef}
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{ top: panelPosition.top, right: panelPosition.right }}
                className="fixed z-[61] w-72 rounded-2xl border border-white/10 bg-background/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
                role="dialog"
                aria-label="Background settings"
              >
                <p className="mb-3 font-display text-sm font-semibold tracking-tight">Background</p>
                <BackgroundSettingsPanel
                  topColor={topColor}
                  bottomColor={bottomColor}
                  backgroundQuality={backgroundQuality}
                  setTopColor={setTopColor}
                  setBottomColor={setBottomColor}
                  setBackgroundQuality={setBackgroundQuality}
                  resetColors={resetColors}
                />
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>,
        document.body,
      )
    : null

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          'h-11 gap-1.5 rounded-full border px-3 text-xs font-medium transition-[color,background-color,border-color] duration-200 ease-out',
          open
            ? 'border-foreground/25 bg-secondary text-foreground'
            : 'border-white/10 bg-background/30 text-muted-foreground hover:border-foreground/20 hover:bg-secondary/80 hover:text-foreground',
        )}
      >
        <Sparkles className="h-3.5 w-3.5 text-brand" />
        <span className="hidden lg:inline">Background</span>
      </Button>
      {overlay}
    </>
  )
}

export function Header() {
  const pathname = usePathname()
  const locale = localeForPath(pathname)
  const alternate = locale === 'bg' ? 'en' : 'bg'
  const t = (en: string, bg: string) => siteText(locale, en, bg)
  const home = localizedPath('/', locale)
  const links = useMemo(() => navigation.map(({ name, bg, href }) => ({
    name: siteText(locale, name, bg),
    href: localizedPath(href, locale),
  })), [locale])
  const languageLink = (
    <a
      href={alternatePaths(pathname)?.[alternate] ?? localizedPath('/', alternate)}
      hrefLang={alternate}
      lang={alternate}
      aria-label={alternate === 'bg' ? 'Български' : 'English'}
      className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-3 text-xs font-medium text-muted-foreground hover:text-foreground"
    >
      {alternate.toUpperCase()}
    </a>
  )

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileMenuSpacer, setMobileMenuSpacer] = useState<number | null>(null)
  const mobileMenuOverlay = mobileMenuSpacer !== null
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const [allowCursorSheen, setAllowCursorSheen] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const {
    topColor,
    bottomColor,
    backgroundQuality,
    setTopColor,
    setBottomColor,
    setBackgroundQuality,
    resetColors,
  } = useLightPillarSettings()

  const { scrollY } = useScroll()
  const rawProgress = useTransform(
    scrollY,
    [SCROLL_START, SCROLL_START + SCROLL_RANGE],
    [0, 1],
    { clamp: true },
  )
  const progress = useSpring(rawProgress, reduceMotion ? { stiffness: 1000, damping: 100, mass: 0.1 } : SPRING)

  const wrapPaddingTop = useTransform(progress, [0, 1], [0, 12])
  const wrapPaddingX = useTransform(progress, [0, 1], [0, 16])
  const headerScale = useTransform(progress, [0, 1], [1, 0.94])
  const headerMaxWidth = useTransform(progress, [0, 1], ['100%', '60rem'])

  // Compact pill only when the menu is closed. Open menu must stay full-bleed
  // at the viewport top — otherwise sticky + body lock + scroll shrink reads as an oval bug.
  const borderRadius = useTransform(progress, (p) => (p * 9999))
  const rowHeight = useTransform(progress, [0, 1], [72, 44])
  const rowPaddingX = useTransform(progress, [0, 1], [40, 20])
  const shadowBlur = useTransform(progress, [0, 1], [0, 16])
  const shadowAlpha = useTransform(progress, [0, 1], [0, 0.12])
  const headerShadow = useMotionTemplate`0 4px ${shadowBlur}px rgba(0, 0, 0, ${shadowAlpha})`

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setAllowCursorSheen(fine.matches && !motion.matches)
      setReduceMotion(motion.matches)
    }
    sync()
    fine.addEventListener('change', sync)
    motion.addEventListener('change', sync)
    return () => {
      fine.removeEventListener('change', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])

  useLayoutEffect(() => {
    if (!mobileMenuOverlay) return

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previousOverflow
    }
  }, [mobileMenuOverlay])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  const updateHeaderGlow = useCallback((clientX: number, clientY: number) => {
    const el = headerRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = ((clientX - r.left) / r.width) * 100
    const y = ((clientY - r.top) / r.height) * 100
    el.style.setProperty('--nav-glow-x', `${x}%`)
    el.style.setProperty('--nav-glow-y', `${y}%`)
  }, [])

  const onHeaderPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!allowCursorSheen || e.pointerType === 'touch') return
    updateHeaderGlow(e.clientX, e.clientY)
  }

  const onHeaderPointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (!allowCursorSheen || e.pointerType === 'touch') return
    updateHeaderGlow(e.clientX, e.clientY)
  }

  const closeMobileMenu = () => setMobileMenuOpen(false)
  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      closeMobileMenu()
      return
    }

    // Reserve the header's current in-flow height until the overlay has finished closing.
    const wrapper = wrapperRef.current
    if (!mobileMenuOverlay && wrapper) {
      setMobileMenuSpacer(wrapper.offsetHeight + parseFloat(getComputedStyle(wrapper).marginBottom))
    }
    setMobileMenuOpen(true)
  }

  return (
    <>
      {/* Keeps document flow height while the open menu is fixed to the viewport. */}
      {mobileMenuOverlay ? <div className="shrink-0 md:hidden" style={{ height: mobileMenuSpacer }} aria-hidden /> : null}
      <motion.div
        ref={wrapperRef}
        className={cn(
          'z-50 w-full',
          mobileMenuOverlay ? 'fixed inset-x-0 top-0' : 'sticky top-0 mb-1',
        )}
        style={
          mobileMenuOverlay
            ? { paddingTop: 0, paddingLeft: 0, paddingRight: 0 }
            : {
                paddingTop: wrapPaddingTop,
                paddingLeft: wrapPaddingX,
                paddingRight: wrapPaddingX,
              }
        }
      >
      <motion.header
        ref={headerRef}
        onPointerMove={onHeaderPointerMove}
        onPointerEnter={onHeaderPointerEnter}
        className={cn(
          'group/header relative mx-auto w-full border-0 border-b border-b-white/10',
          mobileMenuOverlay
            ? 'overflow-visible rounded-none bg-background/45'
            : 'overflow-hidden bg-background/45 supports-[backdrop-filter]:bg-background/35',
        )}
        style={
          mobileMenuOverlay
            ? {
                maxWidth: '100%',
                borderRadius: 0,
                scale: 1,
                transformOrigin: 'top center',
                boxShadow: 'none',
                WebkitBackdropFilter: 'blur(16px) saturate(1.55) contrast(1.06) brightness(1.04)',
                backdropFilter: 'blur(16px) saturate(1.55) contrast(1.06) brightness(1.04)',
              }
            : {
                maxWidth: headerMaxWidth,
                borderRadius,
                scale: headerScale,
                transformOrigin: 'top center',
                boxShadow: headerShadow,
                WebkitBackdropFilter: 'blur(16px) saturate(1.55) contrast(1.06) brightness(1.04)',
                backdropFilter: 'blur(16px) saturate(1.55) contrast(1.06) brightness(1.04)',
              }
        }
      >
        {allowCursorSheen ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-out group-hover/header:opacity-100"
            style={{
              background:
                'radial-gradient(360px circle at var(--nav-glow-x, 50%) var(--nav-glow-y, 35%), hsl(var(--foreground) / 0.06), transparent 50%)',
            }}
          />
        ) : null}

        {/* Desktop */}
        <motion.div
          className="relative z-[1] hidden md:flex md:items-center md:justify-between md:gap-4"
          style={{ height: rowHeight, paddingLeft: rowPaddingX, paddingRight: rowPaddingX }}
        >
          <LogoLink href={home} />

          <nav className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:gap-3">
            {links.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={desktopNavLinkClass(isNavActive(pathname, item.href))}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
          {languageLink}
          <BackgroundSettingsTrigger
            open={settingsOpen}
            onOpenChange={setSettingsOpen}
            topColor={topColor}
            bottomColor={bottomColor}
            backgroundQuality={backgroundQuality}
            setTopColor={setTopColor}
            setBottomColor={setBottomColor}
            setBackgroundQuality={setBackgroundQuality}
            resetColors={resetColors}
          />
          </div>
        </motion.div>

        {/* Mobile */}
        <motion.div
          className="relative z-[1] container flex items-center justify-between md:hidden"
          style={{ height: mobileMenuOverlay ? 72 : rowHeight }}
        >
          <LogoLink href={home} onClick={closeMobileMenu} />

          <div className="flex items-center gap-2">
          {languageLink}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t('Close menu', 'Затвори менюто') : t('Open menu', 'Отвори менюто')}
            className={cn(
              'h-11 w-11 rounded-full border transition-[color,background-color,border-color] duration-200 ease-out',
              mobileMenuOpen
                ? 'border-foreground/25 bg-secondary text-foreground'
                : 'border-white/10 bg-background/30 text-muted-foreground hover:border-foreground/20 hover:text-foreground',
            )}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
          </div>
        </motion.div>

        <AnimatePresence initial={false} onExitComplete={() => {
          if (!mobileMenuOpen) setMobileMenuSpacer(null)
        }}>
          {mobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-[1] overflow-hidden border-t border-white/10 md:hidden"
            >
              <div className="container flex flex-col gap-4 pb-4 pt-3">
                <div className="shrink-0">
                  <MobileNavWheel
                    items={links}
                    activeHref={pathname}
                    label={t('Site navigation', 'Навигация')}
                    onNavigate={closeMobileMenu}
                  />
                </div>

                <div className="h-px shrink-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.24, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel shrink-0 rounded-2xl p-4"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-brand" />
                    <p className="font-display text-sm font-semibold tracking-tight">Background</p>
                  </div>
                  <BackgroundSettingsPanel
                    topColor={topColor}
                    bottomColor={bottomColor}
                    backgroundQuality={backgroundQuality}
                    setTopColor={setTopColor}
                    setBottomColor={setBottomColor}
                    setBackgroundQuality={setBackgroundQuality}
                    resetColors={resetColors}
                  />
                </motion.div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>
      </motion.div>
    </>
  )
}
