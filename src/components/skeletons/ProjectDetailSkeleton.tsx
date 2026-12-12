import { Skeleton, SkeletonGlass, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function ProjectDetailSkeleton({ label = 'Loading project' }: { label?: string }) {
  return (
    <SkeletonPage label={label}>
      <div className="py-20">
        <div className="container max-w-6xl">
          <SkeletonGlass className="space-y-8 p-6 md:p-10">
            <Skeleton className="h-9 w-36 rounded-full" />
            <Skeleton className="aspect-[16/9] w-full rounded-2xl" />
            <div className="space-y-4">
              <Skeleton className="h-12 w-2/3 max-w-md rounded-xl" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-5/6" />
            </div>
            <div className="flex flex-wrap gap-3">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
            <div className="flex flex-wrap gap-3">
              <Skeleton className="h-10 w-32 rounded-full" />
              <Skeleton className="h-10 w-32 rounded-full" />
            </div>
            <div className="space-y-3 pt-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/5" />
            </div>
          </SkeletonGlass>
        </div>
      </div>
    </SkeletonPage>
  )
}
