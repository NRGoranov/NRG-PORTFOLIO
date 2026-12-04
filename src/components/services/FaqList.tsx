import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { faqAnswerText, type FaqItem } from '@/config/faq'
import { CopyEmailLink } from '@/components/services/CopyEmailLink'

/** nrgtrw.com addresses in plain-text answers: emails copy on click, pages open in a new tab. */
const LINK = /((?:[\w.+-]+@)?(?:[\w-]+\.)*nrgtrw\.com(?:\/[\w/-]*)?)/

function linkify(text: string): ReactNode[] {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part
    if (part.includes('@')) return <CopyEmailLink key={i} email={part} />
    return (
      <a key={i} href={`https://${part}`} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
        {part}
      </a>
    )
  })
}

/** Native <details> accordion: works without JavaScript and stays indexable. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="glass-panel divide-y divide-white/10 p-0">
      {items.map((item) => (
        <details key={item.question} className="group px-6 md:px-8 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-lg">
            <span>{item.question}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-muted-foreground transition-transform duration-200 group-open:rotate-45 group-open:border-foreground/40 group-open:text-foreground">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="max-w-3xl space-y-3 pb-6 text-muted-foreground">
            <p className="leading-relaxed">{linkify(item.answer)}</p>
            {item.bullets?.length ? (
              <ul className="list-disc space-y-2 pl-5 leading-relaxed">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{linkify(bullet)}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  )
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(item) },
    })),
  }
}
