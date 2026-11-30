import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ProjectsPageSkeleton() {
  return (
    <SkeletonPage label="Loading projects">
      <section className="relative pb-0 pt-28 lg:pt-36">
        <div className="container relative">
          <SkeletonGlass className="mx-auto max-w-4xl space-y-6 p-8 text-center md:p-12">
            <Skeleton className="mx-auto h-14 w-40 rounded-xl" />
            <Skeleton className="mx-auto h-14 w-56 rounded-xl" />
            <div className="mx-auto space-y-2 max-w-2xl">
              <Skeleton className="mx-auto h-4 w-full" />
              <Skeleton className="mx-auto h-4 w-5/6" />
            </div>
            <div className="flex justify-center gap-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-24" />
            </div>
          </SkeletonGlass>
        </div>
      </section>

      <section className="py-12">
        <div className="container space-y-6">
          <div className="flex justify-end">
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3 rounded-2xl border border-white/10 p-3">
                <Skeleton className="aspect-[16/10] w-full rounded-xl" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-14 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
