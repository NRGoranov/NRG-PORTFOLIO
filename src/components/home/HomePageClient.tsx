'use client'

import { translate, localizedPath, type SiteLocale } from '@/lib/site-locale'
import { MotionConfig, motion } from 'framer-motion'
import { formatPrice, services } from '@/config/services'
import { Sigil } from '@/components/site/Sigil'
import { Code, Zap, Github, Linkedin, Instagram, Mail, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { projects } from '@/data/projects'
import { projectsBg } from '@/data/projects-bg'

export default function HomePageClient({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  const featuredProjects = (locale === 'bg' ? projectsBg : projects).filter((project) => project.featured && project.slug !== 'tech-blog')

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative z-20 flex min-h-screen items-center justify-center overflow-x-clip overflow-y-visible">
        <div className="container relative z-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Personal Brand */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3"
                  >
                    <div className="mt-1 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.35)]">
                      <Sigil className="h-11 text-neutral-950" />
                      <span className="sr-only">NRG</span>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/85 via-white/40 to-transparent" />
                  </motion.div>

                  <h1 className="text-5xl lg:text-7xl font-bold tracking-tight relative z-50">
                    <span className="block">{t("Business websites")}</span>
                    <span className="block text-foreground">{t("and web apps")}</span>
                  </h1>

                  <div className="space-y-3">
                    <p className="text-2xl font-light text-foreground/90 lg:text-3xl">{t("NRG · Web studio in Sofia")}</p>
                    <ul className="max-w-lg list-disc space-y-1 pl-5 text-lg leading-relaxed text-foreground/95">
                      <li>{t("Professional websites customers can trust")}</li>
                      <li>{t("Custom software for your workflow")}</li>
                      <li>{t("Website redesigns, speed fixes, and contact form repairs")}</li>
                    </ul>
                  </div>
                </div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button asChild size="lg" className="text-base">
                    <Link href={localizedPath("/projects", locale)}>{t("View My Work")}</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-base">
                    <Link href={localizedPath("/contact", locale)}>
                      <Mail className="mr-2 h-4 w-4" />{t("Get In Touch")}</Link>
                  </Button>
                </motion.div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4"
                >
                  <span className="text-sm text-muted-foreground">{t("Follow me:")}</span>
                  <div className="flex gap-3">
                    <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                      <Link href="https://github.com/NRGoranov" target="_blank" aria-label="GitHub">
                        <Github className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                      <Link href="https://www.linkedin.com/in/nikolay-goranov-a5a0411a7" target="_blank" aria-label="LinkedIn">
                        <Linkedin className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                      <Link href="https://www.instagram.com/nrgoranov" target="_blank" aria-label="Instagram">
                        <Instagram className="h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Visual Element */}
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24 }}
                className="relative"
              >
                <div className="relative isolate">
                  {/* Main visual under the float badges */}
                  <div className="relative z-0 bg-gradient-to-br from-card to-card/50 rounded-3xl border p-8 shadow-2xl">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full bg-red-500" />
                        <div className="h-3 w-3 rounded-full bg-yellow-500" />
                        <div className="h-3 w-3 rounded-full bg-green-500" />
                      </div>

                      <div className="space-y-3">
                        <div className="h-4 w-3/4 rounded bg-secondary" />
                        <div className="h-4 w-1/2 rounded bg-muted" />
                        <div className="h-4 w-5/6 rounded bg-secondary" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="h-3 w-full rounded bg-secondary" />
                          <div className="h-3 w-2/3 rounded bg-muted/50" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 w-full rounded bg-secondary" />
                          <div className="h-3 w-3/4 rounded bg-muted/30" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* After the card in DOM + higher z-index so they paint on top */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -right-4 -top-4 z-20 rounded-2xl border bg-card p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Code className="h-5 w-5 text-primary" />
                      <span className="font-semibold">{t("Full-Stack")}</span>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-4 -left-4 z-30 rounded-2xl border bg-card p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      <span className="font-semibold">{t("Fast & Modern")}</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("Featured Work")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("A showcase of my most impactful projects and innovative solutions")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl border bg-card/50 backdrop-blur-sm transition-[box-shadow,transform] duration-200 ease-out hover:shadow-2xl hover:shadow-foreground/5 h-full">
                  <Link href={localizedPath(`/projects/${project.slug}`, locale)}>
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image
                        src={project.coverImage}
                        alt={locale === 'bg' ? `Изображение за ${project.title}` : `Cover for ${project.title}`}
                        fill
                        className="object-cover transition-transform duration-200 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4">
                        <Button asChild size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          {/* Decoration only: the whole card is already the link. */}
                          <span aria-hidden="true">
                            <ExternalLink className="h-4 w-4" />
                          </span>
                        </Button>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-semibold text-lg mb-2">
                          {project.title}
                        </h3>
                        <p className="text-white/90 text-sm line-clamp-2 mb-3">
                          {project.shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-white/20 text-white text-xs rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button asChild size="lg">
              <Link href={localizedPath("/projects", locale)}>{t("View All Projects")}</Link>
            </Button>
          </motion.div>
          </div>
        </div>
      </section>

      {/* Services teaser */}
      <section className="py-20" aria-labelledby="home-services">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">{t("Services")}</p>
                <h2 id="home-services" className="mt-3 text-3xl font-bold md:text-4xl">{t("What I build, what I fix")}</h2>
                <p className="mt-3 text-muted-foreground">{t("See starting prices for business websites, online stores, custom software and redesigns. If your website or web app already works, I can review what needs fixing and what can stay.")}</p>
              </div>
              <Button asChild size="lg">
                <Link href={localizedPath("/services", locale)}>{t("Services & pricing")}</Link>
              </Button>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={localizedPath(`/services#${s.id}`, locale)}
                    className="flex h-full flex-col rounded-2xl border border-white/10 bg-background/40 p-6 transition-colors hover:border-foreground/30"
                  >
                    <h3 className="text-lg font-semibold">{t(s.name)}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t(s.summary)}</p>
                    <p className="mt-4 text-sm font-medium text-foreground">
                      {formatPrice(s.price, locale)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
              <Link href={localizedPath("/services#fixes-heading", locale)} className="underline underline-offset-4">{t("Fix an existing website")}</Link>
              <Link href={localizedPath("/services#maintenance", locale)} className="underline underline-offset-4">{t("Website maintenance plans")}</Link>
              <Link href={localizedPath("/faq", locale)} className="underline underline-offset-4">{t("Website pricing and redesign questions")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("Have a project in mind?")}</h2>
            <p className="text-lg text-muted-foreground mb-8">{t("If you have a site or product to build, tell me what you need and we can plan the work.")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href={localizedPath("/contact", locale)}>{t("Send a project request")}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href={localizedPath("/about", locale)}>{t("Learn More About Me")}</Link>
              </Button>
            </div>
          </motion.div>
          </div>
        </div>
      </section>
    </div>
    </MotionConfig>
  )
}