---
version: "DESIGN.md Pro"
name: Docker Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Docker. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Docker's design language — a warm off-white developer site that alternates near-black and electric-blue bands with rounded 48px tops, sets everything in GT Planar and GT Standard with GT Mono for labels, and keeps every control to small 3px-cornered rectangles with a single blue fill for the primary action."

colors:
  primary: "#475bff"
  on-primary: "#ffffff"
  primary-raised: "#6172ff"
  primary-light: "#adb6ff"
  primary-wash: "#ccd0fb"
  canvas: "#fffdfa"
  surface-soft: "#f5f2ee"
  surface-panel: "#f7f5f2"
  surface-dark: "#101010"
  surface-dark-raised: "#1d1d1d"
  surface-dark-card: "#1e1e1e"
  surface-dark-row: "#232323"
  nav-glass-dark: "#171717"
  hairline: "#d4d3d0"
  hairline-soft: "#e2e1de"
  hairline-strong: "#a9a8a6"
  hairline-dark: "#2d2c2c"
  hairline-dark-control: "#3b3b3a"
  hairline-dark-strong: "#666564"
  ink: "#101010"
  ink-body: "#3f4348"
  ink-muted: "#606369"
  ink-code: "#1f2227"
  ink-inverse: "#fffdfa"
  ink-inverse-muted: "#babec4"
  ink-inverse-subtle: "#95989f"
  ink-display-soft: "#9a9997"

typography:
  display-hero:
    fontFamily: GT Planar
    fontSize: 72px
    fontWeight: 400
    lineHeight: 74.88px
    letterSpacing: -2.16px
  marquee-wordmark:
    fontFamily: GT Planar
    fontSize: 172.8px
    fontWeight: 900
    lineHeight: 134.78px
    letterSpacing: -8.64px
  display-cta:
    fontFamily: GT Planar
    fontSize: 80.64px
    fontWeight: 400
    lineHeight: 80.64px
    letterSpacing: -2.82px
  stat-number:
    fontFamily: GT Planar
    fontSize: 108px
    fontWeight: 300
    lineHeight: 108px
    letterSpacing: -5.4px
  heading-xl:
    fontFamily: GT Planar
    fontSize: 51.84px
    fontWeight: 400
    lineHeight: 57.02px
    letterSpacing: -1.56px
  price:
    fontFamily: GT Planar
    fontSize: 51.84px
    fontWeight: 400
    lineHeight: 51.84px
    letterSpacing: -1.3px
  heading-lg:
    fontFamily: GT Planar
    fontSize: 44px
    fontWeight: 400
    lineHeight: 49.28px
    letterSpacing: -1.1px
  heading-panel:
    fontFamily: GT Planar
    fontSize: 41.53px
    fontWeight: 400
    lineHeight: 43.61px
    letterSpacing: -0.83px
  heading-md:
    fontFamily: GT Planar
    fontSize: 34px
    fontWeight: 400
    lineHeight: 39.1px
    letterSpacing: -0.68px
  heading-sm:
    fontFamily: GT Planar
    fontSize: 24px
    fontWeight: 400
    lineHeight: 28.8px
    letterSpacing: -0.48px
  lead-lg:
    fontFamily: GT Planar
    fontSize: 28px
    fontWeight: 300
    lineHeight: 42px
    letterSpacing: -0.28px
  lead:
    fontFamily: GT Planar
    fontSize: 22px
    fontWeight: 300
    lineHeight: 33px
    letterSpacing: -0.22px
  eyebrow-tag:
    fontFamily: GT Planar
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16.5px
    letterSpacing: 0.44px
  quote:
    fontFamily: GT Standard
    fontSize: 37.44px
    fontWeight: 400
    lineHeight: 43.06px
    letterSpacing: 0
  table-row:
    fontFamily: GT Standard
    fontSize: 21.6px
    fontWeight: 400
    lineHeight: 32.4px
    letterSpacing: 0
  body-lg:
    fontFamily: GT Standard
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28.9px
    letterSpacing: 0
  body:
    fontFamily: GT Standard
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-sm:
    fontFamily: GT Standard
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  footer-heading:
    fontFamily: GT Standard
    fontSize: 14px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0
  caption:
    fontFamily: GT Standard
    fontSize: 13px
    fontWeight: 400
    lineHeight: 21.45px
    letterSpacing: 0
  button-lg:
    fontFamily: GT Standard
    fontSize: 15px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: 0
  button:
    fontFamily: GT Standard
    fontSize: 14px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0
  button-sm:
    fontFamily: GT Standard
    fontSize: 13px
    fontWeight: 400
    lineHeight: 13px
    letterSpacing: 0
  mono-link:
    fontFamily: GT Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.72px
  mono-label:
    fontFamily: GT Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16.5px
    letterSpacing: 0.66px
  code:
    fontFamily: GT Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 22.1px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 2px
  sm: 3px
  md: 6px
  lg: 8px
  xl: 12px
  xxl: 20px
  column: 24px
  band: 48px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
    height: 36px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: 11px 16px
    height: 40px
  button-primary-block:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
    height: 36px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px
    height: 31px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
    height: 36px
  button-outline-sm:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px
    height: 31px
  button-outline-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
    height: 36px
  button-outline-dark-lg:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: 11px 16px
    height: 40px
  button-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
    height: 42px
  link-mono:
    textColor: "{colors.ink}"
    typography: "{typography.mono-link}"
  link-mono-accent:
    textColor: "{colors.primary}"
    typography: "{typography.mono-link}"
  os-tab-group:
    backgroundColor: "{colors.surface-dark-card}"
    rounded: "{rounded.sm}"
    padding: 3px
    height: 36px
  os-tab-active:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.xs}"
    padding: 0px 12px
    height: 28px
  os-tab:
    textColor: "{colors.ink-inverse-subtle}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.xs}"
    padding: 0px 12px
    height: 28px
  pager-arrows:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 36px
  eyebrow-tag:
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow-tag}"
    rounded: "{rounded.md}"
    padding: 1px 5px
    height: 21px
  eyebrow-tag-dark:
    textColor: "{colors.ink-inverse}"
    typography: "{typography.eyebrow-tag}"
    rounded: "{rounded.md}"
    padding: 1px 5px
    height: 21px
  pillar-card:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.sm}"
  feature-cell:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.none}"
    padding: 32px 24px
  feature-list-item:
    textColor: "{colors.ink-body}"
    typography: "{typography.heading-sm}"
    padding: 20px 0px
  panel-dark:
    backgroundColor: "{colors.surface-dark-raised}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.heading-panel}"
    rounded: "{rounded.xxl}"
    padding: 32px 35px
  stat-card:
    backgroundColor: "{colors.primary-raised}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.stat-number}"
    rounded: "{rounded.xl}"
    padding: 24px
  quote-card:
    backgroundColor: "{colors.primary-raised}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.quote}"
    rounded: "{rounded.xl}"
    padding: 24px
  pricing-card-dark:
    backgroundColor: "{colors.surface-dark-card}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.sm}"
    padding: 28px 24px 24px
  pricing-card:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.sm}"
    padding: 28px 24px 24px
  addon-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.sm}"
    padding: 32px 24px
  size-table-row:
    backgroundColor: "{colors.surface-dark-row}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.table-row}"
    rounded: "{rounded.xl}"
    padding: 16px 24px
  compare-table:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    padding: 20px 16px 20px 8px
  compare-column-featured:
    backgroundColor: "{colors.primary-wash}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.column}"
    padding: 48px 16px 20px
  blog-card:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
  date-chip:
    backgroundColor: "{colors.surface-dark-raised}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: 3px 8px
    height: 22px
  code-block:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink-code}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: 16px 20px
  command-chip:
    backgroundColor: "{colors.surface-dark-card}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: 4px 4px 4px 12px
    height: 42px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 8px 12px
    height: 39px
  select-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 8px 12px
    height: 39px
  form-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.mono-label}"
  nav-bar-dark:
    backgroundColor: "{colors.nav-glass-dark}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: 0px 8px
    height: 56px
  nav-bar-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: 0px 8px
    height: 56px
  footer:
    backgroundColor: "{colors.surface-dark-raised}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.caption}"
    rounded: "{rounded.band}"
    padding: 40px 48px 48px
  footer-mode-toggle:
    textColor: "{colors.ink-inverse}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: 2px
    height: 26px
  hero-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.display-hero}"
    padding: 166px 0px 0px
  page-hero-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-hero}"
    padding: 116px 48px 96px
  band-section:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body}"
    rounded: "{rounded.band}"
    padding: 96px 0px
  trust-marquee:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.marquee-wordmark}"
    rounded: "{rounded.none}"
    height: 204px
  cta-band:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.display-cta}"
    padding: 128px 0px
---

## Overview

Docker's marketing site reads like a well-made terminal printed on paper. The ground is a warm off-white, `{colors.canvas}` (#fffdfa), never pure white, and content alternates between that paper, an oat band (`{colors.surface-soft}`), a near-black band (`{colors.surface-dark}`) and one electric-blue band (`{colors.primary}`). Each band slides over the previous one with 48px rounded top corners, so scrolling feels like stacked sheets rather than hard breaks.

Typography carries the personality. Headlines use GT Planar at weight 400 with tight negative tracking, from the 72px "Trust Docker / for the agents you don't" hero down to 24px card titles; weight 300 sets leads and oversized stat numbers. GT Standard handles body copy and button labels, and GT Mono appears wherever the site wants to feel like a CLI: uppercase "LEARN MORE →" links, form labels, dates and the Mac / Windows / Linux switcher.

Controls are small and square. Every button is a 3px-cornered rectangle about 36px tall with 14px text: one filled style in blue, one outlined style in ink, nothing pill-shaped. Cards are flat, hairline-bordered and often joined edge to edge into seamless grids. Elevation is reserved for the floating nav bar and the dark showcase panels.

**Key Characteristics:**
- Warm off-white `{colors.canvas}` with an oat `{colors.surface-soft}` second surface instead of grey.
- Bands alternate paper, near-black, oat and blue, each with 48px rounded top corners.
- GT Planar display type at weight 400 with negative tracking; GT Mono for labels and links.
- One brand blue, `{colors.primary}`, for the primary fill, accent links and the proof band.
- Small 3px-radius buttons, 36px tall, in a filled / outlined pair.
- Home rhythm: dark hero, paper pillars, oat feature stack, blue proof band, dark download band, paper blog, oat CTA, dark footer.

## Colors

### Brand & Accent
- **Docker Blue** (`{colors.primary}` — #475bff): primary button fills, accent mono links, required asterisks and the proof band.
- **On Primary** (`{colors.on-primary}` — #ffffff): labels on blue buttons.
- **Raised Blue** (`{colors.primary-raised}` — #6172ff): stat and quote cards on the blue band.
- **Light Blue** (`{colors.primary-light}` — #adb6ff): mono eyebrows on dark pricing cards.
- **Blue Wash** (`{colors.primary-wash}` — #ccd0fb): top of the "MOST POPULAR" comparison column.

### Surface
- **Canvas** (`{colors.canvas}` — #fffdfa): page ground, light nav, inputs, outlined buttons.
- **Oat** (`{colors.surface-soft}` — #f5f2ee): feature and CTA bands, pillar and light pricing cards.
- **Panel** (`{colors.surface-panel}` — #f7f5f2): code blocks and carousel arrows.
- **Ink Band** (`{colors.surface-dark}` — #101010): home hero, pricing hero, download band.
- **Dark Raised** (`{colors.surface-dark-raised}` — #1d1d1d): footer, dark showcase panels, date chips.
- **Dark Card** (`{colors.surface-dark-card}` — #1e1e1e): pricing cards, OS switcher and command chip on dark.
- **Dark Row** (`{colors.surface-dark-row}` — #232323): compute size table rows.
- **Dark Nav Glass** (`{colors.nav-glass-dark}` — #171717): nav bar over the dark hero.
- **Hairline** (`{colors.hairline}` — #d4d3d0): card, input and table borders on light.
- **Soft Hairline** (`{colors.hairline-soft}` — #e2e1de): add-on card outline.
- **Strong Hairline** (`{colors.hairline-strong}` — #a9a8a6): outlined button borders on light.
- **Dark Hairline** (`{colors.hairline-dark}` — #2d2c2c): pricing card borders on dark.
- **Dark Control Hairline** (`{colors.hairline-dark-control}` — #3b3b3a): OS switcher and command chip outlines.
- **Dark Strong Hairline** (`{colors.hairline-dark-strong}` — #666564): outlined button borders on dark.

### Text
- **Ink** (`{colors.ink}` — #101010): headlines, card titles, outlined button labels.
- **Body** (`{colors.ink-body}` — #3f4348): paragraphs, inputs, table cells.
- **Muted** (`{colors.ink-muted}` — #606369): form labels and small eyebrows.
- **Code** (`{colors.ink-code}` — #1f2227): install commands.
- **Inverse** (`{colors.ink-inverse}` — #fffdfa): text on dark and blue bands.
- **Inverse Muted** (`{colors.ink-inverse-muted}` — #babec4): leads and table headers on dark.
- **Inverse Subtle** (`{colors.ink-inverse-subtle}` — #95989f): "INCLUDES" labels, inactive OS tabs, footer legal.
- **Display Soft** (`{colors.ink-display-soft}` — #9a9997): second line of the home hero headline.

### Brand Gradient
- **Featured Column Wash** (`{colors.primary-wash}` — #ccd0fb): the Team comparison column fades from this wash at the top to near-canvas at the bottom, inside a 1px blue outline at 20%.

## Typography

### Font Family
Three Grilli Type families: **GT Planar** for display, headings, leads and eyebrow tags; **GT Standard** for body, buttons, tables and footer; **GT Mono** for labels, links, dates, code and the OS switcher.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.marquee-wordmark}` | 172.8px | 900 | 134.78px | -8.64px | "RUN ON TRUST" marquee, uppercase |
| `{typography.stat-number}` | 108px | 300 | 108px | -5.4px | "30M+", "20B+", "91%" |
| `{typography.display-cta}` | 80.64px | 400 | 80.64px | -2.82px | "Run on trust" CTA band |
| `{typography.display-hero}` | 72px | 400 | 74.88px | -2.16px | Page heroes |
| `{typography.heading-xl}` | 51.84px | 400 | 57.02px | -1.56px | Section titles, product names |
| `{typography.price}` | 51.84px | 400 | 51.84px | -1.3px | "$0", "Custom" |
| `{typography.heading-lg}` | 44px | 400 | 49.28px | -1.1px | Home section titles |
| `{typography.heading-panel}` | 41.53px | 400 | 43.61px | -0.83px | "Built in isolation" panels |
| `{typography.heading-md}` | 34px | 400 | 39.1px | -0.68px | Pillar card titles |
| `{typography.heading-sm}` | 24px | 400 | 28.8px | -0.48px | Card, plan and blog titles |
| `{typography.lead-lg}` | 28px | 300 | 42px | -0.28px | Light page hero leads |
| `{typography.lead}` | 22px | 300 | 33px | -0.22px | Pricing hero and product leads |
| `{typography.quote}` | 37.44px | 400 | 43.06px | 0 | Testimonial quotes |
| `{typography.table-row}` | 21.6px | 400 | 32.4px | 0 | Size table rows |
| `{typography.body-lg}` | 17px | 400 | 28.9px | 0 | Pillar and CTA copy |
| `{typography.body}` | 16px | 400 | 24px | 0 | Default body |
| `{typography.body-sm}` | 14px | 400 | 21px | 0 | Lists, inputs, table cells |
| `{typography.footer-heading}` | 14px | 600 | 21px | 0 | Footer column titles |
| `{typography.caption}` | 13px | 400 | 21.45px | 0 | Footer links and legal |
| `{typography.button-lg}` | 15px | 400 | 15px | 0 | Download band buttons |
| `{typography.button}` | 14px | 400 | 14px | 0 | Default buttons, nav links |
| `{typography.button-sm}` | 13px | 400 | 13px | 0 | Comparison and form buttons |
| `{typography.eyebrow-tag}` | 11px | 500 | 16.5px | 0.44px | Outlined section tags, uppercase |
| `{typography.mono-link}` | 12px | 400 | 18px | 0.72px | "LEARN MORE →" links, uppercase |
| `{typography.mono-label}` | 11px | 400 | 16.5px | 0.66px | Labels, dates, OS tabs, uppercase |
| `{typography.code}` | 13px | 400 | 22.1px | 0 | Install commands |

### Principles
Headlines stay at weight 400 and earn presence from size and negative tracking, never from bold. Weight 300 is kept for leads, the soft second hero line and stat numbers, which makes big figures feel airy. Everything uppercase is either GT Mono or the small GT Planar tag, so uppercase always reads as a system label rather than a shout.

### Note on Font Substitutes
GT Planar, GT Standard and GT Mono are licensed. Inter Tight is the closest free match for GT Planar, Inter for GT Standard and JetBrains Mono for GT Mono; keep the negative heading tracking when substituting.

## Layout

### Spacing System
A 4px base: `{spacing.xxs}` 4px through `{spacing.xxl}` 48px, with `{spacing.section}` 96px as the usual band padding (64px to 128px in practice). Cards use 24px side padding.

### Grid & Container
A 1344px container with 48px gutters at 1440px. Pillars and pricing run three-up, product feature cells four-up, and section intros split headline left, lead right. Product rows pair copy on the left half with a code block or UI mockup on the right.

### Whitespace Philosophy
Bands are generous while card interiors stay compact, so the page breathes between sections and reads dense inside them.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behaviour |
|---|---|---|
| Wide | 1439px | Full 1344px container |
| Desktop | 1280px | Container narrows |
| Laptop | 1024px | Four-up rows tighten |
| Tablet | 768px | Grids stack, nav collapses |
| Phone | 600px | Single column, smaller display type |

#### Touch Targets
Buttons are 36px to 42px tall; the OS switcher and pager arrows keep a 36px group height.

#### Collapsing Strategy
The nav bar keeps the logo and "Contact sales" and folds its links into a menu. Headline / lead splits stack and seamless card rows become single columns.

#### Image Behavior
Blog covers crop to a 2:1 frame at `{rounded.lg}`; showcase panels keep their square ratio.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, hairline border | Cards, inputs, tables |
| 1 | `rgba(16,16,16,0.06) 0 4px 16px` | Light floating nav bar |
| 2 | `rgba(0,0,0,0.4) 0 4px 16px` | Dark nav bar, dark showcase panels |

### Decorative Depth
Depth comes from stacked bands with rounded tops rather than shadows. The dark hero carries a sparse white particle field; light page heroes sit on a faint hairline square grid.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Inputs, selects, feature cells |
| `{rounded.xs}` | 2px | OS tabs |
| `{rounded.sm}` | 3px | Buttons, cards, chips, code blocks |
| `{rounded.md}` | 6px | Eyebrow tags |
| `{rounded.lg}` | 8px | Nav bar, blog covers |
| `{rounded.xl}` | 12px | Stat and quote cards, size table rows |
| `{rounded.xxl}` | 20px | Dark showcase panels |
| `{rounded.column}` | 24px | Featured comparison column |
| `{rounded.band}` | 48px | Top corners of bands and footer |
| `{rounded.full}` | 9999px | Avatars |

### Photography Geometry
Imagery is abstract 3D renders in blue, orange and violet, cropped into 8px-cornered blog covers and one 12px tile on the blue band; avatars are small circles.

## Components

### Buttons

**`button-primary`** — "Contact sales" in the nav, "Get started" in the CTA band, "Install Sandboxes" on products.
- `{colors.primary}` fill with matching 1px border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}`, padding 10px 12px, 36px tall. Usually paired with a `button-outline`.

**`button-primary-lg`** — "Download for Mac (Apple silicon)" in the dark download band.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.sm}`, padding 11px 16px, 40px tall, a download icon before the label.

**`button-primary-block`** — "Get started free" and "Talk to an expert" on the dark pricing cards.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}`, padding 10px 12px, 36px tall, stretched to full card width with a centred label.

**`button-primary-sm`** — "Buy now" under the Team plan in the comparison header.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-sm}`, `{rounded.sm}`, padding 8px, 31px tall. The other three plans use `button-outline-sm`.

**`button-outline`** — "Sign in" in the light nav, "Learn more", "Read post", "Explore Docker Sandboxes".
- `{colors.canvas}` fill, 1px `{colors.hairline-strong}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.sm}`, padding 10px 12px, 36px tall. The everyday secondary action.

**`button-outline-sm`** — "Get started", "Buy now", "Contact sales" above the Personal, Pro and Business columns.
- `{colors.canvas}` fill, 1px `{colors.hairline-strong}` border, `{colors.ink}` label in `{typography.button-sm}`, `{rounded.sm}`, padding 8px, 31px tall, centred under each price.

**`button-outline-dark`** — "Sign in" while the nav floats over the dark home hero.
- `{colors.surface-dark}` fill, 1px `{colors.hairline-dark-strong}` border, `{colors.ink-inverse}` label in `{typography.button}`, `{rounded.sm}`, padding 10px 12px, 36px tall, left of "Contact sales".

**`button-outline-dark-lg`** — "About Docker Desktop" in the dark download band.
- `{colors.surface-dark}` fill, 1px `{colors.hairline-dark-strong}` border, `{colors.ink-inverse}` label in `{typography.button-lg}`, `{rounded.sm}`, padding 11px 16px, 40px tall, beside `button-primary-lg`.

**`button-submit`** — "Contact us" closing the contact sales form.
- `{colors.primary}` fill with matching border, `{colors.on-primary}` label in `{typography.button-sm}`, `{rounded.sm}`, padding 10px 12px, 42px tall, right-aligned under the consent paragraph.

**`link-mono`** — "LEARN MORE →", "SEE ALL POSTS →", "WHY MICROVMS →" at the foot of cards.
- `{colors.ink}` uppercase text in `{typography.mono-link}` with a small blue arrow, no underline or fill; on dark bands it turns `{colors.ink-inverse}`.

**`link-mono-accent`** — "TRY DOCKER SANDBOXES FREE →" beside "LEARN MORE" on the first pillar card.
- `{colors.primary}` uppercase text in `{typography.mono-link}` with a trailing arrow, marking the free-trial path where a plain link would otherwise sit.

### Cards & Containers

**`pillar-card`** — "Trusted Runtime", "Trusted Supply Chain", "Trusted Ecosystem" on the home page.
- `{colors.surface-soft}` fill, 1px `{colors.hairline}` border, `{rounded.sm}` on the row's outer corners only, three joined seamlessly. Mockup on top, `{typography.heading-md}` `{colors.ink}` title, then `link-mono` actions.

**`feature-cell`** — the four-up rows on products ("A real boundary", "Enforced where agents run").
- `{colors.surface-soft}` fill, 1px `{colors.hairline}` border, square corners, padding 32px 24px. A `{typography.heading-sm}` `{colors.ink}` title, 15px copy, and a `link-mono` pinned to the bottom.

**`feature-list-item`** — "Trusted autonomy.", "Ship faster. Without the breach." in the agents stack.
- No fill, 1px `{colors.hairline}` rule above, padding 20px 0. A `{typography.heading-sm}` title in `{colors.ink-body}`, 14px copy and a "Learn more" `button-outline`.

**`panel-dark`** — "Built in isolation", "Speed at scale", "Policy enforcement" on the oat band.
- `{colors.surface-dark-raised}` fill, `{colors.ink-inverse}` title in `{typography.heading-panel}`, `{rounded.xxl}`, padding 32px 35px, level 2 shadow, a faint dot grid and a small outlined "Learn more ↳".

**`stat-card`** — "30M+ active users on Docker Hub", "20B+ pulls a month", "91%".
- `{colors.primary-raised}` fill, `{colors.ink-inverse}` number in `{typography.stat-number}`, `{rounded.xl}`, padding 24px, 250px tall, with a `{typography.mono-link}` uppercase caption at the bottom.

**`quote-card`** — the Adobe and Total TypeScript testimonials on the blue band.
- `{colors.primary-raised}` fill, `{colors.ink-inverse}` quote in `{typography.quote}` with a hanging opening mark, `{rounded.xl}`, padding 24px; avatar, bold name and role at the bottom.

**`pricing-card-dark`** — "Sandboxes $0", "Cloud Sandboxes $0.07", "AI Governance Custom" in the pricing hero.
- `{colors.surface-dark-card}` fill, 1px `{colors.hairline-dark}` border, `{rounded.sm}`, padding 28px 24px 24px. Light-blue mono eyebrow, `{typography.heading-sm}` `{colors.ink-inverse}` name, price, `button-primary-block`, checked list.

**`pricing-card`** — "Community", "Select", "Enterprise", and "Free", "$15", "Custom" on light bands.
- `{colors.surface-soft}` fill, 1px `{colors.hairline}` border, `{rounded.sm}`, padding 28px 24px 24px. An `eyebrow-tag`, `{typography.heading-sm}` `{colors.ink}` name, blue-check list and one bottom button.

**`addon-card`** — "Premium Support & TAM" under "ADD-ONS".
- `{colors.canvas}` fill, 1px `{colors.hairline-soft}` border, `{rounded.sm}`, padding 32px 24px, full width. A muted mono eyebrow, `{typography.heading-sm}` `{colors.ink}` title, copy and `link-mono`.

**`size-table-row`** — the Micro, Small, Medium, Large, XL compute rows.
- `{colors.surface-dark-row}` fill, `{colors.ink-inverse}` text in `{typography.table-row}`, `{rounded.xl}` on the row ends, cell padding 16px 24px, 64px tall, with small gaps between rows.

**`compare-table`** — "Every Docker subscription, side by side."
- `{colors.canvas}` ground, `{colors.ink-body}` labels in `{typography.body-sm}`, cell padding 20px 16px 20px 8px, a 1px `{colors.hairline}` rule per row, mono group headings ("GENERAL") and blue check marks.

**`compare-column-featured`** — the "MOST POPULAR" Team column header.
- `{colors.primary-wash}` gradient fading downward, 1px blue border at 20%, `{rounded.column}`, padding 48px 16px 20px. Blue mono "MOST POPULAR", `{typography.heading-sm}` `{colors.ink}` name, price, `button-primary-sm`.

**`blog-card`** — "Announcing Docker VMM GA", "Prove your AI agent guardrails work" in the home carousel.
- A `{colors.surface-soft}` cover at `{rounded.lg}` holding image and `date-chip`, then a `{typography.heading-sm}` `{colors.ink}` title beside "Read post", and an author line.

**`date-chip`** — "DECEMBER 1, 2026" on the lower left of each blog cover.
- `{colors.surface-dark-raised}` fill, `{colors.ink-inverse}` uppercase text in `{typography.mono-label}`, `{rounded.sm}`, padding 3px 8px, 22px tall, in dark-theme contrast against the bright cover image behind it.

**`code-block`** — the macOS, Windows and Linux install commands beside "Sandboxes".
- `{colors.surface-panel}` fill, 1px `{colors.hairline}` border, `{rounded.sm}`, padding 16px 20px. A bold mono OS label, the `$` command in `{typography.code}` `{colors.ink-code}`, and "Copy" at right.

**`command-chip`** — "$ sbx run claude" in the dark download band.
- `{colors.surface-dark-card}` fill, 1px `{colors.hairline-dark-control}` border, `{colors.ink-inverse}` command in `{typography.mono-label}`, `{rounded.sm}`, padding 4px 4px 4px 12px, 42px tall, ending in a copy icon.

### Inputs & Forms

**`text-input`** — "First Name", "Company", "Email", "Phone Number" on contact sales.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, square corners, `{colors.ink-body}` placeholder in `{typography.body-sm}`, padding 8px 12px, 39px tall, 445px wide, right of its label.

**`select-input`** — "Select Country..." at the end of the form.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, square corners, `{colors.ink-body}` text in `{typography.body-sm}`, padding 8px 12px, 39px tall, with a dark chevron at the right edge.

**`form-label`** — "FIRST NAME: *", "EMAIL: *" in the left column of each form row.
- `{colors.ink-muted}` uppercase text in `{typography.mono-label}`, then a bold `{colors.primary}` asterisk; labels sit beside the field, not above it, in a 191px column.

**`os-tab-group`** — the MAC / WINDOWS / LINUX switcher above the download button.
- `{colors.surface-dark-card}` fill, 1px `{colors.hairline-dark-control}` border, `{rounded.sm}`, padding 3px, 36px tall, holding one `os-tab-active` and two `os-tab` segments in a row.

**`os-tab-active`** — "MAC", the selected segment.
- `{colors.surface-dark}` fill, `{colors.ink-inverse}` text in `{typography.mono-label}`, `{rounded.xs}`, padding 0 12px, 28px tall, with a faint 1px drop shadow lifting it off the group.

**`os-tab`** — "WINDOWS" and "LINUX", the unselected segments.
- No fill, `{colors.ink-inverse-subtle}` text in `{typography.mono-label}`, `{rounded.xs}`, padding 0 12px, 28px tall; otherwise identical to `os-tab-active`, no shadow.

### Navigation

**`nav-bar-dark`** — the floating bar over the home hero: logo, "Products", "Solutions", "Support", "Pricing", "Blog", "Docs", search, two buttons.
- `{colors.nav-glass-dark}` glass, `{colors.ink-inverse}` links in `{typography.button}`, `{rounded.lg}`, padding 0 8px, 56px tall, 9% white border, level 2 shadow.

**`nav-bar-light`** — the same bar on light pages and after the home page scrolls.
- `{colors.canvas}` glass at 55%, `{colors.ink}` links in `{typography.button}` with 18px side padding, `{rounded.lg}`, padding 0 8px, 56px tall, 9% ink border, level 1 shadow.

**`footer`** — five columns: Products, Resources, Pricing, Company, Social with Languages.
- `{colors.surface-dark-raised}` panel, `{rounded.band}` top corners, `{colors.ink-inverse}` links at 82% in `{typography.caption}`, padding 40px 48px 48px, `{typography.footer-heading}` titles, whale mark and legal row.

**`footer-mode-toggle`** — the "Human / Machine / ⇧M" switch at the footer's bottom right.
- No fill, `{colors.ink-inverse}` uppercase text in `{typography.mono-label}`, `{rounded.sm}`, 1px white border at 18%, padding 2px, 26px tall, with the "Human" segment highlighted.

**`pager-arrows`** — the ← → pair beside the dot pager in the blog carousel.
- `{colors.surface-panel}` fill, 1px `{colors.hairline}` border, `{colors.ink}` arrows, `{rounded.sm}`, 36px tall, 71px wide; the dot pager to its left shows one dark bar for the active slide.

### Signature Components

**`hero-dark`** — "Trust Docker / for the agents you don't" on home, "The plan for what you're building next" on pricing.
- `{colors.surface-dark}` band, padding 166px 0 0, `{colors.ink-inverse}` `{typography.display-hero}` headline, second line `{colors.ink-display-soft}`, a particle field and white logo row.

**`page-hero-light`** — "Let's get to know each other", "The platform developers trust, now built for agents".
- `{colors.canvas}` band on a faint hairline grid, padding 116px 48px 96px, `{colors.ink}` headline in `{typography.display-hero}`, a `{typography.lead-lg}` lead, closed by a `{colors.hairline}` rule.

**`eyebrow-tag`** — "WHY DOCKER", "ERA OF TRUST", "COMPARE PLANS", "INDIVIDUAL".
- No fill, 1px ink border at 32%, `{colors.ink}` uppercase text in `{typography.eyebrow-tag}`, `{rounded.md}`, padding 1px 5px, 21px tall; the small outlined label that opens every section.

**`eyebrow-tag-dark`** — "IN GOOD COMPANY" on the blue band, "CONTAINERS" on the download band.
- No fill, 1px white border at 32%, `{colors.ink-inverse}` text in `{typography.eyebrow-tag}`, `{rounded.md}`, padding 1px 5px, 21px tall; otherwise identical to `eyebrow-tag`.

**`band-section`** — every light band after the hero ("WHY DOCKER", "APP DEVELOPMENT", "COMPARE PLANS").
- `{colors.canvas}` fill (or oat), `{colors.ink-body}` body in `{typography.body}`, `{rounded.band}` on the top corners only, padding 96px 0, overlapping the band above it.

**`trust-marquee`** — "RUN ON TRUST®" scrolling across the blue band above a mono stats ticker.
- `{colors.primary}` strip, square corners, 1px white rules at 40%, 204px tall, the phrase in `{colors.ink-inverse}` `{typography.marquee-wordmark}`, repeating; "ISO 27001", "CCPA", "GDPR" tiles sit above.

**`cta-band`** — "Run on trust®" closing the home page.
- `{colors.surface-soft}` band, padding 128px 0, the `{colors.ink}` phrase in `{typography.display-cta}` at left; at right a lead with "Get started" `button-primary` and "Learn more" `button-outline`.

## Do's and Don'ts

### Do
- Ground light pages on `{colors.canvas}` and use `{colors.surface-soft}` as the second surface; the warmth is the brand.
- Reserve `{colors.primary}` for one filled action per group (`button-primary`, `button-primary-block`) and the single proof band.
- Pair each blue button with a `button-outline` (or `button-outline-dark` on dark) of the same height.
- Set headlines in GT Planar weight 400 with negative tracking (`{typography.display-hero}`, `{typography.heading-xl}`).
- Use GT Mono uppercase for labels and secondary links: `link-mono`, `form-label`, `date-chip`, `os-tab`.
- Open each section with an `eyebrow-tag` above the headline.
- Give each new band `{rounded.band}` top corners so it overlaps the one before.
- Join `pillar-card` and `feature-cell` rows edge to edge with shared hairlines.

### Don't
- Don't use pure white or cool grey as a page background; `{colors.canvas}` is warm.
- Don't round buttons beyond `{rounded.sm}`; Docker has no pill buttons.
- Don't bold headlines; 300 is for leads and `{typography.stat-number}`.
- Don't shadow cards; only the nav bars and `panel-dark` carry elevation.
- Don't round inputs: `text-input` and `select-input` keep square corners.
- Don't add a second accent hue; `{colors.primary-raised}` and `{colors.primary-light}` stay in the blue family.
- Don't place `link-mono-accent` on the blue band, where it would vanish.
