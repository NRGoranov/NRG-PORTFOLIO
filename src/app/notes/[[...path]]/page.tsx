import { NotesView, notesMetadata } from '@/components/notes/NotesView'

// The list, one film, or either with a typed channel. Channel paths render in place (no redirect)
// so analytics counts each film and channel by path.
type Props = { params: { path?: string[] } }

export const generateMetadata = ({ params }: Props) => notesMetadata({ path: params.path, locale: 'en' })

export default function Page({ params }: Props) {
  return <NotesView path={params.path} locale="en" />
}
