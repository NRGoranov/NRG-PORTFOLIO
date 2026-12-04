import { localizedPath, translate, type SiteLocale } from '@/lib/site-locale'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { JsonLd } from '@/components/site/JsonLd'
import { FaqList, faqJsonLd } from '@/components/services/FaqList'
import { faqs } from '@/config/faq'
import { faqsBg } from '@/config/faq-bg'



export default function FaqPage({ locale = 'en' }: { locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text)
  const items = locale === 'bg' ? faqsBg : faqs
  return (
    <div className="min-h-screen">
      <JsonLd data={faqJsonLd(items)} />
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">{t("FAQ")}</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl" style={{ lineHeight: 1.1 }}>{t("Website pricing, redesign and software questions")}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t("What business owners usually ask before starting a website, a store or a fix.")}</p>
            <div className="mt-12">
              <FaqList items={items} />
            </div>
            <div className="glass-panel mt-12 flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold">{t("Still have a question?")}</h2>
                <p className="mt-2 text-muted-foreground">{t("Send a short contact form with your request details and I'll get back to you promptly.")}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={localizedPath("/contact", locale)}>{t("Send a project request")}</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={localizedPath("/services", locale)}>{t("See services")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
