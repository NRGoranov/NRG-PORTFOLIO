import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ServicesPageSkeleton() {
  return (
    <SkeletonPage label="Loading services">
      <section className="py-20 lg:py-28">
        <div className="container space-y-14">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <Skeleton className="mx-auto h-4 w-36" />
            <Skeleton className="mx-auto h-14 w-80 max-w-full rounded-xl" />
            <Skeleton className="mx-auto h-4 w-full max-w-xl" />
            <Skeleton className="mx-auto h-4 w-4/5 max-w-lg" />
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonGlass key={i} className="space-y-4 p-8">
                <Skeleton className="h-12 w-12 rounded-2xl" />
                <Skeleton className="h-7 w-40" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-6 w-28" />
              </SkeletonGlass>
            ))}
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
