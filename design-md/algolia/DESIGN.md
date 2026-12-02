---
version: "DESIGN.md Pro"
name: Algolia Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Algolia. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Algolia's design language — a midnight-navy enterprise SaaS system that alternates deep #000033 bands with pale grey content sections, sets every headline in tightly tracked Sora, and spends its electric-blue gradient only on filled calls to action."

colors:
  primary: "#1e59ff"
  primary-light: "#457aff"
  primary-deep: "#003dff"
  accent-blue: "#2563eb"
  link-sky: "#76a0ff"
  panel-border: "#3a70ff"
  lime: "#e2ff66"
  on-primary: "#ffffff"
  canvas: "#f6f6f6"
  surface: "#ffffff"
  surface-table: "#f9f9f9"
  midnight: "#000033"
  midnight-line: "#242757"
  amount-field: "#111247"
  hairline: "#d6d6e7"
  input-border: "#dcdcdc"
  ink: "#23263b"
  ink-heading: "#1f2937"
  ink-graphite: "#374151"
  ink-muted: "#484c7a"
  lavender: "#9698c3"
  frost: "#f5f5fa"
  input-text: "#5d6494"
  label-ink: "#201d1d"
  danger: "#bf0000"

typography:
  display:
    fontFamily: Sora
    fontSize: 77px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -4px
  display-md:
    fontFamily: Sora
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -2px
  heading-xl:
    fontFamily: Sora
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -1px
  heading-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -1px
  heading-md:
    fontFamily: Sora
    fontSize: 42px
    fontWeight: 700
    lineHeight: 1.31
    letterSpacing: -0.42px
  heading-light:
    fontFamily: Sora
    fontSize: 42px
    fontWeight: 300
    lineHeight: 1.375
    letterSpacing: 0
  heading-sm:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.31
    letterSpacing: 0
  title:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: 0
  lead:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: 300
    lineHeight: 1.33
    letterSpacing: 0
  card-title:
    fontFamily: Sora
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: 0
  accordion-title:
    fontFamily: Sora
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0
  subtitle:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  hero-sub:
    fontFamily: Sora
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: 0
  eyebrow:
    fontFamily: Sora
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: 1.995px
  price:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0
  nav-link:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.32px
  tab-label:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  button-md:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.71
    letterSpacing: 0.28px
  button-sm:
    fontFamily: Sora
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.85
    letterSpacing: 0.26px
  caption:
    fontFamily: Sora
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  table-cell:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  badge:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: 700
    lineHeight: 2
    letterSpacing: 1.92px
  micro-caps:
    fontFamily: Sora
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 0.88px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: 0
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  utility:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: 0
  form-label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 1.2px
  input:
    fontFamily: Hind
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 9px
  xl: 10px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  section: 112px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 56px
  button-outline-dark:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 56px
  button-outline-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 56px
  button-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 56px
  button-outline-band:
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 56px
  button-quiz:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 10.4px 20px
    height: 50px
  button-pricing-outline:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 10.4px 16px
    height: 47px
  button-pricing-featured:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 10.4px 16px
    height: 47px
  button-form-submit:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 6px 24px
    height: 56px
  link-arrow:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    height: 32px
  link-arrow-dark:
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    height: 32px
  solution-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent-blue}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: 24px
  customer-story-tile:
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    width: 310px
    height: 219px
  pricing-card:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.md}"
    padding: 12.8px 20px 24px
  pricing-card-featured:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.lime}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    padding: 12.8px 20px 24px
  pricing-calculator-panel:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 38.4px 30.4px 40px
  comparison-table:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.table-cell}"
    rounded: "{rounded.lg}"
    padding: 16px 24px
  faq-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: 24px 16px
    height: 80px
  teaser-column:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  feature-split:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.input-text}"
    typography: "{typography.input}"
    rounded: "{rounded.xs}"
    padding: 12px
    height: 45px
  select-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.input-text}"
    typography: "{typography.input}"
    rounded: "{rounded.xs}"
    padding: 12px
    height: 45px
  form-label:
    textColor: "{colors.label-ink}"
    typography: "{typography.form-label}"
  amount-input:
    backgroundColor: "{colors.amount-field}"
    textColor: "{colors.hairline}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 0 6.4px
    height: 23px
  search-pill:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 12px
    height: 52px
  utility-bar:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.utility}"
  nav-bar-dark:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav-link}"
    padding: 28px 0
    height: 80px
  nav-bar-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    padding: 28px 0
    height: 80px
  category-tab:
    textColor: "{colors.ink}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.sm}"
    padding: 6px 20px
    height: 36px
  category-tab-active:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.sm}"
    padding: 6px 20px
    height: 36px
  footer:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.utility}"
  hero-agentic:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display}"
  hero-centered-dark:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-md}"
  hero-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.display-md}"
  feature-band-dark:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-md}"
  tei-carousel:
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-xl}"
  closing-cta-band:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-md}"
  cta-band-orbit:
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-light}"
  usecase-accordion-item:
    textColor: "{colors.ink-graphite}"
    typography: "{typography.accordion-title}"
    padding: 29px 40px 29px 24px
  usecase-accordion-item-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent-blue}"
    typography: "{typography.accordion-title}"
    padding: 29px 40px 29px 24px
---

## Overview

Algolia's marketing site reads like a search console rendered as a brochure. A near-black midnight navy, `{colors.midnight}`, owns the header, every hero, the promotional bands and the footer, while the content between them sits on pale grey `{colors.canvas}` or pure `{colors.surface}`. The home page scrolls in a clear dark–light–dark rhythm: midnight hero and live-data band, grey use-case section, a blue-glow Forrester carousel, a photographic solutions band, the grey customer wall, then midnight again for the closing call and footer.

Typography carries most of the personality. Every headline is Sora, bold and tightly tracked (the 77px hero line runs at -4px), giving a geometric, technical voice. Body copy switches to Inter in muted indigo-grey `{colors.ink-muted}`, so paragraphs feel softer than the headings above them. Sections breathe with 112px vertical padding, yet pricing and comparison areas pack 12–13px Sora text into tight grids.

Color is disciplined. Electric blue `{colors.primary}`, delivered as a gradient from `{colors.primary-light}`, appears almost only on filled buttons, active tabs and inline links. Secondary actions are outlined, and on the pricing page a single acid `{colors.lime}` accent marks the recommended Free plan.

**Key Characteristics:**
- Midnight `{colors.midnight}` bands bracket every page; content sits on `{colors.canvas}` grey.
- Sora bold headlines with negative tracking; Inter body text in `{colors.ink-muted}`.
- One filled CTA style: blue gradient, 8px radius, 56px tall, Sora 600 label.
- Secondary CTAs are 2px outlines in white or `{colors.hairline}`.
- Pricing lives on a dark stage with blue-bordered cards and a glowing featured tier.
- Circular arrow links ("Watch it live", "Get support") carry tertiary actions.

## Colors

### Brand & Accent
- **Algolia Blue** (`{colors.primary}` — #1e59ff): CTA gradient end, inline "Learn more" and table "Get started" links.
- **Light Blue** (`{colors.primary-light}` — #457aff): gradient start, "News:" label, products eyebrow, "Get In Touch" fill.
- **Deep Blue** (`{colors.primary-deep}` — #003dff): featured pricing border and glow, active category tab.
- **Accent Blue** (`{colors.accent-blue}` — #2563eb): solution-card and open accordion titles.
- **Sky Link** (`{colors.link-sky}` — #76a0ff): "See all plans and pricing" on the dark pricing stage.
- **Panel Blue** (`{colors.panel-border}` — #3a70ff): border of pricing cards and the calculator panel.
- **Lime** (`{colors.lime}` — #e2ff66): list items in the featured Free plan.

### Surface
- **Canvas Grey** (`{colors.canvas}` — #f6f6f6): page body and light bands.
- **White** (`{colors.surface}` — #ffffff): cards, comparison table, light header, form fields.
- **Table Head** (`{colors.surface-table}` — #f9f9f9): comparison-table header and value cells.
- **Midnight** (`{colors.midnight}` — #000033): header, heroes, dark bands, footer.
- **Midnight Line** (`{colors.midnight-line}` — #242757): dark header border, search-pill outline.
- **Amount Field** (`{colors.amount-field}` — #111247): calculator amount inputs.
- **Hairline** (`{colors.hairline}` — #d6d6e7): light borders, table rules, muted text on midnight.
- **Input Border** (`{colors.input-border}` — #dcdcdc): demo-form field borders.

### Text
- **Ink** (`{colors.ink}` — #23263b): headings and labels on light surfaces.
- **Ink Heading** (`{colors.ink-heading}` — #1f2937): large headings like "Solutions that fulfill…".
- **Graphite** (`{colors.ink-graphite}` — #374151): closed use-case accordion titles.
- **Ink Muted** (`{colors.ink-muted}` — #484c7a): Inter body copy, utility separators, footer rule.
- **Lavender** (`{colors.lavender}` — #9698c3): "Social networks" and the "FEATURE:" label.
- **Frost** (`{colors.frost}` — #f5f5fa): lists in standard pricing cards.
- **Input Text** (`{colors.input-text}` — #5d6494): form field text.
- **Label Ink** (`{colors.label-ink}` — #201d1d): demo-form field labels.
- **On Primary** (`{colors.on-primary}` — #ffffff): text on blue and midnight.

### Semantic
- **Danger Red** (`{colors.danger}` — #bf0000): required-field asterisks.

### Brand Gradient
CTAs run `linear-gradient(220deg, #457aff 0%, #1e59ff 60%)`; "Build for free" uses `#457aff → #003dff`. The first solution-card title is a `#2563eb → #b75aff` text gradient, and "BEST VALUE" uses lime-to-cyan text.

## Typography

### Font Family
Sora is the display and UI face: headlines, buttons, nav, pricing and table text. Inter handles body paragraphs, utility links and the footer. The demo form's fields render in Hind.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `display` | 77px | 700 | 1.05 | -4px | Home hero "Agentic. Generative. Search" |
| `display-md` | 56px | 700 | 1.2 | -2px | Products, contact and pricing heroes |
| `heading-xl` | 52px | 700 | 1.2 | -1px | Forrester carousel headline |
| `heading-lg` | 48px | 700 | 1 | -1px | "Solutions that fulfill…" |
| `heading-md` | 42px | 700 | 1.31 | -0.42px | Section titles, "Pricing FAQs" |
| `heading-light` | 42px | 300 | 1.375 | 0 | Orbit CTA band headline |
| `heading-sm` | 32px | 700 | 1.31 | 0 | Feature-split titles, plan names |
| `title` | 24px | 700 | 1.33 | 0 | Teaser titles, FAQ questions |
| `lead` | 24px | 300 | 1.33 | 0 | Contact hero subtitle |
| `card-title` | 21px | 600 | 1.33 | 0 | Solution-card titles |
| `accordion-title` | 21px | 700 | 1.4 | 0 | Use-case accordion |
| `subtitle` | 20px | 400 | 1.55 | 0 | Carousel body |
| `hero-sub` | 19px | 400 | 1.47 | 0 | Home hero subline |
| `eyebrow` | 19px | 600 | 1.55 | 1.995px | Uppercase carousel kicker |
| `price` | 20px | 700 | 1.2 | 0 | "Custom", "$0" |
| `nav-link` | 16px | 400 | 1.5 | 0 | Main nav items |
| `button` | 16px | 600 | 1.5 | 0.32px | Primary CTAs, arrow links |
| `tab-label` | 16px | 600 | 1.5 | 0 | Comparison category tabs |
| `button-md` | 14px | 700 | 1.71 | 0.28px | "Help me choose a plan" |
| `button-sm` | 13px | 700 | 1.85 | 0.26px | Pricing-card CTAs |
| `caption` | 13px | 400 | 1.6 | 0 | Pricing feature lists |
| `table-cell` | 12px | 400 | 1.6 | 0 | Comparison rows |
| `badge` | 12px | 700 | 2 | 1.92px | "BEST VALUE" |
| `micro-caps` | 11px | 700 | 1.6 | 0.88px | "EVERYTHING IN GROW+, PLUS:" |
| `body-lg` | 18px | 400 | 1.56 | 0 | Section intros, footer heading |
| `body` | 16px | 400 | 1.5 | 0 | Paragraphs, search placeholder |
| `utility` | 14px | 400 | 1.43 | 0 | Utility bar, footer links |
| `form-label` | 14px | 400 | 1.5 | 1.2px | Demo-form labels |
| `input` | 16px | 400 | 1.2 | 0 | Form field text |

### Principles
Tracking tightens as size grows: -4px at 77px, -2px at 56px, -1px at 48–52px, near zero below 32px. Weight carries hierarchy more than color. Uppercase is reserved for small kickers and pricing labels, always with wide positive tracking. Sora 300 appears only for large quiet statements such as the orbit band and the contact subtitle.

## Layout

### Spacing System
An 8px-based scale: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px for card padding and button sides, `{spacing.xl}` 40px for accordion insets, and `{spacing.section}` 112px of vertical padding on full bands.

### Grid & Container
A 1328px container with 56px gutters at 1440. Solution cards run five across, contact teasers three by three, customer tiles in two offset rows, and pricing cards four across inside a 1248px stage, with the calculator panel spanning all four.

### Whitespace Philosophy
Bands are generous and centred. Dense information is boxed (calculator, comparison table) so the surrounding space stays calm.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behavior |
|---|---|---|
| Wide | 1440px | Full 1328px container |
| Desktop | 1280px | Container narrows, grids hold |
| Laptop | 1024px | Nav collapses toward a menu button |
| Tablet | 768px | Two-column grids, heroes stack |
| Mobile | 640px | Single column |
| Small | 375px | Minimum layout |

#### Touch Targets
CTAs are 56px tall, pricing CTAs 47px, form fields 45px; arrow links (32px) and category tabs (36px) fall below 44px.

#### Collapsing Strategy
Splits stack text above image; five-up and four-up grids drop columns.

#### Image Behavior
Customer tiles crop with object-fit cover at `{rounded.xl}`.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no shadow | Bands, teasers, table, accordion |
| 1 | `rgba(0,61,255,0.12) 0 0 6px 2px` | Outline and white CTAs, "Get In Touch" |
| 2 | Indigo `#c7d2fe` drop, `0 10px 15px -3px` | Highlighted solution card |
| 3 | `0 0 0 1px #003dff, 0 0 60px rgba(0,61,255,0.35)` | Featured Free pricing card |

### Decorative Depth
Depth comes from light, not shadow: radial blue glows behind pricing and the Forrester carousel, a neon frame around the hero mockup, particles behind the closing band.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Bands, nav, footer |
| `{rounded.xs}` | 4px | Form fields, amount inputs |
| `{rounded.sm}` | 6px | Category tabs, carousel image |
| `{rounded.md}` | 8px | Buttons, solution and pricing cards |
| `{rounded.lg}` | 9px | Comparison table |
| `{rounded.xl}` | 10px | Customer story tiles |
| `{rounded.full}` | 9999px | Search pill, range tracks |

### Photography Geometry
Customer tiles are 310 × 219 landscape crops with a centred white logo. Hero photography is a cut-out person over a glowing UI mockup; feature illustrations are isometric blue UI fragments on white.

## Components

### Buttons

**`button-primary`** — "Get started" in the nav, "Explore the platform", "See more capabilities", "View all customer stories", "Learn more about AI Search".
- `{colors.primary}` gradient fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.md}`, padding 0 24px, 56px tall. The 220-degree ramp from `{colors.primary-light}` keeps the top-right lighter.

**`button-outline-dark`** — "Fix your search" in the dark header and "Get a demo" in the closing band.
- Transparent over `{colors.midnight}`, 2px `{colors.on-primary}` border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.md}`, padding 0 24px, 56px tall, level 1 blue glow.

**`button-outline-light`** — "Fix your search" in the white header on the contact page.
- `{colors.surface}` fill, 2px `{colors.hairline}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.md}`, padding 0 24px, 56px tall, level 1 glow.

**`button-white`** — "Start building for free" in the products hero, "Request demo" and "Get a demo" in the orbit band.
- `{colors.surface}` fill with matching 2px border, `{colors.ink}` label in `{typography.button}`, `{rounded.md}`, padding 0 24px, 56px tall, level 1 glow.

**`button-outline-band`** — "Get started" and "Start free" beside the white button in the orbit band.
- No fill, 2px `{colors.hairline}` border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.md}`, padding 0 24px, 56px tall.

**`button-quiz`** — "Help me choose a plan" under the pricing headline.
- Transparent on `{colors.midnight}`, 1px `{colors.on-primary}` border, `{colors.on-primary}` label in `{typography.button-md}`, `{rounded.md}`, padding 10.4px 20px, 50px tall.

**`button-pricing-outline`** — "Start Evaluation" and "Start for free" at the foot of the Elevate, Grow Plus and Grow cards.
- Transparent on `{colors.midnight}`, 1px `{colors.on-primary}` border, label in `{typography.button-sm}` `{colors.on-primary}`, `{rounded.md}`, padding 10.4px 16px, 47px tall, full card width.

**`button-pricing-featured`** — "Build for free" in the Free card.
- `{colors.primary-deep}` base under a `{colors.primary-light}` gradient, `{colors.on-primary}` label in `{typography.button-sm}`, `{rounded.md}`, padding 10.4px 16px, 47px tall, full width.

**`button-form-submit`** — "Get In Touch" under the demo form on the products page.
- Flat `{colors.primary-light}` fill, `{colors.on-primary}` label in `{typography.button}` at 15px, `{rounded.md}`, padding 6px 24px, 56px tall, level 1 glow.

**`link-arrow`** — "Get support", "Request pricing", "Learn more", "Discover our UI components".
- `{colors.ink}` label in `{typography.button}`, 32px tall, no fill, followed by a 24px outlined circle arrow in `{colors.primary}`.

**`link-arrow-dark`** — "Watch it live" on the Black Friday band and "Watch now" in the utility bar.
- Otherwise identical to `link-arrow` with a `{colors.on-primary}` label on `{colors.midnight}`.

### Cards & Containers

**`solution-card`** — five cards over the photo band ("Understand user intent", "Create buying urgency").
- `{colors.surface}` fill, `{rounded.md}`, padding 24px, 262px wide. Title in `{typography.card-title}` `{colors.accent-blue}`, then Sora 13px body in `{colors.ink}`. The first card is raised with level 2 shadow and a gradient title.

**`customer-story-tile`** — the DocMorris, Huckberry and PetSmart tiles.
- A full-bleed photo at `{rounded.xl}`, 310 × 219px, with the customer logo in `{colors.on-primary}` centred. Two rows scroll horizontally and offset.

**`pricing-card`** — Elevate, Grow Plus and Grow.
- `{colors.midnight}` fill, 1px `{colors.panel-border}` border, `{rounded.md}`, padding 12.8px 20px 24px. Plan name `{typography.heading-sm}` in `{colors.on-primary}`, tagline `{colors.hairline}`, kicker, `{typography.price}`, `{typography.micro-caps}` intro, `{colors.frost}` check list, then `button-pricing-outline`.

**`pricing-card-featured`** — the "BEST VALUE" Free plan.
- `{colors.midnight}` base under radial blue glows, 1px `{colors.primary-deep}` border, level 3 halo, `{rounded.md}`, padding 12.8px 20px 24px. List items in `{typography.caption}` `{colors.lime}`; ends with `button-pricing-featured`.

**`pricing-calculator-panel`** — the Search Requests and Records sliders.
- `{colors.midnight}` fill, 1px `{colors.panel-border}` border, `{rounded.md}`, padding 38.4px 30.4px 40px, `{colors.on-primary}` labels. Each row holds a `{rounded.full}` range track with a lime-to-cyan fill and an `amount-input`.

**`comparison-table`** — "Detailed feature comparison" on pricing.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{rounded.lg}`. Header row in `{colors.surface-table}`; rows in `{typography.table-cell}` `{colors.ink}` with padding 16px 24px and hairline rules.

**`faq-row`** — "What is a search request?" in Pricing FAQs.
- Question in `{typography.title}` `{colors.ink}`, padding 24px 16px, 80px tall, `{colors.primary}` chevron at the right, thin grey rule below.

**`teaser-column`** — contact page cards ("Technical support", "Request quote") and "Ease of use" on products.
- No container: `{typography.title}` `{colors.ink}` title, `{typography.body}` description in `{colors.ink-muted}`, then a `link-arrow`. Three columns.

**`feature-split`** — "Search experiences", "Agentic experiences" on products.
- `{colors.surface}` band, title `{typography.heading-sm}` `{colors.ink}`, `{typography.body-lg}` copy, check-circle bullets in `{colors.primary}`, then `button-primary`. Text and illustration alternate sides.

### Inputs & Forms

**`text-input`** — First Name, Last Name, Business Email, Phone, Company.
- `{colors.surface}` fill, 1px `{colors.input-border}` border, `{colors.input-text}` text in `{typography.input}`, `{rounded.xs}`, padding 12px, 45px tall, two per row.

**`select-input`** — the "Country" field showing "Select...".
- Otherwise identical to `text-input`, with a native chevron.

**`form-label`** — "First Name", "Business Email", "Country" above each demo-form field.
- `{typography.form-label}` in `{colors.label-ink}` with wide 1.2px tracking, prefixed by a small `{colors.danger}` asterisk; 4px above the field.

**`amount-input`** — "Enter amount" boxes beside the sliders.
- `{colors.amount-field}` fill, 1px near-white border, `{colors.hairline}` text in `{typography.caption}` at 11.2px, `{rounded.xs}`, padding 0 6.4px, 23px tall.

**`search-pill`** — "Search or Ask AI" in the header.
- `{colors.midnight}` fill, 2px `{colors.midnight-line}` border, `{typography.body}` placeholder in `{colors.on-primary}` after a sparkle, `{rounded.full}`, padding 12px, 52px tall. The border turns `{colors.hairline}` in the white header.

### Navigation

**`utility-bar`** — top strip: "News:" in `{colors.primary-light}`, then Company, Partners, Support, Login, Eng.
- `{colors.midnight}`, `{typography.utility}` `{colors.on-primary}` links divided by 1px `{colors.ink-muted}` rules.

**`nav-bar-dark`** — logo, Products, Solutions, Pricing, Developers, Resources, search, two CTAs.
- `{colors.midnight}`, `{typography.nav-link}` `{colors.on-primary}`, padding 28px 0, 80px tall, 1px `{colors.midnight-line}` bottom border.

**`nav-bar-light`** — the contact page header.
- `{colors.surface}`, `{colors.ink}` links in `{typography.nav-link}`, padding 28px 0, 80px tall, 1px `{colors.hairline}` border.

**`category-tab`** — "Recommendations", "AI Ranking" in the comparison sidebar.
- `{colors.ink}` `{typography.tab-label}`, `{rounded.sm}`, padding 6px 20px, 36px tall, no fill.

**`category-tab-active`** — "Search", the selected category at the top of the comparison sidebar.
- `{colors.primary-deep}` fill under a 108-degree blue gradient, `{colors.on-primary}` `{typography.tab-label}`, `{rounded.sm}`, padding 6px 20px, 36px tall.

**`footer`** — Careers, Contact Us, About Algolia; social icons; legal row.
- `{colors.midnight}`, `{typography.utility}` `{colors.on-primary}` links, `{colors.lavender}` "Social networks" heading, 1px `{colors.ink-muted}` rule above the copyright.

### Signature Components

**`hero-agentic`** — home hero "Agentic. Generative. Search>_".
- `{colors.midnight}`, headline in `{typography.display}` `{colors.on-primary}` with a teal cursor, `{typography.hero-sub}` line, `button-primary`; a person holding a tablet stands before a neon-framed results mockup.

**`hero-centered-dark`** — "AI search and retrieval…" and "Scalable pricing for smarter search".
- `{colors.midnight}`, centred `{colors.primary-light}` eyebrow, `{typography.display-md}` `{colors.on-primary}`, subline, then `button-primary` beside `button-white`.

**`hero-light`** — "Contact Algolia" under the white header on the contact page.
- `{colors.surface}` band, centred `{typography.display-md}` headline in `{colors.ink}` above the `{typography.lead}` subtitle "Request support, chat with our team, or get pricing." in `{colors.ink-muted}`.

**`feature-band-dark`** — "Rewind Black Friday, live".
- `{colors.midnight}`, `{typography.heading-md}` `{colors.on-primary}`, Inter body, `link-arrow-dark`; a dotted world globe fills the right half.

**`tei-carousel`** — "Increased Operating Profit and Improved Efficiency".
- Navy band with a blue glow, `{typography.eyebrow}` kicker, `{typography.heading-xl}` `{colors.on-primary}`, `{typography.subtitle}` body, `button-primary`, a 515px report image at `{rounded.sm}`, pill dots.

**`closing-cta-band`** — "Harness the power of goal driven AI search with Algolia".
- `{colors.midnight}` with a particle texture, centred `{typography.heading-md}` `{colors.on-primary}`, `button-primary` beside `button-outline-dark`.

**`cta-band-orbit`** — "Get the AI search that shows users what they need".
- Navy-to-teal orbit artwork, `{typography.heading-light}` `{colors.on-primary}` at left, `button-white` and `button-outline-band` at right.

**`usecase-accordion-item`** — closed rows "Generative AI", "Agentic commerce", "Merchandising".
- `{typography.accordion-title}` `{colors.ink-graphite}`, padding 29px 40px 29px 24px, separated by grey rules.

**`usecase-accordion-item-active`** — the open "AI mode search bar" row.
- `{colors.surface}` panel with a light border, `{colors.accent-blue}` title in `{typography.accordion-title}`, padding 29px 40px 29px 24px, chevron, body text with an underlined "Learn more".

## Do's and Don'ts

### Do
- Bracket pages with `{colors.midnight}`: `nav-bar-dark` on top, `footer` below.
- Use `button-primary` for the single most important action per band.
- Pair a filled CTA with `button-outline-dark` or `button-white`, never two gradients.
- Set headlines in Sora bold with the negative tracking of `{typography.display}` and `{typography.heading-md}`.
- Keep body copy in Inter `{colors.ink-muted}`, not pure black.
- Use `link-arrow` with the blue circle for tertiary actions.
- Reserve `{colors.lime}` for the recommended plan in `pricing-card-featured`.
- Keep all buttons and cards at `{rounded.md}`.

### Don't
- Don't fill secondary buttons with blue; they stay outlined.
- Don't make CTAs pills; `{rounded.full}` is for `search-pill` and range tracks.
- Don't put shadows on content cards except the highlighted `solution-card`.
- Don't use `{colors.accent-blue}` for buttons; it is a title color.
- Don't set long paragraphs in Sora.
- Don't add colored band fills beyond midnight, grey and white.
- Don't drop the 1px `{colors.panel-border}` outline on dark pricing surfaces.
