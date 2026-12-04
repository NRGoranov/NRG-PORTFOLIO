import HomePageClient from '@/components/home/HomePageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/bg',
  locale: 'bg_BG',
  title: 'Фирмени сайтове и софтуер по поръчка',
  description: 'Николай Горанов, уеб разработчик в София. Фирмени сайтове, онлайн магазини, уеб приложения, редизайн и подобрения по съществуващи сайтове.',
})

export default function Page() {
  return <HomePageClient locale="bg" />
}
