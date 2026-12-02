---
version: "DESIGN.md Pro"
name: Prisma Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Prisma. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Prisma's design language — a bright white developer-platform site built from soft-cornered white cards on a paper-grain canvas, near-black pill CTAs, Sora display type over Inter body copy, and a three-stripe prism of cyan, yellow and coral that appears only as accents: check marks, eyebrow dots, tinted card heads and a gradient rim."

colors:
  primary: "#000000"
  on-primary: "#ffffff"
  ink-strong: "#151515"
  on-ink-strong: "#f9faf5"
  ink: "#3a3b3c"
  ink-muted: "#646567"
  canvas: "#ffffff"
  surface-soft: "#f5f5f5"
  surface-mist: "#f4f7f7"
  surface-row: "#fbfbfb"
  hairline: "#e5e5e5"
  hairline-soft: "#f0f0f0"
  hairline-strong: "#dbdbdb"
  prism-cyan: "#00bbcb"
  prism-cyan-bright: "#01d7e4"
  prism-yellow: "#eaa700"
  prism-coral: "#f34a60"
  cyan-wash: "#eeffff"
  cyan-deep: "#006772"
  amber-wash: "#fff7e0"
  amber-deep: "#7a4200"
  coral-wash: "#ffeeee"
  coral-deep: "#8e0b29"

typography:
  display:
    fontFamily: Sora
    fontSize: 62px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: 0
  display-product:
    fontFamily: Sora
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: 0
  heading-xl:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: 0
  heading-lg:
    fontFamily: Sora
    fontSize: 38px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: 0
  heading-md:
    fontFamily: Sora
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0
  heading-sm:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  title:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  title-sm:
    fontFamily: Sora
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.38
    letterSpacing: 0
  question:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  footer-heading:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0
  price:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -1.2px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 380
    lineHeight: 1.625
    letterSpacing: 0
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 380
    lineHeight: 1.5
    letterSpacing: 0
  body-card:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 380
    lineHeight: 1.625
    letterSpacing: 0
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 380
    lineHeight: 1.625
    letterSpacing: 0
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 380
    lineHeight: 1.625
    letterSpacing: 0
  quote:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  check-item:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  feature-label:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: 0
  button-lg:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  button-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 380
    lineHeight: 1.5
    letterSpacing: 0
  label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: 0
  nav-link:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0
  option:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  chip:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  overline:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0.7px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  badge:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0

rounded:
  none: 0px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 18px
  xxl: 20px
  band: 24px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  band: 96px
  section: 128px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 12px 24px
    height: 48px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 16px 32px
    height: 58px
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 11px 22px
    height: 48px
  button-outline-lg:
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 15px 30px
    height: 58px
  button-header-cta:
    backgroundColor: "{colors.ink-strong}"
    textColor: "{colors.on-ink-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 36px
  button-header-login:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 36px
  button-tier:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 6px 17px
    height: 35px
  button-tier-featured:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 6px 17px
    height: 35px
  button-text-arrow:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px 14px
    height: 36px
  button-swap-option:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.option}"
    rounded: "{rounded.md}"
    padding: 8px 12px
    height: 39px
  hero-frame:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.band}"
  eyebrow-dot:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  check-row:
    textColor: "{colors.ink}"
    typography: "{typography.check-item}"
  product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
  after-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.xxl}"
    padding: 32px
  step-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 24px
  step-number:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.sm}"
    size: 24px
  tools-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.xl}"
    padding: 36px
  icon-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    size: 48px
  connector-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  feature-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.feature-label}"
    rounded: "{rounded.lg}"
    padding: 24px
  feature-mock-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-card}"
    rounded: "{rounded.xl}"
  testimonial-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
    rounded: "{rounded.xl}"
    padding: 24px
  pricing-tier-head:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.xl}"
    padding: 28px 24px
  pricing-group-row:
    backgroundColor: "{colors.surface-row}"
    textColor: "{colors.ink}"
    typography: "{typography.footer-heading}"
    padding: 12px 16px
  pricing-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: 14px 24px
  badge-popular:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 22px
  scenario-tab-active:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: 16px 24px 14px
  scenario-tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: 16px 24px 14px
  pricing-info-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: 32px
  rival-column:
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
  layer-card-orm:
    backgroundColor: "{colors.cyan-wash}"
    textColor: "{colors.cyan-deep}"
    typography: "{typography.check-item}"
    rounded: "{rounded.lg}"
    padding: 0 16px
    height: 60px
  layer-card-postgres:
    backgroundColor: "{colors.amber-wash}"
    textColor: "{colors.amber-deep}"
    typography: "{typography.check-item}"
    rounded: "{rounded.lg}"
    padding: 0 16px
    height: 60px
  layer-card-compute:
    backgroundColor: "{colors.coral-wash}"
    textColor: "{colors.coral-deep}"
    typography: "{typography.check-item}"
    rounded: "{rounded.lg}"
    padding: 0 16px
    height: 60px
  stack-diagram-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.xl}"
  loop-node-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 6px 14px
    height: 30px
  mission-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.xl}"
    padding: 28px
  value-card:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 36px
  investor-row:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  cta-band:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.lg}"
  faq-row:
    textColor: "{colors.ink-strong}"
    typography: "{typography.question}"
    rounded: "{rounded.sm}"
    padding: 16px 0
    height: 56px
  guide-link-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: 20px 0
  logo-strip:
    textColor: "{colors.ink-muted}"
    typography: "{typography.overline}"
    padding: 96px 32px
  nav-bar:
    textColor: "{colors.ink-muted}"
    typography: "{typography.nav-link}"
  nav-bar-floating:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.full}"
    padding: 0 20px
    height: 56px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    padding: 64px 0 0
---

## Overview

Prisma's site is a white developer-platform page that feels light rather than stark. Content sits on pure `{colors.canvas}` white; the large framed bands (hero, the "TypeScript stack" section, the closing CTA) carry a grey paper-grain texture with cyan, yellow and coral washes in the corners. Inside them every element is a white card with a barely visible 1px edge and an 18px corner, so the page reads as stacked sheets of paper.

The brand colour is not one colour. The logo is a prism of three stripes, and that cyan / yellow / coral trio is spent sparingly as accents: three check marks under each headline, an 8px dot before every eyebrow label, tinted heads on the "three steps" cards and the stack-layer cards, and a five-stop gradient used as a 1px rim on the "After" card and the hero CTA. The action colour is plain black: every primary button is a `{colors.primary}` pill, every secondary is a thin-outlined pill.

Sora 500 sets every headline, from the 62px hero to 16px FAQ questions, with tight line heights. Inter carries running text at an unusual weight of 380 in warm graphite `{colors.ink}` rather than black. Density is moderate: 128px between sections, 24–36px inside cards, and product UI drawn as greyed wireframes.

**Key Characteristics:**
- White cards with 1px near-invisible edges and `{rounded.xl}` corners on a white, paper-grain canvas
- Black pill CTAs paired with outlined pills; no coloured buttons anywhere
- Sora 500 headlines over Inter 380 body copy in graphite, not black
- A cyan / yellow / coral prism used only for icons, dots, tints and gradient rims
- Large framed bands at `{rounded.band}` with textured, colour-washed atmospheres
- Product UI shown as greyed wireframe mockups with prism highlights
- Rhythm across pages: framed hero, open white sections, one framed product band, testimonials, FAQ, framed CTA, white footer

## Colors

### Brand & Accent
- **Action Black** (`{colors.primary}` — #000000): fill of "Get started free", "See pricing" in the pricing teaser, and "View open positions".
- **Prism Cyan** (`{colors.prism-cyan}` — #00bbcb): first check mark in every check row and the check icons of the "After" list.
- **Prism Cyan Bright** (`{colors.prism-cyan-bright}` — #01d7e4): the eyebrow dot before "Type-safe data layer" and the first stop of the prism gradient.
- **Prism Yellow** (`{colors.prism-yellow}` — #eaa700): second check mark and the eyebrow dot before "Managed database" and "Prisma Postgres".
- **Prism Coral** (`{colors.prism-coral}` — #f34a60): third check mark and the eyebrow dot before "App hosting".
- **Cyan Wash** (`{colors.cyan-wash}` — #eeffff): fill of the "Prisma ORM" layer card.
- **Cyan Deep** (`{colors.cyan-deep}` — #006772): label text on the cyan layer card.
- **Amber Wash** (`{colors.amber-wash}` — #fff7e0): fill of the "Prisma Postgres" layer card.
- **Amber Deep** (`{colors.amber-deep}` — #7a4200): label text on the amber layer card.
- **Coral Wash** (`{colors.coral-wash}` — #ffeeee): fill of the "Prisma Compute" layer card.
- **Coral Deep** (`{colors.coral-deep}` — #8e0b29): label text on the coral layer card.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page background, every card, the floating header and the footer.
- **Soft Grey** (`{colors.surface-soft}` — #f5f5f5): the active "Side project" scenario tab.
- **Mist** (`{colors.surface-mist}` — #f4f7f7): the "Open source" and "Climate change" value cards and the numbered step chips.
- **Table Row** (`{colors.surface-row}` — #fbfbfb): the "Prisma Compute", "Prisma Postgres" and "Platform" group rows of the pricing table.
- **Hairline** (`{colors.hairline}` — #e5e5e5): FAQ dividers, the CTA glass panel edge and pill outlines.
- **Hairline Soft** (`{colors.hairline-soft}` — #f0f0f0): the 1px edge of cards and framed bands (black at 6%, shown pre-blended).
- **Hairline Strong** (`{colors.hairline-strong}` — #dbdbdb): the outline of the tier buttons (black at 14%).

### Text
- **Ink Strong** (`{colors.ink-strong}` — #151515): every Sora headline and the "Get Started" header button fill.
- **On Ink Strong** (`{colors.on-ink-strong}` — #f9faf5): the warm off-white label on the "Get Started" header button.
- **Ink** (`{colors.ink}` — #3a3b3c): body text, list items, button labels and the featured tier button fill.
- **Ink Muted** (`{colors.ink-muted}` — #646567): subheads, card descriptions, header links, footer links and outline-button borders.
- **On Primary** (`{colors.on-primary}` — #ffffff): labels on black and graphite buttons.

### Brand Gradient

The prism gradient runs at 85° through #01d7e4, #f3c306, #f37a03, #f43531 and #f00e5c. It appears only as thin lines: the 1px border of the `after-card`, the 3px bar under "Prisma Pro" in the rival comparison, and the faint coloured rim around `button-primary`. Large surfaces never take it at full strength; the band atmospheres use soft, blurred washes of the same hues over grey texture.

## Typography

### Font Family

**Sora** (weight 500) sets all headings, prices, FAQ questions and footer column titles. **Inter** sets body copy, buttons, labels and tables, mostly at the variable weight 380, with 500 and 600 for links, labels and button text. Both are on Google Fonts.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `display` | 62px | 500 | 1.06 | 0 | Home hero headline |
| `display-product` | 56px | 500 | 1.06 | 0 | Product page hero headline |
| `heading-xl` | 48px | 500 | 1.1 | 0 | Section headlines |
| `heading-lg` | 38px | 500 | 1.1 | 0 | "Real teams, real builds", company sections |
| `heading-md` | 30px | 500 | 1.2 | 0 | "Before" / "After" column titles |
| `heading-sm` | 24px | 500 | 1.33 | 0 | Product card titles |
| `title` | 20px | 500 | 1.4 | 0 | Step, feature and value card titles |
| `title-sm` | 18px | 500 | 1.38 | 0 | Mission and pricing info card titles |
| `question` | 16px | 500 | 1.5 | 0 | FAQ questions |
| `footer-heading` | 14px | 500 | 1.43 | 0 | Footer columns, pricing group rows |
| `price` | 48px | 500 | 1 | -1.2px | Tier prices |
| `body-lg` | 18px | 380 | 1.625 | 0 | Hero subheads |
| `body` | 16px | 380 | 1.5 | 0 | Default text |
| `body-card` | 16px | 380 | 1.625 | 0 | Feature mock card descriptions |
| `body-md` | 15px | 380 | 1.625 | 0 | Step and value card descriptions |
| `body-sm` | 14px | 380 | 1.625 | 0 | Product card copy, table cells, footer |
| `quote` | 15px | 500 | 1.5 | 0 | Testimonial quotes |
| `check-item` | 15px | 600 | 1.5 | 0 | Check rows, layer card labels |
| `feature-label` | 16px | 600 | 1.375 | 0 | Feature tile titles |
| `button-lg` | 17px | 600 | 1.5 | 0 | Large hero buttons |
| `button` | 16px | 600 | 1.5 | 0 | Standard pill buttons |
| `button-sm` | 14px | 380 | 1.5 | 0 | Tier buttons |
| `label` | 14px | 600 | 1.43 | 0 | Header buttons, eyebrows, "Learn more" |
| `nav-link` | 14px | 500 | 1.43 | 0 | Header links |
| `option` | 14px | 500 | 1.5 | 0 | Swap option buttons |
| `chip` | 13px | 600 | 1.5 | 0 | Step number, file chips |
| `overline` | 14px | 500 | 1.43 | 0.7px | "TRUSTED BY LEADING COMPANIES" (uppercase) |
| `caption` | 12px | 500 | 1.33 | 0 | Rival column labels, loop pills |
| `badge` | 12px | 600 | 1 | 0 | "Most popular" |

### Principles

Headlines are always Sora 500, never bold, and always centred in hero and section intros except where a two-column layout puts them left. Body copy stays in Inter at 380 in `{colors.ink}` or `{colors.ink-muted}`, which keeps long paragraphs soft against the white. Weight, not colour, separates label from text: 600 for buttons, eyebrows and list items, 380 for description. Only the tier prices are tracked tighter; nothing else uses letter spacing except the single uppercase overline above the logo strip.

## Layout

### Spacing System

The scale is 4px-based: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 48px, `{spacing.band}` 96px and `{spacing.section}` 128px. Sections use 128px top and bottom with 32px sides; the logo strip and company sections use 96px. Cards pad 24px (steps, tiles, testimonials), 28px (mission cards), 32px (after card, info cards) or 36px (tools and value cards).

### Grid & Container

Content runs to 1376px inside 32px gutters; framed bands are 1408px with a 16px inset from the viewport. Text-heavy blocks narrow to 768px (FAQ, guide list). Grids are three columns (steps, feature mock cards, pricing info cards), four (pricing tiers, feature tiles), five (investors and footer columns) and two (product cards split 50/50, value cards).

### Whitespace Philosophy

Whitespace does the separating: 128px gaps between open white sections let the few framed, textured bands read as special moments, and each card holds one idea.

### Responsive Strategy

#### Breakpoints

| Name | Width | Key changes |
|---|---|---|
| Desktop | > 845px | Full header links, multi-column grids |
| Tablet | 768–845px | Header collapses to menu button; grids drop columns |
| Large phone | 576–767px | Two-column grids become one; product cards stack media above text |
| Phone | 425–575px | Single column, hero buttons stack |
| Small phone | ≤ 352px | Tightest gutters |

#### Touch Targets

Primary pills are 48px tall (58px on product heroes) and header buttons 36px. The tier buttons at 35px are the smallest real controls.

#### Collapsing Strategy

The header links fold into an "Open menu" button. Split product cards stack, the four-tier pricing header turns into stacked tiers, and the testimonial marquee keeps scrolling horizontally.

#### Image Behavior

Mockups are drawn inside cards with fixed aspect regions and full-bleed tinted or photographic backdrops; team photos fill their cells and clip to `{rounded.xl}`.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | 1px `{colors.hairline-soft}` edge, no shadow | Cards, framed bands, testimonial cards |
| 1 | 0 1px 3px and 0 1px 2px -1px, black at 10% | Loop pills, file chips |
| 2 | 0 1px 2px at 4% plus 0 8px 16px -8px at 10% | Icon tiles |
| 3 | 0 1px 2px at 4% plus 0 8px 24px -8px at 16% | Floating header, pricing info cards (0 12px 32px -18px at 20%) |
| 4 | 0 24px 64px -32px at 20% | Stack diagram card |
| CTA | 1px white inset highlight, 0 8px 20px -10px black at 45% | `button-primary` |

### Decorative Depth

Depth comes from texture and colour washes rather than shadows: the framed bands carry grey paper grain, translucent glass cubes in the corners, and blurred cyan, yellow and coral clouds. The CTA band sets a 70%-white glass panel over a sky photo, so the colours show through softly.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Table cells, scenario tabs |
| `{rounded.sm}` | 8px | Badges, step numbers, file chips, FAQ rows |
| `{rounded.md}` | 10px | Swap option buttons |
| `{rounded.lg}` | 14px | Feature tiles, icon tiles, layer cards, CTA glass panel |
| `{rounded.xl}` | 18px | Standard card |
| `{rounded.xxl}` | 20px | "After" card |
| `{rounded.band}` | 24px | Framed hero and section bands |
| `{rounded.full}` | 9999px | Every button, header pill, loop pills |

### Photography Geometry

Team photos sit in a three-by-two grid of landscape cells at `{rounded.xl}`. Investor avatars are small circles. Product imagery is never a photograph of the UI: it is a wireframe mockup in a white window with three grey traffic-light dots.

## Components

### Buttons

**`button-primary`** — "Get started free" in the hero and CTA bands, "See pricing" in the pricing teaser, "View open positions".
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 12px 24px, 48px tall, white inset highlight, deep drop shadow and a faint prism-gradient rim.

**`button-primary-lg`** — "Get started free" in the Prisma Postgres hero.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.full}`, padding 16px 32px, 58px tall; shadow and rim as `button-primary`, with a "Free tier with a hard cap" note below.

**`button-outline`** — "See pricing", "Talk to us", "Read the blog" beside a black pill, and "Get started free" under the three steps.
- Transparent fill, `{colors.ink}` label in `{typography.button}`, 1px `{colors.ink-muted}` border, `{rounded.full}`, padding 11px 22px, 48px tall.

**`button-outline-lg`** — "See pricing" in the Prisma Postgres hero.
- Transparent fill, `{colors.ink}` label in `{typography.button-lg}`, 1px `{colors.ink-muted}` border, `{rounded.full}`, padding 15px 30px, 58px tall, matching `button-primary-lg` beside it.

**`button-header-cta`** — "Get Started" at the right end of the header.
- `{colors.ink-strong}` fill, `{colors.on-ink-strong}` label in `{typography.label}`, `{rounded.full}`, padding 8px 16px, 36px tall; the only filled header control, after search and "Log in".

**`button-header-login`** — "Log in" beside the header CTA.
- No fill, `{colors.ink}` label in `{typography.label}`, `{rounded.full}`, padding 8px 16px, 36px tall. At rest it reads as plain bold text; the pill stays invisible.

**`button-tier`** — "Start for free", "Start on Pro", "Start on Business" at the foot of the pricing table.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.button-sm}`, 1px `{colors.hairline-strong}` border, `{rounded.full}`, padding 6px 17px, 35px tall, one per tier column.

**`button-tier-featured`** — "Start on Starter" under the "Most popular" tier.
- `{colors.ink}` graphite fill and border, `{colors.on-primary}` label in `{typography.button-sm}`, `{rounded.full}`, padding 6px 17px, 35px tall; otherwise identical to `button-tier`.

**`button-text-arrow`** — "Learn more →" under product cards and tools columns, "Read more →" on mission cards.
- No fill, `{colors.ink}` label in `{typography.label}` plus a small arrow, `{rounded.full}`, padding 8px 14px, 36px tall, left-aligned with the copy.

**`button-swap-option`** — "Drizzle", "Kysely", "Neon", "Vercel" under each layer of the stack diagram.
- `{colors.canvas}` fill, `{colors.ink-muted}` label in `{typography.option}`, 1px border of black at 9%, `{rounded.md}`, padding 8px 12px, 39px tall, faint up-arrow right; three per column.

### Cards & Containers

**`hero-frame`** — the framed band holding header, hero headline, buttons and console mockup.
- `{colors.canvas}` with grey paper grain, `{colors.ink}` text, 1px `{colors.hairline-soft}` edge, `{rounded.band}`, inset 16px from the viewport; prism stripes cross behind the mockup.

**`product-card`** — "Prisma ORM", "Prisma Postgres", "Prisma Compute" in the stack band.
- `{colors.canvas}`, `{rounded.xl}`, 1px edge, split in half: `eyebrow-dot`, `{typography.heading-sm}` title, `{typography.body-sm}` `{colors.ink-muted}` copy and bullets beside a mockup on a landscape photo.

**`after-card`** — the "After" column of "The stack your agent has been waiting for".
- `{colors.canvas}`, `{rounded.xxl}`, padding 32px, 1px prism-gradient border; "After" in `{typography.heading-md}` `{colors.ink}`, a mockup, five `{colors.prism-cyan}` checks. "Before" beside it has no card.

**`step-card`** — "Define", "Deploy", "Iterate" in the three-steps section.
- `{colors.canvas}`, `{rounded.xl}`, 1px edge tinted to the step hue; a cyan, yellow or pink media top, then padding 24px: `step-number`, `{typography.title}` title, `{typography.body-md}` `{colors.ink-muted}` copy.

**`step-number`** — the "1", "2", "3" chips before step titles.
- A 24px square of `{colors.surface-mist}` with `{colors.ink}` digits in `{typography.chip}`, `{rounded.sm}`, no border, on the baseline of the Sora title beside it.

**`tools-card`** — "Working across the stack" closing the product band.
- `{colors.canvas}`, `{rounded.xl}`, padding 36px, 1px edge; `{typography.heading-sm}` `{colors.ink-strong}` title over two columns, each an `icon-tile`, name, italic tagline, copy and `button-text-arrow`.

**`icon-tile`** — the 48px icon squares in the tools card, "What changes" list and Postgres feature tiles.
- `{colors.canvas}`, `{rounded.lg}`, 48px square, 1px `{colors.hairline-soft}` edge, level 2 shadow, a 16px `{colors.ink}` line icon and a faint prism glow along the bottom.

**`connector-chip`** — "contract.prisma" and "prisma.config.ts" between product cards.
- `{colors.canvas}` code chip, `{colors.ink}` text in `{typography.chip}`, `{rounded.sm}`, padding 4px 8px, 1px `{colors.hairline}` edge, level 1 shadow, beside a 36px round icon button.

**`feature-tile`** — the four tiles under "Managed Postgres hosting that ships with the rest of your stack".
- `{colors.canvas}`, `{rounded.lg}`, padding 24px, 1px `{colors.hairline-soft}` edge; an `icon-tile` above a two-line title in `{typography.feature-label}` `{colors.ink}`, no description.

**`feature-mock-card`** — "Branching: a database per Git branch", "One config for both halves", "Predictable pricing".
- `{colors.canvas}`, `{rounded.xl}`, 1px edge; a window mockup on a photo fills the top, then a `{typography.title}` title and `{typography.body-card}` `{colors.ink-muted}` text.

**`testimonial-card`** — quotes in "Real teams, real builds".
- `{colors.canvas}`, `{rounded.xl}`, padding 24px, 1px edge; quote in `{typography.quote}` `{colors.ink}`, then logo avatar, name in `{typography.label}`, role in `{typography.caption}`. Two rows scroll opposite ways.

**`mission-card`** — "Built on open source", "Throughout the development lifecycle", "Great developer experience".
- `{colors.canvas}` at 80% over the hero texture, `{rounded.xl}`, padding 28px, 1px edge; `{typography.title-sm}` title, `{typography.body-sm}` `{colors.ink-muted}` copy, optional arrow link.

**`value-card`** — "Open source" and "Climate change" under "What we care about".
- `{colors.surface-mist}`, `{rounded.xl}`, padding 36px, 1px edge with a thin `{colors.prism-cyan}` or `{colors.prism-yellow}` top bar; `{typography.title}` title, `{typography.body-md}` `{colors.ink-muted}` copy.

**`cta-band`** — "Ready to let your agent run the full loop?" and "Start building on Prisma today".
- A sky-photo frame holding a `{colors.canvas}` 70% glass panel, `{rounded.lg}`, `{colors.hairline}` edge; centred `{typography.heading-xl}` `{colors.ink-strong}` headline, `check-row`, `button-primary` and `button-outline`.

### Inputs & Forms

**`faq-row`** — every question in the FAQ lists on all four pages.
- No fill, `{typography.question}` `{colors.ink-strong}` question, `{rounded.sm}`, padding 16px 0, 56px tall, chevron right, 1px `{colors.hairline}` bottom rule; the open answer is `{typography.body-sm}` muted.

**`scenario-tab-active`** — "Side project ~5K MAU", the selected tab above the stack cost comparison.
- `{colors.surface-soft}` fill, `{colors.ink-muted}` name in `{typography.label}` over a caption MAU line, padding 16px 24px 14px, square corners; the group rounds its top-left at `{rounded.xl}`.

**`scenario-tab`** — "Growing SaaS ~50K MAU", the unselected tab.
- No fill, `{colors.ink-muted}` text in `{typography.label}`, padding 16px 24px 14px, square corners, 1px bottom rule; selecting it swaps the "Typical stack" versus Prisma panel below.

### Navigation

**`nav-bar`** — the header at the top of every page, inside the hero frame.
- Transparent; prism logo and "Prisma" wordmark left, "Platform", "Pricing", "Resources", "Customers", "Docs", "Blog" centred in `{typography.nav-link}` `{colors.ink-muted}`, then search and both header buttons.

**`nav-bar-floating`** — the same header once the page scrolls.
- A 1024px `{colors.canvas}` pill at 85% with backdrop blur, `{rounded.full}`, padding 0 20px, 56px tall, 1px edge, level 3 shadow; links in `{typography.nav-link}` `{colors.ink-muted}`.

**`footer`** — the closing block on every page.
- `{colors.canvas}`, padding 64px 0 0; logo, email and copyright left, five columns with `{typography.footer-heading}` titles and `{typography.body-sm}` `{colors.ink-muted}` links, a giant prism-striped "Prisma" wordmark below.

### Signature Components

**`eyebrow-dot`** — "Type-safe data layer", "Managed database", "App hosting", "Company" above headings.
- An 8px dot in `{colors.prism-cyan-bright}`, `{colors.prism-yellow}` or `{colors.prism-coral}`, then the label in `{typography.label}` `{colors.ink}` at 75% opacity; the hue names the product.

**`check-row`** — "One platform, one stack, one bill", "A CLI and API your agent drives natively", "The ORM is free, always".
- Three centred items, each a 16px check in `{colors.prism-cyan}`, `{colors.prism-yellow}`, then `{colors.prism-coral}`, followed by `{colors.ink}` text in `{typography.check-item}`.

**`layer-card-orm`** — "Prisma ORM" heading the ORM column of the stack diagram.
- `{colors.cyan-wash}` fill, `{colors.cyan-deep}` label in `{typography.check-item}`, `{rounded.lg}`, padding 0 16px, 60px tall, light cyan border, 4px halo and glow below; "Learn more →" at right.

**`layer-card-postgres`** — "Prisma Postgres" heading the database column.
- `{colors.amber-wash}` fill, `{colors.amber-deep}` label in `{typography.check-item}`, `{rounded.lg}`, padding 0 16px, 60px tall, yellow border and halo; otherwise identical to `layer-card-orm`.

**`layer-card-compute`** — "Prisma Compute" heading the hosting column.
- `{colors.coral-wash}` fill, `{colors.coral-deep}` label in `{typography.check-item}`, `{rounded.lg}`, padding 0 16px, 60px tall, pink border and halo; dashed prism connectors join all three.

**`stack-diagram-card`** — "Swap any layer. It still works." on the Postgres page.
- `{colors.canvas}`, `{colors.ink}` text in `{typography.chip}`, `{rounded.xl}`, 1px edge, level 4 shadow; a "Golden path" gradient pill, three layer columns, a grey summary strip and a "Driven by" agent row.

**`pricing-tier-head`** — the Free, Starter, Pro and Business header cells.
- `{colors.canvas}`, top corners `{rounded.xl}`, padding 28px 24px, 1px edge; tier name, price in `{typography.price}` `{colors.ink}` with a small "/mo.", then a muted two-line description.

**`pricing-group-row`** — the "Prisma Compute", "Prisma Postgres" and "Platform" divider rows.
- `{colors.surface-row}` across the table, centred `{colors.ink}` title in `{typography.footer-heading}`, padding 12px 16px, 1px top and bottom edges, square corners.

**`pricing-cell`** — value cells and row labels ("Requests included", "1M", "Daily, 7-day retention").
- `{colors.canvas}`, `{colors.ink}` values in `{typography.body-sm}`, padding 14px 24px, square corners; first-column labels in `{colors.ink-muted}` with a 1px left edge.

**`badge-popular`** — "Most popular" beside "Starter".
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.badge}`, `{rounded.sm}`, padding 4px 8px, 22px tall, 1px border of black at 9%, a small `{colors.prism-cyan}` dot first.

**`pricing-info-card`** — "Idle costs nothing", "Cap your spending", "Free on every plan".
- `{colors.canvas}`, `{rounded.xl}`, padding 32px, 1px edge, level 3 shadow, soft prism wash at the bottom; a diagram, `{typography.title-sm}` title, `{typography.body-sm}` `{colors.ink-muted}` copy, arrow link.

**`rival-column`** — "Netlify Pro", "Supabase Pro", "Railway Pro", "Prisma Pro" in "See how Prisma compares at scale".
- No fill, 1px vertical dividers; logo and name, a large Sora price, a 3px grey bar (prism gradient for Prisma Pro), then `{typography.caption}` labels over `{colors.ink}` values.

**`loop-node-pill`** — "Build", "Deploy", "Debug", "Fix", "Redeploy" on the agent loop diagram.
- `{colors.canvas}`, `{colors.ink}` text in `{typography.caption}`, `{rounded.full}`, padding 6px 14px, 30px tall, 1px `{colors.hairline}` edge, level 1 shadow, five around a "Your agent" card.

**`investor-row`** — the angel investor grid on the company page.
- Five columns of a round photo beside a name in `{typography.label}` `{colors.ink}` and a role in `{colors.ink-muted}`, above a 1px `{colors.hairline-soft}` rule and arrow links.

**`guide-link-row`** — the "Compare Prisma" guide list on pricing and Postgres.
- No fill, `{colors.ink}` text in `{typography.body}`, padding 20px 0, square corners; semibold title, muted summary, arrow right and a 1px `{colors.hairline}` bottom rule.

**`logo-strip`** — "TRUSTED BY LEADING COMPANIES" under the home hero.
- No fill, `{typography.overline}` `{colors.ink-muted}` label, uppercase and centred, padding 96px 32px; one row of monochrome customer logos scrolls sideways, fading at both edges.

## Do's and Don'ts

### Do
- Use `{colors.primary}` black for every main action and pair it with `button-outline` at the same height; the brand has no coloured buttons.
- Keep the prism trio (`{colors.prism-cyan}`, `{colors.prism-yellow}`, `{colors.prism-coral}`) in that order wherever three items appear, as in `check-row`.
- Build containers as `{colors.canvas}` cards with a 1px `{colors.hairline-soft}` edge and `{rounded.xl}` corners.
- Set every headline in Sora 500 and every paragraph in Inter 380 in `{colors.ink}` or `{colors.ink-muted}`.
- Mark product areas with an `eyebrow-dot` whose hue matches the product: cyan ORM, yellow Postgres, coral Compute.
- Reserve `{rounded.band}` and paper-grain atmosphere for the few framed bands: `hero-frame`, the product band and `cta-band`.
- Draw product UI as greyed wireframe mockups inside white windows, with prism colour only on the highlighted state.
- Give the featured pricing tier a `badge-popular` and a `button-tier-featured` rather than a coloured column.

### Don't
- Don't fill large surfaces with prism colours; they belong to dots, icons, washes and the 1px gradient rim.
- Don't use pure black for text; headings are `{colors.ink-strong}` and body is `{colors.ink}`.
- Don't square off buttons: every button is `{rounded.full}`, while `button-swap-option` alone uses `{rounded.md}`.
- Don't stack heavy shadows on cards; elevation level 0 with a hairline is the default, and level 4 appears once.
- Don't bold Sora headlines past 500 or use Inter 700 for body copy.
- Don't put the prism gradient behind text; use it only as a border, bar or rim, as on `after-card`.
- Don't add a coloured section band between white sections; separate them with 128px of `{spacing.section}`.
