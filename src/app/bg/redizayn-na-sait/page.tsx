import LandingPage, { landingMetadata } from '@/components/landing/LandingPage'

export const metadata = landingMetadata('redesign', 'bg')

export default function Page() {
  return <LandingPage id="redesign" locale="bg" />
}
