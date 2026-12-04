import ProjectsPageClient from '@/components/projects/ProjectsPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Selected Projects',
  description:
    'Selected web development projects by Nikolay Goranov: catalogues, brand sites, stores, and other shipped builds. Open each project for details.',
  path: '/projects',
  image: '/og-image?page=projects',
})

export default function ProjectsPage() {
  return <ProjectsPageClient />
}
