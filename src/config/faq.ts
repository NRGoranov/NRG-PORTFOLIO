import { crmOffer, services } from '@/config/services'

/** Client-facing FAQ for /faq (FAQPage JSON-LD) and the services page. */
export type FaqItem = { question: string; answer: string }

const anyPrice = services.some((s) => s.priceFrom != null)

export const faqs: FaqItem[] = [
  {
    question: 'What can you build for my business?',
    answer:
      'Business websites, online stores, web apps and CRMs, and redesigns of existing sites. I also fix specific problems on live sites: slow pages, contact forms that do not deliver, poor Google visibility, broken mobile layouts and bad link previews.',
  },
  {
    question: 'How much does a website cost?',
    answer: anyPrice
      ? 'Each service on the services page shows its starting price. The final quote depends on the number of pages, features and content, and you get it in writing before any work starts.'
      : 'It depends on the number of pages, features and content. Tell me what you need in the contact form and you get a written quote before any work starts.',
  },
  {
    question: 'Can you fix or improve the website I already have?',
    answer:
      'Yes. Choose "Improving a live site" or "Redesigning" in the contact form. Typical fixes are speed, search visibility, contact-form delivery, mobile layout and link previews. Larger problems are usually cheaper to solve with a redesign, and I will tell you which makes more sense.',
  },
  {
    question: 'Will my website show up on Google?',
    answer:
      'Every site ships with the technical basics search engines need: accurate titles and descriptions, a sitemap, structured data such as FAQs and services, fast pages and proper link previews. Rankings also depend on your content and competition, so nobody can honestly guarantee a position.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'It depends on scope. Pick your launch window in the contact form, from within a month to just exploring, and I will tell you honestly whether it is realistic before we start.',
  },
  {
    question: 'Which technologies do you use?',
    answer:
      'Next.js, React, TypeScript and Tailwind CSS on the front end, with modern hosting, databases and email delivery behind it. The result is fast, secure and easy to extend later.',
  },
  {
    question: 'I run a restaurant or service business. What is NRG CRM?',
    answer: `NRG CRM is my product for restaurants and service businesses: ${crmOffer.summary.charAt(0).toLowerCase()}${crmOffer.summary.slice(1, -1)}. Plans start at €${crmOffer.priceFrom} ${crmOffer.unit}. See app.nrgtrw.com/pricing.`,
  },
  {
    question: 'How do we get started?',
    answer:
      'Answer four quick questions in the contact form and leave an email or a phone number, whichever you prefer. You get a copy of your answers by email, and I reply with next steps. You can also write to info@nrgtrw.com.',
  },
]
