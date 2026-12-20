import { ObservationsView, observationsMetadata } from '@/components/notes/ObservationsView'

export const metadata = observationsMetadata('en')

export default function Page() {
  return <ObservationsView locale="en" />
}
