'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type PanInfo,
} from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

type NavItem = { name: string; href: string }

const ITEM_HEIGHT = 64
const VISIBLE_ROWS = 3
const VIEWPORT_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS
const OVERSCROLL = 36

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
    const target = offsetForIndex(clamp(index, 0, items.length - 1))
    setCenteredIndex(clamp(index, 0, items.length - 1))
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
    const rawIndex = -projected / ITEM_HEIGHT
    const nextIndex = clamp(Math.round(rawIndex), 0, items.length - 1)
    snapTo(nextIndex, info.velocity.y)
  }

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 bg-gradient-to-b from-background via-background/70 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-10 bg-gradient-to-t from-background via-background/70 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-3 top-1/2 z-[1] h-16 -translate-y-1/2 rounded-2xl border border-primary/20 bg-primary/[0.04]"
        aria-hidden
      />

      <div
        className="relative overflow-hidden touch-none"
        style={{ height: VIEWPORT_HEIGHT }}
        aria-label="Site navigation"
      >
        <motion.div
          className="flex flex-col will-change-transform"
          style={{
            y,
            paddingTop: (VIEWPORT_HEIGHT - ITEM_HEIGHT) / 2,
            paddingBottom: (VIEWPORT_HEIGHT - ITEM_HEIGHT) / 2,
          }}
          drag={reduceMotion ? false : 'y'}
          dragConstraints={{ top: minY - OVERSCROLL, bottom: maxY + OVERSCROLL }}
          dragElastic={0.22}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          {items.map((item, index) => (
            <WheelItem
              key={item.href}
              item={item}
              index={index}
              centered={centeredIndex === index}
              y={y}
              onNavigate={onNavigate}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function WheelItem({
  item,
  index,
  centered,
  y,
  onNavigate,
}: {
  item: NavItem
  index: number
  centered: boolean
  y: MotionValue<number>
  onNavigate: () => void
}) {
  const distance = useTransform(y, (latest) => {
    const centerOffset = -latest / ITEM_HEIGHT
    return Math.abs(centerOffset - index)
  })
  const opacity = useTransform(distance, [0, 1, 2], [1, 0.55, 0.28])
  const scale = useTransform(distance, [0, 1, 2], [1, 0.96, 0.9])

  return (
    <motion.div style={{ opacity, scale, height: ITEM_HEIGHT }} className="flex items-center px-1">
      <Link
        href={item.href}
        onClick={onNavigate}
        className={cn(
          'group flex h-14 w-full items-center justify-between rounded-2xl border px-4 transition-[color,background-color,border-color] duration-200 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          centered
            ? 'border-primary/25 bg-primary/[0.07] text-primary'
            : 'border-transparent text-foreground/80',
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
            centered ? 'text-primary/80' : 'text-muted-foreground/35',
          )}
        />
      </Link>
    </motion.div>
  )
}
