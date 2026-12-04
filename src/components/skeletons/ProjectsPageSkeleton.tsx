import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ProjectsPageSkeleton({ label = 'Loading projects' }: { label?: string } = {}) {
  return (
    <SkeletonPage label={label}>
      <section className="relative pb-0 pt-28 lg:pt-36">
        <div className="container relative">
          <SkeletonGlass className="mx-auto mb-8 max-w-4xl space-y-4 p-8 text-center md:p-12 lg:mb-12">
            <Skeleton className="mx-auto h-14 w-40 rounded-xl" />
            <Skeleton className="mx-auto h-14 w-56 rounded-xl" />
            <div className="mx-auto max-w-2xl space-y-2">
              <Skeleton className="mx-auto h-4 w-full" />
              <Skeleton className="mx-auto h-4 w-5/6" />
            </div>
          </SkeletonGlass>
        </div>
      </section>

      <section className="pb-12 pt-0">
        <div className="container">
          <SkeletonGlass className="p-6 md:p-8">
            <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3 rounded-2xl border border-white/10 p-3">
                  <Skeleton className="aspect-[4/3] w-full rounded-xl" />
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex gap-2">
                    <Skeleton className="h-5 w-14 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </SkeletonGlass>
        </div>
      </section>
    </SkeletonPage>
  )
}
