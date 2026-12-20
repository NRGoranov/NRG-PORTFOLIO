/**
 * Registered campaign arrivals only. The values are the ones NRG's own posts use, so a
 * stray or forged utm value is never stored or reported as a source. No personal data.
 */
export const CAMPAIGN_SOURCES = ['instagram', 'tiktok', 'youtube', 'linkedin', 'facebook'] as const
export type CampaignSource = {
  source: (typeof CAMPAIGN_SOURCES)[number]
  medium: 'organic_social'
  campaign: 'nrg_launch'
  /** Which film or post; free text limited to a short slug. */
  content: string
}

type Params = { get(name: string): string | null }

export function parseCampaign(params: Params): CampaignSource | null {
  const source = (params.get('utm_source') ?? '').toLowerCase()
  const content = (params.get('utm_content') ?? '').toLowerCase()
  if (!CAMPAIGN_SOURCES.includes(source as CampaignSource['source'])) return null
  if (params.get('utm_medium') !== 'organic_social' || params.get('utm_campaign') !== 'nrg_launch') return null
  if (content && !/^[a-z0-9][a-z0-9_-]{0,39}$/.test(content)) return null
  return { source: source as CampaignSource['source'], medium: 'organic_social', campaign: 'nrg_launch', content }
}

/** The typed note paths carry the channel (and film) in the path itself: /notes/<film>/<channel>. */
export function parseCampaignPath(pathname: string): CampaignSource | null {
  const match = /^\/(?:notes|bg\/belezhki)\/(?:([a-z0-9][a-z0-9_-]{0,39})\/)?([a-z]+)\/?$/.exec(pathname)
  if (!match) return null
  return parseCampaign(new URLSearchParams({ utm_source: match[2], utm_medium: 'organic_social', utm_campaign: 'nrg_launch', utm_content: match[1] ?? 'notes' }))
}

export const campaignQuery = (c: CampaignSource) =>
  new URLSearchParams({ utm_source: c.source, utm_medium: c.medium, utm_campaign: c.campaign, ...(c.content ? { utm_content: c.content } : {}) })

/** Session-only browser storage, written only after the visitor accepts. */
export const CAMPAIGN_STORE_KEY = 'nrg_campaign_source'
export const CAMPAIGN_DECISION_KEY = 'nrg_campaign_decision'

/** What a form sends: the same utm_* names the server parses. */
export function storedCampaignFields(): Record<string, string> | undefined {
  const stored = readStoredCampaign()
  return stored ? Object.fromEntries(campaignQuery(stored)) : undefined
}

export function readStoredCampaign(): CampaignSource | null {
  try {
    const raw = sessionStorage.getItem(CAMPAIGN_STORE_KEY)
    return raw ? parseCampaign(new URLSearchParams(JSON.parse(raw) as Record<string, string>)) : null
  } catch {
    return null
  }
}
