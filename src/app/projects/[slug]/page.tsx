import { ProjectPageView } from '@/components/projects/ProjectPageView'
import { projects } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'

// Rendered per request so each response carries a fresh CSP nonce (see src/middleware.ts).
export const dynamic = 'force-dynamic'

interface ProjectPageProps {
  params: {
    slug: string
  }
}

const caseStudyMetadata: Record<string, { title: string; description: string }> = {
  'event-hub': {
    title: 'Event Management Software Case Study',
    description: 'See how the Event Management Hub handles ticket sales, scheduling, QR check-in and attendee reporting in one web app.',
  },
  'matcha-shop-sofia': {
    title: 'Matcha Website Design Demo',
    description: 'A fictional canned-matcha brand page by NRG: a single-page design demo with product storytelling and a phone layout.',
  },
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug)
  
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  const search = caseStudyMetadata[project.slug]
  return pageMetadata({
    title: search?.title ?? project.title,
    description: search?.description ?? project.shortDescription,
    path: `/projects/${project.slug}`,
    image: project.coverImage,
  })
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return <ProjectPageView slug={params.slug} />
}
