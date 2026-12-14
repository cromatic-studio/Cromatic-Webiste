# Cromatic website

One-page site for Cromatic, built with Next.js (App Router) to the Cromatic Brand Guidelines (Website Edition v1.0).

## Run

The site lives in `frontend/`.

```bash
cd frontend
npm install
npm run dev      # local development at http://localhost:3000
npm test         # unit and component tests (Vitest)
npm run build    # production build (static page)
npm run start    # serve the production build
```

## Booking pop-up (cal.id)

Set your cal.id booking page in `frontend/src/config.js`:

```js
export const BOOKING_URL = 'https://cal.id/cromatic/discovery-call';
```

Every "Start a project" button opens cal.id's booking pop-up (`data-cal-link="cromatic/discovery-call"`, loaded from `https://cal.id/embed-link/embed.js` in `frontend/src/lib/booking.js`). If the script is blocked or slow, the button opens the booking page in a new tab instead.

## Content and assets

All copy, project details and asset paths live in `src/content.js`. Asset paths are relative to `public/`.

- **Project screenshots:** `public/work/` at 1600×1000 (16:10). Every screenshot needs `imageAlt` text; `url` adds a "Visit site" link.
- **Reels:** `public/reels/` per reel: `reel-N.mp4` (full reel, played with sound on tap), `reel-N-preview.mp4` (muted loop of 15 s or less), `reel-N.jpg` (poster), and optionally a `.vtt` captions file set as `captions`.

Web versions of the reels were made with ffmpeg from the originals in `Reel/`:

```bash
ffmpeg -i in.mp4 -vf "fps=30" -c:v libx264 -preset slow -crf 22 -maxrate 3300k -bufsize 6600k -c:a aac -b:a 128k -movflags +faststart reel-N.mp4  # 1080x1920; set maxrate so the file stays under Cloudflare's 25 MiB limit
ffmpeg -i in.mp4 -t 12 -an -vf "scale=540:960,fps=30" -c:v libx264 -crf 29 -movflags +faststart reel-N-preview.mp4
ffmpeg -ss 1.5 -i in.mp4 -frames:v 1 -vf scale=720:-1 -q:v 3 reel-N.jpg
```

`npm test` fails if `src/content.js` points at a file that is missing from `public/`.

## Contact details

Fill in `CONTACT` in `src/config.js` (email, phone, Instagram URL, LinkedIn URL). Empty values are hidden, so the closing section shows only what you add.

## Other content

`src/content.js` also holds the studio intro, each service's "What's included" list, the tools list and the FAQ. Lines marked `// confirm` are drafts waiting for your confirmation.

**Live website previews:** each work item's `capture` is a full-page screenshot (`public/work/*-full.jpg`, 1200 px wide) with its pixel height in `captureHeight`. It scrolls inside the card while in view and opens in a full-page viewer on click.

## SEO

- **Set your domain.** Canonical links, the sitemap, `robots.txt`, social cards and structured data all use the production URL. It is read from `SITE_URL`, or picked up automatically from Netlify (`URL`) or Vercel (`VERCEL_PROJECT_PRODUCTION_URL`). Set `SITE_URL=https://your-domain` if you host anywhere else; without it the build uses `http://localhost:3000`. It is set in `frontend/.env.production` (currently the `workers.dev` URL); change it there when you attach a custom domain.
- **Search Console and Bing.** Set `GOOGLE_SITE_VERIFICATION` and/or `BING_SITE_VERIFICATION` to the token each tool gives you, rebuild, verify, then submit `https://your-domain/sitemap.xml`.
- **Standalone pages.** `/services`, `/work`, `/reels` and `/faq` are real pages with their own title, description, canonical and sitemap entry, and the nav links to them instead of `#` anchors. Their titles and descriptions live in `PAGES` in `src/lib/seo.js`.
- **What the build emits:** title and description, canonical, Open Graph and Twitter cards with `src/app/opengraph-image.png` (1200×630), robots rules with large image previews, `/robots.txt`, `/sitemap.xml` (with image entries), `/manifest.webmanifest`, a 404 page, and schema.org JSON-LD (Organization with logo, services and contact, WebSite, WebPage, a VideoObject per reel, the portfolio as an ItemList, and the FAQ). All of it lives in `src/lib/seo.js` and `src/app/{robots,sitemap,manifest}.js`.
- **Contact details feed the structured data:** filling `CONTACT` in `src/config.js` adds your email, phone and social profiles (`sameAs`) to the Organization markup.
- Check the live page with Google's [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/).

## Offline page

`public/sw.js` registers a service worker (from `src/app/layout.jsx`) that serves `public/offline.html` when a visitor loses connection. Bump `CACHE` in `sw.js` when you change the offline page.

## Brand assets

Logos are in `public/brand/`. The favicon and C mark are cropped from the reversed logo by `scripts/make-icons.py` (never redrawn). Design tokens are in `src/styles/tokens.css`.
