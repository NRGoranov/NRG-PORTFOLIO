import { describe, expect, it, vi } from 'vitest'
import { CAMPAIGN_STORE_KEY, parseCampaign, parseCampaignPath, storedCampaignFields } from './campaign-source'
import { parseLeadRequest } from './lead-form/validate'
import { leadQuestions, contactMethodQuestion } from '@/config/lead-form'

const q = (s: string) => new URLSearchParams(s)

describe('campaign source', () => {
  it('accepts only the registered campaign values', () => {
    expect(parseCampaign(q('utm_source=Instagram&utm_medium=organic_social&utm_campaign=nrg_launch&utm_content=film-3'))).toEqual({ source: 'instagram', medium: 'organic_social', campaign: 'nrg_launch', content: 'film-3' })
    expect(parseCampaign(q('utm_source=instagram&utm_medium=organic_social&utm_campaign=nrg_launch'))?.content).toBe('')
    expect(parseCampaign(q('utm_source=evil&utm_medium=organic_social&utm_campaign=nrg_launch'))).toBeNull()
    expect(parseCampaign(q('utm_source=tiktok&utm_medium=cpc&utm_campaign=nrg_launch'))).toBeNull()
    expect(parseCampaign(q('utm_source=tiktok&utm_medium=organic_social&utm_campaign=other'))).toBeNull()
    expect(parseCampaign(q('utm_source=tiktok&utm_medium=organic_social&utm_campaign=nrg_launch&utm_content=<script>'))).toBeNull()
  })

  it('reads the film and channel from a typed note path', () => {
    expect(parseCampaignPath('/notes/hours/tiktok')).toMatchObject({ source: 'tiktok', content: 'hours' })
    expect(parseCampaignPath('/bg/belezhki/door/instagram')).toMatchObject({ source: 'instagram', content: 'door' })
    expect(parseCampaignPath('/notes/instagram')).toMatchObject({ source: 'instagram', content: 'notes' })
    for (const path of ['/notes', '/notes/hours', '/notes/hours/myspace', '/contact/tiktok']) expect(parseCampaignPath(path)).toBeNull()
  })

  it('sends a stored source in the form the server reads', () => {
    const stored = { utm_source: 'tiktok', utm_medium: 'organic_social', utm_campaign: 'nrg_launch', utm_content: 'fourq' }
    vi.stubGlobal('sessionStorage', { getItem: (key: string) => (key === CAMPAIGN_STORE_KEY ? JSON.stringify(stored) : null) })
    expect(parseCampaign(q(new URLSearchParams(storedCampaignFields()).toString()))).toMatchObject({ source: 'tiktok', content: 'fourq' })
    vi.unstubAllGlobals()
  })

  it('keeps a valid source with an enquiry and drops a forged one', () => {
    const base = {
      answers: Object.fromEntries(leadQuestions.map((x) => [x.id, x.options[0].id])),
      contactMethod: contactMethodQuestion.options.find((o) => o.id === 'email')!.id,
      name: 'Test Person', email: 'test@example.com', startedAt: Date.now() - 60_000,
    }
    const ok = parseLeadRequest({ ...base, source: { utm_source: 'youtube', utm_medium: 'organic_social', utm_campaign: 'nrg_launch', utm_content: 'film-1' } })
    expect(ok.lead.source?.source).toBe('youtube')
    expect(parseLeadRequest({ ...base, source: { utm_source: 'spam', utm_medium: 'x', utm_campaign: 'y' } }).lead.source).toBeNull()
    expect(parseLeadRequest(base).lead.source).toBeNull()
    expect(parseLeadRequest(base).lead.heardFrom).toBe('')
    expect(parseLeadRequest({ ...base, heardFrom: '  A reel   on Instagram ' }).lead.heardFrom).toBe('A reel on Instagram')
  })
})
