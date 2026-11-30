import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ContactPageSkeleton() {
  return (
    <SkeletonPage label="Loading contact">
      <section className="py-20">
        <div className="container">
          <div className="mx-auto mb-12 max-w-2xl space-y-4 text-center">
            <Skeleton className="mx-auto h-12 w-48 rounded-xl" />
            <Skeleton className="mx-auto h-4 w-80 max-w-full" />
            <Skeleton className="mx-auto h-4 w-64 max-w-full" />
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
            <SkeletonGlass className="space-y-5 p-6 md:p-8">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-32 w-full rounded-lg" />
              <Skeleton className="h-11 w-full rounded-full" />
            </SkeletonGlass>

            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 rounded-2xl border border-white/10 p-4">
                  <Skeleton className="h-11 w-11 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-40" />
                  </div>
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
