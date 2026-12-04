'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localizedPath, localeForPath, siteText } from '@/lib/site-locale'
import { LogoStacked } from '@/components/site/Sigil'
import { Github, Linkedin, Instagram, Mail } from 'lucide-react'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/NRGoranov', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nikolay-goranov-a5a0411a7', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/nrgoranov', icon: Instagram },
  { name: 'Email', href: 'mailto:nrgoranov@nrgtrw.com', icon: Mail },
]

const footerLinks = [
  { name: 'About', bg: 'За мен', href: '/about' },
  { name: 'Projects', bg: 'Проекти', href: '/projects' },
  { name: 'Services & pricing', bg: 'Услуги и цени', href: '/services' },
  { name: 'FAQ', bg: 'Въпроси', href: '/faq' },
  { name: 'Contact', bg: 'Контакт', href: '/contact' },
  { name: 'Privacy', bg: 'Поверителност', href: '/privacy' },
  { name: 'Legal notice', bg: 'Правна информация', href: '/legal' },
]

export function Footer() {
  const locale = localeForPath(usePathname())
  const t = (en: string, bg: string) => siteText(locale, en, bg)
  return (
    <footer className="border-t border-white/10 bg-background/40 backdrop-blur-xl">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={localizedPath('/', locale)} className="inline-flex min-h-11 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <LogoStacked className="h-32 text-foreground" />
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              {t('Websites, stores, and web apps built with Next.js, TypeScript, and related tools.', 'Уебсайтове, онлайн магазини и уеб приложения с Next.js и TypeScript.')}
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">{t('Quick Links', 'Бързи връзки')}</h3>
            <ul className="grid grid-cols-2 gap-x-3">
              {footerLinks.map((link) => (
                <li key={t(link.name, link.bg)}>
                  <Link
                    href={localizedPath(link.href, locale)}
                    hrefLang={locale === 'bg' && localizedPath(link.href, locale) === link.href ? 'en' : undefined}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t(link.name, link.bg)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">{t('Connect', 'Социални мрежи')}</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground" suppressHydrationWarning>
              © {new Date().getFullYear()} {t('NRG Portfolio. All rights reserved.', 'NRG Portfolio. Всички права запазени.')}
            </p>
            <p className="text-sm text-muted-foreground">
              {t('Built with Next.js, TypeScript, and Tailwind CSS', 'Изградено с Next.js, TypeScript и Tailwind CSS')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}



