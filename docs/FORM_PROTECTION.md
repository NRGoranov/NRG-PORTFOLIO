# Contact form protection

## Switching on Cloudflare Turnstile (owner; free plan)
Deploy this branch first, so the privacy notice describes Turnstile the moment it is switched on.

1. dash.cloudflare.com, sign in (or create a free account), then **Turnstile**, **Add widget**.
2. Name `nrgtrw.com`. Hostnames: `nrgtrw.com` and `www.nrgtrw.com`. Widget mode **Managed**. No pre-clearance.
3. Cloudflare shows a **Site key** (public) and a **Secret key** (private).
4. Vercel, the portfolio project, **Settings**, **Environment Variables**. Add, for **Production only**:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = site key
   - `TURNSTILE_SECRET_KEY` = secret key (mark as sensitive)
   Production only: the widget refuses other hostnames, so preview deployments would reject every form.
5. **Deployments**, latest production, **Redeploy** (the site key is built into the page).
6. Check: `/privacy` shows a "Bot protection" section, and one form submission of your own arrives.

Do not paste the secret key into chat, a file or a commit. To switch off: delete both variables and redeploy.
If a visitor's blocker stops the check, the form will not send; the email and phone on the page still work.

## Privacy notice
English: `src/app/privacy/page.tsx`. Bulgarian: `src/app/bg/poveritelnost/page.tsx`. Change the two together. Neither has had legal review.

For the observations pilot (only when released):

**Три писмени наблюдения** (важи само ако услугата е пусната). Ако поискате наблюдения, сървърът ми изпраща по имейл адреса на сайта ви, вашия имейл и бележката, ако добавите такава. Съгласявате се да получите един имейл в отговор (чл. 6, пар. 1, буква „а“ от GDPR). Използвам адреса ви само за този отговор и изтривам заявката 90 дни след изпращането му, освен ако не ми пишете. Не се добавяте в никакъв списък.
