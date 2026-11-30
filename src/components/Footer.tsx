import Link from 'next/link'
import { Sigil } from '@/components/site/Sigil'
import { Github, Linkedin, Instagram, Mail, Twitter } from 'lucide-react'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/NRGoranov', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nikolay-goranov-a5a0411a7', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/nrgoranov', icon: Instagram },
  { name: 'Email', href: 'mailto:nrgoranov@nrgtrw.com', icon: Mail },
]

const footerLinks = [
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services & pricing', href: '/services' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy', href: '/privacy' },
  { name: 'Legal notice', href: '/legal' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/40 backdrop-blur-xl">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex min-h-11 items-center space-x-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Sigil className="h-12 text-foreground" />
              <span className="font-display text-xl font-bold tracking-[0.28em]">NRG</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              Building modern web experiences with Next.js, TypeScript, and cutting-edge technologies.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} NRG Portfolio. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}



