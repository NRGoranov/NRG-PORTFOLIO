import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AboutPortrait } from '@/components/about/AboutPortrait'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

export default function AboutPageClient({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (en: string, bg: string) => siteText(locale, en, bg)

  return (
    <article className="container max-w-5xl space-y-8 py-12 sm:space-y-12 sm:py-20">
      <header className="glass-panel grid items-center gap-8 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-10">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {t('Nikolay Goranov', 'Николай Горанов')}
          </h1>
          <p className="text-lg font-medium">
            {t('Independent web developer in Sofia', 'Уеб разработчик на свободна практика в София')}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {t(
              'I build business websites, online stores and custom web applications. I also work on existing sites when the problem is specific, such as a slow page, a broken form or an awkward mobile layout.',
              'Изработвам фирмени сайтове, онлайн магазини и уеб приложения по поръчка. Работя и по съществуващи сайтове с конкретни проблеми, като бавно зареждане, неработеща форма или неудобен мобилен изглед.',
            )}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg">
              <Link href={localizedPath('/projects', locale)}>{t('View projects', 'Вижте проектите')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={localizedPath('/contact', locale)}>{t('Discuss a project', 'Обсъдете проект')}</Link>
            </Button>
          </div>
        </div>
        <AboutPortrait alt={t('Portrait of Nikolay Goranov', 'Портрет на Николай Горанов')} />
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="glass-panel space-y-3 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">{t('How I work', 'Как работя')}</h2>
          <p className="leading-relaxed text-muted-foreground">
            {t(
              'We agree on what visitors or staff need to do, what the project includes and what it will cost. Before launch, I test the important steps, such as sending an enquiry or completing a purchase.',
              'Уточняваме какво трябва да могат да правят посетителите или екипът ви, какво включва проектът и каква ще е цената. Преди публикуване проверявам основните стъпки, като изпращане на запитване или завършване на покупка.',
            )}
          </p>
          <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={localizedPath('/services', locale)}>
            {t('Services and starting prices', 'Услуги и начални цени')}
          </Link>
        </section>

        <section className="glass-panel space-y-3 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">{t('Building the future of restaurant technology', 'Изграждам бъдещето на ресторантските технологии')}</h2>
          <p className="leading-relaxed text-muted-foreground">
            {t(
              'As the founder of NRG, I lead its product development and strategic direction, building a platform designed to help restaurants grow, strengthen customer relationships and simplify daily operations.',
              'Като основател на NRG ръководя продуктовото развитие и стратегическата посока. Изграждам платформа, която помага на ресторантите да растат, да укрепват отношенията си с клиентите и да улесняват ежедневната си работа.',
            )}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {t(
              'NRG brings together customer records, digital loyalty, marketing, reservations and restaurant operations within a connected platform. AI replies and automated sending are not switched on yet.',
              'NRG обединява досиетата на гостите, дигиталната лоялност, маркетинга, резервациите и управлението на ресторанта в една свързана платформа. AI отговорите и автоматичното изпращане още не са включени.',
            )}
          </p>
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="https://app.nrgtrw.com">
            {t('Explore the NRG platform', 'Разгледайте платформата NRG')}
          </a>
        </section>
      </div>
    </article>
  )
}
