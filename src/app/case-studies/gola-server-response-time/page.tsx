import LandingPage, { landingMetadata } from '@/components/landing/LandingPage'

export const metadata = landingMetadata('golaSpeed', 'en')

export default function Page() {
  return <LandingPage id="golaSpeed" locale="en" />
}
