import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Star, Users, Zap, Calendar } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { projects } from '@/data/projects'
import { projectLiveCtaLabel } from '@/types/project'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/site/JsonLd'
import { SITE_URL } from '@/lib/site'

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
    title: 'Matcha Shop Sofia E-commerce Case Study',
    description: 'A Sofia e-commerce development case study covering a subscription storefront, mobile shopping and product content management.',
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
  const project = projects.find((p) => p.slug === params.slug)
  
  if (!project) {
    notFound()
  }

  const currentIndex = projects.findIndex(p => p.slug === project.slug)
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <div className="py-20">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
            { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_URL}/projects/${project.slug}` },
          ],
        }}
      />
      <div className="container max-w-4xl glass-panel p-6 md:p-10">
        {/* Back Button */}
        <div className="mb-8">
          <Button asChild variant="ghost" size="sm">
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Link>
          </Button>
        </div>

        {/* Hero Section */}
        <div className="mb-12">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8">
            <Image
              src={project.coverImage}
              alt={`Cover for ${project.title}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
            />
            {project.featured && (
              <div className="absolute top-4 left-4">
                <Badge className="border-transparent bg-brand text-brand-foreground hover:bg-brand/90">
                  Featured
                </Badge>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-foreground/90">
                <Calendar className="h-4 w-4" />
                {project.year}
              </div>
              {project.role && (
                <Badge variant="outline">{project.role}</Badge>
              )}
              {project.metrics?.lighthousePerf && (
                <div className="flex items-center gap-1 text-sm text-foreground/90">
                  <Zap className="h-4 w-4" />
                  Lighthouse: {project.metrics.lighthousePerf}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            {project.liveUrl ? (
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {projectLiveCtaLabel(project)}
                  </Link>
                </Button>
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            {project.longDescription && (
              <Card className="border-white/10 bg-background/30 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle>About This Project</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-foreground prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:text-muted-foreground prose-strong:text-foreground prose-ul:list-disc prose-ol:list-decimal prose-li:my-2">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ h1: ({ node: _node, ...props }) => <h2 {...props} className="text-3xl" /> }}>
                      {project.longDescription}
                    </ReactMarkdown>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <Card className="border-white/10 bg-background/30 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle>Project Gallery</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.gallery.map((image, index) => (
                      <div key={index} className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src={image}
                          alt={`${project.title} screenshot ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="min-w-0 space-y-6">
            {/* Tech Stack */}
            <Card className="border-white/10 bg-background/30 backdrop-blur-xl">
              <CardHeader>
                <CardTitle>Tech Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Metrics */}
            {project.metrics && (
              <Card className="border-white/10 bg-background/30 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle>Project Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {project.metrics.users && (
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-foreground/90 drop-shadow-[0_0_8px_rgba(226,232,240,0.2)]" />
                      <span className="text-sm text-foreground/90">{project.metrics.users} users</span>
                    </div>
                  )}
                  {project.metrics.stars && (
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-foreground/90 drop-shadow-[0_0_8px_rgba(226,232,240,0.2)]" />
                      <span className="text-sm text-foreground/90">{project.metrics.stars} GitHub stars</span>
                    </div>
                  )}
                  {project.metrics.lighthousePerf && (
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-foreground/90 drop-shadow-[0_0_8px_rgba(226,232,240,0.2)]" />
                      <span className="text-sm text-foreground/90">{project.metrics.lighthousePerf} Lighthouse score</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Navigation */}
            <Card className="border-white/10 bg-background/30 backdrop-blur-xl">
              <CardHeader>
                <CardTitle>More Projects</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {prevProject && (
                  <div className="min-w-0">
                    <p className="mb-2 text-sm text-muted-foreground">Previous</p>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full min-w-0 justify-start overflow-hidden"
                    >
                      <Link href={`/projects/${prevProject.slug}`} title={prevProject.title}>
                        <span className="min-w-0 flex-1 truncate text-left">
                          {prevProject.title}
                        </span>
                      </Link>
                    </Button>
                  </div>
                )}
                {nextProject && (
                  <div className="min-w-0">
                    <p className="mb-2 text-sm text-muted-foreground">Next</p>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full min-w-0 justify-start overflow-hidden"
                    >
                      <Link href={`/projects/${nextProject.slug}`} title={nextProject.title}>
                        <span className="min-w-0 flex-1 truncate text-left">
                          {nextProject.title}
                        </span>
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}



