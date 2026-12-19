# Beauty Zone Salon — Sample Website

A complete sample website for **Beauty Zone Salon**, Purana College Road, Rubani Plaza, Mandian, Abbottabad (ladies salon / bridal studio). Built with Next.js (App Router) + TypeScript. English only, luxurious pink/gold/maroon bridal design.

## What's inside

- **Home** — hero, New Year 50% OFF offer banner, all services, why-us section
- **Services & Packages** — list page + a detail page for each service (Bridal, Engagement, Mehndi, Barat, Walima, Party, HD Makeup, Bridal Hairstyling, Hair/Skin/Nails/Aesthetics)
- **About** — salon story (placeholder to fill with real details)
- **Book Appointment** — form (name, service, date, time, note) that opens WhatsApp to **923419563645** with the booking pre-filled in English
- **Contact** — address, phone/WhatsApp, Google Maps directions link, opening hours
- **FAQ** — booking, bridal dates, offer questions
- Floating WhatsApp "Book Appointment" button on every page

## Edit everything in ONE file

All salon data lives in **`src/data/salon.ts`** — name, phone, WhatsApp number, address, timings, services, package prices, offer banner, about text and FAQs. Change it there and every page updates.

⚠️ Items marked `[PLACEHOLDER]` must be replaced with real information before publishing — especially **package prices** and **opening hours** (not invented in this sample). Set `showOffer: false` in the data file to hide the New Year offer banner when it ends.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Beauty Zone Salon website"
git branch -M main
git remote add origin https://github.com/<your-username>/beauty-zone-salon.git
git push -u origin main
```

(Create the empty `beauty-zone-salon` repository on GitHub first. `node_modules` and `.next` are already git-ignored.)

## Deploy on Vercel

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project** and import the `beauty-zone-salon` repository.
3. Keep the default settings (Framework: Next.js) and click **Deploy**.
4. Every future `git push` redeploys the live site automatically — so price/timing edits in `src/data/salon.ts` go live on push.

## GitHub Pages deployment

This project is configured for GitHub Pages (public repo `beauty-zone-salon`) via
`.github/workflows/deploy.yml`. Pushing to `main` builds a static export and
deploys it to https://python1139141-alt.github.io/beauty-zone-salon/

The workflow sets `NEXT_PUBLIC_BASE_PATH=/beauty-zone-salon` so asset paths work under
the repo subpath. Local development is unaffected: `npm run dev` serves at
http://localhost:3000/ as usual. If you build locally with
`NEXT_PUBLIC_BASE_PATH=/beauty-zone-salon npm run build`, the exported `out/` must be
previewed under the `/beauty-zone-salon/` path (e.g. serve the parent folder), otherwise
CSS/JS assets will 404.

One-time setup after creating the repo: Settings → Pages → Source:
"GitHub Actions".
