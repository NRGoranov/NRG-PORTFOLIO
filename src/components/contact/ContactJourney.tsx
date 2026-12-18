import Link from 'next/link'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

/** What follows an enquiry, and the two pieces of evidence NRG can support. No reply-time promise, no testimonial. */
export default function ContactJourney({ locale }: { locale: SiteLocale }) {
  const s = (en: string, bg: string) => siteText(locale, en, bg)
  const steps = [
    s('We agree what visitors or staff need to do.', 'Уточняваме какво трябва да могат да правят посетителите или екипът ви.'),
    s('We agree what the project includes.', 'Уточняваме какво включва проектът.'),
    s('We agree what it will cost.', 'Уточняваме каква ще е цената.'),
  ]
  return (
    <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
      <section aria-labelledby="next-steps">
        <h2 id="next-steps" className="text-lg font-semibold">{s('What happens next', 'Какво следва')}</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-muted-foreground">
          {steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>
      <section aria-labelledby="evidence" className="space-y-4">
        <h2 id="evidence" className="text-lg font-semibold">{s('What we can show', 'Какво можем да покажем')}</h2>
        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">{s('Client measurement. ', 'Измерване при клиент. ')}</span>
          {s(
            'GoLa Handcrafted: time to first byte of the English home page fell from 2.0 to 2.8 s to a median of 0.37 s (12 requests from one location on 12 December 2026).',
            'GoLa Handcrafted: времето до първия байт на английската начална страница падна от 2,0 до 2,8 s до медиана 0,37 s (12 заявки от едно място на 12 декември 2026).',
          )}{' '}
          <Link className="underline underline-offset-4" href={localizedPath('/case-studies/gola-server-response-time', locale)}>
            {s('Method and limits', 'Метод и ограничения')}
          </Link>
        </p>
        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">{s('Demonstration. ', 'Демонстрация. ')}</span>
          {s(
            'Juniper Kitchen is a fictional restaurant concept created by NRG. There is no real venue and no real bookings, and it is not a client project.',
            'Juniper Kitchen е измислена ресторантска концепция, създадена от NRG. Няма реален обект и реални резервации и не е клиентски проект.',
          )}{' '}
          <Link className="underline underline-offset-4" href={localizedPath('/restaurant-websites', locale)}>
            {s('Restaurant websites', 'Сайтове за ресторанти')}
          </Link>
        </p>
      </section>
    </div>
  )
}
