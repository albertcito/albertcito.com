# Grown

Static site for the novel *Grown* by Albert Tjornehoj. English is `/grown/`. Spanish is `/es/grown/`.

## Commands

```bash
npm install
npm run dev
npm test
npm run generate
npx serve .output/public
```

`npm run generate` builds a GitHub Pages site into `.output/public`.

## Deploy

Push to `main`. The workflow in `.github/workflows/deploy.yml` publishes `.output/public`. In the repository settings, set Pages to **GitHub Actions**.

`public/CNAME` is `albertcito.com`. Pointing that domain at this project replaces the site currently served there. Add the DNS records GitHub shows for the custom domain, then enable it under Pages settings. This repository does not change DNS by itself.

`/`, `/grow`, `/es`, and `/es/grow` are static redirect pages. GitHub Pages cannot send a real HTTP 301, so those files use a meta refresh.

## Not wired yet

Google Analytics (`G-Y9314TSQLP`) loads on the production site after the visitor accepts the notice. `npm run dev` does not load it unless `NUXT_PUBLIC_GTAG_DEBUG=true`. Declining leaves the site, the chapter form, and the PDF button working. The face-to-face rain image stays on the page. The trailer control stays hidden until a video exists. Copy `.env.example` to `.env` before `npm run dev` or `npm run generate`. The chapter form posts the address to Brevo: English uses `NUXT_PUBLIC_BREVO_FORM_URL_EN`, Spanish uses `NUXT_PUBLIC_BREVO_FORM_URL_ES`. After Brevo accepts it, the form links to `/grown/download` or `/es/grown/download`. Those pages are up. English downloads the English PDF and EPUB. Spanish downloads the Spanish PDF and EPUB.

`/grown/continue` and `/es/grown/continue` redirect to the values in `app/utils/continueDestination.ts`. Those values are the Get the Book section for now. A link such as `/grown/continue?utm_source=sample-pdf` keeps the query string. `/privacy` and `/es/privacy` explain the chapter email and analytics consent. Store links live in `app/utils/retailers.ts` (`name`, `format`, `icon`, `url`, `status`). `planned` shows a muted button, `live` uses `url`, and `hidden` is omitted.
