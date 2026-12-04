import FaqPage from '@/components/services/FaqPage'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/bg/vaprosi',
  locale: 'bg_BG',
  title: 'Въпроси за цени, срокове и редизайн на сайт',
  description: 'Отговори на въпроси за изработка на фирмен сайт, поддръжка, видимост в Google и обновяване на уеб приложения.',
})

export default function Page() {
  return <FaqPage locale="bg" />
}
