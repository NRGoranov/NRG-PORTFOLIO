import { ProjectPageView } from '@/components/projects/ProjectPageView'
import { projectsBg } from '@/data/projects-bg'
import { pageMetadata } from '@/lib/seo'

// Rendered per request so each response carries a fresh CSP nonce (see src/middleware.ts).
export const dynamic = 'force-dynamic'

interface Props {
  params: { slug: string }
}

export function generateMetadata({ params }: Props) {
  const project = projectsBg.find((p) => p.slug === params.slug)
  if (!project) return { title: 'Проектът не е намерен' }
  return pageMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/bg/proekti/${project.slug}`,
    image: project.coverImage,
    locale: 'bg_BG',
  })
}

export default function Page({ params }: Props) {
  return <ProjectPageView slug={params.slug} locale="bg" />
}
