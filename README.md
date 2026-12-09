# ACME Workshop

A full-scale storefront for tools and goods for people who make things.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **React Router 7** for client-side routing
- **Tailwind CSS 4** (via the official Vite plugin)
- Cart state shared through a tiny `useSyncExternalStore` store, persisted to `localStorage`

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, filters, search, product grid, story, journal |
| `/product/:id` | Product detail with quantity picker and related items |
| `/cart` | Cart with quantity controls, free-shipping meter, summary |
| `/checkout` | Demo checkout form with order confirmation |
| `*` | 404 |

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
npm run preview
npm run typecheck
```

All product imagery is generated as inline SVG data URIs, so the site works fully offline with no external assets.
