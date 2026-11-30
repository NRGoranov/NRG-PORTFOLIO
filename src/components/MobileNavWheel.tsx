'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

type NavItem = { name: string; href: string }

/** Row height including the 6px gap between items (matches previous stacked menu). */
const ITEM_HEIGHT = 62
const OVERSCROLL = 40

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function offsetForIndex(index: number) {
  return -index * ITEM_HEIGHT
}

export function MobileNavWheel({
  items,
  activeHref,
  onNavigate,
}: {
  items: NavItem[]
  activeHref: string
  onNavigate: () => void
}) {
  const reduceMotion = useReducedMotion()
  const initialIndex = useMemo(() => {
    const match = items.findIndex((item) =>
      item.href === '/'
        ? activeHref === '/'
        : activeHref === item.href || activeHref.startsWith(`${item.href}/`),
    )
    return match >= 0 ? match : 0
  }, [activeHref, items])

  const [centeredIndex, setCenteredIndex] = useState(initialIndex)
  const y = useMotionValue(offsetForIndex(initialIndex))
  const minY = offsetForIndex(items.length - 1)
  const maxY = offsetForIndex(0)
  const viewportHeight = ITEM_HEIGHT * Math.min(items.length, 5)

  useEffect(() => {
    setCenteredIndex(initialIndex)
    if (reduceMotion) {
      y.set(offsetForIndex(initialIndex))
      return
    }
    animate(y, offsetForIndex(initialIndex), {
      type: 'spring',
      stiffness: 320,
      damping: 34,
      mass: 0.7,
    })
  }, [initialIndex, reduceMotion, y])

  useMotionValueEvent(y, 'change', (latest) => {
    const next = clamp(Math.round(-latest / ITEM_HEIGHT), 0, items.length - 1)
    setCenteredIndex((prev) => (prev === next ? prev : next))
  })

  const snapTo = (index: number, velocity = 0) => {
    const next = clamp(index, 0, items.length - 1)
    const target = offsetForIndex(next)
    setCenteredIndex(next)
    if (reduceMotion) {
      y.set(target)
      return
    }
    animate(y, target, {
      type: 'spring',
      stiffness: 380,
      damping: 32,
      mass: 0.65,
      velocity,
    })
  }

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const projected = y.get() + info.velocity.y * 0.18
    const nextIndex = clamp(Math.round(-projected / ITEM_HEIGHT), 0, items.length - 1)
    snapTo(nextIndex, info.velocity.y)
  }

  return (
    <nav
      className="relative overflow-hidden touch-none"
      style={{ height: viewportHeight }}
      aria-label="Site navigation"
    >
      <motion.div
        className="flex flex-col will-change-transform"
        style={{
          y,
          paddingTop: (viewportHeight - ITEM_HEIGHT) / 2,
          paddingBottom: (viewportHeight - ITEM_HEIGHT) / 2,
        }}
        drag={reduceMotion ? false : 'y'}
        dragConstraints={{ top: minY - OVERSCROLL, bottom: maxY + OVERSCROLL }}
        dragElastic={0.22}
        dragMomentum={false}
        onDragEnd={onDragEnd}
      >
        {items.map((item, index) => {
          const selected = centeredIndex === index
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start"
              style={{ height: ITEM_HEIGHT }}
            >
              <Link
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  'group flex min-h-12 w-full items-center justify-between rounded-2xl border px-4 py-3.5 transition-[color,background-color,border-color] duration-200 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                  selected
                    ? 'border-primary/25 bg-primary/[0.07] text-primary'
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
                      ? 'text-primary/80'
                      : 'text-muted-foreground/40 group-hover:translate-x-0.5 group-hover:text-muted-foreground',
                  )}
                />
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </nav>
  )
}
