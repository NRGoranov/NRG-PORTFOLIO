import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function AboutPageSkeleton({ label = 'Loading about' }: { label?: string } = {}) {
  return (
    <SkeletonPage label={label}>
      <section className="relative py-20 lg:py-32">
        <div className="container">
          <SkeletonGlass className="mx-auto max-w-4xl space-y-10 p-8 text-center md:p-12">
            <Skeleton className="mx-auto h-32 w-32 rounded-full" />
            <div className="space-y-3">
              <Skeleton className="mx-auto h-12 w-48 rounded-xl" />
              <Skeleton className="mx-auto h-12 w-72 max-w-full rounded-xl" />
            </div>
            <div className="mx-auto space-y-2 max-w-2xl">
              <Skeleton className="mx-auto h-4 w-full" />
              <Skeleton className="mx-auto h-4 w-5/6" />
              <Skeleton className="mx-auto h-4 w-4/6" />
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Skeleton className="h-11 w-40 rounded-full" />
              <Skeleton className="h-11 w-40 rounded-full" />
            </div>
          </SkeletonGlass>
        </div>
      </section>

      <section className="pb-20">
        <div className="container space-y-6">
          <Skeleton className="mx-auto h-8 w-48 rounded-lg" />
          <div className="mx-auto grid max-w-4xl gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-3 rounded-2xl border border-white/10 p-6">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-6 w-56" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <div className="flex flex-wrap gap-2 pt-1">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-6 w-14 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
