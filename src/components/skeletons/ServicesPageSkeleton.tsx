import { services } from '@/config/services'
import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ServicesPageSkeleton({ label = 'Loading services' }: { label?: string } = {}) {
  return (
    <SkeletonPage label={label}>
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-6xl space-y-4">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-14 w-80 max-w-full rounded-xl" />
            <Skeleton className="h-4 w-full max-w-xl" />
            <Skeleton className="h-4 w-4/5 max-w-lg" />
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ id }) => (
              <SkeletonGlass key={id} className="space-y-4 p-8">
                <Skeleton className="h-12 w-12 rounded-2xl" />
                <Skeleton className="h-7 w-40" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-7 w-28" />
                <div className="space-y-3 py-3">
                  {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-3 w-4/5" />)}
                </div>
                <Skeleton className="h-11 w-full rounded-lg" />
              </SkeletonGlass>
            ))}
          </div>
        </div>
      </section>
    </SkeletonPage>
  )
}
