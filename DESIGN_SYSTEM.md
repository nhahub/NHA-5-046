# WorkTech Design System

The colours, type, spacing and components of the WorkTech store, as they are built in the code.
The Figma design (19 screens at 1440, 834 and 390 px) is the source of truth for layout; this file
is the source of truth for the values. Every value here lives in **`src/index.css`** inside
Tailwind's `@theme`, and every component lives in **`src/components/ui/`**.

To change a value: change it here, then in `src/index.css`. Every page follows.

---

## Contents

1. [Principles](#1-principles)
2. [Colour](#2-colour)
3. [Typography](#3-typography)
4. [Spacing, radius, rings](#4-spacing-radius-rings)
5. [Layout and breakpoints](#5-layout-and-breakpoints)
6. [Right-to-left](#6-right-to-left)
7. [Components](#7-components)
8. [States: loading, empty, error](#8-states-loading-empty-error)
9. [Accessibility](#9-accessibility)
10. [Rules for writing classes](#10-rules-for-writing-classes)

---

## 1. Principles

- **Ink on white.** Dark navy text and lines on white; colour is kept for actions, prices and status.
- **Flat.** No drop shadows, except the one shadow under overlays (drawer, toast). Selection is
  shown with a dark ring, not a shadow.
- **Mono for data.** IBM Plex Mono for labels, counts, order numbers and badges; IBM Plex Sans for
  reading.
- **Small radii.** 3 px badges, 4 px chips, 6 px controls, 8 px cards.
- **The same in both languages.** Every layout mirrors for Arabic with no extra CSS.

---

## 2. Colour

Use a colour with any colour utility: `bg-ink`, `text-text-muted`, `border-line`, `fill-gold`.
Tailwind's default palette is removed, so only these names exist.

### Brand

| Token                  | Value                       | Use                                                                        |
| ---------------------- | --------------------------- | -------------------------------------------------------------------------- |
| `red`                  | `#d1040b`                   | "work" in the wordmark only                                                |
| `blue`                 | `#0264cf`                   | "TECH" in the wordmark, links                                              |
| `gold`                 | `#f7a909`                   | Stars, the Laptop Finder mark, gold buttons (with ink text)                |
| `sky`                  | `#32b5fd`                   | Illustration accents                                                       |
| `ink`                  | `#0b1526`                   | Text, rules, dark surfaces                                                 |
| `navy`                 | `#0b3a75`                   | Screen of the laptop drawing                                               |
| `--navy-blue-gradient` | `#09234a` → `#3362e5`, 135° | Primary buttons: `bg-(image:--navy-blue-gradient)`, hover `brightness-120` |

### Text

| Token        | Value     | Use                       |
| ------------ | --------- | ------------------------- |
| `text`       | = `ink`   | Default text              |
| `text-body`  | `#3d4757` | Body copy, answers        |
| `text-muted` | `#556070` | Labels, hints, counts     |
| `disabled`   | `#9aa6b6` | Disabled text and buttons |

### Surfaces and lines

| Token            | Value                    | Use                                     |
| ---------------- | ------------------------ | --------------------------------------- |
| `surface`        | `#ffffff`                | Page and cards                          |
| `surface-subtle` | `#f6f7f9`                | Table headers, hover of outline buttons |
| `surface-media`  | `#f2f4f7`                | Behind product photos, skeletons        |
| `highlight`      | `#f3f8fe`                | Highlighted rows                        |
| `line`           | `#e4e7ec`                | Card borders, dividers                  |
| `line-soft`      | `#eef0f3`                | Light dividers inside cards             |
| `line-strong`    | `#c9d1dc`                | Input borders                           |
| `overlay`        | `rgba(11, 21, 38, 0.48)` | Scrim behind the drawer                 |

### Interaction

| Token        | Value     | Use                          |
| ------------ | --------- | ---------------------------- |
| `blue-hover` | `#0050af` | Hover of links               |
| `ink-hover`  | `#1f2b40` | Hover of dark buttons        |
| `gold-hover` | `#e59c05` | Hover of gold buttons        |
| `on-blue`    | `#ffffff` | Text on blue                 |
| `star-off`   | `#d6dbe3` | Empty stars, empty value bar |
| `toggle-off` | `#aeb7c4` | Toggle track when off        |

### Status

| Token                    | Values                | Use                                                  |
| ------------------------ | --------------------- | ---------------------------------------------------- |
| `sale` / `sale-50`       | `#c1030a` / `#fdecec` | Sale price, discount badge, Cancel, Sign out, errors |
| `success` / `success-50` | `#146c3a` / `#e7f4ec` | Free shipping, delivered, saved                      |
| `gold-50` / `gold-ink`   | `#fff4db` / `#6b4600` | "Placed" badge, pressed compare button               |
| `gold-soft`              | `#f7c65c`             | Half star                                            |
| `value`                  | `#8a5a00`             | Low-stock label, value badge                         |
| `neutral-50`             | = `line-soft`         | Neutral badge (cancelled)                            |

### On dark (footer, welcome panel)

| Token           | Value     | Use                |
| --------------- | --------- | ------------------ |
| `on-ink`        | `#c9d1dc` | Text on ink        |
| `on-ink-strong` | `#dce3ec` | Strong text on ink |
| `on-ink-muted`  | `#8d99ab` | Muted text on ink  |
| `ink-line`      | `#243041` | Grid lines on ink  |
| `ink-border`    | `#3a4659` | Borders on ink     |

---

## 3. Typography

**Fonts** (loaded in `index.html` from Google Fonts):

| Utility       | Family                              | Use                                      |
| ------------- | ----------------------------------- | ---------------------------------------- |
| `font-sans`   | IBM Plex Sans, IBM Plex Sans Arabic | All English text                         |
| `font-arabic` | IBM Plex Sans Arabic, IBM Plex Sans | The whole page in Arabic (set on `body`) |
| `font-mono`   | IBM Plex Mono                       | Labels, numbers, badges                  |

**Type scale.** Each style is three utilities: `text-<style>` (size), `leading-<style>`
(line height) and `tracking-<style>` (letter spacing, when it has one). The weight is
`font-normal` (400), `font-medium` (500) or `font-semibold` (600).

```jsx
<h1 className="text-title-page leading-title-page font-semibold tracking-title-page">Laptops</h1>
```

| Style           | Size | Line | Tracking | Use                             |
| --------------- | ---- | ---- | -------- | ------------------------------- |
| `display`       | 60   | 1.05 | -0.03em  | Home hero                       |
| `title-help`    | 48   | 1.1  | -0.03em  | Help pages title                |
| `title-finder`  | 44   | 1.12 | -0.02em  | Laptop Finder title             |
| `title-page`    | 40   | 1.15 | -0.02em  | Page titles (Products, Cart …)  |
| `promo`         | 40   | 1.1  | -0.02em  | Promo and welcome titles        |
| `title-account` | 36   | 1.15 | -0.02em  | Account pages title             |
| `title-product` | 34   | 1.15 | -0.02em  | Product name on its page        |
| `h2`            | 30   | 1.2  | -0.02em  | Section titles                  |
| `h2-sm`         | 24   | 1.25 | -0.02em  | Small section titles            |
| `h3`            | 20   | 1.3  |          | Sub-sections                    |
| `card-title`    | 16   | 1.3  |          | Card and review titles          |
| `lead`          | 17   | 1.6  |          | Intro paragraphs, FAQ questions |
| `body`          | 15   | 1.6  |          | Default text (set on `body`)    |
| `ui`            | 14   | 1.5  |          | Buttons, nav, form text         |
| `small`         | 13   | 1.5  |          | Notes, secondary text           |
| `caption`       | 12   | 1.5  |          | Hints, captions                 |
| `mono-label`    | 12   | 1.5  |          | Mono uppercase labels           |
| `mono-xs`       | 11   | 1.4  |          | Badges, tiny mono labels        |
| `stat`          | 26   | 1.2  |          | Numbers in stat blocks          |
| `code`          | 13   | 1.5  |          | Codes (promo, order number)     |
| `price-xl`      | 32   | 1.15 | -0.01em  | Price on the product page       |
| `price-total`   | 26   | 1.2  |          | Order total                     |
| `price`         | 19   | 1.3  |          | Price on catalog cards          |
| `price-line`    | 17   | 1.3  |          | Price on a cart line            |
| `price-old`     | 12   | 1.3  |          | Struck old price                |

Sizes are in px. Mono labels are uppercase: `font-mono text-mono-label uppercase text-text-muted`.

---

## 4. Spacing, radius, rings

**Spacing** uses Tailwind's 4 px step: `p-1` = 4 px, `p-4` = 16 px, `gap-6` = 24 px,
`mt-18` = 72 px. Half steps exist (`py-3.5` = 14 px).

| Step | px  | Common use                  |
| ---- | --- | --------------------------- |
| 1    | 4   | Tight gaps                  |
| 2    | 8   | Gaps inside a control       |
| 3    | 12  | Gaps between small items    |
| 4    | 16  | Card padding, mobile gutter |
| 5    | 20  | Grid gaps                   |
| 6    | 24  | Section padding             |
| 8    | 32  | Desktop gutter, page top    |
| 10   | 40  | Large gaps                  |
| 12   | 48  | Between page sections       |
| 16   | 64  | Page bottom                 |
| 18   | 72  | Space above the footer      |

**Radius**

| Utility        | px  | Use              |
| -------------- | --- | ---------------- |
| `rounded-xs`   | 3   | Badges           |
| `rounded-sm`   | 4   | Chips, skeletons |
| `rounded-md`   | 6   | Buttons, inputs  |
| `rounded-lg`   | 8   | Cards, panels    |
| `rounded-full` | 999 | Pills, switches  |

**Rings and the overlay shadow** (inset shadows that draw a line, never a drop shadow):

| Utility           | Draws                       | Use                                    |
| ----------------- | --------------------------- | -------------------------------------- |
| `shadow-selected` | 1 px ink ring inside        | Chosen option card, chosen thumbnail   |
| `shadow-tab`      | 3 px ink line at the bottom | Selected tab                           |
| `shadow-nav`      | 2 px ink line at the bottom | Current category, current account link |
| `shadow-side`     | 3 px ink line at the start  | Side markers                           |
| `shadow-value`    | 3 px blue line at the start | Best-value marker                      |
| `shadow-overlay`  | Soft drop shadow            | Drawer and toast only                  |

**Control heights:** 36 (`h-9`, segmented), 40 (`h-10`, small button), 44 (`h-11`, default
button), 46 (`h-11.5`, text field), 48 (`h-12`, large), 52 (`h-13`, extra large).

---

## 5. Layout and breakpoints

Mobile first: write the phone style, then add `md:` and `xl:`.

| Prefix | From    | Device  | Figma frame |
| ------ | ------- | ------- | ----------- |
| none   | 0       | Phone   | 390         |
| `md:`  | 834 px  | Tablet  | 834         |
| `xl:`  | 1200 px | Desktop | 1440        |

```jsx
<div className="grid grid-cols-[1fr] gap-5 md:grid-cols-2 xl:grid-cols-3">…</div>
```

**Page column:** `<Container>` centres the page with the side gutters (16 px, 32 px from tablet).

| `width`   | Max width | Pages                   |
| --------- | --------- | ----------------------- |
| `default` | 1280 px   | Most pages              |
| `narrow`  | 1180 px   | Checkout, Laptop Finder |
| `slim`    | 1080 px   | Order success           |

Fixed side columns on desktop: catalog filters 264 px, account navigation 240 px, cart summary
384 px, order summary 320 px.

---

## 6. Right-to-left

Arabic sets `dir="rtl"` on `<html>`. Classes are written with **logical** names, so they mirror
by themselves:

| Use this                  | Not this                   | Means                |
| ------------------------- | -------------------------- | -------------------- |
| `ms-4` / `me-4`           | `ml-4` / `mr-4`            | Margin start / end   |
| `ps-4` / `pe-4`           | `pl-4` / `pr-4`            | Padding start / end  |
| `start-0` / `end-0`       | `left-0` / `right-0`       | Position start / end |
| `border-s` / `border-e`   | `border-l` / `border-r`    | Border start / end   |
| `text-start` / `text-end` | `text-left` / `text-right` | Text alignment       |

When a style really must differ in Arabic, use the `rtl:` variant (defined in `index.css`):
`rtl:rotate-180` on an arrow icon. Numbers, prices and dates are formatted per language by
`formatPrice` and `formatDate`.

---

## 7. Components

All in `src/components/ui/`, imported with a relative path:
`import Button from '../../components/ui/Button'`. Each one takes props for its variants; pages
never restyle their insides.

### Actions

| Component       | Props                                                                                                                                             | Notes                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`        | `variant`: primary · dark · outline · quiet · gold · inverse · link · danger; `size`: sm 40 · md 44 · lg 48 · xl 52; `fullWidth`, `loading`, `to` | Primary is the navy gradient. With `to` it is a router link (navigation), without it a `<button>` (action). `loading` shows a spinner and disables it. |
| `IconButton`    | `icon`, `label` (required), `pressed`, `size`: sm · md                                                                                            | Square icon button; `pressed` shows the toggle state (gold, or a red heart for the wishlist).                                                          |
| `ConfirmButton` | `label`, `question`, `confirmLabel`, `onConfirm`, `loading`                                                                                       | A danger action that asks first (cancel order, clear cart).                                                                                            |

### Forms

| Component           | Props                                                                            | Notes                                                                |
| ------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `Input`             | `id`, `label`, `hint`, `error`, `optionalText`, `size`: md 46 · lg 48            | Label above, error or hint below, linked with `aria-describedby`.    |
| `PasswordInput`     | Same as Input                                                                    | Adds a Show / Hide button.                                           |
| `Select`            | `id`, `label`, `options: [{ value, label }]`                                     | Native select styled like Input. Without `label`, pass `aria-label`. |
| `Checkbox`          | `label`, `count`                                                                 | `count` shows how many laptops match (filters).                      |
| `Toggle`            | `id`, `label`, `description`, `checked`, `onChange`                              | On / off switch ("In stock only", notifications).                    |
| `ChoiceList`        | `legend`, `options`, `value`, `onChange`, `multiple`, `variant`: stacked · cards | Radios or checkboxes where the whole row is clickable.               |
| `OptionCards`       | `legend`, `options: [{ value, label, aside }]`, `value`                          | Two-column tiles for memory and storage.                             |
| `SegmentedControl`  | `options`, `value`, `onChange`, `variant`: joined · chips, `fullWidth`           | One choice from 2–5 short options; arrow keys move.                  |
| `QuantityStepper`   | `value`, `onChange`, `min`, `max`, `size`: md · lg                               | Minus / value / plus; never goes outside min–max.                    |
| `InstallmentPicker` | `price`, `value`, `onChange`, `plans`                                            | 6 / 12 / 24 / 36 months with the monthly amount.                     |

### Data display

| Component         | Props                                                                 | Notes                                                     |
| ----------------- | --------------------------------------------------------------------- | --------------------------------------------------------- |
| `Price`           | `value`, `oldPrice`, `months`, `size`: sm · md · xl, `showVat`        | Red when on sale, struck old price, "or X × months".      |
| `Rating`          | `value`, `count`, `size`, `label`                                     | Five stars (full, half, empty), value and count.          |
| `ValueScore`      | `score` (0–100), `size`: md · lg, `label`                             | Shown out of 10 with a segmented blue bar.                |
| `Badge`           | `tone`: ink · blue · value · sale · drop · success · placed · neutral | Short uppercase mono label.                               |
| `ProductImage`    | `src`, `alt`                                                          | The photo, or the flat laptop drawing when there is none. |
| `OrderTracker`    | `steps`, `current`, `complete`                                        | Placed → Packed → With courier → Delivered.               |
| `CheckoutStepper` | `steps`, `current`                                                    | Shipping → Payment → Review; numbers only on phones.      |

### Navigation and structure

| Component       | Props                                                     | Notes                                                            |
| --------------- | --------------------------------------------------------- | ---------------------------------------------------------------- |
| `Container`     | `width`: default · narrow · slim, `as`                    | Page column with gutters.                                        |
| `SectionHeader` | `title`, `number`, `action`, `size`: md · sm              | Section title over an ink rule.                                  |
| `Title`         | `title`, `style` (extra classes)                          | Big semibold ink title text (Home hero).                         |
| `Breadcrumbs`   | `items: [{ label, to }]`                                  | The last item is the current page.                               |
| `Tabs`          | `items`, `value`, `onChange`, `label`                     | Underlined tabs; arrow keys, Home and End move.                  |
| `Accordion`     | `items`, `allowMultiple`, `defaultOpenIds`                | FAQ questions that open their answers.                           |
| `FilterGroup`   | `title`, `defaultOpen`                                    | A collapsible group of catalog filters.                          |
| `AccountNav`    | `links`                                                   | Tabs on phones, a side list on desktop.                          |
| `Drawer`        | `open`, `onClose`, `title`, `side`: start · end, `footer` | Side panel over a scrim (filters). Esc closes it; focus returns. |
| `Icon`          | `name`, `size`, `label`                                   | Line icons on a 24 px grid; decorative unless `label` is given.  |

### Feedback

| Component    | Props                                | Notes                                                                                                                                                                           |
| ------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Skeleton`   | `width`, `height`, `radius`          | Grey shape with a light sweep, in the shape of the content.                                                                                                                     |
| `EmptyState` | `eyebrow`, `title`, `text`, `action` | Something loaded and is empty.                                                                                                                                                  |
| `ErrorState` | `title`, `text`, `onRetry`           | Something failed; "Try again" loads it again.                                                                                                                                   |
| `Toast`      | `title`, `tone`: success · error     | Short confirmation, through `useToast()`: green check or red cross, rises in at the bottom (above the compare bar), 3.5 s. Adding to the cart uses it through `useAddToCart()`. |
| `Loading`    | none                                 | "Loading" with three moving dots. Data views use Skeleton instead.                                                                                                              |

---

## 8. States: loading, empty, error

Every view that shows data has all four states:

| State   | Show                                                                        |
| ------- | --------------------------------------------------------------------------- |
| Loading | `<Skeleton>` blocks in the shape of the real content (never a page spinner) |
| Empty   | `<EmptyState>`: say what is empty and give one action ("Browse laptops")    |
| Error   | `<ErrorState onRetry={…} />`                                                |
| Success | The content                                                                 |

While "Load more" or a new filter loads, the current list stays on screen and the button shows
its spinner.

---

## 9. Accessibility

- Semantic HTML: `<button>` for actions, links for navigation, `<nav>`, `<main>`, headings in order.
- Every input has a label; errors and hints are linked with `aria-describedby`.
- Icon-only buttons always have a `label`.
- A visible focus ring everywhere: 2 px blue outline (`:focus-visible` in `index.css`).
- A "Skip to content" link is the first thing the keyboard reaches.
- Tabs, segmented controls and the drawer work with the keyboard.
- Motion is turned off when the system asks for reduced motion.

---

## 10. Rules for writing classes

1. **Tokens only.** `bg-ink`, `text-small`, `rounded-md`. No hex colours, no `text-[15px]`.
   A value that is not in this file is a question for the design first.
2. **Logical properties** for anything left or right (section 6).
3. **One class per property.** Never `border-transparent border-ink` on one element: Tailwind picks
   the winner by its CSS order, not by the order you wrote. Choose one in JavaScript:

   ```jsx
   className={active ? 'border-ink shadow-selected' : 'border-line hover:border-line-strong'}
   ```

4. **Long class lists go in a named constant** at the top of the file, with a one-line comment:

   ```jsx
   // One column on phones, two from the tablet width, three on desktop.
   const GRID = 'grid grid-cols-[1fr] gap-5 md:grid-cols-2 xl:grid-cols-3';
   ```

5. **Links with a colour need their hover.** A link coloured with a utility keeps that colour on
   hover unless you add `hover:text-blue-hover`.
6. **Pages compose, components style.** A page passes props (`variant="outline"`), not classes
   that change a component's look from outside. Positioning a component (`className="mt-3"`) is fine.
