# Reading the audience numbers

Contact clicks are stored as page views of `/click/<channel>/<arrival>` (once per channel per page load). Until the release of `feat/arrival-kind` they were `/click/<channel>` with no arrival.

- `<channel>`: `email`, `phone`, `whatsapp`, `viber`, `chat`, and `form`. `form` is counted only after the server accepted an enquiry, so `/click/form/*` is the number of enquiries sent through the form by visitors who did not object to measurement.
- `<arrival>`: where the visit began, read from the browser's referrer. `search` (Google, Bing, DuckDuckGo and other search engines), `ai` (ChatGPT, Perplexity, Claude, Gemini, Copilot and similar), `social`, `other-site`, `direct` (no referrer: typed, bookmarked, or an app that hides it), `internal` (the visitor reloaded or opened a new tab on this site, so the origin is unknown).
- Organic search enquiries = `/click/form/search`. Organic search contact attempts = every `/click/*/search` row. These are counts, not people, and a visitor who objected is missing from all of them.

- They are not visits to a page. Vercel's headline page-view total includes them: **real page views = total minus every `/click/*` row**.
- Read enquiries interest from the `/click/*` rows on their own; never add them to traffic.
- A click is not an enquiry. Only the form tells us something was sent.
