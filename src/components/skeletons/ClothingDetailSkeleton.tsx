import { Skeleton, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ClothingDetailSkeleton() {
  return (
    <SkeletonPage label="Loading clothing piece">
      <div className="py-16 lg:py-24">
        <div className="container grid gap-10 lg:grid-cols-2">
          <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
          <div className="space-y-6">
            <Skeleton className="h-10 w-2/3 max-w-xs rounded-xl" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-9 w-20 rounded-full" />
              <Skeleton className="h-9 w-20 rounded-full" />
              <Skeleton className="h-9 w-20 rounded-full" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-9 w-14 rounded-lg" />
              <Skeleton className="h-9 w-14 rounded-lg" />
              <Skeleton className="h-9 w-14 rounded-lg" />
            </div>
            <Skeleton className="h-11 w-44 rounded-full" />
          </div>
        </div>
      </div>
    </SkeletonPage>
  )
}
