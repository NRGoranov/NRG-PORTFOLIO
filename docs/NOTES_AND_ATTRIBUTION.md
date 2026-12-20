# Practical notes, film attribution and the observations pilot

## Film links
`nrgtrw.com/notes/<film>/<channel>`, or `/notes/<channel>` for the list. Films: door, hours, unsent, cancel, nephew, twice, fourq, look. Channels: instagram, tiktok, youtube, linkedin, facebook. Bulgarian captions use `nrgtrw.com/bg/belezhki/<film>/<channel>`. Put them in captions only after release.

Publishing a note: set `live: true` in `src/config/notes.ts` once the owner has approved the film and its voice rights are settled. Unlisted notes are `noindex` but open if typed. `/notes` is not yet in the footer or sitemap; add it when three or more notes are listed.

## Weekly counts (owner, 10 minutes)
| Question | Where to read it |
|---|---|
| Visits per film and channel | Vercel, project, Analytics, Pages: each `/notes/...` path |
| Contact page opens | Same list: `/contact` (all visitors, not only from notes) |
| Enquiries, and from which film | Inbox: the "Source (visitor accepted)" line |
| Observation requests | Inbox: subject `[Observations]` |

Record counts, not rates, until a cell has dozens. Copy them weekly: how far back Vercel shows depends on the plan.
Limits: only typed note paths name a film; visitors who decline the notice, object to measurement or block scripts leave no source; an enquiry "arrived with this source", it was not "caused" by a film.

## Observations pilot (off by default)
Vercel environment variable `OBSERVATIONS`: unset = hidden (404), `open` = accepting, `full` = "this week's places are taken". Redeploy after changing it.
The cap of five a week and the 90-day deletion are manual. Nothing is sent to the requester automatically; the owner writes and sends the one reply.

## Release checklist
1. Owner reads the eight note texts and the privacy paragraph (and updates `privacyUpdated` in `src/lib/legal.ts`).
2. Merge to `main`, which deploys.
3. Check one `/notes/fourq/tiktok` visit, agree to the notice, and confirm the visit appears in Vercel.
