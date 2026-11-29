# IMPLEMENTATION_PLAN.md

## 1. Project Architecture

**Work_Tech** is a React-based e-commerce application for laptops and accessories with the following tech stack:

- **Frontend**: React 18, Redux Toolkit, React Router v6, React-i18next
- **Build**: Vite
- **Testing**: Vitest, React Testing Library
- **Styling**: CSS Modules with CSS Custom Properties
- **Architecture**: Feature-first folder structure with shared components/utils/constants

### Key Directories

```
src/
├── app/router/           # Route definitions
├── features/
│   ├── cart/             # Cart state, components, totals, accessories API
│   ├── checkout/         # Checkout logic (removed on develop)
│   ├── compare/          # Product comparison slice
│   ├── finder/           # Laptop finder scoring (removed on develop)
│   ├── catalog/          # Product catalog API
│   └── ...
├── pages/                # Page components
│   ├── Cart/             # Cart page
│   ├── Checkout/         # Checkout page (placeholder on develop)
│   ├── Compare/          # Compare page (placeholder)
│   ├── Finder/           # Finder page (placeholder)
│   ├── OrderSuccess/     # Order success page (placeholder)
│   └── ...
├── services/i18n/        # Localization (EN/AR)
├── shared/
│   ├── components/ui/    # Reusable UI components
│   ├── constants/        # Business rules, routes, paths
│   └── utils/            # Formatters, helpers
└── test/                 # Test utilities
```

### Business Rules (src/shared/constants/commerce.js)

- `FREE_SHIPPING_THRESHOLD = 20000` EGP
- `SHIPPING_FEE = 150` EGP
- `EXPRESS_FEE = 150` EGP (Cairo, Giza only)
- `COD_MAX_TOTAL = 50000` EGP
- `MAX_QTY_PER_ITEM = 5`
- `MAX_COMPARE_ITEMS = 3`
- `PROMO_CODES: { WELCOME10: { percent: 10, max: 2000 } }`

---

## 2. GitHub Synchronization Findings

### Branch Status

| Branch             | Cart                             | Checkout                    | Compare                        | Finder                          |
| ------------------ | -------------------------------- | --------------------------- | ------------------------------ | ------------------------------- |
| **zein** (local)   | Full implementation              | Full implementation         | Full slice + placeholder page  | Full scoring + placeholder page |
| **origin/develop** | **Refactored** (component-based) | **Removed** (.gitkeep only) | Simplified slice + placeholder | **Removed** (.gitkeep only)     |

### Key Differences (origin/develop vs origin/zein)

#### Cart Feature (Major Refactor on develop)

- **New component architecture**: `CartLine`, `CartSummary`, `FreeShippingProgress`, `PromoCode`, `AccessorySuggestions`
- **New model**: `toCartItem()` factory, `quantityLimit()` helper
- **New selectors**: `selectPromoCode` added
- **Cart page rewritten** to compose components
- **Tests**: New `Cart.test.jsx` with userEvent interactions

#### Compare Feature (Simplified on develop)

- Removed `addToCompare` action
- Kept: `toggleCompare`, `removeFromCompare`, `clearCompare`
- Added `compareSlice.test.js`

#### Checkout Feature (Deleted on develop)

- All model files removed: `useCheckout`, `validateShipping`, `canPayCash`, `buildOrder`
- All tests removed
- i18n files emptied (`{}`)
- Page reduced to `<h1>Checkout</h1>`

#### Finder Feature (Deleted on develop)

- `scoreLaptops` and tests removed
- i18n files emptied (`{}`)
- Page reduced to `<h1>Finder</h1>`

#### Pages (Placeholders on develop)

- `Compare`: `<h1>Compare</h1>`
- `Finder`: `<h1>Finder</h1>`
- `Checkout`: `<h1>Checkout</h1>`
- `OrderSuccess`: `<h1>OrderSuccess</h1>`

---

## 3. Latest Relevant Team Changes (on develop)

1. **Cart Refactor**: Monolithic Cart page → Composable components with shared UI primitives
2. **Compare Simplification**: Removed redundant `addToCompare` (covered by `toggleCompare`)
3. **Checkout Removal**: Entire feature deleted (reason unknown - possibly being redesigned)
4. **Finder Removal**: Entire feature deleted (reason unknown)
5. **New Test Patterns**: `Cart.test.jsx` uses `renderWithProviders`, `userEvent`, mocked RTK Query

---

## 4. My Assigned Responsibilities

Based on the original instructions and the zein branch implementation:

| Feature            | Status on zein                         | Status on develop                        | Action Required                                |
| ------------------ | -------------------------------------- | ---------------------------------------- | ---------------------------------------------- |
| **Cart**           | ✅ Complete (monolithic)               | ✅ Refactored (components)               | **Sync with develop's component architecture** |
| **Checkout**       | ✅ Complete                            | ❌ Removed                               | **Re-implement** (adapt to new cart selectors) |
| **Compare**        | ✅ Slice complete, ❌ Page placeholder | ✅ Slice simplified, ❌ Page placeholder | **Implement page** (use simplified slice)      |
| **Finder Scoring** | ✅ Complete                            | ❌ Removed                               | **Re-implement** (restore scoring logic)       |

---

## 5. Completed Tasks (on zein branch)

### Cart Feature

- [x] Redux slice with `addItem`, `setQuantity`, `removeItem`, `clearCart`, `applyPromo`, `removePromo`
- [x] Selectors: `selectCartItems`, `selectCartCount`
- [x] Totals calculation: `calcCartTotals`, `calcShipping`, `calcPromo`, `cartItemKey`
- [x] Accessories API integration (RTK Query)
- [x] Cart page with full UI (items, summary, promo, accessories, shipping progress)
- [x] Unit tests for totals (`cartTotals.test.js`)

### Checkout Feature

- [x] `useCheckout` hook (shipping state, express delivery, totals memoization)
- [x] `validateShipping` (required fields + Egyptian mobile validation)
- [x] `canPayCash` (COD limit enforcement)
- [x] `buildOrder` (order object construction)
- [x] Checkout page (shipping form, delivery options, order summary)
- [x] Unit tests for all model functions

### Compare Feature

- [x] Redux slice with `addToCompare`, `removeFromCompare`, `toggleCompare`, `clearCompare`
- [x] Selectors: `selectCompareIds`, `selectCompareCount`

### Finder Scoring

- [x] `scoreLaptops` algorithm (budget, usage, portability, screen filters + scoring)
- [x] Unit tests covering all filter/score scenarios

### Localization (EN/AR)

- [x] `cart.json`, `checkout.json`, `finder.json` complete

---

## 6. Incomplete / Missing Tasks

### High Priority (Must sync with develop)

1. **Migrate Cart page to new component architecture**
   - Replace monolithic Cart.jsx with composed components
   - Use `CartLine`, `CartSummary`, `FreeShippingProgress`, `PromoCode`, `AccessorySuggestions`
   - Update imports from `@features/cart` (new exports)
   - Add `selectPromoCode` selector usage

2. **Update Cart slice to match develop**
   - Use `quantityLimit` from `model/cartItem`
   - Use `toCartItem` factory in ProductDetails page
   - Ensure `clearCart` returns `initialState`

### High Priority (Re-implement from zein)

3. **Restore Checkout feature**
   - Re-create model files: `useCheckout`, `validateShipping`, `canPayCash`, `buildOrder`
   - Adapt `useCheckout` to use new cart selectors (`selectPromoCode`)
   - Re-create Checkout page (full implementation from zein)
   - Restore i18n: `en/checkout.json`, `ar/checkout.json`
   - Restore tests

4. **Restore Finder Scoring feature**
   - Re-create `scoreLaptops` in `src/features/finder/model/`
   - Re-create Finder page (UI for questionnaire + results)
   - Restore i18n: `en/finder.json`, `ar/finder.json`
   - Restore tests

### Medium Priority

5. **Implement Compare page**
   - Build UI using simplified slice (`toggleCompare`, `removeFromCompare`, `clearCompare`)
   - Fetch product details for compared IDs
   - Side-by-side comparison table

6. **Implement OrderSuccess page**
   - Display order confirmation with order ID, items, totals
   - Clear cart on success
   - Link to orders history

7. **Add tests for new Cart components**
   - `CartLine.test.jsx`, `CartSummary.test.jsx`, `PromoCode.test.jsx`, `FreeShippingProgress.test.jsx`
   - `AccessorySuggestions.test.jsx`

### Low Priority

8. **Add AR translations for new cart component strings** (if any new keys)

---

## 7. Implementation Order

```
1. SYNC CART WITH DEVELOP
   1.1 Update cartSlice.js to match develop (quantityLimit, toCartItem, clearCart returns initialState)
   1.2 Add model/cartItem.js and model/cartItem.test.js
   1.3 Add component files: CartLine, CartSummary, FreeShippingProgress, PromoCode, AccessorySuggestions
   1.4 Update src/features/cart/index.js with new exports
   1.5 Rewrite src/pages/Cart/index.jsx to compose new components
   1.6 Update src/pages/ProductDetails/index.jsx to use toCartItem()
   1.7 Run cart tests, fix any failures

2. RESTORE CHECKOUT FEATURE
   2.1 Create model files: useCheckout.js, validateShipping.js, canPayCash.js, buildOrder.js
   2.2 Update useCheckout to use selectPromoCode selector
   2.3 Create Checkout page (from zein implementation)
   2.4 Restore i18n files (en/checkout.json, ar/checkout.json)
   2.5 Restore tests

3. RESTORE FINDER SCORING FEATURE
   3.1 Create model/scoreLaptops.js and tests
   3.2 Create Finder page (questionnaire + results)
   3.3 Restore i18n files (en/finder.json, ar/finder.json)

4. IMPLEMENT COMPARE PAGE
   4.1 Build Compare page using toggleCompare/removeFromCompare/clearCompare
   4.2 Fetch product data for comparison

5. IMPLEMENT ORDERSUCCESS PAGE
   5.1 Display order confirmation
   5.2 Clear cart, link to orders

6. ADD COMPONENT TESTS
   6.1 Test all new Cart components
```

---

## 8. Potential Risks

| Risk                             | Impact                                                              | Mitigation                                                    |
| -------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------- |
| **Cart selector changes**        | Checkout `useCheckout` breaks if `selectPromoCode` not available    | Verify exports in `cart/index.js` before restoring checkout   |
| **toCartItem() integration**     | ProductDetails page must be updated to use factory                  | Update ProductDetails in same step as cart sync               |
| **RTK Query mocking in tests**   | New Cart.test.jsx mocks `useGetAccessoriesQuery`                    | Ensure test setup matches new pattern                         |
| **Checkout removed on develop**  | Team may have planned replacement; re-implementation might conflict | Confirm with team lead (Salem) before full restore            |
| **Finder removed on develop**    | Same as checkout - may be redesigned                                | Confirm with team lead                                        |
| **i18n key mismatches**          | New components may use different translation keys                   | Compare en/cart.json with develop's version                   |
| **Compare slice simplification** | Page implementation must not use removed `addToCompare`             | Use only `toggleCompare`, `removeFromCompare`, `clearCompare` |

---

## 9. Required Tests and Validation Commands

### Test Commands

```bash
# Run all tests
npm test

# Run specific feature tests
npm test -- src/features/cart/
npm test -- src/features/checkout/
npm test -- src/features/compare/
npm test -- src/features/finder/

# Run with coverage
npm test -- --coverage
```

### Lint/Typecheck (if configured)

```bash
npm run lint      # ESLint
npm run typecheck # TypeScript (if applicable)
```

### Manual Validation Checklist

- [ ] Cart page: Add/remove items, quantity changes, promo codes, accessories, free shipping progress
- [ ] Cart page: Responsive layout (mobile/tablet/desktop)
- [ ] Checkout page: Shipping validation (Egyptian mobile), express delivery toggle, COD limit
- [ ] Checkout page: Order summary matches cart totals
- [ ] Compare page: Add/remove products, max 3 items, side-by-side specs
- [ ] Finder page: Questionnaire filters results, scoring logic correct
- [ ] OrderSuccess page: Shows order details, clears cart
- [ ] Localization: EN/AR toggle works on all pages
- [ ] ProductDetails → Cart integration: Options, quantity, warranty reflected correctly

---

## Summary

The **zein branch** has a complete feature implementation but uses an older monolithic architecture for Cart. The **develop branch** has refactored Cart to a modern component-based architecture but has **removed** Checkout and Finder features entirely, and simplified Compare.

**Primary work**:

1. Sync Cart with develop's component architecture (highest priority - affects checkout)
2. Re-implement Checkout and Finder from zein branch (adapted to new cart selectors)
3. Build Compare and OrderSuccess pages from scratch

**Blocker**: Need confirmation from team lead (Salem) on whether Checkout/Finder removal on develop was intentional or temporary, as re-implementing them may conflict with future team plans.
