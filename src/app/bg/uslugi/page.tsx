import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { services } from '@/config/services'
import { pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

const path = '/bg/uslugi'
const title = 'Изработка на фирмени сайтове и уеб приложения в София'
const description =
  'Николай Горанов изработва фирмени сайтове, онлайн магазини и уеб приложения. Вижте ориентировъчни цени, примери и какво да подготвите за оферта.'

export const metadata = {
  ...pageMetadata({ title, description, path, locale: 'bg_BG' }),
  alternates: {
    canonical: `${SITE_URL}${path}`,
    languages: { bg: `${SITE_URL}${path}`, en: `${SITE_URL}/services` },
  },
}

const serviceCopy = {
  landing: ['Целева страница', 'Подходяща за конкретна услуга или кампания с една ясна стъпка за клиента.'],
  website: ['Фирмен сайт', 'Представете услугите си на отделни страници. Добавете форма, резервации или административен панел според нуждите си.'],
  store: ['Онлайн магазин', 'Каталог, количка, плащане и имейли за поръчките. Обхватът зависи от броя продукти и нужните интеграции.'],
  app: ['Уеб приложение или CRM', 'Заменете повтаряща се работа в таблици с приложение с потребителски роли, база данни и интеграции.'],
  redesign: ['Редизайн на сайт', 'Обновете дизайна и формите. Уточняваме кои адреси да се запазят и къде са нужни пренасочвания.'],
} as const

const eur = new Intl.NumberFormat('bg-BG', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

export default function BulgarianServicesPage() {
  return (
    <article lang="bg" className="container max-w-5xl space-y-12 py-16 sm:py-24">
      <header className="max-w-3xl space-y-5">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="text-lg text-muted-foreground">
          Аз съм Николай Горанов, уеб разработчик в София. Мога да изградя сайт от нулата,
          да обновя съществуващ или да направя уеб приложение за работата на екипа ви.
        </p>
        <Button asChild size="lg">
          <Link href="/contact">Изпратете запитване</Link>
        </Button>
        <p className="text-sm text-muted-foreground">Формата е на английски. Можете да пишете на български.</p>
      </header>

      <section aria-labelledby="bg-services-heading">
        <h2 id="bg-services-heading" className="mb-5 text-2xl font-semibold">Услуги и ориентировъчни цени</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {services.map(({ id, price }) => {
            const [name, summary] = serviceCopy[id]
            return (
              <li key={id} className="glass-panel space-y-3 p-6">
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="text-muted-foreground">{summary}</p>
                <p className="font-medium">
                  {price.from == null ? 'По запитване' : price.to == null
                    ? `От ${eur.format(price.from)}`
                    : `${eur.format(price.from)} – ${eur.format(price.to)}+`}
                </p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-semibold">Какво да подготвите за оферта?</h2>
        <p className="text-muted-foreground">
          Изпратете адреса на настоящия сайт, ако има такъв, и опишете какво трябва да могат да правят клиентите ви.
          Посочете дали имате готови текстове, снимки, продуктови данни или система, която трябва да се свърже със сайта.
          Цената и срокът се уточняват според тези изисквания.
        </p>
        <p>
          Вижте <Link href="/projects/restaurant-website" className="underline">пример за сайт на ресторант</Link> или
          <Link href="/services" lang="en" hrefLang="en" className="ml-1 underline">services and pricing in English</Link>.
        </p>
      </section>
    </article>
  )
}
