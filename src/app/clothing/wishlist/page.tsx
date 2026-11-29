import { Suspense } from 'react'
import ClothingWishlistPage from './WishlistPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Wishlist subscribers',
  description: 'Admin view of clothing wishlist sign-ups.',
  path: '/clothing/wishlist',
  index: false,
})

export default function WishlistPage() {
  return (
    <Suspense fallback={<div className="min-h-screen py-20 text-center text-muted-foreground">Loading…</div>}>
      <ClothingWishlistPage />
    </Suspense>
  )
}
