import LandingPage, { landingMetadata } from '@/components/landing/LandingPage'

export const metadata = landingMetadata('restaurant', 'en')

export default function Page() {
  return <LandingPage id="restaurant" locale="en" />
}
