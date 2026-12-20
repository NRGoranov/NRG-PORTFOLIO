# Reading the audience numbers

Contact clicks are stored as page views of `/click/email`, `/click/phone`, `/click/whatsapp`, `/click/viber` and `/click/chat` (once per channel per page load).

- They are not visits to a page. Vercel's headline page-view total includes them: **real page views = total minus every `/click/*` row**.
- Read enquiries interest from the `/click/*` rows on their own; never add them to traffic.
- A click is not an enquiry. Only the form tells us something was sent.
