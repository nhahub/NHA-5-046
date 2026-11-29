# WorkTech

**Better Tech. Brighter Future.**

A laptop store built with React: browse 40 laptops, filter them by real specifications, compare up
to three, find one with the Laptop Finder, and go through a simulated checkout. English and Arabic
(right-to-left), on phone, tablet and desktop.

DEPI Round 5 graduation project, React Front-End track, group ALX5_SWD2_S1.

| Document                             | What is in it                                                                               |
| ------------------------------------ | ------------------------------------------------------------------------------------------- |
| [PROJECT_GUIDE.md](PROJECT_GUIDE.md) | How the project is built and why: structure, data flow, mock API, Redux, routing, languages |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Colours, type, spacing and every UI component                                               |

## Tech stack

| Area         | Tools                                            |
| ------------ | ------------------------------------------------ |
| UI           | React 18                                         |
| Build        | Vite                                             |
| Routing      | React Router                                     |
| State        | Redux Toolkit, React Redux                       |
| HTTP         | Axios                                            |
| Styling      | Tailwind CSS 4                                   |
| i18n         | i18next, react-i18next (English / Arabic)        |
| Testing      | Vitest, Testing Library, jsdom                   |
| Code quality | ESLint, Prettier, Husky, lint-staged, commitlint |
| Mock API     | JSON Server (`db.json`)                          |
| Hosting      | Vercel                                           |

## Requirements

- Node.js 24 or later (see `.nvmrc`; run `nvm use` if you use nvm)
- npm (comes with Node.js; do not use yarn or pnpm)

## Getting started

```bash
git clone https://github.com/salemsalehtech/Work_Tech.git
cd Work_Tech
npm ci
cp .env.example .env   # Windows PowerShell: copy .env.example .env
```

Run the mock API and the app in two terminals:

```bash
npm run api   # the mock API at http://localhost:3001
npm run dev   # the store at http://localhost:5173
```

To sign in, use the demo account shown on the sign-in page, or create a new account. Accounts are
saved in your browser only.

## Scripts

| Script                  | Description                         |
| ----------------------- | ----------------------------------- |
| `npm run dev`           | Start the dev server                |
| `npm run api`           | Start the mock API on port 3001     |
| `npm run build`         | Build for production into `dist`    |
| `npm run preview`       | Preview the production build        |
| `npm run lint`          | Lint the project (0 warnings)       |
| `npm run lint:fix`      | Lint and auto-fix                   |
| `npm run format`        | Format all files with Prettier      |
| `npm run format:check`  | Check formatting without writing    |
| `npm run test`          | Run tests in watch mode             |
| `npm run test:run`      | Run tests once                      |
| `npm run test:coverage` | Run tests once with coverage report |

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
