import type { ReactNode } from 'react'
import Link from 'next/link'
import { AnalyticsObjection } from '@/components/AnalyticsObjection'
import { controller, outreachRetentionMonths, privacyUpdated, WISHLIST_CONSENT_TEXT } from '@/lib/legal'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

export function PrivacyNotice({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = <T extends ReactNode>(en: T, bg: T) => (locale === 'bg' ? bg : en)
  const name = siteText(locale, controller.name, 'Николай Горанов')
  return (
    <article className="container max-w-3xl py-24">
      <p className="text-sm text-muted-foreground">{t('Updated', 'Обновено')} {privacyUpdated[locale]}</p>
      <h1 className="mt-3 text-4xl font-bold">{t('Privacy notice', 'Поверителност')}</h1>
      <p className="mt-4 text-muted-foreground">
        {name} ({siteText(locale, controller.location, 'София, България')}) {t('operates', 'управлява')} {controller.brand} {t('at', 'на')}{' '}
        <a className="underline" href={controller.site}>{controller.site}</a>. {t('Contact', 'Контакт')}:{' '}
        <a className="underline" href={`mailto:${controller.email}`}>{controller.email}</a>
        {' · '}
        <a className="underline" href={`tel:${controller.phone.replace(/\s/g, '')}`}>{controller.phone}</a>.{' '}
        {t(
          'This notice covers the GDPR and the UK GDPR where they apply. It is the notice at collection, not a contract that waives your rights.',
          'Тази информация се отнася за Общия регламент за защита на данните (ОРЗД) и за британския UK GDPR, когато са приложими. Тя се предоставя при събирането на данните и не е договор, с който се отказвате от права.',
        )}
      </p>

      <Section title={t('Contact form', 'Форма за контакт')}>
        <p>
          {t(
            'If you use the form, the server emails me your answers to its questions, your name, the email address and/or phone number you give, your preferred call time, and any optional note. If you give an email address, you also get a copy of what you sent. The mail is sent through Google (Gmail). The server also keeps your IP address and the address or number you gave in memory for a short time to limit repeated submissions.',
            'Когато използвате формата, сървърът ми изпраща по имейл отговорите ви на въпросите, името ви, имейл адреса и/или телефонния номер, предпочитаното време за обаждане и бележката, ако сте добавили такава. Ако дадете имейл, получавате и копие на изпратеното. Писмата се изпращат чрез Google (Gmail). Сървърът също така държи за кратко в паметта си IP адреса ви и въведения имейл или номер, за да ограничи повторните изпращания.',
          )}
        </p>
        <p>
          {t(
            'That copy lives in the mailbox. I use it to answer you, on the basis of steps you asked for before a contract, or legitimate interest in replying (GDPR Art. 6(1)(b) or 6(1)(f)). I do not add you to a mailing list because you wrote once.',
            'Писмото остава в пощенската кутия. Използвам го, за да ви отговоря, на основание предприемане на поискани от вас стъпки преди договор или легитимен интерес да отговоря (чл. 6, пар. 1, б. „б“ или „е“ ОРЗД). Не ви добавям в пощенски списък само защото сте писали веднъж.',
          )}
        </p>
      </Section>

      <Section title={t('Chat assistant', 'Чат асистент')}>
        <p>
          {t(
            'The chat button opens NRG’s own chat service, loaded from app.nrgtrw.com. Some replies come from an AI assistant rather than a person, and the chat says so. What you type, and any contact details you give there, are stored so that the conversation can be answered. The application is hosted by Vercel and the database by Supabase in Frankfurt.',
            'Бутонът за чат отваря собствената чат услуга на NRG, заредена от app.nrgtrw.com. Някои отговори са от AI асистент, а не от човек, и чатът го посочва. Написаното от вас и данните за контакт, които дадете там, се съхраняват, за да може да се отговори на разговора. Приложението се хоства от Vercel, а базата данни – от Supabase във Франкфурт.',
          )}
        </p>
        <p>
          {t(
            'The chat keeps a conversation identifier in your browser and drops it after 30 days without use. If you give contact details in the chat, the contact form on this site can be pre-filled with them for the same browser tab.',
            'Чатът пази идентификатор на разговора в браузъра ви и го премахва след 30 дни без използване. Ако дадете данни за контакт в чата, формата за контакт на сайта може да се попълни с тях в същия раздел на браузъра.',
          )}
        </p>
      </Section>

      {outreachRetentionMonths !== null && <BusinessContacts locale={locale} months={outreachRetentionMonths} />}

      <Section title={t('Clothing interest list', 'Списък за интерес към дрехи')}>
        <p>
          {t(
            `The clothing pages do not take payment. If you leave an email, it is stored with the piece you named, the time, and the fact that you agreed to this sentence: “${WISHLIST_CONSENT_TEXT}” The basis is consent (GDPR Art. 6(1)(a), and the ePrivacy rules on email). The public page shows a count, not the addresses. I can see the addresses because I operate the list.`,
            `Страниците за дрехи не приемат плащания. Ако оставите имейл, той се съхранява заедно с избраната дреха, времето и факта, че сте се съгласили с това изречение (показва се на английски): „${WISHLIST_CONSENT_TEXT}“ Основанието е съгласие (чл. 6, пар. 1, б. „а“ ОРЗД и правилата за електронни съобщения). Публичната страница показва брой, а не адресите. Аз виждам адресите, защото поддържам списъка.`,
          )}
        </p>
        <p>
          {t(
            'Storage is Supabase when the site is deployed. Your browser also keeps the address locally so the button can show that you already checked in. Withdraw from the same dialog, or email me. Withdrawal stops future mail. It does not undo a message already sent.',
            'На публикувания сайт данните се пазят в Supabase. Браузърът ви също пази адреса локално, за да покаже бутонът, че вече сте се записали. Можете да оттеглите съгласието от същия прозорец или с имейл до мен. Оттеглянето спира бъдещите писма, но не отменя вече изпратено съобщение.',
          )}
        </p>
      </Section>

      <Section title={t('Audience measurement', 'Измерване на посещенията')}>
        <p>
          {t(
            'Vercel Web Analytics and Speed Insights run without cookies and without writing an identifier on your device. Vercel describes a request hash that resets daily and is used for aggregated counts (pages, referrer, browser, country). The basis is legitimate interest in knowing whether the site works (Art. 6(1)(f)). Vercel, Inc. processes that data and may do so in the United States under its standard contractual clauses. This is not advertising and I do not sell or share personal information for cross-context advertising.',
            'Vercel Web Analytics и Speed Insights работят без бисквитки и без да записват идентификатор на устройството ви. Според Vercel от заявката се създава хеш, който се нулира всеки ден и служи за обобщени стойности (страници, препращащ сайт, браузър, държава). Основанието е легитимният интерес да знам дали сайтът работи (чл. 6, пар. 1, б. „е“). Данните се обработват от Vercel, Inc., евентуално и в САЩ, по стандартни договорни клаузи. Това не е реклама и не продавам, нито споделям лични данни за рекламни цели.',
          )}
        </p>
        <AnalyticsObjection locale={locale} />
      </Section>

      <Section title={t('What stays on your device', 'Какво остава на устройството ви')}>
        <p>
          {t('The interest-list address is in local storage under', 'Адресът от списъка за интерес е в локалното хранилище под')} <code>nrg-clothing-wishlist-signups</code>.{' '}
          {t('Background settings are under', 'Настройките на фона са под')} <code>nrg.light-pillar.settings</code>.{' '}
          {t('An objection to measurement is under', 'Възражението срещу измерването е под')} <code>nrg-analytics-objection</code>.{' '}
          {t('The chat identifier is under a key that starts with', 'Идентификаторът на чата е под ключ, започващ с')} <code>nrg-widget-session</code>.{' '}
          {t('Clearing site data removes them. They are not sent to an ad network.', 'Изтриването на данните на сайта ги премахва. Те не се изпращат към рекламни мрежи.')}
        </p>
      </Section>

      <Section title={t('How long', 'Срокове')}>
        <p>
          {t(
            'Contact mail stays in the mailbox until the thread is finished and I delete it. Interest-list addresses stay until you withdraw or I delete the list after the notice for that piece is done. There is no separate marketing archive.',
            'Писмата от формата остават в пощенската кутия, докато разговорът приключи и ги изтрия. Адресите от списъка за интерес остават, докато оттеглите съгласието си или изтрия списъка след приключване на известяването за дрехата. Няма отделен маркетингов архив.',
          )}
        </p>
      </Section>

      <Section title={t('Your rights', 'Вашите права')}>
        <p>
          {t(
            'You can ask for access, correction, deletion, restriction, or a copy of the data I actually hold, and you can object to legitimate-interest processing. The measurement control above is the objection for audience measurement. The interest-list dialog is the withdrawal for that email. You can complain to the Commission for Personal Data Protection in Bulgaria (cpdp.bg) or, if you are elsewhere in the EEA or the UK, to your local authority. I do not make decisions about you by automated means that produce legal effects.',
            'Можете да поискате достъп, коригиране, изтриване, ограничаване или копие от данните, които действително пазя, и да възразите срещу обработване на основание легитимен интерес. Бутонът по-горе е възражението срещу измерването на посещенията, а прозорецът на списъка за интерес – оттеглянето на съгласието за този имейл. Можете да подадете жалба до Комисията за защита на личните данни (cpdp.bg), а ако сте другаде в ЕИП или Обединеното кралство – до местния надзорен орган. Не вземам автоматизирани решения за вас, които пораждат правни последици.',
          )}
        </p>
        <p>{t('The site is not aimed at children. Do not send a child’s email address.', 'Сайтът не е предназначен за деца. Не изпращайте имейл адрес на дете.')}</p>
      </Section>

      <p className="mt-10 text-sm text-muted-foreground">
        <Link className="underline" href={localizedPath('/legal', locale)}>{t('Legal notice', 'Правна информация')}</Link>
      </p>
    </article>
  )
}

export function BusinessContacts({ locale, months }: { locale: SiteLocale; months: number }) {
  const t = (en: string, bg: string) => siteText(locale, en, bg)
  return (
    <Section title={t('Business contacts', 'Бизнес контакти')}>
      <p>
        {t(
          'When I write to a business on my own initiative, I use its name, its website and its public business email address or phone number, taken from that website or from OpenStreetMap. I also keep notes on what the public website shows, and a record of what was sent and answered. The basis is my legitimate interest in offering services to businesses (GDPR Art. 6(1)(f)).',
          'Когато пиша на фирма по собствена инициатива, използвам името ѝ, уебсайта ѝ и публичния ѝ служебен имейл или телефон, взети от този сайт или от OpenStreetMap. Пазя също бележки за това какво показва публичният сайт и запис какво е изпратено и какво е отговорено. Основанието е легитимният ми интерес да предлагам услуги на бизнеси (чл. 6, пар. 1, б. „е“ ОРЗД).',
        )}
      </p>
      <p>
        {t(
          `The records are kept on my own computer and the messages in my mailbox, which is run by a hosting provider. I keep them for up to ${months} months after the last contact.`,
          `Записите се пазят на моя компютър, а писмата – в пощенската ми кутия, поддържана от хостинг доставчик. Пазя ги до ${months} месеца след последния контакт.`,
        )}
      </p>
      <p className="font-semibold text-foreground">
        {t(
          'You can object at any time, for example by replying “no”. I then stop, and keep only the address, domain or number so that I do not write again.',
          'Можете да възразите по всяко време, например като отговорите с „не“. Тогава спирам и пазя само адреса, домейна или номера, за да не ви пиша отново.',
        )}
      </p>
    </Section>
  )
}

function Section({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground">{children}</div>
    </section>
  )
}
