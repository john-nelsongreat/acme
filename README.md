# ACME Workshop

A full-scale storefront for tools and goods for people who make things — with two complete visual versions you can switch between live.

## Versions

| Version | Look | Where |
| --- | --- | --- |
| **V1 — Illustrated** | Generated SVG artwork for every product and journal entry | Git tag `v1.0` |
| **V2 — Photography** (default) | Real, locally stored photographs | Current `main` / tag `v2.0` |

Tap the floating **V1 / V2** button in the bottom-right corner of any page to switch the entire site instantly. The choice is saved to `localStorage`, so it survives reloads.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **React Router 7** for client-side routing
- **Tailwind CSS 4** via the official Vite plugin
- Cart state shared through a tiny `useSyncExternalStore` store, persisted to `localStorage`

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, category filters, live search, sorting, product grid, story, journal, newsletter |
| `/product/:id` | Product detail with quantity picker and related items |
| `/cart` | Cart with quantity controls, free-shipping meter, summary |
| `/checkout` | Demo checkout with validation and order confirmation |
| `/journal` | Journal index with featured entry |
| `/journal/:slug` | Full journal entry |
| `/about` | Story, values, timeline, visit info |
| `/contact` | Contact form with success state and shop details |
| `/shipping` | Shipping rates, tracking, packaging, delays |
| `/returns` | 30-day return policy and how to start one |
| `/repairs` | Lifetime repair policy and how to request one |
| `/faq` | Common questions |
| `/careers` | Open roles and how to apply |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `*` | 404 |

Every navigation and footer link resolves to one of these pages. Category links (`/?category=Tools#shop`) deep-link into the filtered shop.

## Images

All 16 photographs are downloaded from **Wikimedia Commons** under their respective free licenses and stored locally:

- `public/products/1.jpg` … `public/products/12.jpg` — product photos
- `public/journal/1.jpg` … `public/journal/3.jpg` — journal photos
- `public/workshop.jpg` — about/story photo

`scripts/fetch-images.mjs` documents the source URL for each file and can re-download them. No external image requests are made at runtime.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
npm run preview
npm run typecheck

node scripts/fetch-images.mjs   # re-download the 16 photos
node scripts/smoke.mjs          # 47-check headless Chrome test
```

## Verification

`scripts/smoke.mjs` drives a real headless Chrome instance and checks 47 behaviors, including:

- All 16 photos are served and every home image loads
- V1/V2 switch changes product art in both directions
- Category filters and deep links work
- Cart add/merge/quantity/badge flow
- Checkout form submission and confirmation
- Empty cart and empty-checkout redirect
- All 13 content pages and all 12 product pages render
- Contact form submits
- No horizontal overflow on mobile
- No console errors or uncaught page errors

Screenshots of every page are written to `screenshots/`.
