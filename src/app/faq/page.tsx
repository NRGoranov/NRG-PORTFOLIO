import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/site/JsonLd'
import { FaqList, faqJsonLd } from '@/components/services/FaqList'
import { faqs } from '@/config/faq'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'FAQ',
  description:
    'Answers for business owners: what a website costs, fixing an existing site, Google visibility, timelines, technologies, NRG CRM and how to get started.',
  path: '/faq',
  image: '/og-image?page=faq',
})

export default function FaqPage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">FAQ</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl" style={{ lineHeight: 1.1 }}>
              Straight answers{' '}
              <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
                before we talk
              </span>
              .
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              What business owners usually ask before starting a website, a store or a fix.
            </p>
            <div className="mt-12">
              <FaqList items={faqs} />
            </div>
            <div className="glass-panel mt-12 flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold">Still have a question?</h2>
                <p className="mt-2 text-muted-foreground">Four quick taps and you get a copy of your answers by email.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Start a project <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/services">See services</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
