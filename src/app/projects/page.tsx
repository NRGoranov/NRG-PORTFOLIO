import ProjectsPageClient from '@/components/projects/ProjectsPageClient'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Web development projects by Nikolay Goranov: catalogues, restaurant sites, brand sites, and other builds. Search and open each project for details.',
  path: '/projects',
  image: '/og-image?page=projects',
})

export default function ProjectsPage() {
  return <ProjectsPageClient />
}
