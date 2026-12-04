'use client'

import { translate, localizedPath, type SiteLocale } from '@/lib/site-locale'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ProjectGallery } from '@/components/ProjectGallery'
import { projects } from '@/data/projects'
import { projectsBg } from '@/data/projects-bg'

export default function ProjectsPageClient({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  return (
    <div className="min-h-screen">
      <section className="relative pt-28 pb-0 lg:pt-36 lg:pb-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

        <div className="container relative">
          <div className="glass-panel mx-auto mb-8 max-w-4xl p-8 text-center md:p-12 lg:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">{t("Selected")}<span className="block text-foreground">{t("Projects")}</span>
              </h1>

              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{t("Catalogues, brand sites, stores, and other builds — open any project for details.")}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-12 pt-0">
        <div className="container">
          <div className="glass-panel p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectGallery
                projects={locale === 'bg' ? projectsBg : projects}
                locale={locale}
                searchQuery=""
                selectedTags={[]}
                selectedYear={null}
                sortBy="newest"
                className="mx-auto max-w-7xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">{t("Interested in Working Together?")}</h2>
              <p className="mb-8 text-lg text-muted-foreground">{t("If you have a site or product in mind, use the contact form and tell me what you need.")}</p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="text-base">
                  <Link href={localizedPath("/contact", locale)}>{t("Get In Touch")}</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base">
                  <Link href={localizedPath("/", locale)}>{t("Back to Home")}</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
