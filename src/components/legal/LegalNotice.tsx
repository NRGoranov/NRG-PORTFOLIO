import Link from 'next/link'
import { controller, privacyUpdated } from '@/lib/legal'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

export function LegalNotice({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (en: string, bg: string) => siteText(locale, en, bg)
  return (
    <article className="container max-w-3xl py-24">
      <p className="text-sm text-muted-foreground">{t('Updated', 'Обновено')} {privacyUpdated[locale]}</p>
      <h1 className="mt-3 text-4xl font-bold">{t('Legal notice', 'Правна информация')}</h1>
      <dl className="mt-8 space-y-4 text-muted-foreground">
        <Row term={t('Operator', 'Оператор')} value={t(controller.name, 'Николай Горанов')} />
        <Row term={t('Site', 'Сайт')} value={controller.brand} />
        <Row term={t('Location', 'Местоположение')} value={t(controller.location, 'София, България')} />
        {controller.postalAddress ? <Row term={t('Postal address', 'Адрес')} value={controller.postalAddress} /> : null}
        {controller.registration ? <Row term={t('Registration', 'Регистрация')} value={controller.registration} /> : null}
        {controller.vat ? <Row term={t('VAT', 'ДДС')} value={controller.vat} /> : null}
        <Row term={t('Email', 'Имейл')} value={controller.email} />
        <Row term={t('Phone', 'Телефон')} value={controller.phone} />
      </dl>
      <div className="mt-8 space-y-4 text-muted-foreground">
        <p>
          {t(
            'This site presents work, services with published prices, and a clothing interest list. It does not take payment, does not close a sale, and does not store card numbers. A count of interested people is not an offer you can accept by clicking.',
            'Сайтът представя проекти, услуги с обявени цени и списък за интерес към дрехи. Не приема плащания, не сключва продажби и не съхранява номера на карти. Броят на заинтересованите не е предложение, което можете да приемете с клик.',
          )}
        </p>
        <p>
          {t(
            'If a distance sale is agreed later, the pre-contract information (identity, total price including taxes, delivery cost, and withdrawal rights) has to be given before you are bound. That information is not on this site yet, because checkout does not exist here.',
            'Ако по-късно се договори продажба от разстояние, преддоговорната информация (самоличност, крайна цена с данъци, разходи за доставка и право на отказ) трябва да бъде предоставена, преди да се обвържете. Тази информация още не е на сайта, защото тук няма плащане.',
          )}
        </p>
        <p>
          {t(
            `If a page blocks you, email ${controller.email} and I will send the content another way. The target is WCAG 2.2 AA. This sentence is not an audit certificate.`,
            `Ако някоя страница ви пречи, пишете на ${controller.email} и ще изпратя съдържанието по друг начин. Целта е WCAG 2.2 AA. Това изречение не е сертификат от одит.`,
          )}
        </p>
        <p>
          <Link className="underline" href={localizedPath('/privacy', locale)}>{t('Privacy notice', 'Поверителност')}</Link>
        </p>
      </div>
    </article>
  )
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-medium text-foreground">{term}</dt>
      <dd>{value}</dd>
    </div>
  )
}
