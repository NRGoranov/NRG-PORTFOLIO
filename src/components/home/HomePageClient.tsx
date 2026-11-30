'use client'

import { MotionConfig, motion } from 'framer-motion'
import { formatPrice, services } from '@/config/services'
import { Sigil } from '@/components/site/Sigil'
import { ArrowRight, Sparkles, Code, Zap, Award, Users, Github, Linkedin, Instagram, Mail, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { projects } from '@/data/projects'

export default function HomePageClient() {
  const featuredProjects = projects.filter((project) => project.featured)
  const totalProjects = projects.length

  const stats = [
    { label: 'Hackathons Completed', value: '4' },
    { label: 'Projects Shipped', value: `${totalProjects}` },
    { label: 'Years Learning', value: '5' },
    { label: 'Technologies', value: '5+' },
  ]

  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      description: 'Modern UI/UX development'
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
      description: 'Server-side development'
    },
    {
      category: 'Tools & Deployment',
      skills: ['Git', 'Vercel', 'Docker', 'AWS', 'Figma'],
      description: 'Development workflow'
    },
    {
      category: 'Languages',
      skills: ['JavaScript', 'TypeScript', 'Python', 'Go', 'C#', 'SQL', 'HTML & CSS'],
      description: 'Programming languages'
    }
  ]

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Personal Brand */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3"
                  >
                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center">
                      <Sigil className="h-9 text-primary-foreground" />
                      <span className="sr-only">NRG</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-primary/50 to-transparent flex-1" />
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl lg:text-7xl font-bold tracking-tight relative z-50"
                  >
                    <span className="block">Nikolay</span>
                    <span className="block bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                      Goranov
                    </span>
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                  >
                  <h2 className="text-2xl lg:text-3xl text-foreground/90 font-light drop-shadow-[0_0_10px_rgba(59,130,246,0.18)]">
                    Full-Stack Developer
                  </h2>
                    <p className="text-lg text-foreground/95 leading-relaxed max-w-lg drop-shadow-[0_0_12px_rgba(226,232,240,0.18)]">
                      Building digital products with modern web technologies. Through 4 hackathons
                      and {totalProjects} shipped builds (all showcased on the Projects page), I turn complex ideas
                      into clear, maintainable solutions.
                    </p>
                  </motion.div>
                </div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button asChild size="lg" className="text-base group">
                    <Link href="/projects">
                      View My Work
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-base">
                    <Link href="/contact">
                      <Mail className="mr-2 h-4 w-4" />
                      Get In Touch
                    </Link>
                  </Button>
                </motion.div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4"
                >
                  <span className="text-sm text-muted-foreground">Follow me:</span>
                  <div className="flex gap-3">
                    <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                      <Link href="https://github.com/NRGoranov" target="_blank">
                        <Github className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                      <Link href="https://www.linkedin.com/in/nikolay-goranov-a5a0411a7" target="_blank">
                        <Linkedin className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="icon" className="h-11 w-11">
                      <Link href="https://www.instagram.com/nrgoranov" target="_blank">
                        <Instagram className="h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Column - Visual Element */}
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24 }}
                className="relative"
              >
                <div className="relative">
                  {/* Floating cards */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-4 -right-4 bg-card border rounded-2xl p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Code className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Full-Stack</span>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-4 -left-4 bg-card border rounded-2xl p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      <span className="font-semibold">Fast & Modern</span>
                    </div>
                  </motion.div>

                  {/* Main visual */}
                  <div className="relative bg-gradient-to-br from-card to-card/50 rounded-3xl p-8 border shadow-2xl">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 bg-red-500 rounded-full" />
                        <div className="h-3 w-3 bg-yellow-500 rounded-full" />
                        <div className="h-3 w-3 bg-green-500 rounded-full" />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="h-4 bg-primary/20 rounded w-3/4" />
                        <div className="h-4 bg-muted rounded w-1/2" />
                        <div className="h-4 bg-primary/10 rounded w-5/6" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="h-3 bg-primary/30 rounded w-full" />
                          <div className="h-3 bg-muted/50 rounded w-2/3" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 bg-primary/20 rounded w-full" />
                          <div className="h-3 bg-muted/30 rounded w-3/4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-3xl border border-white/10 bg-background/35 p-8 shadow-2xl backdrop-blur-xl md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-foreground drop-shadow-[0_0_16px_rgba(226,232,240,0.36)] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground/95 drop-shadow-[0_0_10px_rgba(226,232,240,0.24)]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-3xl border border-white/10 bg-background/30 p-8 shadow-2xl backdrop-blur-xl md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Technical Skills
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Technologies and tools I work with to build modern web applications
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                viewport={{ once: true }}
                className="bg-card/50 backdrop-blur-sm border rounded-2xl p-6 hover:bg-card/70 transition-colors"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{category.category}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-3xl border border-white/10 bg-background/35 p-8 shadow-2xl backdrop-blur-xl md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my most impactful projects and innovative solutions
            </p>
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
                <div className="relative overflow-hidden rounded-2xl border bg-card/50 backdrop-blur-sm transition-[box-shadow,transform] duration-200 ease-out hover:shadow-2xl hover:shadow-primary/10 h-full">
                  <Link href={`/projects/${project.slug}`}>
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image
                        src={project.coverImage}
                        alt={`Cover for ${project.title}`}
                        fill
                        className="object-cover transition-transform duration-200 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4">
                        <Button size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink className="h-4 w-4" />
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
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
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
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Services</p>
                <h2 id="home-services" className="mt-3 text-3xl font-bold md:text-4xl">What I build, what I fix</h2>
                <p className="mt-3 text-muted-foreground">
                  Websites, online stores, web apps and redesigns, plus fixes for slow pages, broken forms and poor Google visibility.
                </p>
              </div>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">
                  Services &amp; pricing
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="flex h-full flex-col rounded-2xl border border-white/10 bg-background/40 p-6 transition-colors hover:border-primary/50"
                  >
                    <h3 className="text-lg font-semibold">{s.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                    <p className="mt-4 text-sm font-medium text-primary">
                      {formatPrice(s.priceFrom, s.unit) ?? 'From €— · price pending'}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-3xl border border-white/10 bg-background/30 p-8 shadow-2xl backdrop-blur-xl md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              If you have a site or product to build, tell me what you need and we can plan the work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/about">
                  Learn More About Me
                </Link>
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