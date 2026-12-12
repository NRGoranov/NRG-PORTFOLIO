import AboutPageClient from '@/components/about/AboutPageClient'
import { JsonLd } from '@/components/site/JsonLd'
import { personSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/bg/za-men',
  locale: 'bg_BG',
  title: 'Николай Горанов — уеб разработчик в София',
  description: 'Как Николай Горанов работи по фирмени сайтове, онлайн магазини, редизайн и уеб приложения по поръчка.',
})

export default function Page() {
  return (
    <>
      <JsonLd data={personSchema} />
      <AboutPageClient locale="bg" />
    </>
  )
}
