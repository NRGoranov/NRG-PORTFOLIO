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
