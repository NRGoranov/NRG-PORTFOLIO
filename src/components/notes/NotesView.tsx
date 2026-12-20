import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { notes, observationsState, resolveNotePath } from '@/config/notes'
import { pageMetadata } from '@/lib/seo'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

type Props = { path?: string[]; locale: SiteLocale }

export function notesMetadata({ path, locale }: Props): Metadata {
  const found = resolveNotePath(path)
  if (!found) notFound()
  const s = (en: string, bg: string) => siteText(locale, en, bg)
  const og = locale === 'bg' ? 'bg_BG' : 'en_US'
  const { note } = found
  if (!note) {
    return pageMetadata({
      title: s('Practical notes for restaurants', 'Практични бележки за ресторанти'),
      description: s('Short checks a restaurant can run on its website, bookings and guest messages. No sign-up.', 'Кратки проверки за сайта, резервациите и съобщенията с гостите на един ресторант. Без регистрация.'),
      path: localizedPath('/notes', locale),
      locale: og,
    })
  }
  const text = locale === 'bg' ? note.bg : note
  // Note pages are short landing pages for films; the hub is the page meant for search.
  return {
    ...pageMetadata({ title: text.rule.replace(/\.$/, ''), description: text.context, path: localizedPath(`/notes/${note.slug}`, locale), locale: og }),
    robots: { index: false, follow: true },
  }
}

export function NotesView({ path, locale }: Props) {
  const found = resolveNotePath(path)
  if (!found) notFound()
  const { note } = found
  const s = (en: string, bg: string) => siteText(locale, en, bg)
  const text = note && (locale === 'bg' ? note.bg : note)
  const hub = localizedPath('/notes', locale)
  const title = s('Practical notes for restaurants', 'Практични бележки за ресторанти')
  const link = 'font-medium text-foreground underline underline-offset-4'

  return (
    <article className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          {text ? (
            <>
              <p className="text-sm text-muted-foreground">
                <Link className={link} href={hub}>{title}</Link>
              </p>
              {text.heard && (
                <figure className="mt-8">
                  <blockquote className="glass-panel inline-block px-5 py-3 text-lg">{s('\u201c', '\u201e')}{text.heard}{s('\u201d', '\u201c')}</blockquote>
                  <figcaption className="mt-2 text-sm text-muted-foreground">{s('Overheard (a made-up example)', 'Дочуто (измислен пример)')}</figcaption>
                </figure>
              )}
              <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>{text.rule}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{text.context}</p>
              <figure className="mt-10">
                <div className="grid gap-4 sm:grid-cols-2">
                  {([
                    [s('Often like this', 'Често е така'), text.demo.before, 'border-white/10 text-muted-foreground'],
                    [s('Like this instead', 'Вместо това така'), text.demo.after, 'border-brand text-foreground'],
                  ] as const).map(([label, lines, tone]) => (
                    <div key={label} className={`rounded-2xl border-2 bg-background/40 p-5 ${tone}`}>
                      <p className="text-xs font-semibold uppercase tracking-widest">{label}</p>
                      <ul className="mt-4 space-y-2 leading-relaxed">
                        {lines.map((line) => <li key={line}>{line}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">{s('A made-up restaurant, for illustration.', 'Измислен ресторант, за пример.')}</figcaption>
              </figure>
              <section className="glass-panel mt-10 p-6 md:p-8">
                <h2 className="text-xl font-semibold">{s('A 30-second check', 'Проверка за 30 секунди')}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                  {text.checks.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </section>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>{title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s('One rule at a time, each with a check you can run yourself.', 'По едно правило наведнъж, всяко с проверка, която можете да направите сами.')}</p>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {notes.filter((n) => n.live).map((n) => (
                  <li key={n.slug} className="glass-panel relative p-6">
                    <h2 className="text-lg font-semibold">
                      <Link className="after:absolute after:inset-0" href={localizedPath(`/notes/${n.slug}`, locale)}>{locale === 'bg' ? n.bg.rule : n.rule}</Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{locale === 'bg' ? n.bg.context : n.context}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {observationsState() !== 'off' && (
            <p className="mt-10 text-muted-foreground">
              <Link className={link} href={localizedPath('/observations', locale)}>{s('Want three written observations about your own site?', 'Искате ли три писмени наблюдения за вашия сайт?')}</Link>
            </p>
          )}
          <p className="mt-10 text-muted-foreground">{s('NRG builds and repairs restaurant websites.', 'NRG изгражда и поправя сайтове за ресторанти.')}</p>
          <Button asChild size="lg" variant="outline" className="mt-4">
            <Link href={`${localizedPath('/contact', locale)}?project=restaurant-website`}>{s('Contact NRG', 'Свържете се с NRG')}</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
