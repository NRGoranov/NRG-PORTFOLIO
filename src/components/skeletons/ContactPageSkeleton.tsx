import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ContactPageSkeleton({ label = 'Loading contact' }: { label?: string } = {}) {
  return (
    <SkeletonPage label={label}>
      <section className="pb-20 pt-24 lg:pb-28 lg:pt-32">
        <div className="container px-0 sm:px-8">
          <SkeletonGlass className="mx-auto w-full max-w-6xl p-4 max-sm:rounded-none max-sm:border-x-0 sm:p-8 md:p-12">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
              <div className="space-y-8">
                <div className="space-y-1">
                  <Skeleton className="h-10 w-32 md:h-12 lg:h-14" />
                  <Skeleton className="h-10 w-3/4 md:h-12 lg:h-14" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-3 w-8" />
                  </div>
                  <Skeleton className="h-1.5 w-full rounded-full" />
                </div>
                <div className="min-h-[23rem] space-y-3">
                  <Skeleton className="h-7 w-4/5" />
                  <Skeleton className="mb-5 h-4 w-full" />
                  {Array.from({ length: 3 }, (_, i) => (
                    <div key={i} className="flex items-center gap-4 rounded-lg border border-white/10 p-4">
                      <Skeleton className="h-6 w-6 shrink-0 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-4 w-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div aria-hidden className="h-px w-full bg-white/10 lg:h-full lg:w-px" />
              <div className="space-y-6">
                <div className="space-y-2">
                  <Skeleton className="h-10 w-32 md:h-12 lg:h-14" />
                  <Skeleton className="h-10 w-36 md:h-12 lg:h-14" />
                  <Skeleton className="h-5 w-4/5" />
                </div>
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="flex items-center gap-4 rounded-lg border border-white/10 p-4">
                    <Skeleton className="h-12 w-12 shrink-0 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-4 w-3/4" />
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
