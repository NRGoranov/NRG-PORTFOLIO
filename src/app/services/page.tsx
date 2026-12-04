import ServicesPage from '@/components/services/ServicesPage'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Website Design, Redesign & Web App Development in Sofia',
  description:
    'Landing pages from €2,000, business websites €2,000–€3,500+, online stores from €3,500, web apps and CRMs from €10,000, and monthly maintenance from €349. By Nikolay Goranov in Sofia.',
  path: '/services',
  image: '/og-image?page=services',
})

export default function Page() {
  return <ServicesPage />
}
