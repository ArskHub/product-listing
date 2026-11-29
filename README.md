# ShopDemo — Product Listing & Discovery

A responsive product catalog built with **Next.js 16 (App Router)** and **TypeScript**, using the public [DummyJSON Products API](https://dummyjson.com/docs/products). Users can browse products, filter by category, search with a debounced input, page through results, and open a detail page for each product. The UI follows the provided wireframe (header with search, category pills, product cards, detail page with gallery and "Add to Cart").

- **Live demo:** (https://product-listing-hazel-psi.vercel.app/)
- **Repository:** (https://github.com/ArskHub/product-listing.git)

---

## 1. Features

### Product listing
- Responsive grid: 2 columns on phones, 3 on tablets, 4 on large screens.
- Each card shows the thumbnail, title, category, price, original (pre-discount) price, an "xx% OFF" badge, rating with review count, and an out-of-stock label when relevant.
- Result summary ("Showing 13–24 of 194 products for "phone" in Smartphones").
- Pagination with prev/next arrows and page numbers (with ellipses for long ranges) on larger screens, and a compact "Page X of Y" view on phones. It keeps the active category and search query.

### Category filtering
- Categories are loaded from `/products/categories`.
- Shown as a row of pill links, as in the wireframe. The row wraps on desktop and scrolls horizontally on mobile and tablet, where the active pill is scrolled into view automatically.
- An "All" pill clears the category.
- Changing the category resets pagination to page 1.

### Search (optional, implemented)
- The search bar lives in the header (as in the wireframe), searches `/products/search?q=`, and works together with pagination.
- On the listing it updates results as you type. On the detail page it only navigates on Enter, so users aren't pulled away mid-typing.
- **Debounced (400 ms)** while typing. Pressing Enter searches right away, and the clear button resets the query.
- A new query resets pagination to page 1. Typing uses `router.replace`, so the browser history isn't flooded with one entry per keystroke.
- **Search + category work together.** DummyJSON has no endpoint for this, so it's handled on the server (see [Technical decisions](#5-technical-decisions)).

### Product detail (recommended, implemented)
- Dynamic route `/products/[id]` laid out like the wireframe: an image gallery with thumbnails, title, rating with review count, price, original price and discount, description, brand, category, stock availability, and an "Add to Cart" button.
- A "Product Details" section with a specs table (SKU, weight, dimensions, minimum order, warranty, shipping, returns), tags and customer reviews.
- A "Back to Products" link, and a category link that opens the listing filtered by that category.
- Invalid IDs (`/products/abc`, `/products/-1`) and missing products (`/products/99999`) show a dedicated "Product not found" page.
- Per-product `<title>` and description metadata.

### UI states
| State | How it's handled |
| --- | --- |
| Initial | `/` shows the first page of all products. |
| Loading | Skeleton cards that match the real layout. The page heading is part of the static shell, so it renders instantly. |
| Error | The results area shows an inline error with a **Try again** button. Search, categories and navigation stay usable. A route-level `error.tsx` covers the detail page. |
| Empty | A message tailored to the filters ("No products found matching "xyz" in Laptops"), with "Clear filters" / "Search all categories" actions. |
| Out-of-range page | `?page=999` shows a "This page doesn't exist" message with a link to page 1. |
| Categories fail | The listing still works with "All products" only, plus a small notice. |

### Accessibility & UX
- Semantic landmarks, `aria-current` on the active category and page, labelled search form, `role="status"`/`role="alert"` on state messages, and screen-reader text for loading and original prices.
- Whole-card click target via a "stretched link", so only one link per card is announced.
- All filter state lives in the URL, so every view can be shared and bookmarked, and the browser back/forward buttons work.

---

## 2. Tech stack

| | |
| --- | --- |
| Framework | Next.js 16.4 (App Router, Turbopack, Cache Components / Partial Prerendering) |
| Language | TypeScript 5 (strict) |
| UI | React 19 |
| Styling | Tailwind CSS v4 |
| Images | `next/image` (remote pattern for `cdn.dummyjson.com`) |
| Fonts | Geist via `next/font` |
| Linting | ESLint 9 + `eslint-config-next` |

**No extra runtime dependencies were added.** Data fetching, caching, debouncing and pagination are built on top of Next.js and React primitives, which keeps the bundle small and avoids extra libraries for a small scope like this.

---

## 3. Getting started

**Requirements:** Node.js ≥ 20.9 and npm.

```bash
git clone <repository-url>
cd product-listing
npm install
npm run dev
```

Open <http://localhost:3000>. No environment variables are needed, because the app uses the public DummyJSON API.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build (run `build` first). |
| `npm run lint` | Run ESLint. |

### Deploying
The project deploys to Vercel with zero configuration: import the repository and keep the defaults.

---

## 4. Project structure

```
src/
├── app/                          # Routes (App Router)
│   ├── layout.tsx                # Root layout: header, footer, fonts, metadata
│   ├── page.tsx                  # Listing page (static shell + <Suspense> for URL-driven content)
│   ├── error.tsx                 # Route-level error boundary with retry
│   ├── not-found.tsx             # Global 404
│   └── products/[id]/
│       ├── page.tsx              # Product detail (dynamic route + metadata)
│       └── not-found.tsx         # "Product not found" state
├── components/
│   ├── catalog/                  # Listing feature
│   │   ├── catalog.tsx           # Reads URL filters, composes sidebar/toolbar/results
│   │   ├── product-results.tsx   # Fetches a page of products; empty/out-of-range states
│   │   ├── search-bar.tsx        # Client: header search, debounced, synced with the URL
│   │   ├── category-chips.tsx    # Category pills (links)
│   │   ├── scroll-active-into-view.tsx  # Client: keeps the active pill visible on mobile
│   │   ├── pagination.tsx        # Link-based pagination
│   │   ├── results-error-boundary.tsx  # Inline error boundary (next/error catchError)
│   │   └── catalog-skeleton.tsx
│   ├── product/                  # Product card, grid, detail, gallery, add-to-cart button, skeletons
│   ├── layout/                   # Site header & footer
│   └── ui/                       # Reusable primitives: Button, Price, Rating, StateMessage, Skeleton, icons
├── hooks/
│   └── use-debounced-callback.ts
├── lib/
│   ├── api/
│   │   ├── client.ts             # fetch wrapper: URL builder, timeout, typed ApiError
│   │   └── products.ts           # DummyJSON endpoints + caching
│   ├── search-params.ts          # Parse/validate URL filters and build listing URLs
│   ├── pagination.ts             # Page-number range with ellipses (pure function)
│   └── format.ts                 # Currency, category-name and date formatting
└── types/
    └── product.ts                # API and domain types
```

UI components never call `fetch` directly. All API access goes through `lib/api`, and the URL ↔ filter logic lives in `lib/search-params.ts`.

---

## 5. Technical decisions

### The URL is the single source of truth for filters
`?q=`, `?category=` and `?page=` drive the listing. This gives shareable and bookmarkable results, working back/forward navigation, and no client-side global store. Query parameters are validated in `parseCatalogFilters`: an invalid or negative `page` falls back to 1, and the query is trimmed and length-capped. Every filter change builds its URL through one helper (`buildCatalogHref`), which is what guarantees that **category or search changes reset the page to 1** while pagination keeps the other filters.

### Server Components fetch the data; Client Components only handle interaction
The listing and the detail page are async Server Components. This means no client-side fetching waterfalls, no API calls from the browser, and a smaller JS bundle. Only the pieces that need interactivity are Client Components: the header search input, the category scroller, the image gallery, the Add to Cart button and the error boundary.

### Cache Components (`'use cache'`) to avoid duplicate requests
The project uses Next.js 16's Cache Components model (`cacheComponents: true`):
- The data functions in `lib/api/products.ts` are marked `'use cache'` with `cacheLife` (categories: `days`, products: `hours`). Identical requests are deduplicated and reused. For example, `generateMetadata` and the detail page share a single request, and revisiting a page or filter doesn't hit the API again.
- Errors are thrown rather than returned, so **failed responses are never cached**, and "Try again" really refetches.
- Product lists use DummyJSON's `select` parameter to fetch only the fields a card needs.
- The page heading is prerendered into a static shell. Content that depends on `searchParams`/`params` streams in behind `<Suspense>`.

### No stale results when filters change
The results `<Suspense>` boundary and its error boundary are keyed by the active filters. When the URL changes, React remounts that subtree, so the skeleton appears immediately instead of showing the previous filter's products. The previous results are never displayed with the new filter labels.

### Debounced search without race conditions
`useDebouncedCallback` debounces the *navigation*, not a copy of the state, so there is no extra render cycle and no stale-closure bug. The search bar keeps local input state but reconciles with the URL. If the query changes from outside (back button, "Clear filters" link), the input updates. Its own pending updates are recognised and don't overwrite what the user is still typing.

### Search inside a category
DummyJSON can search *or* filter by category, but not both. When both are active, the app loads that category once (with `limit=0`, at most a few dozen items, cached), filters it on the server by title, description, brand and tags, and paginates the result itself. In every other case the API's own pagination (`limit`/`skip`) is used.

### Resilient error handling
- `fetchJson` adds a 10 s timeout and turns network failures and non-2xx responses into a typed `ApiError`.
- A 404 from `/products/{id}` becomes `null`, which leads to `notFound()`. Other failures surface as errors with a retry.
- The results use an **inline** error boundary (`catchError` from `next/error`), so the search bar and category filter keep working when the products request fails. If categories fail, the page falls back to "All products".

---

## 6. Known limitations

- **Search relevance comes from DummyJSON.** The API matches on title and description and doesn't rank results. Search inside a category uses simple case-insensitive substring matching.
- **No sorting or price/rating filters.** These weren't in scope. The API supports `sortBy`/`order`, so sorting would be a small addition to `CatalogFilters`.
- **Light theme only.**
- **No automated tests.** The pure helpers (`getPageItems`, `parseCatalogFilters`, `buildCatalogHref`, formatters) are the natural first candidates for unit tests, followed by an end-to-end test of the filter → paginate → search flow.
- **Caching on serverless.** `'use cache'` uses an in-memory cache by default. On serverless platforms, request-time cache entries may not be shared across instances, which affects efficiency but not correctness.
- **"Add to Cart" is visual only.** It appears in the wireframe, but a cart isn't part of the requirements, so the button only shows a short "Added to Cart" confirmation and is disabled when the product is out of stock.
- **Review counts come from DummyJSON**, which includes about 3 sample reviews per product, so counts are small (e.g. "4.5 (3)").
