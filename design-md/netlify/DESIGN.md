---
version: "DESIGN.md Pro"
name: Netlify Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Netlify. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Netlify's design language — a warm off-white canvas of large rounded white stages, near-black Systemia headlines set tight, one electric-cyan pill for every primary action, IBM Plex Mono for small uppercase labels, and a teal-to-blue-to-violet gradient reserved for highlighted words, the featured pricing ring and the giant footer wordmark."

colors:
  primary: "#01d4e5"
  on-primary: "#131619"
  canvas: "#f7f6f4"
  surface: "#ffffff"
  surface-muted: "#f0eeea"
  hairline: "#e7e5e0"
  ink: "#131619"
  ink-muted: "#56534c"
  ink-subtle: "#736f67"
  on-ink: "#ffffff"
  accent-teal: "#10ddc4"
  accent-blue: "#065eff"
  accent-violet: "#4e49ff"
  accent-lime: "#bbee3c"
  accent-green: "#3fb66b"

typography:
  display:
    fontFamily: Systemia
    fontSize: 80px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -3.2px
  heading-xl:
    fontFamily: Systemia
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -2.4px
  stat-number:
    fontFamily: Systemia
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -1.68px
  price:
    fontFamily: Systemia
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0
  heading-md:
    fontFamily: Systemia
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.64px
  heading-sm:
    fontFamily: Systemia
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.52px
  card-title:
    fontFamily: Systemia
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0
  category-title:
    fontFamily: Systemia
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0
  feature-title:
    fontFamily: Systemia
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0
  body-lg:
    fontFamily: Systemia
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0
  body:
    fontFamily: Systemia
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-strong:
    fontFamily: Systemia
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  body-sm:
    fontFamily: Systemia
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  label:
    fontFamily: Systemia
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  tab:
    fontFamily: Systemia
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.28px
  caption:
    fontFamily: Systemia
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: Systemia
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  button-regular:
    fontFamily: Systemia
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0
  mono-label:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.96px
  mono-micro:
    fontFamily: IBM Plex Mono
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.8px
  mono-prompt:
    fontFamily: IBM Plex Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0

rounded:
  none: 0px
  xs: 6px
  sm: 12px
  md: 20px
  lg: 30px
  xl: 37px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  stage: 64px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 10px 17px
    height: 39px
  button-composer-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 17px
    height: 40px
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 11px 18px
    height: 39px
  button-soft:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 10px 17px
    height: 39px
  button-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button-regular}"
    rounded: "{rounded.full}"
    padding: 11px 18px
    height: 39px
  button-story:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 4px 16px
    height: 29px
  button-try-prompt:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 16px
    height: 45px
  button-live-example:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 8px 12px
    height: 34px
  hero-stage:
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.lg}"
  product-stage:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.lg}"
    padding: 64px 32px
  feature-step:
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.none}"
    padding: 8px 0px
  workflow-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
  stat-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.stat-number}"
    rounded: "{rounded.md}"
    padding: 32px 24px
  case-study-card:
    textColor: "{colors.on-ink}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.lg}"
  pricing-tier:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.md}"
    padding: 24px
  pricing-tier-featured:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.md}"
    padding: 24px
  plan-header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.sm}"
    padding: 16px
  badge-popular:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.mono-micro}"
    rounded: "{rounded.full}"
    padding: 8px 12px
    height: 26px
  upgrade-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  comparison-table:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.category-title}"
    rounded: "{rounded.lg}"
    padding: 16px 48px 48px
  comparison-group:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 0px 32px 8px
  faq-group:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px
  contact-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: 20px
  info-strip:
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: 24px 32px
  prompt-composer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: 16px
  prompt-textarea:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 8px
  header-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    height: 73px
  header-link:
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 40px
  pricing-subnav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: 45px
  site-footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: 96px 0px 0px
  footer-legal:
    textColor: "{colors.ink-muted}"
    typography: "{typography.mono-micro}"
    padding: 32px 0px 0px
  quote-highlight:
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    padding: 96px 0px 48px
  attribution-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
  use-case-tabs:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    height: 36px
  use-case-tab-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 1px 16px
    height: 36px
  prompt-example-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.mono-prompt}"
    rounded: "{rounded.xs}"
    padding: 16px
  split-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.lg}"
  accordion-item:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.none}"
    padding: 16px 0px
  accordion-item-active:
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.none}"
    padding: 16px 0px
  dot-grid-panel:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    padding: 24px
  cta-band:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.lg}"
    padding: 64px 32px 0px
  product-eyebrow:
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.none}"
---

## Overview

Netlify's marketing site reads like a well-lit studio: a warm off-white `{colors.canvas}` floor carrying very large white stages with 30px corners that hold the product story, pricing tables and closing calls to action. Headlines in the proprietary Systemia grotesk are big, semibold and tightly tracked (80px at -3.2px on the home and pricing heroes), while body copy stays at a quiet 16px in warm grey. Whitespace does most of the separating, not borders or shadows.

Colour is held back for one job. Every primary action, from "Sign up" in the header to "Start building", "See how it works" and "Build now", is the same electric-cyan `{colors.primary}` pill with a near-black label. Secondary actions never compete: hairline outlines, stone-grey soft pills or white chips. The vivid side of the brand lives in artwork: a pastel illustrated hero, gradient icon tiles, a teal-blue-violet gradient on highlighted words in quotes, a lime-green-teal ring around the Pro plan, and a giant gradient "Netlify" wordmark at the bottom of every page.

The second voice is IBM Plex Mono, small and uppercase, for stat labels, price units, footer headings and the legal row. Across the four pages the rhythm repeats: canvas band, white rounded stage, centred 60px headline, a row of white cards, then the illustrated prompt composer above a three-column footer.

**Key Characteristics:**
- Warm `{colors.canvas}` page with white `{colors.surface}` stages at `{rounded.lg}`
- One cyan `{colors.primary}` pill for every primary action, always with a dark label
- Systemia headlines at 600 with strong negative tracking; body at 400
- IBM Plex Mono uppercase micro-labels for stats, units, badges and the footer
- Almost no shadows: depth from white-on-warm contrast and 1px `{colors.hairline}` outlines
- Gradients only in highlights, the Pro ring, artwork and the footer wordmark
- Pills (`{rounded.full}`) for every button, tab and badge; cards at 20px and 12px

## Colors

### Brand & Accent
- **Netlify Cyan** (`{colors.primary}` — #01d4e5): fill and 2px border of every primary pill and the composer "Build now" button.
- **Highlight Teal** (`{colors.accent-teal}` — #10ddc4): start of the quote gradient and a stop of the Pro ring.
- **Highlight Blue** (`{colors.accent-blue}` — #065eff): middle of the quote gradient ("within an afternoon", "30 seconds").
- **Highlight Violet** (`{colors.accent-violet}` — #4e49ff): end of the quote gradient.
- **Ring Lime** (`{colors.accent-lime}` — #bbee3c): first and last stop of the Pro tier ring.
- **Ring Green** (`{colors.accent-green}` — #3fb66b): green quarter of the Pro tier ring.

### Surface
- **Warm Canvas** (`{colors.canvas}` — #f7f6f4): page, header, footer, pricing sub-nav and plan-header panels.
- **White Surface** (`{colors.surface}` — #ffffff): stages, cards, FAQ groups, chips, the composer and white pills.
- **Stone Muted** (`{colors.surface-muted}` — #f0eeea): tab track, closing CTA band, dot-grid panel and striped comparison columns.
- **Hairline Stone** (`{colors.hairline}` — #e7e5e0): 1px rules and outlines, and the fill of soft pill buttons.

### Text
- **Ink** (`{colors.ink}` — #131619): headlines, body, links, button labels, outline borders and the POPULAR badge fill.
- **Ink Muted** (`{colors.ink-muted}` — #56534c): leads, descriptions, table values, mono labels, legal row.
- **Ink Subtle** (`{colors.ink-subtle}` — #736f67): collapsed accordion titles on the Server page.
- **On Ink** (`{colors.on-ink}` — #ffffff): POPULAR badge text and the case-study headline.

### Brand Gradient
The highlight gradient runs `{colors.accent-teal}` → `{colors.accent-blue}` → `{colors.accent-violet}`, clipped to text inside 60px quotes. The Pro ring is a conic gradient `{colors.accent-lime}` → `{colors.accent-green}` → `{colors.accent-teal}` drawn in a 5px transparent border.

## Typography

### Font Family
Systemia carries everything from the 80px display to 12px captions, in weights 400, 500 and 600. IBM Plex Mono (400) is the only second family: small, mostly uppercase with open tracking, and 16px for example prompts.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 80px | 600 | 1 | -3.2px | Home and pricing h1 |
| `{typography.heading-xl}` | 60px | 600 | 1 | -2.4px | Section h2, product h1, quotes |
| `{typography.stat-number}` | 42px | 600 | 1 | -1.68px | "1B+", "1.3M", "99.99%" |
| `{typography.price}` | 42px | 600 | 1 | 0 | "$0", "$9", "$20" |
| `{typography.heading-md}` | 32px | 600 | 1 | -0.64px | "Make it", "Share it", "Run it" |
| `{typography.heading-sm}` | 26px | 600 | 1 | -0.52px | Card titles, tier names, FAQ groups |
| `{typography.card-title}` | 26px | 500 | 1.2 | 0 | Contact cards |
| `{typography.category-title}` | 26px | 400 | 1.2 | 0 | Comparison categories |
| `{typography.feature-title}` | 22px | 500 | 1.2 | 0 | Accordion titles |
| `{typography.body-lg}` | 18px | 400 | 1.35 | 0 | Contact descriptions, product eyebrow |
| `{typography.body}` | 16px | 400 | 1.5 | 0 | Body, leads, footer links |
| `{typography.body-strong}` | 16px | 500 | 1.5 | 0 | Header links, strip text |
| `{typography.body-sm}` | 14px | 400 | 1.5 | 0 | Descriptions, table values |
| `{typography.label}` | 14px | 500 | 1.5 | 0 | Sub-nav, table headers, chips |
| `{typography.tab}` | 14px | 500 | 1.5 | 0.28px | Use-case tabs |
| `{typography.caption}` | 12px | 400 | 1.5 | 0 | Feature lists, small pills |
| `{typography.button}` | 15px | 500 | 1 | 0 | Pill button labels |
| `{typography.button-regular}` | 15px | 400 | 1 | 0 | Pricing jump chips |
| `{typography.mono-label}` | 12px | 400 | 1.5 | 0.96px | Stat labels, units, footer headings |
| `{typography.mono-micro}` | 10px | 400 | 1.5 | 0.8px | POPULAR badge, legal row |
| `{typography.mono-prompt}` | 16px | 400 | 1.5 | 0 | Example prompts |

### Principles
Size and tracking carry the hierarchy, not colour: every heading is `{colors.ink}`, and tracking tightens as size grows (-0.04em at 60–80px, -0.02em at 26–32px, zero below). Weight 600 is for headlines and numbers, 500 for interface text, 400 for reading. Muted grey explains and is never clickable. Mono appears only where a label should feel like system output: units, counters, badges and legal links, uppercase at about 0.08em.

### Note on Font Substitutes
Systemia is proprietary; Inter at the same sizes, weights and tracking is the closest open substitute. IBM Plex Mono is on Google Fonts.

## Layout

### Spacing System
An 8px-based scale: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 48px, `{spacing.stage}` 64px, `{spacing.section}` 96px. Sections pad 96px top, stages 64px 32px, cards 20–32px.

### Grid & Container
A 1280px container on a 1440px page; home stages run wider at 1328px. Pricing tiers sit four across with 16px gaps, contact cards three, workflow cards two. Text sections centre a 640–760px headline column; the footer is a centred 832px three-column list.

### Whitespace Philosophy
Space is the divider. White stages float on the canvas without outlines, and sections are separated by 96px of empty canvas rather than rules.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behaviour |
|---|---|---|
| Desktop | > 896px | Full header links, multi-column grids |
| Tablet | 640–896px | Header collapses to a menu, grids drop to two columns |
| Mobile | 426–640px | Single column, stages lose side margins |
| Small | ≤ 425px | Tightest gutters, headlines scale down |

#### Touch Targets
Pill buttons are 39–45px tall, header links 40px, use-case tabs 36px.

#### Collapsing Strategy
Header links collapse behind a menu below 896px; pricing and card rows stack; the comparison table keeps its columns inside the stage.

#### Image Behavior
Illustrations are cropped by their stage's 30px corners; the footer wordmark spans the viewport and is cut by the page bottom.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | No shadow; white on `{colors.canvas}` | Stages, cards, FAQ groups, chips |
| 1 | 1px `{colors.hairline}` outline | Info strips, comparison groups, chips, composer |
| 2 | rgba(19,22,25,0.06) 0 10px 20px -5px | Prompt composer |
| 3 | rgba(19,22,25,0.12) 0 12px 40px -12px | Case-study card, floating product cards |

### Decorative Depth
Depth is mostly illustrative: layered pastel artwork in the hero, gradient frames behind product screenshots, the Pro tier's conic ring, and a dot-grid texture in `{colors.surface-muted}` panels.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Textarea, list rows |
| `{rounded.xs}` | 6px | Example-prompt panels |
| `{rounded.sm}` | 12px | Plan headers, attribution chips, header links |
| `{rounded.md}` | 20px | Tier, stat, contact, FAQ and upgrade cards |
| `{rounded.lg}` | 30px | Stages, workflow cards, comparison table, CTA band |
| `{rounded.xl}` | 37px | Prompt composer |
| `{rounded.full}` | 9999px | Every button, tab and badge |

### Photography Geometry
Artwork is always clipped to `{rounded.lg}` stages or gradient tiles inside cards; customer portraits are small circles inside attribution chips.

## Components

### Buttons

**`button-primary`** — "Sign up" in the header, "Start building", "See how it works", "Contact us" and the Pro "Select plan".
- `{colors.primary}` fill with a matching 2px border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 10px 17px, 39px tall. Stretches to card width on pricing.

**`button-composer-submit`** — "Build now" at the bottom-right of the prompt composer.
- `{colors.primary}` fill and 2px border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 0px 17px, 40px tall, with a small up-right arrow after the label.

**`button-outline`** — "Contact sales" beside the hero CTA, "Explore the platform", "Enterprise", and three "Select plan" buttons.
- Transparent fill, 1px `{colors.ink}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.full}`, padding 11px 18px, 39px tall. Always the partner of a primary pill.

**`button-soft`** — "View docs", "Deploy your Node app", and "Get support" or "Become a partner" on contact cards.
- `{colors.hairline}` stone fill, no visible border, `{colors.ink}` label in `{typography.button}`, `{rounded.full}`, padding 10px 17px, 39px tall. The secondary choice on product pages.

**`button-chip`** — "Calculate your cost", "Full comparison", "FAQ" under the pricing headline.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.button-regular}`, `{rounded.full}`, padding 11px 18px, 39px tall, three in a centred row.

**`button-story`** — "Read the story" on the dark case-study card.
- `{colors.surface}` fill, `{colors.ink}` label in `{typography.label}`, `{rounded.full}`, padding 4px 16px, 29px tall, followed by a long right arrow.

**`button-try-prompt`** — "Try this prompt" at the bottom-right of each Server example card.
- `{colors.surface}` fill, `{colors.ink}` label in `{typography.body-sm}`, `{rounded.full}`, padding 12px 16px, 45px tall, with an up-right arrow.

**`button-live-example`** — "View the live example" at the bottom-left of Server example cards.
- `{colors.surface}` fill, `{colors.ink}` label in `{typography.caption}`, `{rounded.full}`, padding 8px 12px, 34px tall, with a right arrow; smaller than `button-try-prompt`.

### Cards & Containers

**`hero-stage`** — the home hero panel, "Where apps come to life".
- Pastel illustrated artwork in a 1328 × 726px panel at `{rounded.lg}`. Left: the h1 in `{typography.display}` `{colors.ink}`, a muted lead, then `button-primary` and `button-outline`.

**`product-stage`** — the white stage behind "Go from day 1 to day 100 on one platform".
- `{colors.surface}` fill, `{rounded.lg}`, padding 64px 32px. A centred `{typography.heading-xl}` `{colors.ink}` headline and `button-primary`, then three `feature-step` rows beside gradient-framed screenshots.

**`feature-step`** — the "Make it", "Share it", "Run it" text columns.
- A dotted cyan icon, a `{typography.heading-md}` `{colors.ink}` title, a muted paragraph, then three caption rows with padding 8px 0px, square corners and `{colors.hairline}` dividers.

**`workflow-card`** — "Already have a workflow?" and "Deciding for a team?" on the home page.
- `{colors.surface}` fill, `{rounded.lg}`, 32px inset. A 165px gradient tile left; right, a `{typography.heading-sm}` `{colors.ink}` title, muted copy and two `button-outline`.

**`stat-card`** — "1B+ REQUESTS SERVED TODAY", "1.3M DEPLOYS TODAY", "99.99% UPTIME".
- `{colors.surface}` fill, `{rounded.md}`, padding 32px 24px, centred: the number in `{typography.stat-number}` `{colors.ink}`, the label in `{typography.mono-label}` `{colors.ink-muted}`. Three in a row.

**`case-study-card`** — "League of Legends launches to 100 million users." in the use-case carousel.
- A 1008px card at `{rounded.lg}` with a 45px inset and level 3 shadow: purple gradient artwork, product imagery right, a `{colors.on-ink}` headline in `{typography.heading-xl}` scaled down, and `button-story`.

**`pricing-tier`** — the Free, Personal and Enterprise plan cards.
- `{colors.surface}` fill, `{rounded.md}`, padding 24px. A `plan-header`, the price in `{typography.price}` `{colors.ink}` with a mono unit ("/ FOREVER"), a muted check list, then a full-width `button-outline`.

**`pricing-tier-featured`** — the Pro tier, "$20 / MONTH WITH UNLIMITED MEMBERS".
- Same `{colors.surface}`, `{colors.ink}` `{typography.price}`, `{rounded.md}` and 24px padding as `pricing-tier`, inside a 5px conic ring of lime, green and teal, with `badge-popular` and a cyan `button-primary`.

**`plan-header`** — the inset panel atop every tier ("Free", "Free forever.").
- `{colors.canvas}` fill, `{rounded.sm}`, padding 16px. The tier name in `{typography.heading-sm}` `{colors.ink}`, a 14px ink billing line, then a 14px `{colors.ink-muted}` description.

**`badge-popular`** — "POPULAR" in the Pro plan header.
- `{colors.ink}` fill, `{colors.on-ink}` text in `{typography.mono-micro}` uppercase, `{rounded.full}`, padding 8px 12px, 26px tall, pinned right of the tier name.

**`upgrade-card`** — "Free → Personal", "Personal → Pro", "Pro → Enterprise" above the comparison table.
- `{colors.surface}` fill, `{rounded.md}`, padding 16px. A square gradient tile left; right, a `{colors.ink}` title with an arrow and `{typography.body-sm}` muted copy. Three in a row.

**`comparison-table`** — the "Every difference, side by side" stage on pricing.
- `{colors.surface}` fill, `{rounded.lg}`, padding 16px 48px 48px. A Category / Free / Personal / Pro / Enterprise header over a hairline, then categories in `{typography.category-title}` `{colors.ink}` with a chevron.

**`comparison-group`** — each "What changes" block inside the table.
- 1px `{colors.hairline}` outline, `{rounded.md}`, padding 0px 32px 8px. Underlined feature names left; values in `{typography.body-sm}` `{colors.ink-muted}`, alternate columns striped `{colors.surface-muted}`.

**`faq-group`** — "Netlify's free plan FAQs", "Billing and teams FAQs".
- `{colors.surface}` fill, `{rounded.md}`, padding 12px, under a 26px heading. Each question is a `{typography.body}` `{colors.ink}` row padded 24px 16px with a plus icon at right.

**`contact-card`** — "Sales", "Support", "Partners" on the contact page.
- `{colors.surface}` fill, `{rounded.md}`, padding 20px. A 40px gradient icon tile, the title in `{typography.card-title}` `{colors.ink}`, an 18px muted description, then a `button-soft`.

**`info-strip`** — "Already have an Express, Fastify, Hono, or Koa app?" on the Server page.
- Transparent on canvas, 1px `{colors.hairline}` outline, `{rounded.md}`, padding 24px 32px. Left text in `{typography.body-strong}` `{colors.ink}`; right, a 16px link with a long arrow.

### Inputs & Forms

**`prompt-composer`** — the "Turn your imagination into reality" form on every page.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{rounded.xl}`, padding 16px, level 2 shadow, 560px wide. Bottom row: "Drop a file, folder, or .zip to deploy" in `{typography.body-sm}` `{colors.ink-muted}` and `button-composer-submit`.

**`prompt-textarea`** — the borderless field inside the composer, "Build a portfolio site for my photography".
- No fill or border, `{colors.ink}` text in `{typography.body}`, square corners, padding 8px, 88px tall. The composer outline is its only frame.

### Navigation

**`header-bar`** — the global header on all pages.
- `{colors.canvas}` fill, 73px tall, 1px `{colors.hairline}` bottom rule, `{colors.ink}` text in `{typography.body-strong}`. Logo, six `header-link` items, then search, "Contact", "Log in" and `button-primary` "Sign up".

**`header-link`** — "Product", "Solutions", "Developers", "Resources", "Enterprise", "Pricing".
- No fill, `{colors.ink}` text in `{typography.body-strong}`, `{rounded.sm}` hit area, padding 8px 12px, 40px tall. The first four carry a small chevron.

**`pricing-subnav`** — the bar under the header on pricing: "Calculate your cost", "Full feature comparison", "FAQ".
- `{colors.canvas}` fill, 45px tall, 1px `{colors.hairline}` bottom rule, links in `{typography.label}` `{colors.ink}` left-aligned with 20px gaps.

**`site-footer`** — the footer on every page.
- `{colors.canvas}` fill, padding 96px 0px 0px, `{colors.ink}` links in `{typography.body}` under RESOURCES, COMPANY, CONTACT US mono headings; seven circular social icons, `footer-legal`, then the gradient "Netlify" wordmark.

**`footer-legal`** — "© 2026 NETLIFY" and "TRUST CENTER · PRIVACY · GDPR/CCPA · ABUSE · COOKIE SETTINGS".
- `{colors.ink-muted}` text in `{typography.mono-micro}` uppercase, padding 32px 0px 0px under a 1px `{colors.hairline}` top rule; copyright left, links right.

### Signature Components

**`quote-highlight`** — the big testimonials, "Netlify allows you to take your idea to execution within an afternoon…".
- Centred `{typography.heading-xl}` `{colors.ink}` text, padding 96px 0px 48px; the key phrase is painted with the teal-blue-violet gradient. An `attribution-chip` sits below.

**`attribution-chip`** — "Erin Olsen, VP of Marketing, Stage 2 Capital" under each quote.
- `{colors.surface}` fill, `{rounded.sm}`, padding 12px 16px. A small round portrait, the name in `{typography.label}` `{colors.ink}`, the role in 12px `{colors.ink-muted}` beneath.

**`use-case-tabs`** — the "Marketing site, Sales agent, Ecommerce, Music app, Internal platform" switcher.
- `{colors.surface-muted}` track, `{rounded.full}`, 36px tall, labels in `{typography.tab}` `{colors.ink}`, each with a small line icon; the selected one is `use-case-tab-active`.

**`use-case-tab-active`** — the selected tab, "Marketing site".
- `{colors.surface}` fill, `{colors.ink}` label in `{typography.tab}`, `{rounded.full}`, padding 1px 16px, 36px tall, no shadow; its icon turns cyan.

**`prompt-example-card`** — the white prompt panels in Server example cards ("Build a **live dashboard** that tracks flight delays…").
- `{colors.surface}` fill, `{colors.ink-muted}` text in `{typography.mono-prompt}` with bold ink keywords, `{rounded.xs}`, padding 16px, on a 20px-radius gradient artwork card.

**`split-card`** — "The part of your app that stays alive" on the Server page.
- `{colors.surface}` fill, `{rounded.lg}`, 32px inset. Left: a 32px `{colors.ink}` headline, muted copy and accordion rows in `{typography.feature-title}`. Right: a `dot-grid-panel`.

**`accordion-item`** — the collapsed rows "Keeps working", "Scales with you", "Deploys with the rest of your app".
- `{colors.ink-subtle}` title in `{typography.feature-title}`, square corners, padding 16px 0px, 1px `{colors.hairline}` top rules, no chevron.

**`accordion-item-active`** — the open row, "Stays connected".
- `{colors.ink}` title in `{typography.feature-title}`, square corners, padding 16px 0px; below, a muted 14px line and the link "WebSockets and Server-Sent Events" with an arrow.

**`dot-grid-panel`** — the right half of the split card.
- `{colors.surface-muted}` fill with a fine dot grid, `{colors.ink}` text in `{typography.caption}`, `{rounded.md}`, padding 24px; a white terminal card with level 3 shadow floats centred.

**`cta-band`** — "Build something that's alive." closing band on product pages.
- `{colors.surface-muted}` fill, `{rounded.lg}`, padding 64px 32px 0px. Illustrated figures at both edges; a centred `{typography.heading-xl}` `{colors.ink}` headline with one gradient word, then `button-primary` and `button-soft`.

**`product-eyebrow`** — "Server • Early access" above product-page headlines.
- A 32px orange icon tile with 10px corners, then `{colors.ink}` text in `{typography.body-lg}`, no fill, square corners; sits above the h1.

## Do's and Don'ts

### Do
- Use `button-primary` in `{colors.primary}` for the single main action of each block, with the `{colors.on-primary}` label.
- Pair a primary pill with `button-outline` on white or canvas and with `button-soft` on product pages.
- Put content on white `product-stage` or `workflow-card` surfaces at `{rounded.lg}` over `{colors.canvas}`.
- Set headlines in `{typography.display}` or `{typography.heading-xl}` with their negative tracking.
- Use `{typography.mono-label}` uppercase for units, counters and footer headings, as in `stat-card`.
- Reserve the gradient for one phrase in `quote-highlight` or one word in `cta-band`.
- Mark the featured plan with the conic ring and `badge-popular`, as `pricing-tier-featured` does.

### Don't
- Don't put a white label on `{colors.primary}`; the cyan pill always carries `{colors.ink}` text.
- Don't add shadows to ordinary cards; only the composer and floating media cards get elevation.
- Don't use square or slightly rounded buttons; every button is `{rounded.full}`.
- Don't colour text with accents; it stays `{colors.ink}`, `{colors.ink-muted}` or `{colors.ink-subtle}`.
- Don't fill whole sections with gradient colour; gradients belong to artwork, highlights and the Pro ring.
- Don't place two cyan pills side by side; the second action is outline, soft or chip.
- Don't outline the big stages; `hero-stage`, `product-stage` and `comparison-table` rely on contrast alone.
