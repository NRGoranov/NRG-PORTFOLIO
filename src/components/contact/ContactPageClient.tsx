'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, LifeBuoy } from 'lucide-react'
import { emails } from '@/lib/site'
import { Button } from '@/components/ui/button'
import LeadForm from '@/components/contact/LeadForm'

export default function ContactPageClient() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: emails.personal,
      href: `mailto:${emails.personal}`
    },
    {
      icon: Mail,
      label: 'General inquiries',
      value: emails.info,
      href: `mailto:${emails.info}`
    },
    {
      icon: LifeBuoy,
      label: 'Support',
      value: emails.support,
      href: `mailto:${emails.support}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+359 89 733 8635',
      href: 'tel:+359897338635'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Sofia, Bulgaria',
      href: '#'
    }
  ]

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/NRGoranov',
      color: 'hover:text-gray-900 dark:hover:text-gray-100'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nikolay-goranov-a5a0411a7',
      color: 'hover:text-blue-600'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/nrgoranov',
      color: 'hover:text-pink-600'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Contact heroes + form */}
      <section className="relative pb-20 pt-24 lg:pb-28 lg:pt-32">
        <div className="container">
          {/* Important Note — kept for later; commented out so the two heroes lead the page.
          <div className="mb-8 text-center">
            <div
              className="relative mx-auto inline-block max-w-3xl overflow-hidden border border-white/15 bg-background/35 p-6 shadow-2xl backdrop-blur-xl md:p-8"
              style={{
                borderRadius: '44% 4% 44% 4% / 50% 1% 60% 1%',
                transform: 'rotate(180deg)',
              }}
            >
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(120% 90% at 18% 10%, hsl(var(--foreground) / 0.08), transparent 52%), radial-gradient(90% 90% at 85% 85%, hsl(var(--foreground) / 0.04), transparent 58%)',
              }}
            />
            <div className="relative" style={{ transform: 'rotate(180deg)' }}>
              <p className="mb-2 inline-flex items-center gap-2 text-xl font-semibold tracking-tight">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand/30 bg-brand/15">
                  <Info className="h-4 w-4 text-brand" />
                </span>
                <span>Important Note</span>
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Answer a few quick questions and I&apos;ll get your details by email, and you get a copy too. You can also
                reach me directly using the email, phone, or social links on the right.
              </p>
            </div>
          </div>
          </div>
          */}

          <div className="glass-panel mx-auto max-w-6xl p-8 md:p-12">
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div>
                  <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                    Send a
                    <span className="mt-1 block text-foreground">
                      project request
                    </span>
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed md:text-xl">
                    Answer a few short questions about what you need, leave your contact details, and I&apos;ll reply promptly.
                  </p>
                </div>

                <LeadForm />
              </motion.div>

              <div
                className="h-px w-full bg-white/10 lg:h-full lg:w-px"
                aria-hidden="true"
              />

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                    Get In
                    <span className="mt-1 block text-foreground">
                      Touch
                    </span>
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed md:text-xl">
                    Prefer a direct line? Use email, phone, or social links below.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4 p-4 rounded-lg border border-white/10 bg-background/30 hover:bg-background/45 transition-colors backdrop-blur-sm"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/15">
                        <info.icon className="h-6 w-6 text-brand" />
                      </div>
                      <div>
                        <p className="font-medium">{info.label}</p>
                        <a
                          href={info.href}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {info.value}
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Follow Me</h3>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`h-12 w-12 rounded-lg border border-white/10 bg-background/30 flex items-center justify-center hover:bg-background/45 transition-colors backdrop-blur-sm ${social.color}`}
                      >
                        <social.icon className="h-6 w-6" />
                        <span className="sr-only">{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

              </motion.div>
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
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prefer email or LinkedIn?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Reach out directly if you already know what you need, or use the form above for a structured brief.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <a href={`mailto:${emails.personal}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Send Email
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <a href="https://www.linkedin.com/in/nikolay-goranov-a5a0411a7" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" />
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}