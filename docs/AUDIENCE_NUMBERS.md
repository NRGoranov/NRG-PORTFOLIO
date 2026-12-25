# Reading the audience numbers

Two kinds of rows are not page visits (since `feat/arrival-kind`; before it, clicks were `/click/<channel>` and enquiries were not counted):

- `/click/<channel>/<arrival>`: a contact interaction. `<channel>` is `email`, `phone`, `whatsapp`, `viber` or `chat`; counted once per channel per page load. A click is not an enquiry.
- `/enquiry/form/<arrival>`: an enquiry the server accepted from the contact form. This is the submitted-enquiry count.
- `<arrival>`: where the visit began, read from the browser's referrer. `search` (Google, Bing, DuckDuckGo and other search engines), `ai` (ChatGPT, Perplexity, Claude, Gemini, Copilot and similar), `social`, `other-site`, `direct` (no referrer: typed, bookmarked, or an app that hides it), `internal` (the visitor reloaded or opened a new tab on this site, so the origin is unknown).

Reading them:

- **Real page views = Vercel's total minus every `/click/*` and `/enquiry/*` row.** Never add those rows to traffic.
- Organic search enquiries = `/enquiry/form/search`. Organic search contact interactions = every `/click/*/search` row.
- These are counts, not people. A visitor who objected to measurement is missing from all of them, and WhatsApp, phone or email conversations that follow a click are only known to the owner.
