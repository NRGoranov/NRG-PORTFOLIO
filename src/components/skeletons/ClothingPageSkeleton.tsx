import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ClothingPageSkeleton() {
  return (
    <SkeletonPage label="Loading clothing">
      <section className="relative py-16 lg:py-24">
        <div className="container relative">
          <SkeletonGlass className="mx-auto max-w-4xl space-y-4 p-8 text-center md:p-12">
            <Skeleton className="mx-auto h-7 w-28 rounded-full" />
            <Skeleton className="mx-auto h-12 w-56 rounded-xl" />
            <Skeleton className="mx-auto h-4 w-80 max-w-full" />
            <Skeleton className="mx-auto h-4 w-64 max-w-full" />
          </SkeletonGlass>
        </div>
      </section>

      <section className="pb-16">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-3 rounded-2xl border border-white/10 p-3">
                <Skeleton className="aspect-[3/4] w-full rounded-xl" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-6 w-6 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
