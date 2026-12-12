import LandingPage, { landingMetadata } from '@/components/landing/LandingPage'

export const metadata = landingMetadata('restaurant', 'bg')

export default function Page() {
  return <LandingPage id="restaurant" locale="bg" />
}
