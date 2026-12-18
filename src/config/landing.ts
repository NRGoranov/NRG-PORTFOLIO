import { formatPrice, maintenance, services } from '@/config/services'
import { SITE_URL } from '@/lib/site'
import type { SiteLocale } from '@/lib/site-locale'

export type LandingId = 'store' | 'redesign' | 'pricing' | 'restaurant' | 'golaSpeed'
type Link = { label: string; href: string }
export type Section = {
  heading: string
  paragraphs?: string[]
  items?: (string | [string, string])[]
  table?: { head: string[]; rows: string[][] }
  links?: Link[]
  callout?: boolean
}
export type Landing = {
  path: string
  title: string
  description: string
  h1: string
  intro: string
  price?: string
  sections: Section[]
  cta: Link
  /** Short label used for internal links. */
  nav: string
}

// Every price comes from services.ts, so these pages cannot drift from /services.
const svc = (id: (typeof services)[number]['id']) => services.find((s) => s.id === id)!
const price = (id: (typeof services)[number]['id'], l: SiteLocale) => formatPrice(svc(id).price, l)
const lower = (s: string) => s.replace(/^От /, 'от ').replace(/^From /, 'from ')
const care = maintenance.tiers[0]
const careBg = care.priceLabel.replace(/^From\s*/i, 'от ').replace('/month', '/месец').replace(/€\s?(\d+)/, '$1 €')
const JUNIPER = 'https://restaurantsite-ecru.vercel.app'

export const landingPaths: Record<LandingId, Partial<Record<SiteLocale, string>>> = {
  store: { bg: '/bg/izrabotka-na-onlayn-magazin' },
  redesign: { bg: '/bg/redizayn-na-sait' },
  pricing: { bg: '/bg/cena-izrabotka-na-sait' },
  restaurant: { en: '/restaurant-websites', bg: '/bg/sait-za-restoranti' },
  golaSpeed: { en: '/case-studies/gola-server-response-time', bg: '/bg/kazusi/gola-vreme-za-otgovor' },
}

export function getLanding(id: LandingId, l: SiteLocale): Landing {
  const bg = l === 'bg'
  const path = landingPaths[id][l]!
  if (id === 'store') {
    return {
      path,
      nav: 'Изработка на онлайн магазин',
      title: 'Изработка на онлайн магазин от 3 500 € | NRG',
      description: 'Онлайн магазин с каталог, кошница и онлайн плащане, изработен по поръчка. От 3 500 €, според каталога и интеграциите.',
      h1: 'Изработка на онлайн магазин по поръчка',
      intro: 'Онлайн магазин с каталог и продуктови страници, кошница и онлайн плащане, имейли за поръчки и контакт, мобилен дизайн и бързо зареждане. Изработва се по поръчка с Next.js, TypeScript и Tailwind CSS.',
      price: `Цена: ${lower(price('store', l))}, според размера на каталога и интеграциите. Месечна поддръжка (${careBg}) е по избор. Срокът се определя в оферта за конкретния проект.`,
      sections: [
        { heading: 'Какво включва', items: ['Каталог и продуктови страници', 'Кошница и онлайн плащане', 'Имейли за поръчки и контакт', 'Дизайн за мобилни устройства и бързо зареждане'] },
        {
          heading: 'Свързана работа',
          paragraphs: ['Клиентски проекти (не са онлайн магазини с плащане, но показват как изглежда каталог и път към запитване):'],
          links: [
            { label: 'Clever Solution: каталог за професионални кухни и материали със запитване', href: '/bg/proekti/clever-solution' },
            { label: 'GoLa Handcrafted: сайт с лични запитвания за ръчно изработени чанти', href: '/bg/proekti/gola-handcrafted' },
          ],
        },
        { heading: 'Демонстрационна концепция (не е клиентски проект)', links: [{ label: 'Praline & Fig: измислена сладкарница с каталог, количка и симулирана поръчка', href: '/bg/proekti/praline-and-fig' }] },
      ],
      cta: { label: 'Изпратете запитване за магазин', href: '/bg/kontakt?project=online-store' },
    }
  }
  if (id === 'redesign') {
    return {
      path,
      nav: 'Редизайн на сайт',
      title: 'Редизайн на сайт от 2 000 € | NRG',
      description: 'Запазвате съдържанието и домейна, заменяте остарелия вид и бавните страници. Пренасочвания за променени адреси. От 2 000 €.',
      h1: 'Редизайн на съществуващ сайт',
      intro: 'Запазвате съдържанието и домейна си, а остарелият вид и бавните страници се заменят. Новият сайт е изграден върху по-бърза и по-лесна за поддръжка основа.',
      price: `Цена: ${lower(price('redesign', l))}, според сложността и броя на страниците. Срокът и точната цена се определят в оферта след преглед на вашия сайт.`,
      sections: [
        { heading: 'Какво включва', items: ['Нов дизайн върху вашето съществуващо съдържание', 'По-бърза и поддържаема техническа основа', 'Пренасочвания за адреси на страници, които се променят', 'Обновена контактна форма и преглед при споделяне на връзка'] },
        { heading: 'Подходящо, когато', items: ['сайтът изглежда остарял или не се държи добре на телефон;', 'страниците се зареждат бавно;', 'формата за контакт не доставя съобщения;', 'искате да запазите домейна и съдържанието, но да смените основата.'] },
      ],
      cta: { label: 'Изпратете запитване за редизайн', href: '/bg/kontakt?stage=redesign' },
    }
  }
  if (id === 'pricing') {
    return {
      path,
      nav: 'Цена за изработка на сайт',
      title: 'Колко струва изработката на сайт? Публични цени | NRG',
      description: 'Публикувани цени: лендинг от 2 000 €, фирмен сайт 2 000 – 3 500+ €, онлайн магазин от 3 500 €, уеб приложение от 10 000 €.',
      h1: 'Колко струва изработката на сайт',
      intro: 'Това са публикуваните цени за изработка на уебсайтове по поръчка. Цените са начални; крайната цена се потвърждава в оферта според обхвата на вашия проект. Срокът също се определя в оферта.',
      sections: [
        {
          heading: 'Цени по вид проект',
          table: {
            head: ['Услуга', 'Цена', 'Какво включва и от какво зависи'],
            rows: [
              ['Целева страница (лендинг)', price('landing', l), 'Дизайн за настолен и мобилен, форма за контакт със защита от спам, SEO основи, бърз хостинг'],
              ['Фирмен сайт', price('website', l), 'Многостраничен сайт: съдържание, което можете да обновявате, форми, резервации или административна част. Цената зависи от страниците и функциите'],
              ['Онлайн магазин', price('store', l), 'Каталог, кошница и онлайн плащане, имейли за поръчки. Цената зависи от размера на каталога и интеграциите'],
              ['Уеб приложение или CRM', price('app', l), 'Профили и роли, база данни и табла, интеграции. Крайната цена зависи от обхвата'],
              ['Редизайн', price('redesign', l), 'Нов дизайн върху съществуващото съдържание. Цената зависи от сложността и броя страници'],
            ],
          },
        },
        { heading: 'Месечна поддръжка (по избор)', paragraphs: [`Налична за всеки проект. План Care е ${careBg} и поддържа сайта сигурен, архивиран и работещ. По-големите планове се определят според размера на проекта.`] },
        {
          heading: 'От какво зависи цената',
          items: ['брой страници и функции;', 'размер на каталога и необходими интеграции;', 'сложност на дизайна и обхват на проекта;', 'дали сайтът е нов или е редизайн на съществуващ.'],
          links: [
            { label: 'Изработка на онлайн магазин', href: '/bg/izrabotka-na-onlayn-magazin' },
            { label: 'Редизайн на сайт', href: '/bg/redizayn-na-sait' },
          ],
        },
      ],
      cta: { label: 'Поискайте оферта', href: '/bg/kontakt' },
    }
  }
  if (id === 'restaurant') {
    return {
      path,
      nav: bg ? 'Сайт за ресторант' : 'Restaurant websites',
      title: bg ? 'Изработка на сайт за ресторант | NRG' : 'Restaurant Website Design & Development | NRG',
      description: bg
        ? 'Сайтове за ресторанти по поръчка на български и английски: меню, галерия, контакт и заявки за маса. Вижте концепцията Juniper Kitchen.'
        : 'Restaurant websites built to order in English and Bulgarian: menu, gallery, contact and reservation requests. See the Juniper Kitchen concept.',
      h1: bg ? 'Изработка на сайт за ресторант' : 'Restaurant website design and development',
      intro: bg
        ? 'Сайтът на ресторанта има няколко задачи: да покаже менюто, да предаде усещането за мястото, да отговори на въпроси и да улесни заявката за маса. NRG проектира и изработва такива сайтове по поръчка, на български и английски.'
        : 'A restaurant website has a few jobs: show the menu, give a feel for the place, answer questions and make it easy to ask for a table. NRG designs and builds these sites to order, in English and Bulgarian.',
      sections: [
        {
          heading: bg ? 'Вижте как изглежда: Juniper Kitchen' : 'See it in practice: Juniper Kitchen',
          callout: true,
          paragraphs: [
            bg
              ? 'Juniper Kitchen е измислена ресторантска концепция, създадена от NRG за демонстрация. Менюто и снимките са илюстративни, няма реален обект и няма реални резервации. Не е клиентски проект.'
              : 'Juniper Kitchen is a fictional restaurant concept created by NRG as a demonstration. The menu and photography are illustrative, and there is no real venue and no real bookings. It is not a client project.',
          ],
          items: bg
            ? [['Меню', 'сезонни ястия с кратки описания.'], ['Нашето пространство', 'галерия, която създава атмосферата.'], ['Заявка за маса', 'стъпка по стъпка, започва с броя гости.'], ['Контакт', 'изберете повод: частно събитие, въпроси за менюто и диети или друго.'], ['Двуезичен', 'превключване между английски и български.']]
            : [['Menu', 'seasonal dishes with short descriptions.'], ['Our space', 'a gallery page that sets the atmosphere.'], ['Reservation request', 'a guided flow that starts with party size.'], ['Contact', 'choose what brings you here: private dining, menu and dietary questions, or something else.'], ['Bilingual', 'switch between English and Bulgarian.']],
          links: [{ label: bg ? 'Отворете демото Juniper Kitchen' : 'Open the Juniper Kitchen demo', href: JUNIPER }],
        },
        {
          heading: bg ? 'Цена' : 'Price',
          paragraphs: [
            bg
              ? `Сайт за ресторант със сходен обхват попада в публикуваните цени на NRG за фирмен сайт: ${price('website', l)}. Допълнителна функционалност се оферира според изискванията. Срокът се определя в писмена оферта. Месечната поддръжка (${careBg}) е по избор.`
              : `A restaurant website of comparable scope falls within NRG's published business website pricing: ${price('website', l)}. Additional functionality is quoted according to your requirements. Timelines are set in a written quote. Monthly maintenance (${care.priceLabel.toLowerCase()}) is optional.`,
          ],
        },
        {
          heading: bg ? 'Дигитално меню' : 'Digital menus',
          paragraphs: [
            bg
              ? 'Ако менюто ви е PDF файл, NRG може да го превърне в страница, която гостите четат лесно от телефона. Изработваме и ново дигитално меню. Цената се определя според обема и се посочва в писмена оферта.'
              : 'If your menu is a PDF, NRG can turn it into a page guests read easily on a phone. We also build new digital menus. The price depends on the size of the menu and is set in a written quote.',
          ],
        },
        {
          heading: bg ? 'Търсите софтуер за ресторанти?' : 'Looking for restaurant software instead?',
          paragraphs: [bg ? 'Лоялност, CRM за гости и маркетинг са отделен продукт на NRG.' : 'Loyalty, guest CRM and marketing are a separate NRG product.'],
          links: [{ label: bg ? 'NRG за ресторанти' : 'NRG Restaurant', href: bg ? 'https://app.nrgtrw.com/bg' : 'https://app.nrgtrw.com' }],
        },
      ],
      cta: { label: bg ? 'Попитайте за сайт за ресторант' : 'Ask about a restaurant website', href: bg ? '/bg/kontakt?project=website' : '/contact?project=website' },
    }
  }
  const s = (en: string, b: string) => (bg ? b : en)
  return {
    path,
    nav: s('Case study: GoLa server response time', 'Казус: времето за отговор на GoLa'),
    title: s('GoLa Case Study: Faster Server Response | NRG', 'Казус GoLa: по-бърз отговор на сървъра | NRG'),
    description: s(
      "How NRG cut the server's time to first byte for a client site from 2.0-2.8 s to about 0.37 s with caching and a closer region. Method and limits included.",
      'Как NRG намали времето до първия байт на клиентски сайт от 2,0-2,8 s до около 0,37 s чрез кеш и по-близък регион. С метод и ограничения.'
    ),
    h1: s("Case study: cutting GoLa's server response time", 'Казус: как намалихме времето за отговор на сървъра на GoLa'),
    intro: s(
      'Client project: GoLa Handcrafted, a handcrafted wooden handbag site built and maintained by NRG. This note covers one technical measurement: how long the server takes to start sending the home page. It is not a total page-load or sales study.',
      'Клиентски проект: GoLa Handcrafted, сайт за ръчно изработени дървени чанти, изработен и поддържан от NRG. Тук разглеждаме едно техническо измерване: за колко време сървърът започва да изпраща началната страница. Това не е изследване на общото време за зареждане или на продажбите.'
    ),
    sections: [
      { heading: s('The problem', 'Проблемът'), paragraphs: [s("The home page's HTML took 2.0 to 2.8 seconds to start arriving (time to first byte, measured repeatedly before any change).", 'HTML на началната страница започваше да пристига след 2,0 до 2,8 секунди (време до първия байт, измерено многократно преди всякакви промени).')] },
      {
        heading: s('What we found', 'Какво установихме'),
        items: bg
          ? ['Всяка заявка правеше около десет последователни четения от базата данни; всяка функция за списък първо изпълняваше и проверка за начални данни.', 'Сървърната функция работеше в американския регион на Vercel (iad1), а базата данни Supabase е във Франкфурт (eu-central-1). Регионът на базата е определен по публичното име на хоста и AWS диапазоните от IP адреси.', 'Достъпът до бисквитки и хедъри в основния layout пречеше на Next.js да кешира страницата, така че всяка заявка стигаше до базата.']
          : ['Each request made about ten sequential database reads; every list function also ran a seed check first.', "The server function ran in Vercel's US East region (iad1), while the Supabase database is in Frankfurt (eu-central-1). The database region was derived from the public hostname and AWS IP ranges.", 'Cookie and header access in the root layout stopped Next.js from caching the page, so every request went to the database.'],
      },
      {
        heading: s('What we changed', 'Какво променихме'),
        items: bg
          ? ['Шестте четения на данни за началната страница бяха обединени в един кеширан пакет (опресняване на 60 секунди). Всеки административен запис изчиства кеша, така че промените се виждат веднага.', 'Регионът на функцията беше зададен на Франкфурт (fra1).']
          : ['The six home page data reads were combined into one cached bundle (60-second revalidation). Every admin write clears that cache, so edits appear immediately.', 'The function region was set to Frankfurt (fra1).'],
      },
      {
        heading: s('Measured results', 'Измерени резултати'),
        table: {
          head: [s('Stage', 'Етап'), s('/en time to first byte', '/en време до първия байт')],
          rows: [
            [s('Before', 'Преди'), s('2.0 to 2.8 s', '2,0 до 2,8 s')],
            [s('After caching (function still in US East)', 'След кеширане (функцията още в САЩ)'), s('0.45 to 0.60 s', '0,45 до 0,60 s')],
            [s('After moving to Frankfurt', 'След преместване във Франкфурт'), s('median 0.37 s (min 0.34, max 0.51; 12 requests on 2026-12-12). /bg: median 0.39 s (0.34 to 0.47)', 'медиана 0,37 s (мин. 0,34, макс. 0,51; 12 заявки на 12.12.2026). /bg: медиана 0,39 s (0,34 до 0,47)')],
          ],
        },
        paragraphs: [s('The first request after a new deployment, which includes a cold start, took about 1.0 s.', 'Първата заявка след ново публикуване, която включва студен старт, отне около 1,0 s.')],
      },
      { heading: s('Method', 'Метод'), paragraphs: [s('curl time_starttransfer for the HTML document from a single client location, repeated requests, no browser. Verified afterwards: published products and prices unchanged in English and Bulgarian; admin and inquiry endpoints still reject unauthenticated or invalid requests; admin edits were tested locally against the cache.', 'curl time_starttransfer за HTML документа от едно място на клиента, повторени заявки, без браузър. След промяната проверихме: публикуваните продукти и цени са непроменени на английски и български; административните и запитващите крайни точки продължават да отхвърлят неупълномощени или невалидни заявки; редакциите в администрацията са тествани локално спрямо кеша.')] },
      {
        heading: s('What this does not show', 'Какво не показва този казус'),
        items: bg
          ? ['Измерва само първия отговор на сървъра. Не показва общо време за зареждане, Core Web Vitals или друг показател за скорост.', 'Не твърди промяна в посетителите, запитванията или продажбите.', 'Диапазонът „преди“ идва от многократни измервания по време на диагностиката, а не от контролиран експеримент.']
          : ["It measures the server's first response only. It does not show total page-load time, Core Web Vitals or any other page-speed score.", 'It does not claim any change in visitors, inquiries or sales.', "The 'before' range comes from repeated measurements during diagnosis, not a controlled experiment."],
        links: [{ label: 'GoLa Handcrafted', href: 'https://www.gola-handcrafted.eu' }],
      },
    ],
    cta: { label: s('Ask about a performance review', 'Попитайте за преглед на производителността'), href: bg ? '/bg/kontakt?stage=improve' : '/contact?stage=improve' },
  }
}

export const landingIds = Object.keys(landingPaths) as LandingId[]
export const landingLinks = (l: SiteLocale) =>
  landingIds.filter((id) => landingPaths[id][l]).map((id) => ({ id, href: landingPaths[id][l]!, label: getLanding(id, l).nav }))
export const landingUrl = (path: string) => `${SITE_URL}${path}`
