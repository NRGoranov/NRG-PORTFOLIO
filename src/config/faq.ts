import { crmOffer } from '@/config/services'

/** Client-facing FAQ for /faq (FAQPage JSON-LD) and the services page. */
export type FaqItem = { question: string; answer: string }

export const faqs: FaqItem[] = [
  {
    question: 'What can you build for my business?',
    answer:
      'Landing pages, business websites, online stores, web apps and CRMs, and redesigns of existing sites. I also fix specific problems on live sites: slow pages, contact forms that do not deliver, poor Google visibility, broken mobile layouts and bad link previews.',
  },
  {
    question: 'How much does a website cost?',
    answer:
      'Pricing follows the scope. A landing page starts at €2,000. A business website is €2,000–€3,500+, depending on pages and features. Online stores start at €3,500. Web apps and CRMs are priced by inquiry, and a redesign starts at €2,000, depending on complexity and the number of pages. Fixes to an existing site are quoted by scope. You get a written quote before any work starts.',
  },
  {
    question: 'Do you offer maintenance after launch?',
    answer:
      'Yes, for business websites, online stores and web apps. There are three monthly plans: Essential from €349 a month, then Business and Business Plus, priced by the size of the project. Every plan covers technical maintenance, uptime monitoring, security and dependency updates, backups where applicable and monthly functional checks. Higher plans add content updates, faster support, routine improvements and monthly reports.',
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
    answer: `NRG CRM is my software that helps restaurants and service businesses answer every guest and bring them back. Messages from your website chat and email land in one inbox, so nothing slips through. An AI assistant answers routine questions about hours, the menu and bookings day and night, using only the facts you give it, and passes anything important to your team. Every guest gets one record that remembers past visits, preferences and notes, and simple loyalty and marketing tools invite regulars back. Less typing the same answers, more time for the guests in front of you. Plans start at €${crmOffer.priceFrom.toLocaleString('en-GB')} ${crmOffer.unit}. See plans and features at ${crmOffer.url.replace('https://', '')}.`,
  },
  {
    question: 'How do we get started?',
    answer:
      'Answer four quick questions in the contact form and leave an email or a phone number, whichever you prefer. You get a copy of your answers by email, and I reply with next steps. You can also write to info@nrgtrw.com.',
  },
]
