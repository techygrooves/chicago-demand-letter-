# Georgia Demand Letter

Attorney demand letter website for Georgia, provided by **The Reynolds Law Firm, PLLC** through
attorney **Willie Reynolds, Esq.** It is a structural and visual copy of the Florida site (floridademandletter.com),
with the same design, pages, intake form and disclaimers, adapted for Georgia. No phone numbers are shown anywhere;
visitors reach the firm by email or the intake form.

Branding is a neutral service brand (**Georgia Demand Letter**) that names the providing firm and responsible
attorney in the footer, About page and disclaimer.

## Stack

- [Astro](https://astro.build) 5, static output (`dist/`), no server needed
- Styles, fonts and scripts are plain static files in `public/assets/`
- Intake form posts to Formspree (once configured)
- No cookies, analytics or trackers (matches the privacy policy)

## Commands

```bash
npm install
npm run dev           # local dev server on http://localhost:4321
npm run build         # build static site into dist/
npm run preview       # serve the built site
npm run check:launch  # list config values that must be filled before launch
```

## Where things live

| Path | What |
|---|---|
| `src/config/site.ts` | **All** firm, attorney, contact, price, domain and form settings |
| `src/layouts/Base.astro` | `<head>`, structured data, header, footer, attorney-advertising text |
| `src/pages/*.astro` | The 11 pages (home, how-it-works, disputes, pricing, about, faq, contact, get-started, disclaimer, privacy, terms) |
| `src/config/faq-jsonld.ts` | FAQ structured data for search engines. Keep in step with `faq.astro` answers |
| `public/assets/js/intake.js` | 4-step intake form logic (reads endpoint and email from `site.intake` / `site.email`) |
| `public/og-image.png` | Social sharing image |

Most of the markup carries `data-astro-cid-*` attributes. They are what the stylesheets target, so keep them when
editing.

## Launch checklist

1. **Confirm the license link.** The About page and disclaimer state Mr. Reynolds is admitted in Georgia and Florida
   and link to the State Bar of Georgia (`site.licenseLookup.url`). Point it at the bar's member directory page.
2. **Fill in placeholders** in `src/config/site.ts`: office street address, city and ZIP, email, firm website.
   `npm run check:launch` lists anything still missing.
3. **Create a Formspree form** for this site and set `intake.provider: 'formspree'` and `intake.endpoint`. Then send a
   test request and confirm it arrives. Until then the form sends nothing and offers "email / call us" instead.
4. **Confirm the domain** (`site.url` in `site.ts` and `site` in `astro.config.mjs`, currently
   `https://www.georgiademandletter.com`).
5. **Attorney review.** Mr. Reynolds should read every page, including the adapted biography on the About page and
   the disclaimer, terms and privacy pages, and approve them before the site goes live.
6. Deploy `dist/` to the host (Hostinger like the Florida site, or Netlify) and point the domain at it.
