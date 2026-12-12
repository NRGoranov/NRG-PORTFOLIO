import { PrivacyNotice } from '@/components/legal/PrivacyNotice'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Privacy notice',
  description: 'What nrgtrw.com collects, why, and how to stop it.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return <PrivacyNotice />
}
