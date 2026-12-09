# 🛠️ ACME Workshop

**Tools and goods for people who make things.**

A full-scale storefront built with Vite, React, TypeScript, React Router, and Tailwind CSS — with a live switch between **two complete visual versions** of the entire site.

**Live site:** **[john-nelsongreat.github.io/acme](https://john-nelsongreat.github.io/acme/)**

![ACME Workshop — Version 2 home page](docs/compare/v2-home.jpg)

## 🎭 Two versions, one codebase

| | Version 1 — Illustrated | Version 2 — Photography |
| --- | --- | --- |
| Git tag | `v1.0` | `v2.0` (current) |
| Product art | Generated SVG data URIs | 12 real product photos |
| Journal art | Emoji tiles on warm gradients | 3 real photographs |
| Story image | Illustrated panel | Real workshop photo |
| Assets | Fully offline | Fully offline (photos bundled locally) |

Tap the floating **V1 / V2** pill in the bottom-right corner of any page to switch instantly. The choice is saved to `localStorage`, so it survives reloads. The switch is available on every route, desktop and mobile.

## 📸 Page-by-page comparison

Every screenshot below was captured from the running app by `scripts/comparison-shots.mjs` at **1440 × 960** (mobile at **390 × 844**), with all lazy images settled first.

| Page | Version 1 — Illustrated | Version 2 — Photography |
| --- | --- | --- |
| **Home**<br><sub>Hero, trust strip, shop preview, story, journal</sub> | ![Home — illustrated](docs/compare/v1-home.jpg) | ![Home — photography](docs/compare/v2-home.jpg) |
| **Shop**<br><sub>12 products, category filters, search, sorting</sub> | ![Shop — illustrated](docs/compare/v1-shop.jpg) | ![Shop — photography](docs/compare/v2-shop.jpg) |
| **Product detail**<br><sub>Gallery image, rating, quantity, related items</sub> | ![Product — illustrated](docs/compare/v1-product.jpg) | ![Product — photography](docs/compare/v2-product.jpg) |
| **Cart**<br><sub>Line items, quantity controls, free-shipping meter</sub> | ![Cart — illustrated](docs/compare/v1-cart.jpg) | ![Cart — photography](docs/compare/v2-cart.jpg) |
| **Checkout**<br><sub>Contact, shipping, demo payment, order summary</sub> | ![Checkout — illustrated](docs/compare/v1-checkout.jpg) | ![Checkout — photography](docs/compare/v2-checkout.jpg) |
| **Journal**<br><sub>Featured entry plus four full articles</sub> | ![Journal — illustrated](docs/compare/v1-journal.jpg) | ![Journal — photography](docs/compare/v2-journal.jpg) |
| **About**<br><sub>Story, values, timeline, visit information</sub> | ![About — illustrated](docs/compare/v1-about.jpg) | ![About — photography](docs/compare/v2-about.jpg) |
| **Mobile home**<br><sub>390 px layout with section navigation</sub> | ![Mobile — illustrated](docs/compare/v1-mobile.jpg) | ![Mobile — photography](docs/compare/v2-mobile.jpg) |

## ✨ What is inside

- **Storefront** — 12 products across Tools, Home, Apparel, and Accessories, with live search, four category filters, and four sort modes.
- **Product pages** — large artwork, ratings, quantity stepper, add-to-cart, SKU details, and related products.
- **Shared cart** — a `useSyncExternalStore` store persisted to `localStorage`; quantities merge, badges update live, and a progress bar shows how close you are to free shipping.
- **Checkout** — contact, shipping, and demo payment fields with native validation, then an inline confirmation with an order number and next steps. No real payment is ever taken.
- **Journal** — an index with a featured entry and four complete articles on care, sharpening, sourcing, and buying once.
- **Support pages** — shipping, returns, lifetime repairs, FAQ, careers, privacy, terms, about, and contact, all with real content and working navigation.
- **Deep links** — footer category links preselect the shop filter (`/?category=Tools#shop`), and breadcrumbs do the same.
- **Polish** — toast notifications, 404 page, sticky header, mobile navigation row, reduced-motion support, and a persisted V1/V2 switch.

## 🧱 Tech stack

| Layer | Choice |
| --- | --- |
| Build tool | Vite 8 |
| UI | React 19 + TypeScript (strict) |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` |
| State | `useSyncExternalStore` + `localStorage` |
| Verification | Puppeteer Core driving headless Chrome |
| Runtime assets | None — photos, fonts, and art are all local or system |

## 🗺️ Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/product/:id` | Product detail |
| `/cart` | Cart |
| `/checkout` | Demo checkout + confirmation |
| `/journal` | Journal index |
| `/journal/:slug` | Journal entry |
| `/about` | Story, values, timeline |
| `/contact` | Contact form |
| `/shipping` | Shipping policy |
| `/returns` | Returns and exchanges |
| `/repairs` | Lifetime repairs |
| `/faq` | Frequently asked questions |
| `/careers` | Open roles |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `*` | 404 |

## 📁 Project structure

```text
acme-webshop/
├─ docs/
│  ├─ compare/              # V1/V2 screenshots used above
│  └─ IMAGE-CREDITS.md      # Photo authors and licenses
├─ public/
│  ├─ products/             # 12 product photographs
│  ├─ journal/              # 3 journal photographs
│  ├─ workshop.jpg          # Story / about photograph
│  └─ images-manifest.json
├─ scripts/
│  ├─ smoke.mjs             # 47-check headless Chrome test
│  ├─ comparison-shots.mjs  # Regenerates the comparison gallery
│  ├─ fetch-images.mjs      # Re-downloads the 16 photos
│  ├─ fetch-credits.mjs     # Rebuilds the credits table
│  └─ wait-port.ps1         # Dev-server readiness helper
├─ src/
│  ├─ components/           # Header, Footer, ProductCard, ProductImage,
│  │                        # PostArt, VersionSwitch, Toaster, ScrollToTop
│  ├─ pages/                # Home, Product, Cart, Checkout, Journal,
│  │                        # JournalPost, About, Contact, Info, NotFound
│  ├─ util/                 # products, posts, cart, toast, format,
│  │                        # version, art
│  ├─ App.tsx
│  ├─ index.css
│  ├─ main.tsx
│  └─ types.ts
├─ index.html
├─ package.json
├─ tsconfig.json
└─ vite.config.mts
```

## 🚀 Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run typecheck  # strict TypeScript check
```

### Verify it yourself

```bash
node scripts/smoke.mjs
```

This launches headless Chrome and runs **47 checks** against the real rendered app:

- all 16 photos served, all 18 home images rendered
- V1/V2 switch in both directions
- category filters, deep links, search, and sorting
- add-to-cart toast, cart badge, quantity merge
- checkout submission, order confirmation, empty-cart redirect
- all 12 product pages and 13 content pages
- contact form submission
- mobile overflow check
- zero console errors and zero uncaught page errors

Set `SMOKE_BASE` to test another origin, such as the deployed site:

```powershell
$env:SMOKE_BASE='https://john-nelsongreat.github.io/acme'; node scripts/smoke.mjs
```

### Deployment

Pushing to `main` builds and deploys the site to GitHub Pages through `.github/workflows/deploy.yml`. Production assets are scoped to the `/acme/` project subpath, and `dist/404.html` mirrors `index.html` so SPA deep links such as `/cart` and `/journal/end-grain-board-care` render correctly.

### Regenerate the comparison gallery

```bash
node scripts/comparison-shots.mjs
```

Writes all 16 images in `docs/compare/` from the running dev server.

## 🖼️ Image credits

The 16 photographs are downloaded from **Wikimedia Commons** and stored locally in `public/`; the site makes no external image requests at runtime. Each remains under the license listed on its source page.

See **[docs/IMAGE-CREDITS.md](docs/IMAGE-CREDITS.md)** for the full table of files, authors, and licenses (CC BY, CC BY-SA, CC0, and public domain).

The Version 1 illustrations are generated in the browser by `src/util/art.ts` — no external art assets.

## 📌 Version history

| Tag | Summary |
| --- | --- |
| `v1.0` | Illustrated storefront: SVG product art, emoji journal tiles, full cart and checkout |
| `v2.0` | Real photography, four journal articles, nine new content pages, working deep links, live V1/V2 switch |

---

Built by hand, mostly. This is a demonstration storefront — no real orders or payments are processed.
