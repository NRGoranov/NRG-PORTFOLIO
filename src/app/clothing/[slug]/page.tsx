import { notFound } from 'next/navigation'
import { clothingItems, getClothingItem } from '@/data/clothing'
import { ClothingDetailView } from '@/components/clothing/ClothingDetailView'
import { pageMetadata } from '@/lib/seo'

// Rendered per request so each response carries a fresh CSP nonce (see src/middleware.ts).
export const dynamic = 'force-dynamic'

interface ClothingDetailPageProps {
  params: { slug: string }
}

export function generateMetadata({ params }: ClothingDetailPageProps) {
  const item = getClothingItem(params.slug)
  if (!item) {
    return { title: 'Not Found' }
  }
  return pageMetadata({
    title: item.name,
    description: item.teaser,
    path: `/clothing/${item.slug}`,
    index: false,
  })
}

export default function ClothingDetailPage({ params }: ClothingDetailPageProps) {
  const item = getClothingItem(params.slug)
  if (!item) {
    notFound()
  }
  return <ClothingDetailView item={item} />
}
