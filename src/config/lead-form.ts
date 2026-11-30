/**
 * Lead form questions — edit this file to change the questions or answers.
 *
 * Each question shows on its own screen. Keep 2-3 options per question.
 * `id` values are what the server receives and what the email shows next to
 * the label, so change them only together with the label.
 * The same question set is used on nrgtrw.com and app.nrgtrw.com.
 */
export type LeadOption = {
  id: string
  label: string
  description?: string
}

export type LeadQuestion = {
  id: string
  title: string
  subtitle?: string
  options: LeadOption[]
}

export const leadQuestions: LeadQuestion[] = [
  {
    id: 'project',
    title: 'What do you want to build?',
    subtitle: 'Pick the closest match. We can fine-tune the details later.',
    options: [
      {
        id: 'website',
        label: 'A website',
        description: 'Brand, portfolio, restaurant or landing page',
      },
      {
        id: 'online-store',
        label: 'An online store',
        description: 'Product catalogue, e-commerce or bookings',
      },
      {
        id: 'web-app',
        label: 'A web app or CRM',
        description: 'Dashboards, internal tools or customer management',
      },
    ],
  },
  {
    id: 'stage',
    title: 'Where are you starting from?',
    options: [
      { id: 'scratch', label: 'Starting from scratch', description: 'Nothing online yet' },
      { id: 'redesign', label: 'Redesigning what I have', description: 'It works, but it looks dated' },
      { id: 'improve', label: 'Improving a live site', description: 'Speed, SEO, new features or fixes' },
    ],
  },
  {
    id: 'timeline',
    title: 'When would you like to launch?',
    options: [
      { id: 'asap', label: 'As soon as possible', description: 'Within a month' },
      { id: '1-3-months', label: 'In 1–3 months' },
      { id: 'exploring', label: 'Just exploring', description: 'No fixed date yet' },
    ],
  },
  {
    id: 'budget',
    title: 'What budget do you have in mind?',
    subtitle: 'A rough range is enough.',
    options: [
      { id: 'under-1500', label: 'Under €1,500' },
      { id: '1500-5000', label: '€1,500 – €5,000' },
      { id: '5000-plus', label: '€5,000+' },
    ],
  },
]

/** Minimum time (ms) between the form opening and submitting. Faster submits are treated as bots. */
export const LEAD_FORM_MIN_FILL_MS = 4000
