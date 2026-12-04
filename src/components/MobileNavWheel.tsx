'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type NavItem = { name: string; href: string }

/** Row height including gap — three of these fill the locked viewport. */
const MOBILE_NAV_ITEM_HEIGHT = 62
const MOBILE_NAV_VISIBLE_ITEMS = 3
const MOBILE_NAV_VIEWPORT_HEIGHT = MOBILE_NAV_ITEM_HEIGHT * MOBILE_NAV_VISIBLE_ITEMS

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function indexFromScroll(scrollTop: number, itemCount: number) {
  return clamp(Math.round(scrollTop / MOBILE_NAV_ITEM_HEIGHT), 0, Math.max(0, itemCount - 1))
}

export function MobileNavWheel({
  items,
  activeHref,
  label = 'Site navigation',
  onNavigate,
}: {
  items: NavItem[]
  activeHref: string
  label?: string
  onNavigate: () => void
}) {
  const reduceMotion = useReducedMotion()
  const scrollerRef = useRef<HTMLElement>(null)
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const initialIndex = useMemo(() => {
    const match = items.findIndex((item) =>
      (item.href === '/' || item.href === '/bg')
        ? activeHref === item.href
        : activeHref === item.href || activeHref.startsWith(`${item.href}/`),
    )
    return match >= 0 ? match : 0
  }, [activeHref, items])

  const [centeredIndex, setCenteredIndex] = useState(initialIndex)

  const scrollToIndex = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const el = scrollerRef.current
      if (!el) return
      const next = clamp(index, 0, items.length - 1)
      el.scrollTo({
        top: next * MOBILE_NAV_ITEM_HEIGHT,
        behavior: reduceMotion ? 'auto' : behavior,
      })
      setCenteredIndex(next)
    },
    [items.length, reduceMotion],
  )

  useEffect(() => {
    scrollToIndex(initialIndex, 'auto')
  }, [initialIndex, scrollToIndex])

  useEffect(() => {
    return () => {
      if (settleTimer.current) clearTimeout(settleTimer.current)
    }
  }, [])

  const onScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const next = indexFromScroll(el.scrollTop, items.length)
    setCenteredIndex((prev) => (prev === next ? prev : next))

    if (settleTimer.current) clearTimeout(settleTimer.current)
    settleTimer.current = setTimeout(() => {
      const settled = indexFromScroll(el.scrollTop, items.length)
      const target = settled * MOBILE_NAV_ITEM_HEIGHT
      if (Math.abs(el.scrollTop - target) > 1) {
        el.scrollTo({
          top: target,
          behavior: reduceMotion ? 'auto' : 'smooth',
        })
      }
      setCenteredIndex(settled)
    }, 80)
  }

  return (
    <nav
      ref={scrollerRef}
      onScroll={onScroll}
      aria-label={label}
      className={cn(
        'mobile-nav-scroll relative w-full overflow-y-auto overscroll-y-contain',
        'touch-pan-y snap-y snap-mandatory',
      )}
      style={{
        height: MOBILE_NAV_VIEWPORT_HEIGHT,
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {/* Spacer so the first item can sit centered in the 3-row viewport */}
      <div
        aria-hidden
        className="pointer-events-none shrink-0 snap-none"
        style={{ height: MOBILE_NAV_ITEM_HEIGHT }}
      />

      {items.map((item, index) => {
        const selected = centeredIndex === index
        return (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex snap-center snap-always items-start pr-1"
            style={{ height: MOBILE_NAV_ITEM_HEIGHT }}
          >
            <Link
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'group flex min-h-12 w-full items-center justify-between rounded-2xl border px-4 py-3.5 transition-[color,background-color,border-color] duration-200 ease-out',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                selected
                  ? 'border-foreground/20 bg-secondary/60 text-foreground'
                  : 'border-transparent text-foreground/90 hover:border-white/10 hover:bg-white/[0.03]',
              )}
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] tabular-nums text-muted-foreground/50">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-xl font-medium tracking-tight">{item.name}</span>
              </span>
              <ChevronRight
                className={cn(
                  'h-4 w-4 shrink-0 transition-transform duration-200 ease-out',
                  selected
                    ? 'text-muted-foreground'
                    : 'text-muted-foreground/40 group-hover:translate-x-0.5 group-hover:text-muted-foreground',
                )}
              />
            </Link>
          </motion.div>
        )
      })}

      {/* Spacer so the last item can sit centered */}
      <div
        aria-hidden
        className="pointer-events-none shrink-0 snap-none"
        style={{ height: MOBILE_NAV_ITEM_HEIGHT }}
      />
    </nav>
  )
}
