import { LegalNotice } from '@/components/legal/LegalNotice'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Legal notice',
  description: 'Who operates nrgtrw.com and what the site does not sell.',
  path: '/legal',
})

export default function LegalNoticePage() {
  return <LegalNotice />
}
