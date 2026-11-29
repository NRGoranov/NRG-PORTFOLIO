import AboutPageClient from '@/components/about/AboutPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About Nikolay Goranov',
  description:
    'Full-stack developer in Sofia with five years of practice building web apps in Next.js, TypeScript, and React. Background, skills, and approach.',
  path: '/about',
})

export default function AboutPage() {
  return <AboutPageClient />
}
