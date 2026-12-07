'use client'

import { translate, localizedPath, type SiteLocale } from '@/lib/site-locale'
import { motion } from 'framer-motion'
import { Sigil } from '@/components/site/Sigil'
import { Code, Zap, Award, Users, Github, Linkedin, Instagram, Mail, Download } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function AboutPageClient({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  const experience = [
    {
      year: '2024',
      title: 'Full-Stack Developer',
      company: 'Freelance & Personal Projects',
      description: 'Building modern web applications and learning through personal projects and client work.',
      technologies: ['Next.js', 'TypeScript', 'React', 'Node.js']
    },
    {
      year: '2022-2023',
      title: 'Web Developer',
      company: 'Freelance',
      description: 'Developing responsive websites and web applications for various clients and personal projects.',
      technologies: ['React', 'JavaScript', 'CSS3', 'MongoDB']
    },
    {
      year: '2019-2021',
      title: 'Frontend Developer',
      company: 'Learning & Self-Development',
      description: 'Learning modern web technologies and building projects to master the craft of web development.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git']
    }
  ]

  const values = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code that stands the test of time.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing for speed, efficiency, and a clear user experience.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with teams to deliver solutions that exceed expectations.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Striving for the highest quality in every project and continuous learning.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container relative">
          <div className="glass-panel max-w-4xl mx-auto p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-10 relative z-10"
            >
              <div className="flex justify-center relative z-0">
                <div className="h-32 w-32 rounded-full bg-secondary flex items-center justify-center relative z-0">
                  <Sigil className="h-24 text-foreground" />
                  <span className="sr-only">NRG</span>
                </div>
              </div>

              <div className="space-y-4 relative z-20">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight relative z-30" style={{ lineHeight: "1.1" }}>{t("About")}<br/>
                  <span
                    className="block text-foreground relative z-30"
                    style={{ position: "relative", zIndex: 30, lineHeight: "1.1", paddingBottom: "0.1em", display: "inline-block" }}
                  >{t("Nikolay Goranov")}</span>
                </h1>
                <div className="relative">
                  {/* Spacer to prevent overlap */}
                  <div
                    className="hidden md:block"
                    style={{ height: "0.2em" }}
                  />
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed relative z-10 mt-[-0.2em]">{t("A full-stack developer with 5 years of experience building web products. I specialize in modern web technologies and turn complex problems into clear, maintainable solutions.")}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-base">
                  <Link href={localizedPath("/contact", locale)}>
                    <Mail className="mr-2 h-4 w-4" />{t("Let's Connect")}</Link>
                </Button>
                <Button asChild size="lg" className="text-base">
                  <Link href={localizedPath("/projects", locale)}>{t("View My Work")}</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container">
          <div className="glass-panel max-w-4xl mx-auto p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{t("My Story")}</h2>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>{t("My journey in web development began with a simple curiosity about how websites work. What started as a hobby quickly became a passion that has driven my learning and growth for 5 years.")}</p>
                
                <p>{t("I specialize in modern, scalable web applications with Next.js, TypeScript, and React. The work focuses on clear requirements, maintainable code, and a result that holds up in use.")}</p>
                
                <p>{t("Throughout my journey, I've had the privilege of working on diverse projects and helping friends with their own challenges. Each project has taught me something new and reinforced my belief that great software is built through continuous learning, attention to detail, and genuine passion for the craft.")}</p>
                
                <p>{t("When I'm not coding, you'll find me pursuing my passion for fitness, attending competitions, and expanding my network through my expertise in physical training. I love helping friends with their own projects and problems, whether they're technical or personal. I believe in the power of technology to solve real-world problems and make a positive impact, both online and off.")}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("Professional Experience")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("A journey of growth, learning, and shipping work that holds up")}</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {experience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center shadow-[0_0_10px_rgba(226,232,240,0.14)]">
                        <span className="text-foreground/95 font-bold tracking-tight drop-shadow-[0_0_8px_rgba(226,232,240,0.25)]">{job.year}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <h3 className="text-xl font-semibold">{t(job.title)}</h3>
                        <span className="text-sm text-foreground/90">{job.year}</span>
                      </div>
                      <p className="text-foreground font-medium">{t(job.company)}</p>
                      <p className="text-muted-foreground">{t(job.description)}</p>
                      
                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {index < experience.length - 1 && (
                    <div className="absolute left-6 top-12 w-px h-8 bg-border" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("What I Value")}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("The principles that guide my work and approach to development")}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-4"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/15">
                  <value.icon className="h-8 w-8 text-brand" />
                </div>
                <h3 className="text-xl font-semibold">{t(value.title)}</h3>
                <p className="text-muted-foreground">{t(value.description)}</p>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="py-20" aria-labelledby="nrg-heading">
        <div className="container">
          <div className="glass-panel p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 id="nrg-heading" className="text-3xl md:text-4xl font-bold mb-6">{t("Building the future of restaurant technology")}</h2>
              <p className="text-lg text-muted-foreground mb-4">{t("As the founder of NRG, I lead its product development and strategic direction, building an intelligent ecosystem designed to help restaurants grow, strengthen customer relationships and simplify daily operations.")}</p>
              <p className="text-lg text-muted-foreground mb-8">{t("NRG brings together customer management, digital loyalty, marketing automation, artificial intelligence, reservations and restaurant operations within a connected platform.")}</p>
              <Button asChild size="lg" className="text-base">
                <a href="https://app.nrgtrw.com">{t("Explore the NRG platform")}</a>
              </Button>
            </motion.div>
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
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("Let's Work Together")}</h2>
            <p className="text-lg text-muted-foreground mb-8">{t("I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your ideas to life.")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href={localizedPath("/contact", locale)}>
                  <Mail className="mr-2 h-4 w-4" />{t("Get In Touch")}</Link>
              </Button>
              <Button asChild size="lg" className="text-base">
                <Link href={localizedPath("/projects", locale)}>{t("View My Work")}</Link>
              </Button>
            </div>
          </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
