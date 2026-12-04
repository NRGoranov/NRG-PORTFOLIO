import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function AboutPageSkeleton({ label = 'Loading about' }: { label?: string } = {}) {
  return (
    <SkeletonPage label={label}>
      <div className="container max-w-5xl space-y-8 py-12 sm:space-y-12 sm:py-20">
        <SkeletonGlass className="grid items-center gap-8 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-10">
          <div className="max-w-2xl space-y-4">
            <Skeleton className="h-12 w-4/5 max-w-sm" />
            <Skeleton className="h-6 w-3/4 max-w-xs" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex flex-wrap gap-3 pt-2">
              <Skeleton className="h-11 w-36" />
              <Skeleton className="h-11 w-40" />
            </div>
          </div>
          <Skeleton className="order-first mx-auto size-44 rounded-2xl sm:order-none sm:size-56" />
        </SkeletonGlass>
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1].map((index) => (
            <SkeletonGlass key={index} className="space-y-3 p-6 sm:p-8">
              <Skeleton className="h-7 w-3/4 max-w-52" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-5 w-32" />
            </SkeletonGlass>
          ))}
        </div>
      </div>
    </SkeletonPage>
  )
}
