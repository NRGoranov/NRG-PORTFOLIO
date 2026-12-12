import { PrivacyNotice } from '@/components/legal/PrivacyNotice'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Поверителност',
  description: 'Какви данни събира nrgtrw.com, защо и как да спрете това.',
  path: '/bg/poveritelnost',
  locale: 'bg_BG',
})

export default function Page() {
  return <PrivacyNotice locale="bg" />
}
