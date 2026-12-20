import { ObservationsView, observationsMetadata } from '@/components/notes/ObservationsView'

export const metadata = observationsMetadata('bg')

export default function Page() {
  return <ObservationsView locale="bg" />
}
