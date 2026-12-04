# Event Hub

A portfolio prototype for event organisers, with a Higgsfield film controlled by scroll, plus a working sample flow to create an event, issue a QR ticket, and record a check-in. The reduced-motion setting shows an original static poster.

Use a sample name, reserve a ticket using demo checkout, then use its code at the check-in desk. A second check-in for the same ticket is rejected. State is stored in this browser and scoped to the current event. The QR opens the check-in page with the code prefilled, and the same browser must have the issued ticket. This demo does not charge cards, send email, sync between devices or provide production authentication.

Run `npm ci`, `npm test` and `npm run build`. Serve the `public/` directory, or deploy this folder as its own Vercel project. The image and video are generated for this demo.
