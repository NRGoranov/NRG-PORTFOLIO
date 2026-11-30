import { Skeleton, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export default function Loading() {
  return (
    <SkeletonPage label="Loading wishlist">
      <div className="container max-w-3xl py-20 space-y-6">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <Skeleton className="h-4 w-80 max-w-full" />
        <div className="space-y-3 pt-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </SkeletonPage>
  )
}
