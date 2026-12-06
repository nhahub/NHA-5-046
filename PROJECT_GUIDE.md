# WorkTech Project Guide

> **Better Tech. Brighter Future.**
> A laptop store built with React for the Digital Egypt Pioneers Initiative (DEPI), Round 5,
> React Front-End track, group ALX5_SWD2_S1. Instructor: Eng. Abdelwahab.

This guide explains how the project is built and why, for anyone who opens the code for the
first time: the instructor, a teammate, or a future you. For setup commands, see
[README.md](README.md). For colours, type and components, see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

---

## Contents

1. [What WorkTech does](#1-what-worktech-does)
2. [The team](#2-the-team)
3. [Tech stack](#3-tech-stack)
4. [Folder structure](#4-folder-structure)
5. [How data reaches the screen](#5-how-data-reaches-the-screen)
6. [The mock backend: db.json and JSON Server](#6-the-mock-backend-dbjson-and-json-server)
7. [Redux and localStorage](#7-redux-and-localstorage)
8. [Routing](#8-routing)
9. [Two languages and right-to-left](#9-two-languages-and-right-to-left)
10. [Styling with Tailwind](#10-styling-with-tailwind)
11. [Business rules](#11-business-rules)
12. [Quality: tests, lint, git hooks](#12-quality-tests-lint-git-hooks)
13. [Git workflow](#13-git-workflow)
14. [Known limitations](#14-known-limitations)
15. [Questions to expect in the discussion](#15-questions-to-expect-in-the-discussion)

---

## 1. What WorkTech does

A responsive store where a visitor browses laptops, filters them by real specifications, reads
the details, fills a cart and goes through a simulated checkout. Four tools help the buyer choose:

| Tool                     | What it does                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------- |
| **Laptop Finder**        | Four questions (budget, use, portability, screen), then ranked laptops with reasons |
| **Compare**              | Up to 3 laptops side by side                                                        |
| **Value Score**          | A 0–10 bar on every laptop: how much you get for the price                          |
| **Monthly installments** | 6, 12, 24 or 36 months, shown on cards and on the product page                      |

The whole store works in **English and Arabic** (right-to-left) at three screen sizes:
desktop (1440 px), tablet (834 px) and phone (390 px).

**In scope:** 17 pages plus 2 detail screens, a mock REST API, cart / wishlist / compare saved in
the browser, demo accounts, English and Arabic, deployment on Vercel.

**Out of scope:** a real backend or database, real payments, real authentication and security,
an admin dashboard.

---

## 2. The team

| Member                         | Role                                       |
| ------------------------------ | ------------------------------------------ |
| Salem Saleh                    | Team lead and integration                  |
| Asmaa Nehad Farouk             | UI kit and Home                            |
| Wassim Gomaa El-Sakka          | Catalog and product details                |
| Zein El-Din Amr El-Sayed Ahmed | Cart, checkout, compare and Finder scoring |
| Abdelrahman Hany Mohamed       | Account, orders and wishlist               |
| Fares Ahmed Mostafa Slim       | Content pages and product photos           |

---

## 3. Tech stack

| Concern      | Choice                                           | Why                                              |
| ------------ | ------------------------------------------------ | ------------------------------------------------ |
| UI           | React 18 (JavaScript)                            | The course stack                                 |
| Build        | Vite                                             | Fast dev server, simple config                   |
| Routing      | React Router (`BrowserRouter` + `Routes`)        | Same setup as the course                         |
| Shared state | Redux Toolkit + React Redux                      | Cart, wishlist, compare and the signed-in user   |
| HTTP         | Axios (`src/utils/api.js`)                       | One configured client for every request          |
| Mock API     | JSON Server 0.17 (`db.json`)                     | A real REST API without writing a backend        |
| Styling      | Tailwind CSS 4                                   | Utility classes, our design tokens in one file   |
| Languages    | i18next + react-i18next                          | English and Arabic, with RTL                     |
| Tests        | Vitest + React Testing Library                   | Fast, works with Vite                            |
| Code quality | ESLint, Prettier, Husky, lint-staged, commitlint | Same style everywhere; bad code cannot be pushed |
| Hosting      | Vercel                                           | Free, builds on every push                       |

---

## 4. Folder structure

The structure follows the course project: components, pages, redux and utils.

```text
Work_Tech/
├── db.json                 # the mock database (JSON Server)
├── index.html              # the one HTML page; fonts are loaded here
├── public/images/          # product and accessory photos
├── src/
│   ├── main.jsx            # entry: BrowserRouter, Redux Provider, i18n, index.css
│   ├── App.jsx             # every <Route> of the store
│   ├── index.css           # Tailwind + design tokens + base styles
│   ├── components/
│   │   ├── Layout/         # Layout (frame), Navbar, Footer
│   │   ├── ui/             # the UI kit: Button, Input, Badge, Price, Rating, Drawer, Tabs …
│   │   ├── products/       # ProductCard, ProductListing, filters, gallery, specs tabs
│   │   ├── cart/           # CartLine, CartSummary, PromoCode, free-shipping bar
│   │   ├── account/        # sign in, register, profile, addresses, RequireAuth
│   │   └── orders/         # order card, items, status badge, cancel
│   ├── pages/              # one folder per page: Home, Products, Cart, Checkout …
│   ├── redux/              # store, persistence, and the 4 slices
│   ├── hooks/              # useForm, useCatalogFilters, useCheckout, useProductCardActions, useAddToCart
│   ├── utils/              # api.js, formatPrice, cartTotals, catalogParams, scoreLaptops …
│   ├── constants/          # routes, business numbers, order statuses, categories
│   ├── i18n/               # i18n.js + locales/en/*.json and locales/ar/*.json
│   ├── assets/             # the logo
│   └── test/               # test setup and helpers
```

Rules that keep it tidy:

- **A page is thin.** It loads its data and puts components together. Reusable pieces live in `components/`.
- **No text in JSX.** Every visible string comes from `t('key')`, so it exists in both languages.
- **No hand-written links.** Use `PATHS`, `productPath(id)`, `orderPath(id)` from `constants/routes.js`.
- **No hand-formatted prices.** Use `<Price>` or `formatPrice(value, language)`.
- **Business numbers in one place:** `constants/commerce.js` (free-shipping threshold, fees, limits).
- Imports are relative (`../../utils/api`), like the course.

---

## 5. How data reaches the screen

Every page that shows server data follows the same pattern, taken from the course:
`api.get` inside `useEffect`, with the result kept in `useState`.

```text
db.json ──► JSON Server (port 3001) ──► api.get('/orders') ──► useState ──► JSX
                                         (utils/api.js)        orders, loading, error
```

`src/utils/api.js` creates one Axios client. Its base URL comes from `.env`
(`VITE_API_URL`), so moving to a real server later means changing one line:

```js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  timeout: 10000,
  paramsSerializer: { indexes: null }, // brand=asus&brand=dell, the way JSON Server reads lists
});
```

A page then loads its data like this (`pages/Orders/Orders.jsx`):

```js
const [orders, setOrders] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(false);
const [reload, setReload] = useState(0);

useEffect(() => {
  let ignore = false;

  const getOrders = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await api.get('/orders', { params: { userId: user.id } });
      if (!ignore) setOrders(response.data);
    } catch {
      if (!ignore) setError(true);
    } finally {
      if (!ignore) setLoading(false);
    }
  };

  getOrders();
  return () => {
    ignore = true;
  };
}, [user.id, reload]);
```

- **`reload`:** the "Try again" button runs `setReload((count) => count + 1)`. A new value
  re-runs the effect and loads the data again.
- **`ignore`:** if the visitor changes a filter fast, or leaves the page before the answer
  arrives, the old answer is ignored and cannot overwrite the new one.

### The four states of every data view

Every view that shows data handles all four:

| State       | What the visitor sees                                   |
| ----------- | ------------------------------------------------------- |
| **loading** | Skeletons in the shape of the content (never a spinner) |
| **error**   | `<ErrorState>` with a "Try again" button                |
| **empty**   | `<EmptyState>`: what is empty and what to do next       |
| **success** | The data                                                |

### Filters live in the URL

The catalog keeps filters, sort, search and paging in the URL:
`/products?brand=asus&ram=16&sort=price-asc`. So a filtered list can be shared, bookmarked,
and the browser Back button works. `hooks/useCatalogFilters.js` reads and writes the URL;
`utils/catalogParams.js` turns the URL into JSON Server parameters (`price_gte`, `_sort`, `_limit` …).
The list loads again whenever the URL changes. "Load more" raises `_limit`, so the whole list stays
on screen.

---

## 6. The mock backend: db.json and JSON Server

We have no real backend. **JSON Server** reads `db.json` and serves it as a REST API:
each top-level key becomes an endpoint.

```bash
npm run api    # JSON Server on http://localhost:3001, watching db.json
```

| Collection    | Records | Example request                                                   |
| ------------- | ------- | ----------------------------------------------------------------- |
| `products`    | 40      | `GET /products?brand=ASUS&price_lte=50000&_sort=price&_order=asc` |
| `accessories` | 9       | `GET /accessories` (Cart: "Complete the setup")                   |
| `reviews`     | 168     | `GET /reviews?productId=asus-zenbook-14`                          |
| `orders`      | 7       | `GET /orders?userId=demo-user-1`, `PATCH /orders/WT-10002`        |

What JSON Server gives us for free:

| Feature | Syntax                                | Used for                                      |
| ------- | ------------------------------------- | --------------------------------------------- |
| Filter  | `?brand=ASUS&brand=Dell`              | Catalog filters                               |
| Range   | `?price_gte=20000&price_lte=50000`    | Price filter, "in stock only" (`stock_gte=1`) |
| Search  | `?q=rog`                              | Search page                                   |
| Sort    | `?_sort=price&_order=asc`             | Sort menu, newest orders first                |
| Paging  | `?_page=1&_limit=9`                   | "Load more"                                   |
| Total   | `X-Total-Count` response header       | "Showing 9 of 40"                             |
| Update  | `PATCH /orders/:id` with `{ status }` | Cancel an order                               |

**Data rule:** every `orders.userId` matches a demo account and every `reviews.productId`
exists in `products`. JSON Server deletes "orphan" records on any `DELETE` request, so the store
never sends `DELETE`.

A product record (shortened):

```json
{
  "id": "asus-zenbook-14",
  "brand": "ASUS",
  "name": "Zenbook 14 OLED",
  "price": 42999,
  "oldPrice": 46999,
  "rating": 4.6,
  "reviewsCount": 128,
  "stock": 7,
  "valueScore": 86,
  "specs": {
    "cpu": "Intel Core Ultra 7 155H",
    "ram": 16,
    "storage": 1024,
    "gpu": "Intel Arc",
    "screen": 14
  },
  "options": {
    "memory": [
      { "label": "16 GB", "delta": 0 },
      { "label": "32 GB", "delta": 6000 }
    ],
    "warranty": [
      { "label": "1 year", "delta": 0 },
      { "label": "3 years", "delta": 2500 }
    ]
  }
}
```

`valueScore` is stored 0–100 and shown out of 10 (86 → 8.6). An option's `delta` is added to the
price when the buyer picks it.

**Moving to a real backend** later means: same endpoints on a real server, change `VITE_API_URL`.
No component changes.

---

## 7. Redux and localStorage

Redux holds only what many pages share and what must survive a reload:

| Slice      | Holds                                          | Used by                         |
| ---------- | ---------------------------------------------- | ------------------------------- |
| `cart`     | Lines (product, options, quantity), promo code | Navbar badge, Cart, Checkout    |
| `wishlist` | Saved laptops, saved price, price alert        | Heart buttons, Wishlist page    |
| `compare`  | Up to 3 product ids                            | Compare buttons, Compare page   |
| `auth`     | Signed-in user id, registered accounts         | Navbar, account pages, checkout |

**Server data is never copied into Redux.** Products, reviews and orders stay in the page's
`useState`, loaded fresh from the API.

**Persistence** (`redux/persistence.js`): when the app starts, the 4 slices are read from
localStorage (`worktech:cart`, `worktech:wishlist` …). After every change, only the slices that
changed are saved again. `utils/storage.js` wraps localStorage in `try/catch`, so private mode or
a full storage never breaks the app.

**Accounts are demo only.** Demo accounts live in `utils/demoAccounts.js`; new accounts are saved
in the `auth` slice in the browser. There is no real security, by design (out of scope).

---

## 8. Routing

`BrowserRouter` wraps the app in `main.jsx`; every route is written in `App.jsx`.
`<Layout>` (skip link, Navbar, the page through `<Outlet />`, Footer) is the parent of all routes.

| Route                                     | Page               | Signed in only |
| ----------------------------------------- | ------------------ | :------------: |
| `/`                                       | Home               |                |
| `/products`                               | Products           |                |
| `/products/:id`                           | Product details    |                |
| `/search?q=`                              | Search results     |                |
| `/cart`                                   | Cart               |                |
| `/auth`                                   | Sign in / Register |                |
| `/wishlist`                               | Wishlist           |                |
| `/finder`                                 | Laptop Finder      |                |
| `/compare`                                | Compare            |                |
| `/about`, `/contact`, `/faq`, `/policies` | Content pages      |                |
| `/account`                                | My account         |       ✓        |
| `/orders`                                 | My orders          |       ✓        |
| `/orders/:id`                             | Order details      |       ✓        |
| `/checkout`                               | Checkout           |       ✓        |
| `/order-success`                          | Order success      |       ✓        |
| `*`                                       | Not found          |                |

**Protected routes:** `components/account/RequireAuth.jsx` is a parent route. A guest is sent to
`/auth` with the page they wanted in `state.from`, and comes back there after signing in.

**Deploy:** `vercel.json` rewrites every path to `index.html`, so opening `/orders/WT-10002`
directly works on Vercel. On Vercel the mock API is `api/index.js`, a Vercel Function that runs
json-server on `db.json` at `/api/*` (the project sets `VITE_API_URL=/api`). It keeps the data in
memory: orders placed on the live site last until Vercel stops the function after some idle time.

---

## 9. Two languages and right-to-left

- Text lives in `src/i18n/locales/<en|ar>/<namespace>.json`, one file per area
  (`catalog`, `cart`, `checkout`, `orders` …). A new file is picked up automatically.
- A component reads its text with `const { t } = useTranslation('cart')`, then `t('summary.title')`.
- The navbar button switches language. `i18n.js` then sets `<html lang="ar" dir="rtl">` and saves
  the choice in localStorage.
- **RTL without extra CSS:** components use logical Tailwind classes: `ms-*` / `me-*`
  (margin start / end), `ps-*` / `pe-*`, `start-*` / `end-*`, `text-start`. "Start" is the left
  in English and the right in Arabic, so the layout flips by itself.
- Prices and dates follow the language: `formatPrice(42999, 'ar')` gives Arabic digits.

---

## 10. Styling with Tailwind

- Every style is a Tailwind class in the JSX. There are no CSS files besides `src/index.css`.
- `src/index.css` holds the **design tokens** in `@theme`: `bg-ink`, `text-text-muted`,
  `rounded-md`, `text-h2`, `md:` (834 px), `xl:` (1200 px). Tailwind's default colours and sizes
  are removed, so only the design's values can be used.
- Tailwind's reset (preflight) is not loaded; our own small reset is in `@layer base`.
- Variants are picked in JavaScript, for example in `Button.jsx`:

```jsx
const VARIANTS = {
  primary: 'border-transparent bg-blue text-on-blue hover:bg-blue-hover',
  outline: 'border-ink bg-surface text-ink hover:bg-surface-subtle',
};
<button className={`${BASE} ${SIZES[size]} ${VARIANTS[variant]}`} />;
```

- **One rule to remember:** never put two classes for the same property on one element
  (`border-transparent` and `border-ink`). Tailwind decides the winner by its own CSS order, not
  by the order in `className`. Pick one in JavaScript instead.

The full list of tokens and components is in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

---

## 11. Business rules

All in `src/constants/commerce.js`, from the System Analysis & Design document (v1.2).

| Rule                   | Value                                                 |
| ---------------------- | ----------------------------------------------------- |
| Free shipping          | Subtotal of **20,000 EGP** or more; otherwise 150 EGP |
| Express delivery       | +150 EGP, next day, Cairo and Giza only               |
| Cash on delivery       | Only for totals under **50,000 EGP**                  |
| Quantity per item      | At most 5, and never more than the stock              |
| Compare                | At most 3 laptops                                     |
| Low-stock label        | When 5 or fewer are left                              |
| Installments           | 6, 12, 24 or 36 months (cards show 24)                |
| Promo code `WELCOME10` | 10% off the subtotal, at most 2,000 EGP               |

Totals of cart, checkout and orders all come from one function: `calcCartTotals` in
`utils/cartTotals.js`, so the numbers always agree.

Order statuses: `placed` → `processing` (Packed) → `shipped` (With courier) → `delivered`;
or `cancelled`. Only a `placed` order can be cancelled.

---

## 12. Quality: tests, lint, git hooks

| Check  | Command                | What it does                                                                       |
| ------ | ---------------------- | ---------------------------------------------------------------------------------- |
| Tests  | `npm run test:run`     | 205 tests in 43 files: logic (totals, filters, scoring) and components             |
| Lint   | `npm run lint`         | ESLint with React, hooks, accessibility and import-order rules; 0 warnings allowed |
| Format | `npm run format:check` | Prettier style                                                                     |
| Build  | `npm run build`        | The production build must succeed                                                  |

Tests for pages that load data mock the API (`vi.mock('../../utils/api')`) and use
`renderWithProviders` (Redux store + router) and `waitForData` from `src/test/`.

Git hooks (Husky) run automatically after `npm ci`:

- **pre-commit:** lint-staged lints and formats the staged files.
- **commit-msg:** commitlint checks the Conventional Commits format.
- **pre-push:** lint, format check, tests and build. A failure blocks the push.

---

## 13. Git workflow

- `main`: deployable. Updated only from `develop` at milestones.
- `develop`: integration, the default branch.
- One branch per member, named after them (`salem`, `asmaa`, `wasim`, `zein`, `abdelrahman`, `fares`).
  Each member merges `develop` into their branch every morning, and pushes only to their own branch.
- A pull request goes from a member's branch into `develop`. The lead reviews and merges.
- **Conventional Commits** with a scope and a body that says what changed and why:

```text
feat(catalog): add the price filter

The catalog can now be filtered between two prices; the values live in the URL.
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`,
`chore`, `revert`.

---

## 14. Known limitations

Honest list of what is not done yet:

- **Payment is simulated.** "Place order" saves the order with `POST /orders` (it shows in My
  orders), but no card is charged; the order keeps only the card's last 4 digits.
- 6 of the 122 photos named in `db.json` are not in `public/images/` yet; a flat laptop drawing is shown instead.

---

## 15. Questions to expect in the discussion

**Why JSON Server and not a real backend?**
The track is front-end. JSON Server gives a real REST API (filters, sort, paging, PATCH) from one
JSON file, so the front end is written exactly as it would be against a real server. Changing
`VITE_API_URL` is all it takes to switch.

**Why Redux for only four things?**
Redux is for state that many pages share and that must survive a reload: cart, wishlist, compare,
user. Server data has its owner, the API, so it is loaded where it is shown. Form fields and
open/closed panels are local `useState`.

**Why is there `ignore` in every `useEffect`?**
Requests can finish out of order. If the visitor changes a filter twice quickly, the first answer
may arrive last. The cleanup sets `ignore = true`, so a stale answer never replaces a fresh one,
and no state is set after the page is gone.

**How does "Try again" work?**
`reload` is one of the effect's dependencies. The button increases it, React runs the effect
again, and the data is requested again.

**Why are filters in the URL and not in state?**
A URL can be shared and bookmarked, and the Back button returns to the previous filters. The URL
is the single source; the list loads whenever it changes.

**How do the cart and the wishlist survive a reload?**
`redux/persistence.js` loads the four slices from localStorage when the store is created, and
saves a slice every time it changes.

**How are protected pages protected?**
`RequireAuth` is a parent route. Without a user it renders `<Navigate to="/auth">` and remembers
where the visitor was going. It is a demo: real security needs a backend.

**How does Arabic work?**
i18next holds the text of both languages. Switching sets `dir="rtl"` on `<html>`. Because every
spacing class is logical (`ms-`, `pe-`, `start-`), the layout mirrors with no extra CSS.

**Why Tailwind?**
The styles sit next to the markup, there is no naming of classes, and the design tokens are
defined once in `index.css`. Removing Tailwind's default palette means only the design's colours
and sizes can be used.

**How is the Value Score calculated?**
It is stored per laptop in `db.json` (0–100) and shown out of 10 with a bar.

**How does the Laptop Finder rank laptops?**
`utils/scoreLaptops.js` drops laptops over the budget (with a 10% margin), then scores the rest
against the answers (gaming GPU, light weight, screen size, budget) and returns the best matches,
each with the reasons it matched.

**How do you know the code works?**
205 automated tests, ESLint with zero warnings, Prettier, and a production build all run before
every push (Husky pre-push), so broken code cannot reach GitHub.
