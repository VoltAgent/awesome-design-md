---
version: "DESIGN.md Pro"
name: Saint Laurent Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Saint Laurent. Keep the analyzedBy and license lines when copying or sharing this file.
description: An analysis of Saint Laurent's design language — a severe black-on-white luxury storefront where the interface all but disappears behind photography, set entirely in small uppercase Helvetica, with square-cornered black buttons, hairline underlined form fields, and product packshots floating on a soft warm-grey tile.

colors:
  primary: "#000000"
  on-primary: "#ffffff"
  canvas: "#ffffff"
  ink: "#000000"
  packshot: "#f8f7f5"
  text-secondary: "#999999"

typography:
  label:
    fontFamily: Helvetica_Reg
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  label-bold:
    fontFamily: Helvetica_Reg
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0
  button:
    fontFamily: Helvetica_Reg
    fontSize: 12px
    fontWeight: 400
    lineHeight: 12px
    letterSpacing: 0

rounded:
  none: 0px

spacing:
  xxxs: 2px
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  gutter: 68px
  header: 80px
  block-top: 120px
  block-bottom: 160px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  nav-bar-overlay:
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: 0px 12px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 10px 20px
  button-text:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 10px 20px
  section-title:
    textColor: "{colors.ink}"
    typography: "{typography.label-bold}"
  editorial-feature:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.none}"
  product-tile:
    backgroundColor: "{colors.packshot}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px 0px
  form-label:
    textColor: "{colors.ink}"
    typography: "{typography.label-bold}"
    padding: 0px 0px 4px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 12px 32px 12px 0px
  text-input-disabled:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 12px 32px 12px 0px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"

  # ─── Examples (illustrative) ───
  ex-pricing-tier:
    description: "Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface."
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  ex-pricing-tier-featured:
    description: "Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode)."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  ex-product-selector:
    description: "Color/size picker chrome — fashion / DTC variant selector."
    backgroundColor: "{colors.packshot}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  ex-cart-drawer:
    description: "Shopping cart drawer — DTC / fashion brand actual cart chrome."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
    item-divider: "{colors.ink}"
  ex-app-shell-row:
    description: "Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm} {spacing.md}"
  ex-data-table-cell:
    description: "Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm."
    headerBackground: "{colors.canvas}"
    headerTypography: "{typography.label-bold}"
    bodyTypography: "{typography.label}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.ink}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as feature-card with elevated shadow."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: "{spacing.xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: "{spacing.xxl}"
    captionTypography: "{typography.label}"
  ex-toast:
    description: "Toast notification surface — feature-card shape + medium shadow."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: "{spacing.md} {spacing.lg}"
    typography: "{typography.label}"

---


## Overview

Saint Laurent's storefront is an exercise in withholding. The page is pure white (`{colors.canvas}`), every word is pure black (`{colors.ink}`), and every word is set in the same small uppercase Helvetica at 12px. There is no display type, no color accent, no rounded corner, no shadow. The wordmark sits centered in the header as the only decorative letterform; everything else reads like the label sewn into a garment.

That restraint hands the page to photography. Collection pages alternate a single tall campaign image, centered in the column with a bold uppercase title and a one-word link beneath it, with three-across grids of product packshots on a soft warm-grey tile (`{colors.packshot}`). Forms follow the same discipline: fields have no box at all, only a 1px black underline, and buttons are flat black rectangles with white uppercase labels.

**Key Characteristics:**
- Strict two-color chrome: `{colors.ink}` on `{colors.canvas}`, with `{colors.packshot}` reserved for product tiles.
- One type size for nearly everything: `{typography.label}` at 12px, always uppercase; emphasis comes from `{typography.label-bold}`, never from size.
- Zero radius everywhere (`{rounded.none}`): buttons, tiles, images and fields are all square.
- No shadows and no borders on cards; product tiles separate by tone, not lines.
- Form fields are underline-only, with no fill or box.
- Wide, quiet whitespace: large block spacing (`{spacing.block-top}`, `{spacing.block-bottom}`) between editorial sections.
- Page rhythm: white header, centered section title, tall campaign image with title and link, three-up packshot grid, repeat; four-column uppercase footer with a centered social row.

## Colors

Source pages: home, Women Fall 26 handbags new arrivals, Icare in Python product page, and Contact.

### Brand & Accent
- **Saint Laurent Black** (`{colors.primary}` — #000000): primary button fill, all text, form field underlines.
- **White** (`{colors.on-primary}` — #ffffff): labels on black buttons; nav text over imagery.

### Surface
- **Canvas White** (`{colors.canvas}` — #ffffff): page background, header, footer, form fields.
- **Packshot Grey** (`{colors.packshot}` — #f8f7f5): the warm off-white tile behind every product photograph.

### Text
- **Ink** (`{colors.ink}` — #000000): every heading, link, label, price and body line.
- **Muted Grey** (`{colors.text-secondary}` — #999999): disabled field labels and placeholders.

### Semantic
No separate status palette appears on these surfaces.

### Brand Gradient
None. Surfaces are flat.

## Typography

### Font Family
Helvetica_Reg, a Helvetica cut, sets the entire interface, with Helvetica and Arial as fallbacks. All interface copy is uppercase.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.label}` | 12px | 400 | 16px | 0 | Nav, product names, prices, body copy, footer links, field values |
| `{typography.label-bold}` | 12px | 700 | 16px | 0 | Section titles, editorial titles, form labels, page titles |
| `{typography.button}` | 12px | 400 | 12px | 0 | Button labels |

### Principles
Hierarchy comes from weight and placement, not size: a section title is the same 12px as a product name, only bold and centered. Uppercase throughout gives the small size an architectural, catalog-like presence.

### Note on Font Substitutes
Use Helvetica Neue or Arial at the same sizes; metrics are close enough to keep the 16px line height.

## Layout

### Spacing System
- **Base unit**: 8px, with a 2px and 4px fine step.
- **Tokens (front matter)**: `{spacing.xxxs}` 2px · `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 40px · `{spacing.gutter}` 68px · `{spacing.header}` 80px · `{spacing.block-top}` 120px · `{spacing.block-bottom}` 160px.
- Nav items pad 12px horizontally; buttons pad 10px by 20px; product and editorial captions sit `{spacing.md}` below their image, with `{spacing.md}` beneath before the next row.
- A section title sits `{spacing.xl}` above its campaign image; editorial blocks are separated by about `{spacing.block-bottom}`.
- Form fields stack with `{spacing.xxl}` between one underline and the next label; footer links stack on a 20px rhythm.

### Grid & Container
A 1440px container on a 12-column grid with `{spacing.xl}` outer gutters and `{spacing.gutter}` (68px) inner gutters. Two narrower measures recur inside it:
- **Feature column, about 653px, centered:** campaign images and the contact form both sit in this single column.
- **Product grid, about 892px, centered:** three 252px-wide tiles with 68px column gaps and 16px row gaps.

### Whitespace Philosophy
Whitespace is the luxury signal: editorial blocks are separated by `{spacing.block-top}` to `{spacing.block-bottom}`, and the contact form occupies a narrow centered column with empty space on both sides.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Wide | ≥ 1440px | Full 1440px container |
| Desktop | 1280–1439px | Container narrows; grid unchanged |
| Laptop | 1024–1279px | Tighter gutters |
| Tablet | 768–1023px | Nav condenses; product grid moves toward two-up |
| Mobile | 640–767px | Single column editorial; two-up product grid |
| Small mobile | ≤ 425px | Single column throughout |

#### Touch Targets
`{components.button-primary}` is a full-width black bar on narrow screens; nav links keep 12px side padding around 12px type, so tap areas come from line height and padding rather than visual size.

#### Collapsing Strategy
The split nav (links left, wordmark center, utilities right) collapses to wordmark plus menu and bag icons. Product grids step from three to two columns, editorial images go full width, and the four footer columns stack.

#### Image Behavior
Campaign images keep their portrait ratio and scale with the column; packshots stay centered on the `{colors.packshot}` tile at a fixed portrait ratio.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, no border | Everything: header, tiles, buttons, footer |
| Tonal | `{colors.packshot}` tile on `{colors.canvas}` | Product tiles |

### Decorative Depth
Depth lives only in photography: lit leather and campaign scenes against flat white.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | All buttons, tiles, images and fields |

### Photography Geometry
Both campaign images and packshots are 4:5 portraits with square corners: campaign images run about 653×817px in the feature column, packshots about 252×316px with the product centered on `{colors.packshot}`.

## Components

> No hover states are documented. Each entry is the default state only.

### Buttons

**`button-primary`** — e.g. Sold out / Join the waitlist on the product page
- Background `{colors.primary}`, label `{colors.on-primary}`, `{typography.button}` uppercase, padding 10px 20px, rounded `{rounded.none}`.

**`button-text`** — text-only action
- No fill, label `{colors.ink}`, `{typography.button}` uppercase, padding 10px 20px, rounded `{rounded.none}`.

### Cards & Containers

**`product-tile`** — packshot plus caption
- Tile `{colors.packshot}` at 4:5 (about 252×316px), rounded `{rounded.none}`; caption centered below with `{spacing.md}` padding above and below: product name and price on two 16px lines in `{typography.label}` `{colors.ink}`.

**`editorial-feature`** — tall campaign image centered in the column
- Square-cornered 4:5 image about 653px wide, centered on `{colors.canvas}`, with a bold uppercase title in `{typography.label-bold}` and a one-word link (View, Discover) in `{typography.label}` centered `{spacing.md}` beneath.

**`section-title`** — centered page or section heading (Handbags new arrivals, Contact us)
- `{typography.label-bold}` uppercase in `{colors.ink}`.

### Inputs & Forms

**`form-label`** — field label with a required asterisk
- `{typography.label-bold}` uppercase in `{colors.ink}` with 4px below; the required-fields note sits right-aligned in `{typography.label}`.

**`text-input`** + **`text-input-disabled`** — underline-only select and text fields
- No fill beyond `{colors.canvas}`, no box, a single 1px `{colors.ink}` bottom border, value in `{typography.label}` uppercase, padding 12px 32px 12px 0px leaving room for the chevron at right, rounded `{rounded.none}`.
- Disabled: the label turns `{colors.text-secondary}`, and the whole field dims further, so its placeholder and underline read lighter still.
- Fields sit in the centered 653px feature column and stack `{spacing.xxl}` apart.

### Navigation

**`nav-bar`** — white header: links left (Highlights, Women, Men…), wordmark centered, utilities right (La Maison, Stores, Services, Login, search, bag)
- On `{colors.canvas}`, text `{colors.ink}` in `{typography.label}` uppercase; about 80px tall with `{spacing.xl}` side gutters and no divider beneath.

**`nav-bar-overlay`** — the same header laid over full-bleed imagery
- Transparent, text `{colors.on-primary}`.

**`nav-link`** — individual header item
- `{typography.label}` in `{colors.ink}`, padding 0px 12px.

**`footer`** — four uppercase link columns (Shipping to, Client service, Legal notices, Subscribe to the newsletter) and a centered row of social icons
- On `{colors.canvas}`, `{typography.label}` in `{colors.ink}`, links stacked on a 20px rhythm in four equal columns; forward links end with a small chevron.

### Signature Components

The **packshot grid** under a **campaign image** is the signature rhythm: one centered photograph with a bold title and a one-word link, then a three-up grid of `{colors.packshot}` tiles with uppercase name and price.

### Examples (illustrative)

> Illustrative kit-mirror surfaces re-using the primitives above.

**`ex-pricing-tier`** — Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface.
- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-pricing-tier-featured`** — Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode).
- Properties: `backgroundColor`, `textColor`, `rounded`, `padding`

**`ex-product-selector`** — Color/size picker chrome — fashion / DTC variant selector.
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-cart-drawer`** — Shopping cart drawer — DTC / fashion brand actual cart chrome.
- Properties: `backgroundColor`, `rounded`, `padding`, `item-divider`

**`ex-app-shell-row`** — Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator.
- Properties: `backgroundColor`, `activeIndicator`, `rounded`, `padding`

**`ex-data-table-cell`** — Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm.
- Properties: `headerBackground`, `headerTypography`, `bodyTypography`, `cellPadding`, `rowBorder`

**`ex-auth-form-card`** — Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside.
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-modal-card`** — Modal dialog surface — same chrome as feature-card with elevated shadow.
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-empty-state-card`** — Empty-state illustration frame.
- Properties: `backgroundColor`, `rounded`, `padding`, `captionTypography`

**`ex-toast`** — Toast notification surface — feature-card shape + medium shadow.
- Properties: `backgroundColor`, `rounded`, `padding`, `typography`


## Do's and Don'ts

### Do
- Keep chrome to `{colors.ink}` on `{colors.canvas}`; let photography carry color.
- Set all interface text in uppercase `{typography.label}`; use `{typography.label-bold}` for titles.
- Keep every corner square with `{rounded.none}`.
- Place products on `{colors.packshot}` tiles with captions centered beneath.
- Use underline-only fields with a 1px `{colors.ink}` bottom border.
- Separate editorial blocks with generous `{spacing.block-top}` and `{spacing.block-bottom}` space.

### Don't
- Don't introduce accent colors, gradients or shadows.
- Don't enlarge type for emphasis; change weight or placement instead.
- Don't round buttons, tiles or images.
- Don't box form fields or give them a fill.
- Don't put borders around product tiles.
- Don't use `{colors.packshot}` outside product imagery.
