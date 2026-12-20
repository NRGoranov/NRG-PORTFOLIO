import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { observationsState } from '@/config/notes'
import { pageMetadata } from '@/lib/seo'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'
import ObservationForm from './ObservationForm'

export function observationsMetadata(locale: SiteLocale): Metadata {
  return pageMetadata({
    title: siteText(locale, 'Three written observations', 'Три писмени наблюдения'),
    description: siteText(locale, 'Ask for three things we notice about your website as a guest sees it on a phone.', 'Поискайте три неща, които забелязваме в сайта ви, видян от гост на телефон.'),
    path: localizedPath('/observations', locale),
    locale: locale === 'bg' ? 'bg_BG' : 'en_US',
    index: false,
  })
}

export function ObservationsView({ locale }: { locale: SiteLocale }) {
  const state = observationsState()
  if (state === 'off') notFound()
  const s = (en: string, bg: string) => siteText(locale, en, bg)
  return (
    <article className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl" style={{ lineHeight: 1.15 }}>{s('Three written observations', 'Три писмени наблюдения')}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {s(
              'Send us your website address. We look at it on a phone, the way a guest would, and write you one email with three observations: what we saw, why it matters to a guest, and one fix for each.',
              'Изпратете ни адреса на сайта си. Разглеждаме го на телефон, както би го видял гост, и ви пишем един имейл с три наблюдения: какво видяхме, защо е важно за госта и по една поправка за всяко.',
            )}
          </p>
          <p className="mt-4 mb-10 leading-relaxed text-muted-foreground">
            {s(
              'It is not an audit, a score or a sales sequence, and nothing is published. We look only at public pages. We reply when we have looked properly.',
              'Това не е одит, оценка или поредица от търговски писма и нищо не се публикува. Гледаме само публичните страници. Отговаряме, след като сме разгледали внимателно.',
            )}
          </p>
          <figure className="glass-panel mb-10 p-6">
            <figcaption className="text-sm text-muted-foreground">{s('One observation might read like this (made-up restaurant)', 'Едно наблюдение може да изглежда така (измислен ресторант)')}</figcaption>
            <dl className="mt-4 space-y-3 leading-relaxed">
              {([
                [s('What we saw', 'Какво видяхме'), s('Opening hours appear only inside a photo of the menu.', 'Работното време го има само в снимка на менюто.')],
                [s('Why it matters', 'Защо е важно'), s('A guest on a phone has to zoom to learn whether you are open tonight.', 'Гост с телефон трябва да увеличава, за да разбере дали тази вечер сте отворени.')],
                [s('One fix', 'Една поправка'), s('Write the hours as text near the top of the home page.', 'Напишете работното време като текст в горната част на началната страница.')],
              ] as const).map(([term, value]) => (
                <div key={term}>
                  <dt className="font-medium">{term}</dt>
                  <dd className="text-muted-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </figure>
          {state === 'full' ? (
            <p className="glass-panel p-6 font-medium">{s('This week\u2019s places are taken. Try again Monday.', 'Местата за тази седмица са заети. Опитайте отново в понеделник.')}</p>
          ) : (
            <ObservationForm locale={locale} />
          )}
        </div>
      </div>
    </article>
  )
}
