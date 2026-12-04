import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function FaqPageSkeleton({ label = 'Loading FAQ' }: { label?: string } = {}) {
  return (
    <SkeletonPage label={label}>
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-14 w-3/4 max-w-xl rounded-xl" />
              <Skeleton className="h-4 w-full max-w-lg" />
            </div>
            <div className="divide-y divide-white/10 rounded-3xl border border-white/10 px-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex min-h-16 items-center gap-4 py-4">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="ml-auto h-8 w-8 rounded-full" />
                </div>
              ))}
            </div>
            <SkeletonGlass className="h-28 w-full p-8" />
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
