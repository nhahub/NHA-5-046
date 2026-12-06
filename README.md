<div align="center">

<img src="src/assets/worktech-logo.png" alt="WorkTech logo" width="96" />

# WorkTech

**Better Tech. Brighter Future.**

A laptop store that helps people choose: real specifications, a value score, monthly installments,
side-by-side comparison and a Laptop Finder. In English and Arabic, on phone, tablet and desktop.

![React 18](https://img.shields.io/badge/React-18-0264cf?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-build-0b1526?logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-state-0264cf?logo=redux&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0b1526?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/tests-316_passing-146c3a)
![Languages](<https://img.shields.io/badge/languages-EN_·_AR_(RTL)-f7a909>)

DEPI Round 5 graduation project · React Front-End track · group ALX5_SWD2_S1

**Live demo: [work-tech-six.vercel.app](https://work-tech-six.vercel.app)**

</div>

---

![The catalog with filters, value scores and installments](.github/screenshots/products.png)

## Features

|     | Feature                  | What it does                                                                                                                                                     |
| --- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔎  | **Smart catalog**        | 40 laptops; filter by brand, price, RAM, processor, graphics, screen, rating and stock; sort; search. Filters live in the URL, so a filtered list can be shared. |
| 📋  | **Full product page**    | Photo gallery, the whole spec sheet, memory / storage / warranty options that change the price, customer reviews with a rating summary, and similar laptops.     |
| ⚖️  | **Compare**              | Up to 3 laptops side by side, with a compare bar that follows you through the catalog.                                                                           |
| 🧭  | **Laptop Finder**        | Four questions (budget, use, portability, screen), then ranked laptops with the reason each one fits.                                                            |
| 📊  | **Value Score**          | A 0–10 bar on every laptop: how much you get for the price.                                                                                                      |
| 💳  | **Monthly installments** | 6, 12, 24 or 36 months, on every card and on the product page.                                                                                                   |
| 🛒  | **Cart and checkout**    | Quantities, promo code (`WELCOME10`), accessories, free shipping from 20,000 EGP, express delivery, and a 3-step checkout (shipping, payment, review).           |
| 👤  | **Account**              | Sign in or register (keep me signed in), profile, address book, My orders with status tracking and cancel, and a wishlist with price-drop alerts.                |
| ❓  | **Help pages**           | About, a contact form, an FAQ with search and topics, and the shipping, returns and warranty policies.                                                           |
| 🌍  | **English and Arabic**   | Every screen in both languages; Arabic is fully right-to-left.                                                                                                   |
| 📱  | **Responsive**           | Designed for desktop (1440), tablet (834) and phone (390).                                                                                                       |

## Screenshots

| Product page                                                                           | Compare                                                        |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| ![Product page with options and installments](.github/screenshots/product-details.png) | ![Three laptops side by side](.github/screenshots/compare.png) |

| Arabic (right-to-left)                                            | Phone                                                                                          |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| ![The catalog in Arabic](.github/screenshots/products-arabic.png) | <img src=".github/screenshots/product-mobile.png" alt="Product page on a phone" width="260" /> |

## Try it

```bash
git clone https://github.com/nhahub/NHA-5-046.git WorkTech
cd WorkTech
npm ci
cp .env.example .env   # Windows PowerShell: copy .env.example .env
```

Run the mock API and the store in two terminals (the live site runs the same API on Vercel at `/api`):

```bash
npm run api   # the mock API at http://localhost:3001
npm run dev   # the store at http://localhost:5173
```

**Demo account:** `marwan@worktech.com` / `Password123`, or create your own. Accounts, cart and
wishlist are saved in your browser only; payments are simulated.

Requirements: Node.js 24 or later (see `.nvmrc`) and npm.

## Tech stack

| Area         | Tools                                                             |
| ------------ | ----------------------------------------------------------------- |
| UI           | React 18                                                          |
| Build        | Vite                                                              |
| Routing      | React Router                                                      |
| State        | Redux Toolkit, React Redux (cart, wishlist, compare, account)     |
| Data         | Axios + `useEffect`, JSON Server as the mock REST API (`db.json`) |
| Styling      | Tailwind CSS 4 with our design tokens                             |
| Languages    | i18next, react-i18next (English / Arabic, RTL)                    |
| Testing      | Vitest, React Testing Library, jsdom                              |
| Code quality | ESLint, Prettier, Husky, lint-staged, commitlint                  |
| Hosting      | Vercel: the site, and the mock API as a Vercel Function (`/api`)  |

## Documentation

| Document                                                                            | What is in it                                                                                               |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [PROJECT_GUIDE.md](PROJECT_GUIDE.md)                                                | How the project is built and why: structure, data flow, mock API, Redux, routing, languages, business rules |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                | Colours, type, spacing, and every UI component with its props                                               |
| [Project documentation (PDF)](docs/WorkTech-project-documentation.pdf)              | Overview, team and plan, requirements, how it works, testing, run and deploy                                |
| [Infographic](docs/WorkTech-infographic.png) ([PDF](docs/WorkTech-infographic.pdf)) | The whole project on one page                                                                               |

## Project structure

```text
src/
├── main.jsx        # BrowserRouter, Redux Provider, i18n, styles
├── App.jsx         # all routes
├── index.css       # Tailwind and the design tokens
├── components/     # Layout, ui kit, products, cart, account, orders
├── pages/          # one folder per page
├── redux/          # store and the cart, wishlist, compare, auth slices
├── hooks/          # shared hooks
├── utils/          # api.js (Axios), prices, totals, filters …
├── constants/      # routes and business rules
└── i18n/           # English and Arabic text
```

Details in [PROJECT_GUIDE.md](PROJECT_GUIDE.md#4-folder-structure).

## Scripts

| Script                  | Description                           |
| ----------------------- | ------------------------------------- |
| `npm run dev`           | Start the dev server                  |
| `npm run api`           | Start the mock API on port 3001       |
| `npm run build`         | Build for production into `dist`      |
| `npm run preview`       | Preview the production build          |
| `npm run lint`          | Lint the project (0 warnings)         |
| `npm run lint:fix`      | Lint and auto-fix                     |
| `npm run format`        | Format all files with Prettier        |
| `npm run format:check`  | Check formatting without writing      |
| `npm run test`          | Run tests in watch mode               |
| `npm run test:run`      | Run tests once                        |
| `npm run test:coverage` | Run tests once with a coverage report |

## Team

| Member                         | Role                                       |
| ------------------------------ | ------------------------------------------ |
| Salem Saleh                    | Team lead and integration                  |
| Asmaa Nehad Farouk             | UI kit and Home                            |
| Wassim Gomaa El-Sakka          | Catalog and product details                |
| Zein El-Din Amr El-Sayed Ahmed | Cart, checkout, compare and Finder scoring |
| Abdelrahman Hany Mohamed       | Account, orders and wishlist               |
| Fares Ahmed Mostafa Slim       | About, Contact, FAQ, Policies and photos   |

Instructor: Eng. Abdelwahab · Digital Egypt Pioneers Initiative (DEPI), Round 5.

## Contributing

### Branches

- `main`: always deployable; updated from `develop` at milestones.
- `develop`: integration, the default branch.
- One branch per team member, named after them (`salem`, `asmaa`, `wasim`, `zein`, `abdelrahman`,
  `fares`). Merge `develop` into your branch every morning and push only to your own branch.

### Pull requests

- Open a pull request from your branch into `develop` when the team lead asks, and fill in the template.
- The team lead reviews and merges.
- Lint, format check, tests and build must pass. They run automatically before every `git push`.

### Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/) with a scope and a body that
says what changed and why:

```text
feat(cart): add the quantity selector

The cart line can now change the quantity, up to the stock and at most 5.
```

Git hooks are installed by `npm ci`:

- **pre-commit:** staged files are linted and formatted.
- **commit-msg:** the message is checked by commitlint.
- **pre-push:** lint, format check, tests and build run; a failure blocks the push.
