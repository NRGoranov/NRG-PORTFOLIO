import FaqPage from '@/components/services/FaqPage'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Website Costs, Redesign & Web Development FAQ',
  description:
    'Answers for business owners: what a website costs, fixing an existing site, Google visibility, timelines, technologies, the NRG restaurant platform and how to get started.',
  path: '/faq',
  image: '/og-image?page=faq',
})

export default function Page() {
  return <FaqPage />
}
