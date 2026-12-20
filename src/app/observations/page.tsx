import { notFound } from 'next/navigation'
import { observationsState } from '@/config/notes'
import { pageMetadata } from '@/lib/seo'
import ObservationForm from './ObservationForm'

export function generateMetadata() {
  // Refuse here so a closed pilot is a real 404 (the root loading screen sends 200 before the page renders).
  if (observationsState() === 'off') notFound()
  return pageMetadata({
    title: 'Three written observations',
    description: 'Ask for three things we notice about your website as a guest sees it on a phone.',
    path: '/observations',
    index: false,
  })
}

export default function ObservationsPage() {
  const state = observationsState()
  if (state === 'off') notFound()
  return (
    <article className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>Three written observations</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Send us your website address. We look at it on a phone, the way a guest would, and write you one email with three observations: what we saw, why it matters to a guest, and one fix for each.
          </p>
          <p className="mt-4 mb-10 leading-relaxed text-muted-foreground">
            It is not an audit, a score or a sales sequence, and nothing is published. We look only at public pages. We reply when we have looked properly.
          </p>
          {state === 'full' ? (
            <p className="glass-panel p-6 font-medium">This week&apos;s places are taken. Try again Monday.</p>
          ) : (
            <ObservationForm />
          )}
        </div>
      </div>
    </article>
  )
}
