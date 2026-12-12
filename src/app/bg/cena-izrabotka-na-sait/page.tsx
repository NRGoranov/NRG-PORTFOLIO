import LandingPage, { landingMetadata } from '@/components/landing/LandingPage'

export const metadata = landingMetadata('pricing', 'bg')

export default function Page() {
  return <LandingPage id="pricing" locale="bg" />
}
