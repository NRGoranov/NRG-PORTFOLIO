import { CAMPAIGN_SOURCES } from '@/lib/campaign-source'

/**
 * Practical notes for restaurants: one page per Overheard film.
 * `live` lists a note on /notes; set it only when the owner has approved its film (and its voice rights).
 */
export type NoteText = { rule: string; context: string; checks: [string, string, string] }
export type Note = NoteText & { slug: string; bg: NoteText; live: boolean }

export const notes: Note[] = [
  {
    slug: 'door',
    rule: 'Describe the last fifty metres.',
    context: 'A map pin gets a guest to the street. The last few steps are where they get lost.',
    checks: ['Ask someone who has never been to find you using only your website.', 'Write the last fifty metres in one sentence (gate, lane, step) beside the address.', 'Make Google and the website say the same.'],
    bg: {
      rule: 'Опишете последните петдесет метра.',
      context: 'Картата завежда госта до улицата. Губи се в последните няколко крачки.',
      checks: ['Помолете човек, който никога не е идвал, да ви намери само по сайта ви.', 'Опишете последните петдесет метра с едно изречение (порта, алея, стъпало) до адреса.', 'Погрижете се Google и сайтът да казват едно и също.'],
    },
    live: false,
  },
  {
    slug: 'hours',
    rule: 'One answer, three places.',
    context: 'The door, Google and your website are all asked when you are open.',
    checks: ['Search your name on a phone.', 'Compare the hours on the door, on Google and on your website.', 'Change all three the same day, and write down who does it.'],
    bg: {
      rule: 'Един отговор на три места.',
      context: 'Вратата, Google и сайтът ви: и трите казват кога сте отворени.',
      checks: ['Потърсете името си от телефон.', 'Сравнете работното време на вратата, в Google и на сайта.', 'Променяйте и трите в един и същи ден и запишете кой го прави.'],
    },
    live: false,
  },
  {
    slug: 'unsent',
    rule: 'Send yourself a message through your own form.',
    context: 'A form that looks fine can still deliver nowhere.',
    checks: ['Do it tonight, with a note saying it is a test.', 'Confirm it arrives, who reads that inbox, and what the guest sees afterwards.', 'Check the spam folder.'],
    bg: {
      rule: 'Изпратете си съобщение през собствената форма.',
      context: 'Форма, която изглежда наред, може да не доставя никъде.',
      checks: ['Направете го тази вечер, с бележка, че е проба.', 'Проверете дали е пристигнало, кой чете тази поща и какво вижда гостът след това.', 'Проверете и папката за спам.'],
    },
    live: false,
  },
  {
    slug: 'cancel',
    rule: 'Make cancelling as easy as booking.',
    context: 'A guest who can cancel easily is more likely to tell you.',
    checks: ['Find the cancel step in your own booking confirmation.', 'It should take one screen and the same effort as booking.', 'Say in the message how to do it.'],
    bg: {
      rule: 'Нека отказът е лесен колкото резервацията.',
      context: 'Гост, който може лесно да откаже, по-вероятно ще ви каже.',
      checks: ['Намерете стъпката за отказ в собственото си потвърждение за резервация.', 'Трябва да е един екран и толкова усилие, колкото резервирането.', 'Напишете в съобщението как става.'],
    },
    live: false,
  },
  {
    slug: 'nephew',
    rule: 'Know who can change your website this week.',
    context: 'The day you need a change is a bad day to start looking for the password.',
    checks: ['Write down who can edit it and how to reach them.', 'Check you hold the logins, and who pays for the domain.', 'Ask for one small change as a test.'],
    bg: {
      rule: 'Знайте кой може да промени сайта ви тази седмица.',
      context: 'Денят, в който ви трябва промяна, е лош ден да търсите паролата.',
      checks: ['Запишете кой може да го редактира и как да се свържете с него.', 'Проверете дали достъпите са у вас и кой плаща домейна.', 'Поискайте една малка промяна за проба.'],
    },
    live: false,
  },
  {
    slug: 'twice',
    rule: 'A guest should never have to say it twice.',
    context: 'Allergies and requests matter at the table, not only at the desk.',
    checks: ['Note allergies and requests where the person at the table sees them first.', 'Do not rely on a scrap of paper at the desk.', 'Test with one made-up booking.'],
    bg: {
      rule: 'Гостът не бива да казва нещо два пъти.',
      context: 'Алергиите и желанията имат значение на масата, не само на рецепцията.',
      checks: ['Записвайте алергиите и желанията там, където ги вижда първо човекът на масата.', 'Не разчитайте на листче на рецепцията.', 'Проверете с една измислена резервация.'],
    },
    live: false,
  },
  {
    slug: 'fourq',
    rule: 'Write the four answers once.',
    context: 'Most calls ask the same few things.',
    checks: ['List the four questions your phone hears most.', 'Write one short answer to each.', 'Put the answers where a thumb finds them.'],
    bg: {
      rule: 'Напишете четирите отговора веднъж.',
      context: 'Повечето обаждания са за едни и същи неща.',
      checks: ['Избройте четирите въпроса, които най-често чувате по телефона.', 'Напишете по един кратък отговор на всеки.', 'Сложете отговорите там, където палецът ги намира.'],
    },
    live: true,
  },
  {
    slug: 'look',
    rule: 'Show what, where and when before the first scroll.',
    context: 'A guest on a phone decides from the first screen.',
    checks: ['Open your home page on a phone.', 'Cover everything below the first screen.', 'Can a stranger tell what you sell, where you are and whether you are open?'],
    bg: {
      rule: 'Покажете какво, къде и кога преди първото превъртане.',
      context: 'Гост с телефон решава по първия екран.',
      checks: ['Отворете началната си страница на телефон.', 'Покрийте всичко под първия екран.', 'Може ли непознат да разбере какво предлагате, къде сте и дали сте отворени?'],
    },
    live: false,
  },
]

const isChannel = (value: string) => (CAMPAIGN_SOURCES as readonly string[]).includes(value)

/** Below /notes (or /bg/belezhki): nothing, <channel>, <slug>, <slug>/<channel>; null for anything else. */
export function resolveNotePath([first, second, extra]: string[] = []): { note?: Note } | null {
  if (extra !== undefined) return null
  if (first === undefined || (isChannel(first) && second === undefined)) return {}
  const note = notes.find((n) => n.slug === first)
  return note && (second === undefined || isChannel(second)) ? { note } : null
}

/** The pilot stays invisible until the owner sets OBSERVATIONS=open (or "full" for a full week). */
export const observationsState = (): 'off' | 'open' | 'full' =>
  process.env.OBSERVATIONS === 'open' || process.env.OBSERVATIONS === 'full' ? process.env.OBSERVATIONS : 'off'
