import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ContactPageSkeleton() {
  return (
    <SkeletonPage label="Loading contact">
      <section className="pb-20 pt-24 lg:pb-28 lg:pt-32">
        <div className="container space-y-8">
          <Skeleton className="mx-auto h-24 w-full max-w-3xl rounded-[2rem]" />

          <SkeletonGlass className="mx-auto max-w-6xl p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
              <div className="space-y-5">
                <Skeleton className="h-14 w-48 rounded-xl" />
                <Skeleton className="h-14 w-40 rounded-xl" />
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-10 w-full rounded-lg" />
                <Skeleton className="h-10 w-full rounded-lg" />
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-11 w-full rounded-full" />
              </div>
              <div className="space-y-5">
                <Skeleton className="h-14 w-40 rounded-xl" />
                <Skeleton className="h-14 w-36 rounded-xl" />
                <Skeleton className="h-5 w-4/5" />
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-4 rounded-2xl border border-white/10 p-4">
                    <Skeleton className="h-11 w-11 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-40" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SkeletonGlass>
        </div>
      </section>
    </SkeletonPage>
  )
}
