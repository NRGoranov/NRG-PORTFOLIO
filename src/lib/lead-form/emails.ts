import { callTimes, leadBrand } from '@/config/lead-form'
import { siteText, translate } from '@/lib/site-locale'
import type { Lead } from './validate'

/** Builds the owner notification and the lead's receipt (subject, text, html). */
export type BuiltEmail = { subject: string; text: string; html: string }

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').slice(0, 180)

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function contactRows(lead: Lead): [string, string][] {
  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Preferred contact', lead.contactMethodLabel],
  ]
  if (lead.email) rows.push(['Email', lead.email])
  if (lead.phone) rows.push(['Phone', lead.phone])
  if (lead.callTime) rows.push(['Best time to call', `${lead.callTime}, ${leadBrand.timeZoneNote}`])
  if (lead.locale === 'bg') rows.push(['Form language', 'Bulgarian'])
  return rows
}

function answerRows(lead: Lead): [string, string][] {
  return lead.answers.map((a) => [a.question, a.answer])
}

function textBlock(rows: [string, string][]): string[] {
  return rows.map(([label, value]) => `${label}: ${value}`)
}

function htmlTable(rows: [string, string][]): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#64748b;vertical-align:top;font-size:14px;border-bottom:1px solid #e2e8f0">${escapeHtml(label)}</td><td style="padding:8px 0;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0"><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join('')}</table>`
}

function layout(title: string, intro: string, body: string, footer: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#0b1220;padding:18px 24px;color:#ffffff"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="vertical-align:middle;padding-right:12px"><img src="${leadBrand.siteUrl}/brand/nrg-email-mark.png" width="20" height="41" alt="NRG" style="display:block;border:0"></td><td style="vertical-align:middle;font-size:16px;font-weight:700;letter-spacing:0.28em">NRG</td><td style="vertical-align:middle;padding-left:12px;color:#94a3b8;font-size:13px">${escapeHtml(leadBrand.site)}</td></tr></table></td></tr>
<tr><td style="padding:24px">
<h1 style="margin:0 0 8px;font-size:22px;color:#0f172a">${escapeHtml(title)}</h1>
<p style="margin:0 0 20px;font-size:15px;line-height:1.5;color:#334155">${intro}</p>
${body}
</td></tr>
<tr><td style="padding:16px 24px;background:#f8fafc;color:#64748b;font-size:12px;line-height:1.5">${footer}</td></tr>
</table></td></tr></table></body></html>`
}

export function buildOwnerEmail(lead: Lead): BuiltEmail {
  const summary = lead.answers.map((a) => a.answer).join(' · ')
  const text = [
    `New lead from ${leadBrand.site}`,
    '',
    ...textBlock(contactRows(lead)),
    '',
    'Answers:',
    ...textBlock(answerRows(lead)),
    ...(lead.note ? ['', 'Note:', lead.note] : []),
    ...(lead.heardFrom ? ['', `How they say they heard of NRG (their own words): ${lead.heardFrom}`] : []),
    ...(lead.source ? ['', `Source (visitor accepted): ${lead.source.source} / ${lead.source.medium} / ${lead.source.campaign}${lead.source.content ? ` / ${lead.source.content}` : ''}`] : []),
    '',
    lead.email ? 'An automatic confirmation was emailed to the sender.' : 'The sender gave no email, so no confirmation was sent.',
  ].join('\n')

  const html = layout(
    'New lead',
    `Someone filled in the form on ${escapeHtml(leadBrand.site)}.`,
    `<h2 style="font-size:15px;margin:0 0 6px;color:#0f172a">Contact</h2>${htmlTable(contactRows(lead))}
<h2 style="font-size:15px;margin:20px 0 6px;color:#0f172a">Answers</h2>${htmlTable(answerRows(lead))}
${lead.note ? `<h2 style="font-size:15px;margin:20px 0 6px;color:#0f172a">Note</h2><p style="font-size:14px;color:#0f172a;white-space:pre-wrap">${escapeHtml(lead.note)}</p>` : ''}${lead.heardFrom ? `<h2 style="font-size:15px;margin:20px 0 6px;color:#0f172a">How they say they heard of NRG</h2><p style="font-size:14px;color:#0f172a">${escapeHtml(lead.heardFrom)}</p>` : ''}${lead.source ? `<h2 style="font-size:15px;margin:20px 0 6px;color:#0f172a">Source</h2><p style="font-size:14px;color:#0f172a">${escapeHtml([lead.source.source, lead.source.medium, lead.source.campaign, lead.source.content].filter(Boolean).join(' / '))} (the visitor accepted measurement)</p>` : ''}`,
    lead.email ? 'An automatic confirmation was emailed to the sender. Reply to this email to answer them.' : 'The sender gave no email, so no confirmation was sent.',
  )

  return { subject: oneLine(`[${leadBrand.site} lead] ${lead.name} — ${summary}`), text, html }
}

/**
 * The automatic confirmation goes to whatever address was typed into a public form, so it must carry
 * nothing the sender wrote (name, phone, note): only the fixed options they picked, and our own words.
 */
export function buildReceiptEmail(lead: Lead, replyTo: string): BuiltEmail {
  const { locale } = lead
  const s = (en: string, bg: string) => siteText(locale, en, bg)
  const t = (label: string) => translate(locale, label)

  const picked: [string, string][] = lead.answers.map((a) => [t(a.question), t(a.answer)])
  picked.push([s('Preferred contact', 'Предпочитан контакт'), t(lead.contactMethodLabel)])
  const callTime = callTimes.find((time) => lead.callTime?.startsWith(`${time.label} (`))
  if (callTime) picked.push([s('Best time to call', 'Удобно време за обаждане'), `${t(callTime.label)} (${t(callTime.description)}), ${s(leadBrand.timeZoneNote, 'софийско време')}`])

  const title = s('Thank you', 'Благодарим ви')
  const greeting = s('We received your request. This is what you selected:', 'Получихме запитването ви. Ето какво избрахте:')
  const next = s(
    `We will reply by email or phone, as you chose. If anything changes, just reply to this email (${replyTo}).`,
    `Ще отговорим по имейл или телефон, според избора ви. Ако нещо се промени, просто отговорете на този имейл (${replyTo}).`,
  )
  const why = s(
    'You are receiving this because this address was entered in the form on nrgtrw.com. If that was not you, you can ignore it. You are not on any mailing list.',
    'Получавате този имейл, защото адресът ви е въведен във формата на nrgtrw.com. Ако не сте били вие, не е нужно да правите нищо. Не сте добавени в пощенски списък.',
  )

  const text = [`${title}.`, '', greeting, '', ...textBlock(picked), '', next, '', leadBrand.signOff, leadBrand.siteUrl, '', why].join('\n')
  const html = layout(
    title,
    escapeHtml(greeting),
    `${htmlTable(picked)}
<p style="margin:24px 0 0;font-size:15px;line-height:1.5;color:#334155">${escapeHtml(next)}<br/>${escapeHtml(leadBrand.signOff)}</p>`,
    escapeHtml(why),
  )

  return { subject: s('We got your request — nrgtrw.com', 'Получихме запитването ви — nrgtrw.com'), text, html }
}
