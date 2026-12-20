'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { siteText, type SiteLocale } from '@/lib/site-locale'
import {
  CAMPAIGN_DECISION_KEY,
  CAMPAIGN_STORE_KEY,
  campaignQuery,
  parseCampaign,
  parseCampaignPath,
  readStoredCampaign,
  type CampaignSource,
} from '@/lib/campaign-source'

/**
 * Shown only when a visitor arrives from one of NRG's own campaign links. Nothing is stored until they
 * accept; then the post name stays in this browser tab only, is attached to an enquiry they send, and
 * is added to links that open the NRG app so both sites report the same source.
 */
export function CampaignConsent({ locale }: { locale: SiteLocale }) {
  const [arrival, setArrival] = useState<CampaignSource | null>(null)

  useEffect(() => {
    try {
      const found = parseCampaign(new URLSearchParams(window.location.search)) ?? parseCampaignPath(window.location.pathname)
      if (found && !sessionStorage.getItem(CAMPAIGN_DECISION_KEY)) setArrival(found)
    } catch {
      // Storage blocked: no measurement, no notice.
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      const stored = readStoredCampaign()
      if (!link || !stored || link.hostname !== 'app.nrgtrw.com') return
      const url = new URL(link.href)
      campaignQuery(stored).forEach((value, key) => url.searchParams.set(key, value))
      link.href = url.toString()
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  if (!arrival) return null
  const decide = (accepted: boolean) => {
    try {
      sessionStorage.setItem(CAMPAIGN_DECISION_KEY, accepted ? 'accepted' : 'declined')
      if (accepted) sessionStorage.setItem(CAMPAIGN_STORE_KEY, JSON.stringify(Object.fromEntries(campaignQuery(arrival))))
    } catch {
      // Nothing stored.
    }
    setArrival(null)
  }
  return (
    <div role="region" aria-label={siteText(locale, 'Campaign measurement', 'Измерване на кампания')} className="fixed inset-x-4 bottom-4 z-[70] max-w-md rounded-xl border border-border bg-background p-4 text-sm shadow-lg sm:left-auto sm:right-4">
      <p className="font-medium">{siteText(locale, 'Which post brought you here?', 'Коя публикация ви доведе тук?')}</p>
      <p className="mt-1 text-muted-foreground">
        {siteText(
          locale,
          'If you agree, we keep the name of the post in this browser tab only, add it to an enquiry you send, and pass it to the NRG app if you open it. No cookie and no tracking of other pages.',
          'Ако сте съгласни, пазим името на публикацията само в този раздел на браузъра, добавяме го към запитване, което изпратите, и го предаваме на приложението NRG, ако го отворите. Без бисквитка и без проследяване на други страници.',
        )}
      </p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={() => decide(true)}>{siteText(locale, 'Agree', 'Съгласен съм')}</Button>
        <Button size="sm" variant="outline" onClick={() => decide(false)}>{siteText(locale, 'No thanks', 'Не, благодаря')}</Button>
      </div>
    </div>
  )
}
