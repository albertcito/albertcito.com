# Grown

Static site for the novel *Grown* by Albert Tjornehoj. English is `/grown/`. Spanish is `/es/grown/`.

## Commands

```bash
npm install
npm run dev
npm test
npm run generate
npm run qr
npx serve .output/public
```

`npm run generate` builds a GitHub Pages site into `.output/public`.

## Book QR codes

`npm run qr` runs `scripts/generate-qr.mjs`. It writes the two print QR codes and checks them:

| File | Encodes |
|---|---|
| `public/qr/from-book-en.png` | `https://albertcito.com/from-book` |
| `public/qr/from-book-es.png` | `https://albertcito.com/es/from-book` |

Each PNG is 1024 x 1024 px, plain black on white, error correction Q, with a quiet zone of at least 4 modules. Every module is a whole number of pixels, so the edges stay sharp in print. After writing a file, the script decodes it again and exits with an error if the result is not the exact URL, or if the size, colors, or quiet zone are off. A passing run prints `OK` for both files.

To change a URL, edit the `codes` list at the top of `scripts/generate-qr.mjs`, run `npm run qr`, and commit the new PNGs. The codes themselves never change unless the URL does, so a printed book keeps working as long as the `/from-book` and `/es/from-book` pages stay up.

Those pages (`app/pages/from-book.vue`) redirect to `/grown/` and `/es/grown/` with `location.replace`, after the Cloudflare beacon has had time to count the visit. Scans from the book show up in Cloudflare Web Analytics as `/from-book/` and `/es/from-book/`, apart from normal visits. They are `noindex, nofollow` and are not in `public/sitemap.xml`.

## Deploy

Push to `main`. The workflow in `.github/workflows/deploy.yml` publishes `.output/public`. In the repository settings, set Pages to **GitHub Actions**.

`public/CNAME` is `albertcito.com`. Pointing that domain at this project replaces the site currently served there. Add the DNS records GitHub shows for the custom domain, then enable it under Pages settings. This repository does not change DNS by itself.

`/`, `/grow`, `/es`, and `/es/grow` are static redirect pages. GitHub Pages cannot send a real HTTP 301, so those files use a meta refresh.

## Not wired yet

Cloudflare Web Analytics loads on production builds only, through `$production` in `nuxt.config.ts`. It sets no cookies, so the site has no cookie banner. `npm run dev` does not load it. The face-to-face rain image stays on the page. The trailer control stays hidden until a video exists. Copy `.env.example` to `.env` before `npm run dev` or `npm run generate`. The chapter form posts the address to Brevo: English uses `NUXT_PUBLIC_BREVO_FORM_URL_EN`, Spanish uses `NUXT_PUBLIC_BREVO_FORM_URL_ES`. After Brevo accepts it, the form links to `/grown/download` or `/es/grown/download`. Those pages are up. English downloads the English PDF and EPUB. Spanish downloads the Spanish PDF and EPUB.

`/grown/continue` and `/es/grown/continue` redirect to the values in `app/utils/continueDestination.ts`. Those values are the Get the Book section for now. A link such as `/grown/continue?utm_source=sample-pdf` keeps the query string. `/privacy` and `/es/privacy` explain the chapter email and analytics consent. Store links live in `app/utils/retailers.ts` (`name`, `format`, `icon`, `url`, `status`). `planned` shows a muted button, `live` uses `url`, and `hidden` is omitted.
