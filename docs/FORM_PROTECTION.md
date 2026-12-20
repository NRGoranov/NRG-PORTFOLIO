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

## Privacy notice amendments
The English text is in `src/app/privacy/page.tsx`. The site has no Bulgarian privacy page; these are drafts for one, or for review. Neither language has had legal review.

**Форма за контакт (изменено изречение).** Ако посочите имейл адрес, получавате и автоматично потвърждение с опциите, които сте избрали. То не повтаря вашето име, телефон или бележка.

**Защита от ботове.** Формата за контакт използва Cloudflare Turnstile, за да различава хората от автоматичните изпращачи. Когато отворите и изпратите формата, Cloudflare получава технически данни за вашия браузър и връзка, включително IP адреса ви, а моят сървър изпраща резултата и IP адреса ви на Cloudflare за проверка. Основанието е легитимен интерес за предотвратяване на злоупотреби (чл. 6, пар. 1, буква „е“ от GDPR). Cloudflare, Inc. обработва тези данни по своите условия за обработване на данни и може да го прави в САЩ.

**Три писмени наблюдения** (важи само ако услугата е пусната). Ако поискате наблюдения, сървърът ми изпраща по имейл адреса на сайта ви, вашия имейл и бележката, ако добавите такава. Съгласявате се да получите един имейл в отговор (чл. 6, пар. 1, буква „а“ от GDPR). Използвам адреса ви само за този отговор и изтривам заявката 90 дни след изпращането му, освен ако не ми пишете. Не се добавяте в никакъв списък.
