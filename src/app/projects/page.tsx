import ProjectsPageClient from '@/components/projects/ProjectsPageClient'
import { JsonLd } from '@/components/site/JsonLd'
import { projectsCollectionSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Website and Web App Projects by Nikolay Goranov',
  description:
    'Selected web development projects by Nikolay Goranov: catalogues, brand sites, stores, and other shipped builds. Open each project for details.',
  path: '/projects',
  image: '/og-image?page=projects',
})

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectsCollectionSchema('en')} />
      <ProjectsPageClient />
    </>
  )
}
