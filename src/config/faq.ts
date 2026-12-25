import { crmOffer } from '@/config/services'

/** Client-facing FAQ for /faq (FAQPage JSON-LD) and the services page. */
export type FaqItem = {
  question: string
  /** Short lead line before bullets, or the full answer when there are no bullets. */
  answer: string
  /** Optional scannable list under `answer`. */
  bullets?: string[]
}

export const faqs: FaqItem[] = [
  {
    question: 'What can you build for my business?',
    answer: 'Sites and products built for how you sell:',
    bullets: [
      'Landing pages',
      'Business websites',
      'Online stores',
      'Web apps and CRMs',
      'Redesigns of existing sites',
      'Fixes on live sites: speed, forms, Google visibility, mobile layout, link previews',
    ],
  },
  {
    question: 'How much does a professional business website cost?',
    answer: 'Pricing follows the scope. You get a written quote before work starts:',
    bullets: [
      'Landing page — from €2,000',
      'Business website — €2,000–€3,500+',
      'Online store — from €3,500',
      'Web app or CRM — from €10,000',
      'Redesign — from €2,000',
      'Fixes on a live site — quoted by scope',
    ],
  },
  {
    question: 'Do you offer maintenance after launch?',
    answer: 'Yes — available for every project. Three monthly plans:',
    bullets: [
      'Care — from €349/month',
      'Business and Business Plus — priced by project size',
      'Included: technical care, uptime monitoring, security updates, backups where applicable, monthly checks',
      'Higher plans add content updates, faster support, improvements and reports',
    ],
  },
  {
    question: 'Can you fix or improve the website I already have?',
    answer: 'Yes. In the contact form, choose "Redesigning what I have" or "Improving a live site" under "Where are you starting from?".',
    bullets: [
      'Typical fixes: speed, search visibility, contact-form delivery, mobile layout, link previews',
      'Larger problems are often cheaper as a redesign — I will say which makes more sense',
    ],
  },
  {
    question: 'Will my website show up on Google?',
    answer: 'Every site ships with the technical basics search engines need:',
    bullets: [
      'Accurate titles and descriptions',
      'Sitemap and structured data',
      'Fast pages and proper link previews',
      'Rankings still depend on your content and competition — nobody can honestly guarantee a position',
    ],
  },
  {
    question: 'How long does it take to build a business website?',
    answer:
      'Timing depends on the number of pages, whether text and images are ready, and whether you need features like booking, payments or integrations. Send your launch date and must-have features. I confirm a schedule before work begins.',
  },
  {
    question: 'Can I redesign my website without losing Google rankings?',
    answer: 'A redesign can change search visibility. Before launch, identify the pages that already bring visitors, keep their URLs and useful content where possible, and set permanent redirects for pages that move. After launch, check indexing and traffic in Search Console.',
  },
  {
    question: 'Can you modernise my existing web app or CRM without rebuilding it?',
    answer: 'Often, yes. I start with the codebase, the workflows your team depends on, and where the problems occur. That tells us whether a focused change, a staged upgrade or a rebuild makes sense. For a staged upgrade, we agree what data and integrations must carry over and test them before switching.',
  },
  {
    question: 'Which technologies do you use?',
    answer: 'I build with:',
    bullets: [
      'Front end: Next.js, React, TypeScript and Tailwind CSS',
      'Behind it: modern hosting, databases and email delivery — fast, secure and easy to extend later',
    ],
  },
  {
    question: 'I run a restaurant. What is NRG?',
    answer:
      'Restaurant growth and management software. NRG brings together guest records, digital loyalty and marketing. Essential works alongside your existing booking tool. Autonomous adds built-in reservations and restaurant operations. AI replies and automated sending are not switched on yet.',
    bullets: [
      'Full details: app.nrgtrw.com',
      `Plans: ${crmOffer.url.replace('https://', '')}`,
    ],
  },
  {
    question: 'How do we get started?',
    answer:
      'Open the contact form → answer a few short questions about your request → leave an email or phone → send. We reply by email or phone.',
    bullets: [
      'Contact form: www.nrgtrw.com/contact',
      'Or write to info@nrgtrw.com',
    ],
  },
]

/** Plain text used for FAQPage JSON-LD. */
export function faqAnswerText(item: FaqItem): string {
  if (!item.bullets?.length) return item.answer
  return `${item.answer} ${item.bullets.join('; ')}`
}
