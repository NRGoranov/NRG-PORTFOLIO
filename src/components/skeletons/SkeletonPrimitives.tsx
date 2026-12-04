import { cn } from '@/lib/utils'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'motion-safe:animate-pulse rounded-md bg-foreground/[0.07] ring-1 ring-inset ring-white/[0.04]',
        className,
      )}
    />
  )
}

export function SkeletonPage({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="min-h-screen">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
}

export function SkeletonGlass({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return <div className={cn('glass-panel', className)}>{children}</div>
}
