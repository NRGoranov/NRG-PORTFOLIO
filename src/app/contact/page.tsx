import ContactPageClient from '@/components/contact/ContactPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact Nikolay Goranov about a web project. Send a message from the form or use the email and phone listed on this page.',
  path: '/contact',
  image: '/og-image?page=contact',
})

export default function ContactPage() {
  return <ContactPageClient />
}
