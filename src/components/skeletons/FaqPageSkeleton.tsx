import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function FaqPageSkeleton() {
  return (
    <SkeletonPage label="Loading FAQ">
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-14 w-3/4 max-w-xl rounded-xl" />
              <Skeleton className="h-4 w-full max-w-lg" />
            </div>
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full rounded-xl" />
              ))}
            </div>
            <SkeletonGlass className="h-28 w-full p-8" />
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
