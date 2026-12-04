import ClothingPageClient from '@/components/clothing/ClothingPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Clothing',
  description:
    'NRG apparel pieces in development. Browse the collection and join a wishlist for early access when a piece is ready.',
  path: '/clothing',
  index: false,
})

export default function ClothingPage() {
  return <ClothingPageClient />
}