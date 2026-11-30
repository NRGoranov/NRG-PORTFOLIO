import { Skeleton, SkeletonPage } from '@/components/skeletons/SkeletonPrimitives'

export function LegalPageSkeleton({ label = 'Loading legal notice' }: { label?: string }) {
  return (
    <SkeletonPage label={label}>
      <article className="container max-w-3xl py-24">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-3 h-10 w-64 max-w-full rounded-xl" />
        <div className="mt-8 space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/6" />
        </div>
        <div className="mt-10 space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      </article>
    </SkeletonPage>
  )
}
