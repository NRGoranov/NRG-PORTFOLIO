import ProjectsPageClient from '@/components/projects/ProjectsPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  path: '/bg/proekti',
  locale: 'bg_BG',
  title: 'Проекти за уебсайтове, магазини и приложения',
  description: 'Разгледайте проекти на Николай Горанов за ресторанти, онлайн магазини, продуктови каталози и уеб платформи.',
})

export default function Page() {
  return <ProjectsPageClient locale="bg" />
}
