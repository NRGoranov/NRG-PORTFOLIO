import { LegalNotice } from '@/components/legal/LegalNotice'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Правна информация',
  description: 'Кой управлява nrgtrw.com и какво не се продава на сайта.',
  path: '/bg/pravna-informatsiya',
  locale: 'bg_BG',
})

export default function Page() {
  return <LegalNotice locale="bg" />
}
