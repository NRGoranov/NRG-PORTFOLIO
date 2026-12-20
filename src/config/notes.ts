import { CAMPAIGN_SOURCES } from '@/lib/campaign-source'

/**
 * Practical notes for restaurants: one page per Overheard film.
 * `live` lists a note on /notes; set it only when the owner has approved its film (and its voice rights).
 */
export type Note = { slug: string; rule: string; context: string; checks: [string, string, string]; live: boolean }

export const notes: Note[] = [
  {
    slug: 'door',
    rule: 'Describe the last fifty metres.',
    context: 'A map pin gets a guest to the street. The last few steps are where they get lost.',
    checks: ['Ask someone who has never been to find you using only your website.', 'Write the last fifty metres in one sentence (gate, lane, step) beside the address.', 'Make Google and the website say the same.'],
    live: false,
  },
  {
    slug: 'hours',
    rule: 'One answer, three places.',
    context: 'The door, Google and your website are all asked when you are open.',
    checks: ['Search your name on a phone.', 'Compare the hours on the door, on Google and on your website.', 'Change all three the same day, and write down who does it.'],
    live: false,
  },
  {
    slug: 'unsent',
    rule: 'Send yourself a message through your own form.',
    context: 'A form that looks fine can still deliver nowhere.',
    checks: ['Do it tonight, with a note saying it is a test.', 'Confirm it arrives, who reads that inbox, and what the guest sees afterwards.', 'Check the spam folder.'],
    live: false,
  },
  {
    slug: 'cancel',
    rule: 'Make cancelling as easy as booking.',
    context: 'A guest who can cancel easily is more likely to tell you.',
    checks: ['Find the cancel step in your own booking confirmation.', 'It should take one screen and the same effort as booking.', 'Say in the message how to do it.'],
    live: false,
  },
  {
    slug: 'nephew',
    rule: 'Know who can change your website this week.',
    context: 'The day you need a change is a bad day to start looking for the password.',
    checks: ['Write down who can edit it and how to reach them.', 'Check you hold the logins, and who pays for the domain.', 'Ask for one small change as a test.'],
    live: false,
  },
  {
    slug: 'twice',
    rule: 'A guest should never have to say it twice.',
    context: 'Allergies and requests matter at the table, not only at the desk.',
    checks: ['Note allergies and requests where the person at the table sees them first.', 'Do not rely on a scrap of paper at the desk.', 'Test with one made-up booking.'],
    live: false,
  },
  {
    slug: 'fourq',
    rule: 'Write the four answers once.',
    context: 'Most calls ask the same few things.',
    checks: ['List the four questions your phone hears most.', 'Write one short answer to each.', 'Put the answers where a thumb finds them.'],
    live: true,
  },
  {
    slug: 'look',
    rule: 'Show what, where and when before the first scroll.',
    context: 'A guest on a phone decides from the first screen.',
    checks: ['Open your home page on a phone.', 'Cover everything below the first screen.', 'Can a stranger tell what you sell, where you are and whether you are open?'],
    live: false,
  },
]

const isChannel = (value: string) => (CAMPAIGN_SOURCES as readonly string[]).includes(value)

/** /notes, /notes/<channel>, /notes/<slug>, /notes/<slug>/<channel>; null for anything else. */
export function resolveNotePath([first, second, extra]: string[] = []): { note?: Note } | null {
  if (extra !== undefined) return null
  if (first === undefined || (isChannel(first) && second === undefined)) return {}
  const note = notes.find((n) => n.slug === first)
  return note && (second === undefined || isChannel(second)) ? { note } : null
}

/** The pilot stays invisible until the owner sets OBSERVATIONS=open (or "full" for a full week). */
export const observationsState = (): 'off' | 'open' | 'full' =>
  process.env.OBSERVATIONS === 'open' || process.env.OBSERVATIONS === 'full' ? process.env.OBSERVATIONS : 'off'
