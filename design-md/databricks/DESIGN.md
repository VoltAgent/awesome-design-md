---
version: "DESIGN.md Pro"
name: Databricks Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Databricks. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Databricks's design language — an enterprise data platform site that alternates white and warm-stone bands with deep navy-teal sections, sets everything in DM Sans with DM Mono eyebrows and figures, and keeps every action square: a hot red fill for the one thing to do next, a navy fill for the alternative."

colors:
  primary: "#eb1600"
  on-primary: "#ffffff"
  brand-red: "#ff3621"
  coral: "#ff5f46"
  coral-soft: "#ff9e94"
  eyebrow-red: "#bd2b26"
  link: "#016bc1"
  link-on-dark: "#8acaff"
  mint: "#9ed6c4"
  canvas: "#ffffff"
  surface-warm: "#f9f7f4"
  surface-stone: "#eeede9"
  surface-ice: "#edf2f8"
  navy-deep: "#0b2026"
  navy-card: "#162a31"
  navy-pill: "#21353b"
  navy-panel: "#143d4a"
  navy-teal: "#1b5162"
  ink: "#1b3139"
  ink-muted: "#5a6f77"
  ink-subtle: "#90a5b1"
  ink-pale: "#c4ccd6"
  hairline: "#dce0e2"
  input-border: "#86989e"
  success: "#00875c"

typography:
  display-xl:
    fontFamily: DM Sans
    fontSize: 80px
    fontWeight: 500
    lineHeight: 96px
    letterSpacing: 0
  display-lg:
    fontFamily: DM Sans
    fontSize: 64px
    fontWeight: 500
    lineHeight: 72px
    letterSpacing: 0
  display:
    fontFamily: DM Sans
    fontSize: 56px
    fontWeight: 500
    lineHeight: 68px
    letterSpacing: 0
  heading-section:
    fontFamily: DM Sans
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.4px
  heading-xl:
    fontFamily: DM Sans
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 0
  heading-lg:
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: 0
  heading-md:
    fontFamily: DM Sans
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  card-title:
    fontFamily: DM Sans
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  heading-sm:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0
  title-bold:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0
  body-lg:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0
  body-lead:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  body:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-medium:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  form-label:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 16.8px
    letterSpacing: 0
  caption:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  button-tight:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  tab-label:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0
  stat-mono:
    fontFamily: DM Mono
    fontSize: 88px
    fontWeight: 400
    lineHeight: 88px
    letterSpacing: 0
  eyebrow:
    fontFamily: DM Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  label-mono:
    fontFamily: DM Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: 0
  pager-mono:
    fontFamily: DM Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  micro-mono:
    fontFamily: DM Mono
    fontSize: 10px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  md: 8px
  badge: 11px
  pill: 20px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  section: 80px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px
    height: 40px
  button-nav:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 12px
    height: 40px
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px
    height: 40px
  button-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 8px 24px
    height: 40px
  button-primary-large:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-tight}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 50px
  button-outline-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-tight}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 50px
  button-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 14px 40px
    height: 54px
  button-carousel-next:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 64px
  button-carousel-prev:
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 64px
  button-pagination-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.pager-mono}"
    rounded: "{rounded.none}"
    padding: 8px 12px
    height: 36px
  button-pagination:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.pager-mono}"
    rounded: "{rounded.none}"
    padding: 8px 12px
    height: 36px
  explainer-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.md}"
    padding: 40px
  pricing-product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.none}"
    padding: 20px
  product-card-dark:
    backgroundColor: "{colors.navy-card}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.none}"
    padding: 24px
  platform-panel:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.none}"
  story-feature-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.none}"
  award-card:
    backgroundColor: "{colors.navy-teal}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.none}"
  award-card-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.none}"
  stat-row:
    textColor: "{colors.coral}"
    typography: "{typography.heading-xl}"
    padding: 16px 0px
  spotlight-card:
    textColor: "{colors.ink}"
    typography: "{typography.body-medium}"
    rounded: "{rounded.none}"
  cta-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface-warm}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.none}"
    padding: 56px 60px
  story-hero-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.md}"
    padding: 24px
  story-tile-dark:
    backgroundColor: "{colors.navy-panel}"
    textColor: "{colors.ink-pale}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.none}"
    padding: 20px 16px 20px 20px
  story-tile-light:
    backgroundColor: "{colors.surface-warm}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.none}"
    padding: 20px 16px 20px 20px
  badge-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title-bold}"
    rounded: "{rounded.none}"
  resource-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.none}"
  form-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 40px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 2px 3px 2px 16px
    height: 40px
  select-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 2px 3px 0px 16px
    height: 40px
  textarea:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 8px
    height: 125px
  search-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 8px 32px
    height: 42px
  filter-select:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 8px 32px
    height: 42px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 0px 20px
    height: 64px
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
  tab-pill-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.pill}"
    padding: 12px 16px
    height: 40px
  tab-pill:
    backgroundColor: "{colors.navy-pill}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-tight}"
    rounded: "{rounded.pill}"
    padding: 12px 16px
    height: 40px
  featured-badge:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    typography: "{typography.micro-mono}"
    rounded: "{rounded.badge}"
    padding: 2px 8px
    height: 20px
  faq-row:
    backgroundColor: "{colors.surface-warm}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.none}"
    height: 68px
  faq-row-dark:
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lead}"
    rounded: "{rounded.none}"
  logo-strip:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.eyebrow}"
    padding: 48px 0px 32px
    height: 128px
  logo-tab-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  logo-tab:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.ink-subtle}"
    rounded: "{rounded.none}"
---

## Overview

Databricks presents an enterprise data and AI platform with the restraint of a financial report. Pages are full-width bands switching between white, warm off-white (`{colors.surface-warm}`), stone grey (`{colors.surface-stone}`) and two navy-teal darks: `{colors.navy-deep}` for the home page's product and awards sections, `{colors.ink}` for the footer, closing panel and customers hero. Against that cool palette the single hot red (`{colors.primary}`) on every main action reads instantly.

One family does almost everything. DM Sans carries headlines at weight 500 or 400 and body at 400, with negative tracking only on the customers page section titles. DM Mono is the technical counterweight: uppercase eyebrows ("PROVEN IMPACT"), content-type labels ("EBOOK"), the "$400K" proof figure and pagination numbers, so metadata always looks like data.

Geometry is square. Buttons, inputs, product cards, story tiles and the contact form sit at `{rounded.none}`; rounding is kept for pill tabs, two 8px cards, the mint badge and circular carousel arrows. Depth comes from navy-tinted layered shadows rather than borders or outlines.

**Key Characteristics:**
- One saturated red for primary actions, navy `{colors.ink}` for the alternative.
- Home band rhythm: white hero, navy logos and platform, warm proof, navy awards, white spotlight, navy closing panel, ink footer.
- DM Sans 500 headlines with a `{colors.brand-red}` lead phrase ("One database").
- DM Mono uppercase eyebrows in coral tints on dark bands, `{colors.eyebrow-red}` on light.
- Square controls; rounding only on tabs, badges and arrows.
- Blue `{colors.link}` text links with a trailing arrow.

## Colors

### Brand & Accent
- **Databricks Red** (`{colors.primary}` — #eb1600): primary buttons, the "DBU" unit.
- **On Primary** (`{colors.on-primary}` — #ffffff): button labels, text on dark bands.
- **Brand Red Bright** (`{colors.brand-red}` — #ff3621): hero lead phrase, form asterisks.
- **Coral** (`{colors.coral}` — #ff5f46): footer headings, stat figures, carousel arrow.
- **Coral Soft** (`{colors.coral-soft}` — #ff9e94): DM Mono eyebrows on navy bands.
- **Eyebrow Red** (`{colors.eyebrow-red}` — #bd2b26): the "PROVEN IMPACT" eyebrow on the warm band.
- **Link Blue** (`{colors.link}` — #016bc1): text links.
- **Link on Dark** (`{colors.link-on-dark}` — #8acaff): "Expand All" above the home accordion.
- **Mint** (`{colors.mint}` — #9ed6c4): the "FEATURED" badge.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page, nav, cards, inputs.
- **Warm Paper** (`{colors.surface-warm}` — #f9f7f4): proof band, FAQ rows, light tiles.
- **Stone** (`{colors.surface-stone}` — #eeede9): platform panel, logo tabs, story grid band.
- **Ice** (`{colors.surface-ice}` — #edf2f8): the contact hero band.
- **Deep Navy** (`{colors.navy-deep}` — #0b2026): home dark sections.
- **Navy Card** (`{colors.navy-card}` — #162a31): featured product cards.
- **Navy Pill** (`{colors.navy-pill}` — #21353b): inactive tab pills.
- **Navy Panel** (`{colors.navy-panel}` — #143d4a): dark story tiles, rules on dark bands.
- **Navy Teal** (`{colors.navy-teal}` — #1b5162): Gartner card, subtitles, form labels.

### Text
- **Ink** (`{colors.ink}` — #1b3139): text on light bands; footer and dark buttons.
- **Ink Muted** (`{colors.ink-muted}` — #5a6f77): prices, type labels, descriptions.
- **Ink Subtle** (`{colors.ink-subtle}` — #90a5b1): footer sub-links, outline on dark.
- **Ink Pale** (`{colors.ink-pale}` — #c4ccd6): secondary text on dark.
- **Hairline** (`{colors.hairline}` — #dce0e2): card borders and dividers.
- **Input Border** (`{colors.input-border}` — #86989e): contact form field outlines.

### Semantic
- **Success Green** (`{colors.success}` — #00875c): the "SAVE MORE WITH" kicker on pricing.

## Typography

### Font Family
DM Sans (400, 500, 600, 700) for headlines, body, buttons and navigation. DM Mono for eyebrows, labels, figures and pagination, uppercase except numerals.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 80px | 500 | 96px | 0 | Customers hero H1 |
| `{typography.display-lg}` | 64px | 500 | 72px | 0 | "Start your data + AI journey" |
| `{typography.display}` | 56px | 500 | 68px | 0 | Home and contact hero H1 |
| `{typography.heading-section}` | 40px | 500 | 48px | -0.4px | Customers section titles |
| `{typography.heading-xl}` | 40px | 400 | 48px | 0 | Pricing section titles, stat figures |
| `{typography.heading-lg}` | 32px | 500 | 40px | 0 | "In the spotlight", story and panel titles |
| `{typography.heading-md}` | 28px | 400 | 36px | 0 | Pricing card titles |
| `{typography.card-title}` | 28px | 500 | 36px | 0 | Resource card titles |
| `{typography.heading-sm}` | 20px | 600 | 28px | 0 | Product card names |
| `{typography.title-bold}` | 20px | 700 | 28px | 0 | Award badge titles |
| `{typography.body-lg}` | 24px | 400 | 32px | 0 | Hero subtitles |
| `{typography.body-lead}` | 20px | 400 | 28px | 0 | FAQ questions, story headlines |
| `{typography.body}` | 16px | 400 | 24px | 0 | Body, links, inputs |
| `{typography.body-medium}` | 16px | 500 | 24px | 0 | Spotlight titles, footer headings |
| `{typography.body-sm}` | 14px | 400 | 20px | 0 | Footer links, descriptions |
| `{typography.form-label}` | 14px | 400 | 16.8px | 0 | Form labels |
| `{typography.caption}` | 12px | 400 | 20px | 0 | Address, legal row |
| `{typography.button}` | 16px | 500 | 24px | 0 | Standard buttons |
| `{typography.button-tight}` | 16px | 500 | 16px | 0 | 50px buttons, inactive tabs |
| `{typography.tab-label}` | 16px | 700 | 16px | 0 | Active tab pill |
| `{typography.stat-mono}` | 88px | 400 | 88px | 0 | "$400K" figure |
| `{typography.eyebrow}` | 16px | 400 | 16px | 0 | Section eyebrows |
| `{typography.label-mono}` | 12px | 400 | 15px | 0 | "EBOOK" labels |
| `{typography.pager-mono}` | 12px | 400 | 20px | 0 | Pagination |
| `{typography.micro-mono}` | 10px | 500 | 16px | 0 | "FEATURED", "CUSTOMER STORY" |

### Principles
Headlines stay at 500 or 400, never bold, so size carries hierarchy. Bold 700 marks small emphasis only: "Starting at", the active tab, award titles. DM Mono flags anything that reads as data or metadata, giving the marketing pages a quiet engineering tone. Body is 16/24 throughout; card descriptions drop to 14/20 in the muted greys.

### Note on Font Substitutes
DM Sans and DM Mono are open Google Fonts. If unavailable, Inter and JetBrains Mono keep the closest proportions.

## Layout

### Spacing System
An 8px base: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 40px; sections pad `{spacing.section}` 80px top and bottom.

### Grid & Container
A 1312px container centred in a 1440px viewport, leaving 64px gutters. Grids run four columns (featured products, spotlight), three (pricing, resources, badges), two (story grid, contact form beside help links) and six in the footer.

### Whitespace Philosophy
Generous air between bands, tight inside components: cards pad 20–24px and band changes do the separating, so cards rarely need borders.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Wide | 1536px | Container stays 1312px |
| Desktop | 1280px | Full menu nav |
| Laptop | 992px | Grids drop a column |
| Tablet | 768px | Two-column layouts stack |
| Mobile | 640px | Single column |
| Small | 480px | Tighter gutters |
| Tiny | 360px | Minimum width |

#### Touch Targets
Buttons are 40px tall, closing-panel buttons 50px, the form submit 54px, carousel arrows 64px.

#### Collapsing Strategy
Below 1280px the five menu labels fold into a toggle; split heroes stack text above the product image.

#### Image Behavior
Product images sit flush in square cards; customer photos fill tiles edge to edge under a navy duotone.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat | Bands, buttons, inputs |
| 1 | `0 4px 15px rgba(27,49,57,0.13)` | Pricing product cards |
| 2 | `0 9px 13px rgba(27,49,57,0.035), 0 4px 8px rgba(27,49,57,0.04)` | Customer story tiles |
| 3 | Six layers from `0 2px 3px` to `0 72px 104px`, rgba(27,49,57) at 2–7% | Feature story, contact form, badge cards |

### Decorative Depth
The pricing hero carries a coral node-and-line diagram; the contact page uses faint pale circles and squares.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Buttons, inputs, cards, panels |
| `{rounded.md}` | 8px | Pricing explainer, customer hero stories |
| `{rounded.badge}` | 11px | "FEATURED" badge |
| `{rounded.pill}` | 20px | Platform tab pills |
| `{rounded.full}` | 9999px | Carousel arrows |

### Photography Geometry
Photos are rectangular, cropped flush to card edges, toned navy or greyscale with a white customer logo centred on top.

## Components

### Buttons

**`button-primary`** — "Explore the product", "Start free trial", "Explore all stories" in every hero.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, square corners, padding 8px 24px, 40px tall, no border or shadow.

**`button-nav`** — "Try Databricks", the header's only filled control.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, square corners, padding 12px, 40px tall, after the "Login" and "Contact Us" text links.

**`button-dark`** — "See demo" in the home hero, "Schedule a demo" on pricing.
- `{colors.ink}` fill, `{colors.on-primary}` label in `{typography.button}`, square corners, padding 8px 24px, 40px tall, always right of a `button-primary`.

**`button-text`** — "Request a pricing quote" beside "Start free trial".
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.body}`, square corners, padding 8px 24px, 40px tall; plain text with button spacing.

**`button-primary-large`** — "Browse demos" in the navy closing panel.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-tight}`, square corners, padding 16px, 50px tall, paired with `button-outline-dark`.

**`button-outline-dark`** — "Try it free" beside "Browse demos".
- `{colors.ink}` fill, `{colors.on-primary}` label in `{typography.button-tight}`, 1px `{colors.ink-subtle}` border, square corners, padding 16px, 50px tall.

**`button-submit`** — "Submit" closing the contact form.
- `{colors.primary}` fill and border, `{colors.on-primary}` label in `{typography.button}`, square corners, padding 14px 40px, 54px tall, spanning the full 685px form width.

**`button-carousel-next`** — the right arrow of the customers-page carousels.
- `{colors.coral}` circle at `{rounded.full}`, 64px size, `{colors.ink}` arrow icon, no border, right of `button-carousel-prev` at the section's top right.

**`button-carousel-prev`** — the left arrow of the same carousels.
- Transparent fill, 1px `{colors.ink-pale}` outline, `{colors.ink}` arrow icon (white on navy), `{rounded.full}`, 64px size.

**`button-pagination-active`** — the current page "1" in the customer stories pager.
- `{colors.ink}` fill, `{colors.on-primary}` number in `{typography.pager-mono}`, square corners, padding 8px 12px, 36px tall, after a bold "Page" label.

**`button-pagination`** — pages "2" to "6" and "50".
- `{colors.canvas}` fill, `{colors.ink}` number in `{typography.pager-mono}`, square corners, padding 8px 12px, 36px tall, an ellipsis before "50".

### Cards & Containers

**`explainer-card`** — "How does Databricks pricing work?" under the pricing hero.
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.heading-xl}`, 1px `{colors.hairline}` border, `{rounded.md}`, padding 40px; two illustrated columns, "Pay as you go" and "Committed Use Contracts".

**`pricing-product-card`** — the "Explore products" grid (Data Engineering, Genie).
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.heading-md}`, square corners, padding 20px, level 1 shadow; muted "Starting at $0.15 / DBU", hairline divider, blue product links.

**`product-card-dark`** — "Featured products" (Lakebase, Genie, Unity Gateway).
- `{colors.navy-card}` fill, `{colors.on-primary}` name in `{typography.heading-sm}`, square corners, padding 24px; coral icon tile left, `{colors.ink-subtle}` description, arrow top right.

**`platform-panel`** — "The Databricks Data + AI Platform" under the tab pills.
- `{colors.surface-stone}` fill, `{colors.ink}` title in `{typography.heading-lg}`, square corners, full width; `{colors.navy-teal}` subtitle, a `button-primary`, app-grid image right.

**`story-feature-card`** — the OpenAI story under the home logo tabs.
- `{colors.canvas}` fill, `{colors.ink}` headline in `{typography.heading-lg}`, square corners, level 3 shadow; "$400K" in `{typography.stat-mono}` left, full-bleed photo right.

**`award-card`** — the Gartner Magic Quadrant card in "Awards and recognition".
- `{colors.navy-teal}` fill, `{colors.on-primary}` text in `{typography.body-lead}`, square corners; report image on a curved pattern, wordmark, citation, "Read more →".

**`award-card-dark`** — the G2 "Top 50" card beside it.
- `{colors.ink}` fill, `{colors.on-primary}` text in `{typography.body-lead}`, square corners; three G2 badges on dots, a "4.6/5 ★" line, otherwise like `award-card`.

**`stat-row`** — "70%", "20K+", "5x" in the awards band.
- No fill; figure in `{typography.heading-xl}` `{colors.coral}`, `{colors.ink-pale}` note beside it, padding 16px 0px, 1px `{colors.navy-panel}` rules between rows.

**`spotlight-card`** — the four "In the spotlight" items.
- No fill, square corners; 16:9 image, `{typography.label-mono}` label ("EBOOK") in `{colors.ink-muted}`, title in `{typography.body-medium}` `{colors.ink}`, blue "Read now →".

**`cta-panel`** — "Start your data + AI journey" in the closing navy section.
- `{colors.ink}` fill, `{colors.surface-warm}` title in `{typography.display-lg}` centred, square corners, padding 56px 60px; holds `button-primary-large` and `button-outline-dark`.

**`story-hero-card`** — Prada Group, OpenAI and Zillow in the customers hero.
- Photo over a `{colors.canvas}` footer with `{colors.hairline}` border and padding 24px: badge, label, `{colors.ink}` headline in `{typography.body-lead}`; clipped at `{rounded.md}`.

**`story-tile-dark`** — alternate "All Customer Stories" tiles (Heineken, KPMG).
- Photo left; `{colors.navy-panel}` half with `{colors.ink-pale}` headline in `{typography.body-lead}`, padding 20px 16px 20px 20px, square corners, level 2 shadow.

**`story-tile-light`** — the other tiles (Columbia, Shell).
- `{colors.surface-warm}` panel, `{colors.ink}` headline in `{typography.body-lead}`, padding 20px 16px 20px 20px, square corners; alternates with `story-tile-dark` as a checkerboard.

**`badge-card`** — G2 "Best Relationship", "Best Results" on the navy band.
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.title-bold}`, square corners, level 3 shadow; badge image on a warm-paper top half, one body line below.

**`resource-card`** — "Blog", "Solutions by industry", "Contact us" on customers.
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.card-title}`, square corners, no shadow; coral logo mark above, `{colors.ink-muted}` description, arrow bottom left.

**`form-card`** — the contact form panel overlapping the ice hero band.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, square corners, padding 40px, level 3 shadow, 765px wide; two-column fields, checkbox, `button-submit`.

### Inputs & Forms

**`text-input`** — First Name, Last Name, Company, Email, Phone.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, 1px `{colors.input-border}` border, square corners, padding 2px 3px 2px 16px, 40px tall; `{colors.navy-teal}` `{typography.form-label}` label, red asterisk.

**`select-input`** — "Country" ("Germany") and "Contact Reason" ("Select...").
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, 1px `{colors.input-border}` border, square corners, padding 2px 3px 0px 16px, 40px tall, filled caret right.

**`textarea`** — "Message" on the contact form.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, 1px `{colors.input-border}` border, square corners, padding 8px, 125px tall, full form width.

**`search-input`** — "Type to search" in the customer stories filter bar.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, 1px `{colors.hairline}` border, square corners, padding 8px 32px, 42px tall, magnifier icon left.

**`filter-select`** — "Filters" and "Sort:" at either end of that bar.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.body}`, 1px `{colors.hairline}` border, square corners, padding 8px 32px, 42px tall, chevron at the right.

### Navigation

**`top-nav`** — the header: logo, "Why Databricks", "Product", "Solutions", "Resources", "About".
- `{colors.canvas}` fill, `{colors.ink}` labels in `{typography.body}`, square corners, 1px stone bottom border, padding 0px 20px, 64px tall; globe, search, "Login", `button-nav` right.

**`footer`** — the six-column site map closing every page.
- `{colors.ink}` fill, `{colors.ink-subtle}` sub-links in `{typography.body-sm}`, square corners; `{colors.coral}` column headings in `{typography.body-medium}`, white group links, `{typography.caption}` legal row.

**`tab-pill-active`** — "Platform", the selected tab above the platform panel.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.tab-label}`, `{rounded.pill}`, padding 12px 16px, 40px tall, first in a centred row of seven.

**`tab-pill`** — "Database", "AI", "Governance" and the other tabs.
- `{colors.navy-pill}` fill, `{colors.on-primary}` label in `{typography.button-tight}`, `{rounded.pill}`, padding 12px 16px, 40px tall, beside the white active pill.

### Signature Components

**`featured-badge`** — "♥ FEATURED" on customer story cards and tiles.
- `{colors.mint}` fill, `{colors.ink}` text in `{typography.micro-mono}` uppercase, `{rounded.badge}`, padding 2px 8px, 20px tall, a small heart glyph first.

**`faq-row`** — the pricing FAQ ("What does the free trial include?").
- `{colors.surface-warm}` fill, `{colors.ink}` question in `{typography.body-lead}`, square corners, 68px tall closed, thin plus icon first; open rows show a minus.

**`faq-row-dark`** — "Get to know Databricks" beside the closing panel.
- No fill on deep navy, `{colors.on-primary}` question in `{typography.body-lead}`, square corners, plus icon right, 1px `{colors.navy-panel}` rule between rows.

**`logo-strip`** — "TRUSTED BY DATA + AI TEAMS" under the home hero.
- `{colors.navy-deep}` band, `{colors.on-primary}` label in `{typography.eyebrow}`, padding 48px 0px 32px, 128px tall; a divider, then white logos scrolling right.

**`logo-tab-active`** — the selected OpenAI tab above the feature story.
- `{colors.canvas}` fill, `{colors.ink}` logo centred, square corners, a short `{colors.primary}` progress bar on the bottom edge, lifted by a soft shadow.

**`logo-tab`** — PRADA Group, Zillow and adidas beside it.
- `{colors.surface-stone}` fill, `{colors.ink-subtle}` logos, square corners, no shadow; a square pause control opens the row at the left.

## Do's and Don'ts

### Do
- Use `button-primary` for the one main action per section, paired with `button-dark` for the alternative.
- Keep buttons, inputs and cards at `{rounded.none}`; save `{rounded.pill}` for `tab-pill` and `{rounded.full}` for carousel arrows.
- Put DM Mono eyebrows above section titles: `{colors.coral-soft}` on navy, `{colors.eyebrow-red}` on light.
- Alternate `{colors.canvas}`, `{colors.surface-warm}` and `{colors.navy-deep}` bands so sections separate without borders.
- Write text links in `{colors.link}` with a trailing arrow.
- Lift white cards such as `pricing-product-card` and `form-card` with navy-tinted shadows.
- Color a hero's lead phrase `{colors.brand-red}`, the rest `{colors.ink}`.

### Don't
- Don't round `button-primary` or any input.
- Don't use `{colors.primary}` for large surfaces; it stays on buttons and small marks.
- Don't set headlines bold; DM Sans 400–500 carries hierarchy by size.
- Don't use pure black; dark fills are `{colors.ink}` or `{colors.navy-deep}`.
- Don't outline cards on dark bands; `product-card-dark` and `story-tile-dark` separate by fill.
- Don't give `search-input` the darker `{colors.input-border}`; the filter bar uses `{colors.hairline}`.
