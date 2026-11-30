'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

function isInternalNavLink(anchor: HTMLAnchorElement) {
  if (anchor.target === '_blank' || anchor.hasAttribute('download')) return false
  const href = anchor.getAttribute('href')
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return false
  }
  if (href.startsWith('http://') || href.startsWith('https://')) {
    try {
      return new URL(href).origin === window.location.origin
    } catch {
      return false
    }
  }
  return href.startsWith('/')
}

function sameDestination(href: string) {
  try {
    const next = new URL(href, window.location.href)
    return next.pathname === window.location.pathname && next.search === window.location.search
  } catch {
    return false
  }
}

export function NavigationProgress() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(false)
  const clearTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const routeKey = `${pathname}?${searchParams?.toString() ?? ''}`

  const stop = useCallback(() => {
    if (clearTimer.current) clearTimeout(clearTimer.current)
    clearTimer.current = setTimeout(() => setActive(false), 120)
  }, [])

  const start = useCallback(() => {
    if (clearTimer.current) clearTimeout(clearTimer.current)
    setActive(true)
  }, [])

  useEffect(() => {
    stop()
  }, [routeKey, stop])

  useEffect(() => {
    const onPointerUp = (event: MouseEvent | TouchEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a')
      if (!(anchor instanceof HTMLAnchorElement)) return
      if (!isInternalNavLink(anchor)) return
      const href = anchor.getAttribute('href')
      if (!href || sameDestination(href)) return
      if (event instanceof MouseEvent && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) {
        return
      }
      start()
    }

    const onPopState = () => start()

    document.addEventListener('click', onPointerUp, true)
    window.addEventListener('popstate', onPopState)
    return () => {
      document.removeEventListener('click', onPointerUp, true)
      window.removeEventListener('popstate', onPopState)
      if (clearTimer.current) clearTimeout(clearTimer.current)
    }
  }, [start])

  useEffect(() => {
    document.documentElement.toggleAttribute('data-nav-loading', active)
    return () => {
      document.documentElement.removeAttribute('data-nav-loading')
    }
  }, [active])

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          key="nav-progress"
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <motion.div
            className="h-full origin-left bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.65)]"
            initial={{ scaleX: 0 }}
            animate={
              reduceMotion
                ? { scaleX: 1 }
                : { scaleX: [0.08, 0.35, 0.62, 0.82] }
            }
            exit={{ scaleX: 1, opacity: 0.4 }}
            transition={
              reduceMotion
                ? { duration: 0.2 }
                : {
                    scaleX: {
                      duration: 4.5,
                      ease: [0.2, 0.6, 0.2, 1],
                      times: [0, 0.25, 0.55, 1],
                    },
                    opacity: { duration: 0.18 },
                  }
            }
            style={{ width: '100%' }}
          />
          <span className="sr-only">Loading</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
