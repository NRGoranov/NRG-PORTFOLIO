import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { JsonLd } from '@/components/site/JsonLd'
import { ProjectShowcase } from '@/components/projects/ProjectShowcase'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { projects } from '@/data/projects'
import { projectsBg } from '@/data/projects-bg'
import { kindLabels, showcases } from '@/data/showcase'
import { localizeShowcase } from '@/data/showcase-bg'
import { SITE_URL } from '@/lib/site'
import { localizedPath, siteText, type SiteLocale } from '@/lib/site-locale'

export function ProjectPageView({ slug, locale = 'en' }: { slug: string; locale?: SiteLocale }) {
  const list = locale === 'bg' ? projectsBg : projects
  const project = list.find((p) => p.slug === slug)

  if (!project || !showcases[slug]) {
    notFound()
  }

  const showcase = locale === 'bg' ? localizeShowcase(slug, showcases[slug]) : showcases[slug]
  const t = (en: string, bg: string) => siteText(locale, en, bg)
  const href = (path: string) => localizedPath(path, locale)

  const currentIndex = list.findIndex(p => p.slug === project.slug)
  const prevProject = currentIndex > 0 ? list[currentIndex - 1] : null
  const nextProject = currentIndex < list.length - 1 ? list[currentIndex + 1] : null
  const accent = project.highlightColor ?? '#f59e0b'

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row">
      {project.liveUrl && (
        <Button asChild size="lg">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            {project.shipped ? t('Visit the live site', 'Отворете сайта') : t('Try the live demo', 'Изпробвайте демото')}
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{t(' (opens in a new tab)', ' (отваря се в нов раздел)')}</span>
          </a>
        </Button>
      )}
      <Button asChild size="lg" variant={project.liveUrl ? 'outline' : 'default'}>
        <Link href={href('/contact')}>{t('Discuss a project like this', 'Запитване за подобен проект')}</Link>
      </Button>
    </div>
  )

  return (
    <div className="py-20">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t('Home', 'Начало'), item: locale === 'bg' ? `${SITE_URL}/bg` : SITE_URL },
            { '@type': 'ListItem', position: 2, name: t('Projects', 'Проекти'), item: `${SITE_URL}${href('/projects')}` },
            { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_URL}${href(`/projects/${project.slug}`)}` },
          ],
        }}
      />
      <article className="container max-w-6xl space-y-10">
        <header className="glass-panel relative overflow-hidden p-6 md:p-10">
          <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: accent }} aria-hidden="true" />
          <Button asChild variant="ghost" size="sm" className="-ml-3 mb-6">
            <Link href={href('/projects')}>
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              {t('All projects', 'Всички проекти')}
            </Link>
          </Button>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
            <Badge variant="outline" style={{ borderColor: accent }}>{kindLabels[showcase.kind][locale]}</Badge>
            <span className="text-muted-foreground">{project.year}</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed text-foreground/90 md:text-2xl">{showcase.headline}</p>
          <div className="mt-8">{actions}</div>
        </header>

        <div className="glass-panel p-4 md:p-8">
          <ProjectShowcase key={project.slug} locale={locale} slug={project.slug} title={project.title} screens={showcase.screens} />
          {showcase.note && <p className="mt-4 text-center text-sm text-muted-foreground">{showcase.note}</p>}
        </div>

        <section aria-labelledby="highlights">
          <h2 id="highlights" className="sr-only">{t('Highlights', 'Акценти')}</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {showcase.highlights.map(([name, text]) => (
              <li key={name} className="glass-panel p-6">
                <span className="mb-4 block h-1 w-10 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about" className="glass-panel grid gap-8 p-6 md:grid-cols-3 md:p-10">
          <div className="md:col-span-2">
            <h2 id="about" className="mb-4 text-2xl font-bold">{t('About this project', 'За проекта')}</h2>
            <div className="space-y-4 text-muted-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
              <ReactMarkdown components={{ a: ({ node: _node, href: to = '', ...props }) => <Link href={to} {...props} /> }}>{project.longDescription}</ReactMarkdown>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-lg font-semibold">{t('Built with', 'Технологии')}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech}><Badge variant="outline">{tech}</Badge></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="glass-panel p-8 text-center md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">{t('Need something built to this standard?', 'Искате проект с такова качество?')}</h2>
          <p className="mx-auto mt-3 mb-6 max-w-xl text-muted-foreground">{t('Tell us what your customers should be able to do, and we will scope it with you.', 'Разкажете какво трябва да могат да правят клиентите ви и заедно ще определим обхвата.')}</p>
          <div className="flex justify-center">{actions}</div>
        </section>

        <nav aria-label={t('More projects', 'Още проекти')} className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          {prevProject ? (
            <Button asChild variant="outline">
              <Link href={href(`/projects/${prevProject.slug}`)}>
                <ArrowLeft className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{prevProject.title}</span>
              </Link>
            </Button>
          ) : <span />}
          {nextProject && (
            <Button asChild variant="outline">
              <Link href={href(`/projects/${nextProject.slug}`)}>
                <span className="truncate">{nextProject.title}</span>
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
          )}
        </nav>
      </article>
    </div>
  )
}
