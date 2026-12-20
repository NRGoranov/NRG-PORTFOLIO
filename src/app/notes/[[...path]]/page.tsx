import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { notes, observationsState, resolveNotePath } from '@/config/notes'
import { pageMetadata } from '@/lib/seo'

// /notes, /notes/<channel>, /notes/<slug>, /notes/<slug>/<channel>. Typed channel paths render in
// place (no redirect) so analytics counts each film and channel by path.
type Props = { params: { path?: string[] } }

export function generateMetadata({ params }: Props): Metadata {
  const found = resolveNotePath(params.path)
  if (!found) notFound()
  const { note } = found
  if (!note) {
    return pageMetadata({ title: 'Practical notes for restaurants', description: 'Short checks a restaurant can run on its website, bookings and guest messages. No sign-up.', path: '/notes' })
  }
  // Note pages are short landing pages for films; the hub is the page meant for search.
  return { ...pageMetadata({ title: note.rule.replace(/\.$/, ''), description: note.context, path: `/notes/${note.slug}` }), robots: { index: false, follow: true } }
}

export default function NotesPage({ params }: Props) {
  const found = resolveNotePath(params.path)
  if (!found) notFound()
  const { note } = found
  const offer = observationsState() !== 'off'
  const link = 'font-medium text-foreground underline underline-offset-4'

  return (
    <article className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          {note ? (
            <>
              <p className="text-sm text-muted-foreground">
                <Link className={link} href="/notes">Practical notes for restaurants</Link>
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>{note.rule}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{note.context}</p>
              <section className="glass-panel mt-10 p-6 md:p-8">
                <h2 className="text-xl font-semibold">A 30-second check</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                  {note.checks.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </section>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>Practical notes for restaurants</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">One rule at a time, each with a check you can run yourself.</p>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {notes.filter((n) => n.live).map((n) => (
                  <li key={n.slug} className="glass-panel relative p-6">
                    <h2 className="text-lg font-semibold">
                      <Link className="after:absolute after:inset-0" href={`/notes/${n.slug}`}>{n.rule}</Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.context}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {offer && (
            <p className="mt-10 text-muted-foreground">
              <Link className={link} href="/observations">Want three written observations about your own site?</Link>
            </p>
          )}
          <p className="mt-10 text-muted-foreground">NRG builds and repairs restaurant websites.</p>
          <Button asChild size="lg" variant="outline" className="mt-4">
            <Link href="/contact?project=restaurant-website">Contact NRG</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
