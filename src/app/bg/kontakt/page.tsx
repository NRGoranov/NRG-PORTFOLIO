import ContactPageClient from '@/components/contact/ContactPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/bg/kontakt',
  locale: 'bg_BG',
  title: 'Контакт и запитване за уеб проект',
  description: 'Изпратете запитване до Николай Горанов за фирмен сайт, онлайн магазин, редизайн или уеб приложение по поръчка.',
})

export default function BulgarianContactPage() {
  return <ContactPageClient locale="bg" />
}
