import ServicesPage from '@/components/services/ServicesPage'
import { pageMetadata } from '@/lib/seo'

const path = '/bg/uslugi'
const title = 'Изработка на фирмени сайтове и уеб приложения в София'
const description =
  'Николай Горанов изработва фирмени сайтове, онлайн магазини и уеб приложения. Вижте ориентировъчни цени, примери и какво да подготвите за оферта.'

export const metadata = pageMetadata({ title, description, path, locale: 'bg_BG' })

export default function Page() {
  return <ServicesPage locale="bg" />
}
