'use client'

import { translate, type SiteLocale } from '@/lib/site-locale'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ExternalLink, Star, Users, Zap } from 'lucide-react'
import { Project, projectLiveCtaLabel } from '@/types/project'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

interface ProjectCardProps {
  project: Project
  locale?: SiteLocale
  index: number
}

export function ProjectCard({ project, locale = 'en' }: ProjectCardProps) {
  const t = (text: string) => translate(locale, text)
  const [imageLoaded, setImageLoaded] = useState(false)
  const router = useRouter()

  const handleCardOpen = () => {
    router.push(`/projects/${project.slug}`)
  }

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement
    if (target.closest('a, button')) return
    handleCardOpen()
  }

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    const target = event.target as HTMLElement
    if (target.closest('a, button')) return
    event.preventDefault()
    handleCardOpen()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group h-full"
    >
      <Card
        role="link"
        tabIndex={0}
        aria-label={locale === 'bg' ? `Отворете проекта ${project.title}` : `Open ${project.title} project details`}
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
        className="flex h-full cursor-pointer flex-col overflow-hidden border-0 bg-card/50 backdrop-blur-sm transition-[box-shadow,transform] duration-200 ease-out hover:shadow-xl hover:shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-muted" />
          )}
          <Image
            src={project.coverImage}
            alt={locale === 'bg' ? `Изображение за ${project.title}` : `Cover for ${project.title}`}
            fill
            className={`object-cover transition-transform duration-200 ease-out group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {project.featured && (
            <div className="absolute left-3 top-3">
              <Badge className="border-transparent bg-brand text-brand-foreground hover:bg-brand/90">{t("Featured")}</Badge>
            </div>
          )}
          {project.metrics?.lighthousePerf && (
            <div className="absolute right-3 top-3">
              <Badge variant="outline" className="bg-background/90">
                <Zap className="mr-1 h-3 w-3" />
                {project.metrics.lighthousePerf}
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="flex flex-1 flex-col p-6">
          <div className="flex min-h-[1.75rem] items-start justify-between gap-3">
            <h3 className="line-clamp-1 text-xl font-semibold leading-tight transition-colors group-hover:text-foreground">
              {project.title}
            </h3>
            <span className="shrink-0 font-mono text-sm text-foreground/90">
              {project.year}
            </span>
          </div>

          <p className="mt-3 min-h-[2.5rem] text-sm text-foreground/90 line-clamp-2">
            {project.shortDescription}
          </p>

          <div
            className="project-card-tags mt-3 flex gap-1.5 overflow-x-auto overscroll-x-contain"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="shrink-0 whitespace-nowrap bg-secondary/50 text-xs transition-colors hover:bg-secondary/70"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-3 flex min-h-[1rem] items-center gap-4 text-xs text-foreground/90">
            {project.metrics?.users ? (
              <div className="flex items-center gap-1 drop-shadow-[0_0_8px_rgba(226,232,240,0.2)]">
                <Users className="h-3 w-3" />
                {project.metrics.users}
              </div>
            ) : null}
            {project.metrics?.stars ? (
              <div className="flex items-center gap-1 drop-shadow-[0_0_8px_rgba(226,232,240,0.2)]">
                <Star className="h-3 w-3" />
                {project.metrics.stars}
              </div>
            ) : null}
          </div>
        </CardContent>

        <CardFooter className="mt-auto p-6 pt-0">
          <div className="flex w-full gap-2">
            {project.liveUrl ? (
              <Button asChild variant="default" size="sm" className="w-full">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  {locale === 'bg' ? t('Open project') : projectLiveCtaLabel(project)}
                </Link>
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link href={`/projects/${project.slug}`}>View Details</Link>
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}















