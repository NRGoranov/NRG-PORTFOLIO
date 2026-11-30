import { Skeleton, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function HomePageSkeleton() {
  return (
    <SkeletonPage label="Loading home">
      <section className="relative flex min-h-[85vh] items-center overflow-hidden py-20">
        <div className="container relative z-10">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <Skeleton className="h-12 w-12 rounded-full" />
                <Skeleton className="h-px flex-1" />
              </div>
              <div className="space-y-3">
                <Skeleton className="h-14 w-3/4 max-w-sm rounded-xl" />
                <Skeleton className="h-14 w-2/3 max-w-xs rounded-xl" />
              </div>
              <Skeleton className="h-8 w-48 rounded-lg" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full max-w-lg" />
                <Skeleton className="h-4 w-5/6 max-w-md" />
                <Skeleton className="h-4 w-4/6 max-w-sm" />
              </div>
              <div className="flex flex-wrap gap-3">
                <Skeleton className="h-11 w-36 rounded-full" />
                <Skeleton className="h-11 w-36 rounded-full" />
              </div>
              <div className="flex gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-28 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container space-y-8">
          <div className="mx-auto max-w-xl space-y-3 text-center">
            <Skeleton className="mx-auto h-10 w-64 rounded-xl" />
            <Skeleton className="mx-auto h-4 w-80 max-w-full" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-3 rounded-2xl border border-white/10 p-3">
                <Skeleton className="aspect-[16/10] w-full rounded-xl" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
