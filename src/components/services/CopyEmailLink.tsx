'use client'

import { Check, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { cn } from '@/lib/utils'

type Cue = { x: number; y: number; ok: boolean }

export function CopyEmailLink({ email, className }: { email: string; className?: string }) {
  const [cue, setCue] = useState<Cue | null>(null)

  useEffect(() => {
    if (!cue) return
    const id = window.setTimeout(() => setCue(null), 1600)
    return () => window.clearTimeout(id)
  }, [cue])

  async function copyAt(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    const x = event.clientX
    const y = event.clientY
    try {
      await navigator.clipboard.writeText(email)
      setCue({ x, y, ok: true })
    } catch {
      setCue({ x, y, ok: false })
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyAt}
        className={cn(
          'cursor-pointer text-foreground underline underline-offset-4 transition-colors hover:text-brand',
          className,
        )}
        aria-label={`Copy ${email} to clipboard`}
      >
        {email}
      </button>
      {cue ? (
        <span
          role="status"
          className={cn(
            'pointer-events-none fixed z-[100] flex -translate-x-1/2 -translate-y-[130%] items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium tracking-wide text-foreground shadow-[inset_0_1px_0_0_hsl(var(--brand)/0.14),0_12px_28px_-8px_rgba(0,0,0,0.55)] backdrop-blur-xl',
            'bg-background/70',
            cue.ok ? 'text-brand' : 'text-red-300',
          )}
          style={{ left: cue.x, top: cue.y }}
        >
          {cue.ok ? (
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          {cue.ok ? 'Copied' : 'Copy failed'}
        </span>
      ) : null}
    </>
  )
}
