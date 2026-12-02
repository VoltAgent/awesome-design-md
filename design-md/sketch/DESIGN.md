---
version: "DESIGN.md Pro"
name: Sketch Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/sketch"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Sketch. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Sketch's design language — a calm, designer-first Mac brand that sets Reckless serif headlines over Inter on soft grey canvases, uses glossy black pills with pastel gradient halos for its key calls to action, and arranges product stories in 20px bento cards, sunlit pricing glass and quiet hairline feature grids."

colors:
  primary: "#151515"
  on-primary: "#ffffff"
  halo-pink: "#fc7a9b"
  halo-violet: "#b47eee"
  halo-amber: "#f7bd2f"
  halo-peach: "#f8a57e"
  glow-sun: "#ffd98c"
  label-peach: "#f7e5c6"
  label-mint: "#b9e8de"
  label-sky: "#dceefe"
  flag-amber: "#d5910c"
  canvas: "#f5f5f5"
  canvas-soft: "#fafafa"
  surface: "#ffffff"
  surface-muted: "#f2f2f2"
  surface-black: "#000000"
  surface-midnight: "#141d33"
  field: "#f9f9f9"
  chip-fill: "#f0f0f0"
  mist: "#ebebeb"
  hairline: "#e6e6e6"
  keycap-line: "#cccccc"
  ink: "#212123"
  ink-soft: "#4a4a4a"
  ink-muted: "#5c5c5c"

typography:
  display-xl:
    fontFamily: Reckless
    fontSize: 136px
    fontWeight: 500
    lineHeight: 129.2px
    letterSpacing: -2.72px
  statement:
    fontFamily: Reckless
    fontSize: 88px
    fontWeight: 600
    lineHeight: 88px
    letterSpacing: -1.5px
  display:
    fontFamily: Reckless
    fontSize: 76px
    fontWeight: 500
    lineHeight: 76px
    letterSpacing: -1.5px
  heading-xl:
    fontFamily: Reckless
    fontSize: 56px
    fontWeight: 500
    lineHeight: 56px
    letterSpacing: -1.5px
  heading-lg:
    fontFamily: Reckless
    fontSize: 48px
    fontWeight: 500
    lineHeight: 52px
    letterSpacing: -1px
  heading:
    fontFamily: Reckless
    fontSize: 44px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -1px
  heading-sm:
    fontFamily: Reckless
    fontSize: 32px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.5px
  heading-xs:
    fontFamily: Reckless
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.5px
  lead-xl:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: 0
  lead:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0
  title:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  quote:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0
  question:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0
  subhead:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  link:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  menu:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0
  caption:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  pill:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  button-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  link-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  keycap:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  fine-print:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18.85px
    letterSpacing: 0
  toggle:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 14.95px
    letterSpacing: 0
  label:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0
  flag:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 6px
  sm: 8px
  md: 12px
  field: 16px
  lg: 20px
  xl: 24px
  xxl: 28px
  sheet: 36px
  panel: 56px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 56px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: 11px 24px 12px 24px
    height: 47px
  button-nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: 11px 16px 12px 24px
    height: 47px
  button-halo:
    backgroundColor: "{colors.halo-violet}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xxl}"
    padding: 4px
    height: 55px
  button-halo-sunset:
    backgroundColor: "{colors.halo-amber}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xxl}"
    padding: 4px
    height: 55px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.xl}"
    padding: 9px 16px 10px 16px
    height: 39px
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.surface-black}"
    typography: "{typography.link}"
    rounded: "{rounded.xl}"
    padding: 9.5px 24px 10.5px 24px
    height: 46px
  button-outline-sm:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.surface-black}"
    typography: "{typography.link-sm}"
    rounded: "{rounded.xl}"
    padding: 7.5px 16px 8.5px 16px
    height: 38px
  button-signup:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: 11px 24px 12px 24px
    height: 48px
  button-round:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 48px
  button-soft:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.surface-black}"
    typography: "{typography.link-sm}"
    rounded: "{rounded.xl}"
    padding: 9px 16px 10px 16px
    height: 39px
  button-carousel:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  button-card-arrow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.surface-black}"
    rounded: "{rounded.full}"
  billing-toggle:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.toggle}"
    rounded: "{rounded.lg}"
    padding: 4px
    height: 39px
  billing-toggle-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.toggle}"
    rounded: "{rounded.field}"
    padding: 8px 12px
    height: 31px
  platform-chip-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: 32px
  text-link:
    textColor: "{colors.ink}"
    typography: "{typography.link}"
  promo-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.subhead}"
    rounded: "{rounded.lg}"
    padding: 16px 32px 16px 28px
  quote-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.quote}"
    rounded: "{rounded.lg}"
    padding: 52px
  bento-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: 32px 32px 0px 32px
  bento-card-dark:
    backgroundColor: "{colors.surface-black}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: 32px 32px 0px 32px
  bento-card-midnight:
    backgroundColor: "{colors.surface-midnight}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: 0px 32px 32px 32px
  company-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading}"
    rounded: "{rounded.lg}"
    padding: 100px 100px 78px 78px
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.xxl}"
    padding: 36px 36px 52px 36px
  plan-panel:
    backgroundColor: "{colors.glow-sun}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xs}"
    rounded: "{rounded.panel}"
    padding: 24px 68px 68px 68px
  license-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.panel}"
    padding: 56px 68px
  offer-card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.sheet}"
    padding: 40px 68px
  promo-toast:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: 16px 16px 16px 24px
  feature-cell:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 32px 44px
  text-input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.surface-black}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: 12px 14px
    height: 48px
  select-input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.surface-black}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: 12px 50px 12px 14px
    height: 48px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.surface-black}"
    typography: "{typography.menu}"
    padding: 0px 32px
    height: 80px
  nav-bar-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.surface-black}"
    typography: "{typography.menu}"
    padding: 0px 32px
    height: 81px
  announcement-ribbon:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas-soft}"
    typography: "{typography.body}"
    height: 80px
  footer:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    padding: 0px 32px
  section-label-design:
    backgroundColor: "{colors.label-peach}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px 12px 7px 12px
    height: 29px
  section-label-prototype:
    backgroundColor: "{colors.label-mint}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px 12px 7px 12px
    height: 29px
  section-label-collaborate:
    backgroundColor: "{colors.label-sky}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px 12px 7px 12px
    height: 29px
  highlight-pill:
    backgroundColor: "{colors.chip-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.pill}"
    rounded: "{rounded.full}"
    padding: 6px 12px
    height: 32px
  category-chip:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.flag}"
    rounded: "{rounded.full}"
    padding: 0px 6px
    height: 20px
  new-flag:
    backgroundColor: "{colors.flag-amber}"
    textColor: "{colors.on-primary}"
    typography: "{typography.flag}"
    rounded: "{rounded.full}"
    padding: 0px 6px
    height: 20px
  keycap:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.surface-black}"
    typography: "{typography.keycap}"
    rounded: "{rounded.xs}"
    padding: 0px 5px
    height: 26px
  faq-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.question}"
    height: 68px
  comparison-table:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.link}"
  statement-block:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.statement}"
---

## Overview

Sketch presents itself as a tool made by designers for designers, and the site feels like a quiet studio: soft grey floors, generous margins and a warm serif voice. Reckless at weight 500 carries every headline, from the 76px "Designers, welcome home." to the 136px "What makes us different" on About, while Inter handles menus, copy, buttons and dense feature lists.

Colour is rationed. Text and controls are near-black `{colors.ink}` and glossy `{colors.primary}` on `{colors.canvas}` or `{colors.canvas-soft}`; the only saturated moments are pastel light: gradient halos around the main download pill, sunlit washes behind the hero and pricing, and tinted chapter capsules. Mac app screenshots supply most of the visual richness, and their colors stay content.

Density changes by page. Home alternates an app showcase, a testimonial slider and three chapters of bento cards; About is a slow scroll of oversized statements; Features is a long hairline grid; Pricing stacks glass plan cards, a comparison table and an FAQ. Inner pages open with a dark ribbon and every page ends on an off-white footer.

**Key Characteristics:**
- Reckless headlines with tight negative tracking; Inter for all interface text
- Glossy black pills with an inner highlight, never flat fills
- Pastel gradient halos only on "Get started for free"
- 20px bento cards mixing white, pastel, black and midnight scenes
- Tinted uppercase chapter capsules
- Translucent white pricing cards at 28px and 56px radii
- Hairline grids instead of boxed lists

## Colors

### Brand & Accent
- **Gloss Black** (`{colors.primary}`): fill of every pill button, from the nav CTA to footer Sign up, under a subtle white-to-clear gloss.
- **On Black** (`{colors.on-primary}`): labels on pills, the active billing option and text on dark bento cards.
- **Halo Pink** (`{colors.halo-pink}`): start stop of the hero halo ring around "Get started for free".
- **Halo Violet** (`{colors.halo-violet}`): end stop of the hero halo; the solid stand-in for that ring.
- **Halo Amber** (`{colors.halo-amber}`): start stop of the closing halo on Home and Features.
- **Halo Peach** (`{colors.halo-peach}`): end stop of the closing halo.
- **Sun Glow** (`{colors.glow-sun}`): radial light behind the pricing header and plan panel.
- **Label Peach** (`{colors.label-peach}`): first stop of the Design chapter capsule.
- **Label Mint** (`{colors.label-mint}`): first stop of the Prototype chapter capsule.
- **Label Sky** (`{colors.label-sky}`): first stop of the Collaborate chapter capsule.
- **Flag Amber** (`{colors.flag-amber}`): the tiny NEW flag beside fresh features.

### Surface
- **Soft Grey** (`{colors.canvas}`): home page canvas and nav band; also the Dismiss button fill.
- **Off White** (`{colors.canvas-soft}`): canvas of About and Features, and the footer.
- **White** (`{colors.surface}`): cards, the pricing page canvas and its nav.
- **Mute Grey** (`{colors.surface-muted}`): the two split offer cards on Pricing.
- **Black** (`{colors.surface-black}`): dark bento cards and outline-button strokes.
- **Midnight** (`{colors.surface-midnight}`): lower stop of the gradient on midnight bento cards.
- **Field** (`{colors.field}`): email and select inputs.
- **Chip Fill** (`{colors.chip-fill}`): highlight pills on Features.
- **Mist** (`{colors.mist}`): carousel arrow buttons and FAQ row rules.
- **Hairline** (`{colors.hairline}`): feature-grid rules, select ring and the category chip.
- **Keycap Line** (`{colors.keycap-line}`): 1px border of shortcut keycaps.

### Text
- **Ink** (`{colors.ink}`): headlines, body copy, the announcement ribbon and the active toggle.
- **Ink Soft** (`{colors.ink-soft}`): footer newsletter copy and category chip labels.
- **Ink Muted** (`{colors.ink-muted}`): footer links, quotes, chapter labels and inactive toggle text.

### Brand Gradient
The hero halo runs at 104° from `{colors.halo-pink}` to `{colors.halo-violet}`, the closing halo from `{colors.halo-amber}` to `{colors.halo-peach}` (pale gold to lilac on Pricing). Capsules fade from their tint into a deeper partner hue; midnight cards fade to `{colors.surface-midnight}` at 50%.

## Typography

### Font Family
Reckless (weights 500, 600 and 700) sets display, headings, plan names and prices. Inter, served as the variable InterVariable cut with weights 300 to 900, sets everything else. A handwriting face appears only inside product imagery.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 136px | 500 | 129.2px | -2.72px | About hero |
| `{typography.statement}` | 88px | 600 | 88px | -1.5px | About statements |
| `{typography.display}` | 76px | 500 | 76px | -1.5px | Home and Features heroes, chapter titles, prices |
| `{typography.heading-xl}` | 56px | 500 | 56px | -1.5px | Pricing title, Press information, closing title |
| `{typography.heading-lg}` | 48px | 500 | 52px | -1px | Compare plans, Common questions |
| `{typography.heading}` | 44px | 500 | 48px | -1px | Section titles, company card |
| `{typography.heading-sm}` | 32px | 500 | 40px | -0.5px | Plan names, Features sub-groups |
| `{typography.heading-xs}` | 24px | 500 | 32px | -0.5px | Comparison column heads, benefits title |
| `{typography.lead-xl}` | 30px | 400 | 46px | 0 | About statement copy |
| `{typography.lead}` | 24px | 400 | 32px | 0 | Home hero copy |
| `{typography.title}` | 22px | 600 | 24px | 0 | Bento card titles |
| `{typography.body-lg}` | 20px | 400 | 28px | 0 | Chapter intros, offer cards |
| `{typography.quote}` | 20px | 500 | 28px | 0 | Testimonials |
| `{typography.question}` | 18px | 500 | 28px | 0 | FAQ questions |
| `{typography.subhead}` | 17px | 600 | 24px | 0 | Promo title, newsletter, table categories |
| `{typography.body}` | 16px | 400 | 24px | 0 | Copy |
| `{typography.button}` | 16px | 600 | 24px | 0 | Pills |
| `{typography.link}` | 16px | 500 | 24px | 0 | Links, outline pills, table rows |
| `{typography.menu}` | 16px | 600 | 16px | 0 | Top menu |
| `{typography.caption}` | 15px | 400 | 24px | 0 | Footer links, plan features |
| `{typography.pill}` | 15px | 500 | 20px | 0 | Highlight pills |
| `{typography.button-sm}` | 14px | 600 | 20px | 0 | Plan-card pills |
| `{typography.link-sm}` | 14px | 500 | 20px | 0 | Small outline and soft pills |
| `{typography.keycap}` | 14px | 400 | 24px | 0 | Keycaps |
| `{typography.fine-print}` | 13px | 400 | 18.85px | 0 | Consent and legal lines |
| `{typography.toggle}` | 13px | 500 | 14.95px | 0 | Billing toggle |
| `{typography.label}` | 12px | 600 | 14px | 0 | Uppercase chapter labels |
| `{typography.flag}` | 11px | 600 | 20px | 0 | Uppercase chips and flags |

### Principles
Serif headlines stay at medium weight; 600 is kept for About statements and Features headings. Tracking tightens as size grows, from -0.5px at 24–32px to -2.72px at 136px. Inter stays at 0 tracking and uses 500–600 for anything interactive. Uppercase appears only in 11–12px chips and FAQ group headings.

### Note on Font Substitutes
Reckless is a commercial face; Newsreader or Source Serif 4 at weight 500 with matching negative tracking come closest. Inter is open source and needs no substitute.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 56px · `{spacing.section}` 96px.
- Bento cards pad `{spacing.xl}` on three sides; testimonials pad 52px; pricing panels pad 56–68px. Grid cards sit `{spacing.lg}` apart and chapters about `{spacing.section}`.

### Grid & Container
A 1200px column inside a 1400px frame with 32px gutters. Home bento rows combine 588px and 282px units; Pricing runs four 286px plan cards, Features a three-column grid, About a 960px statement column.

### Whitespace Philosophy
Each chapter opens with a capsule, a two-line serif title and a short paragraph on the left, with its pill aligned right. Space above titles exceeds space below, so blocks read as chapters.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Wide | ≥ 1600px | Full app showcase spread |
| Desktop | 1220–1599px | Reference layout |
| Laptop | 1024–1219px | Bento and plan grid tighten |
| Tablet | 768–1023px | Bento drops to two columns; menu collapses |
| Large phone | 500–767px | Single column; plan cards stack |
| Phone | < 500px | Display sizes step down; full-width pills |

#### Touch Targets
Pills are 47–48px tall, halo pills 55px, inputs 48px; the 31px billing options are the smallest controls.

#### Collapsing Strategy
The menu folds into a drawer with a close button; bento rows and the feature grid reflow to fewer columns.

#### Image Behavior
App screenshots crop at card edges and bleed off the bottom of bento cards.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat fill, no shadow | Canvas, feature cells, offer cards |
| 1 | 1px `{colors.hairline}` ring plus faint inset | Select input |
| 2 | 0 0 4px and 0 4px 8px at 2–8% black | Company card |
| 3 | Inset white highlight, dark inner rim, 0 1px 4px drop | Every glossy black pill |
| 4 | 0 12px 24px plum at 10% with 1px plum edge | Plan cards, billing toggle |
| 5 | 0 8px 16px at 10% black with 1px border | Promo toast |

### Decorative Depth
Depth comes mostly from light: pastel radial glows, a line-drawn diamond with a rainbow foot on the company card, and pale numerals behind About statements.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Feature cells, bands |
| `{rounded.xs}` | 6px | Keycaps |
| `{rounded.sm}` | 8px | Platform icon chips |
| `{rounded.md}` | 12px | Portrait tiles, small media |
| `{rounded.field}` | 16px | Inputs, active billing option |
| `{rounded.lg}` | 20px | Bento, quote, promo cards, billing track |
| `{rounded.xl}` | 24px | Pill buttons |
| `{rounded.xxl}` | 28px | Plan cards, halo rings |
| `{rounded.sheet}` | 36px | Outer corners of offer cards |
| `{rounded.panel}` | 56px | Plan panel, license card |
| `{rounded.full}` | 9999px | Chips, round buttons |

### Photography Geometry
Product imagery is UI rendered at screen scale, cropped by its card's radius. Team portraits on About are casual square crops at `{rounded.md}`, and the Sketch app icon appears as a rounded white tile above closing sections.

## Components

### Buttons

**`button-primary`** — the default glossy pill: `{colors.primary}` under a clear-to-white gloss, `{colors.on-primary}` label, `{rounded.xl}`, 47px tall. It sits beside each chapter intro ("Designing in Sketch") and on Pricing ("Start a subscription").

**`button-nav-cta`** — the same pill in the header as "Get started", with tighter 16px right padding to make room for a download glyph.

**`button-halo`** — the hero "Get started for free": a glossy pill inside a 4px pink-to-violet ring at `{rounded.xxl}`, 55px overall. Only one per page.

**`button-halo-sunset`** — the closing "Get started for free" with an amber-to-peach ring, ending Home and Features above the logo strip.

**`button-primary-sm`** — the 39px plan-card variant in `{typography.button-sm}` with 9px 16px 10px padding, used as "Start subscription" and "Find out more".

**`button-outline`** — "Get in touch" and "Contact for pricing" on Enterprise and Private Cloud: white fill, 1px `{colors.surface-black}` stroke, medium-weight label, 46px.

**`button-outline-sm`** — its 38px twin in `{typography.link-sm}` in the plan cards' compact layout.

**`button-signup`** — the footer "Sign up" beside the email field and About's "Download" beside the media-kit select, a 48px glossy pill.

**`button-round`** — a 48px glossy circle with a down chevron under the About hero ("Go to the first statement").

**`button-soft`** — "Dismiss" in the pricing promo toast: `{colors.canvas}` fill, black medium label, no gloss.

**`button-carousel`** — small `{colors.mist}` circles with chevrons under the testimonial slider and the Prototype card row.

**`button-card-arrow`** — a white circle with a black arrow pinned to the bottom-right of dark bento cards.

**`billing-toggle`** — the Yearly / Monthly switch: a white track at `{rounded.lg}` with 4px inset and plum shadow; inactive text in `{colors.ink-muted}`.

**`billing-toggle-active`** — the selected option, a `{colors.ink}` pill at `{rounded.field}` with white `{typography.toggle}` text.

**`platform-chip-active`** — the highlighted 32px icon square in the Mac-only license card; unavailable platforms sit beside it without fill.

**`text-link`** — inline links such as "Learn more" and "press@sketch.com": `{colors.ink}` in `{typography.link}` with a soft 20% black underline.

### Cards & Containers

**`promo-card`** — the white 792px strip under the home hero ("New in Sketch: Component variants…") with a thumbnail on the left and `{typography.subhead}` title.

**`quote-card`** — testimonial slides: white, `{rounded.lg}`, 52px padding, large grey quote marks, quote text in `{colors.ink-muted}`, author with a small avatar.

**`bento-card`** — the light chapter card: white or a pastel wash, `{typography.title}` heading and short copy at top, product imagery bleeding off the bottom.

**`bento-card-dark`** — the same card on `{colors.surface-black}` with white text ("Every point perfect", "Easy sharing").

**`bento-card-midnight`** — cards whose imagery fades into `{colors.surface-midnight}`; padding flips so text sits at the bottom ("Smart Animate").

**`company-card`** — "Made by a different kind of company": translucent white, level-2 shadow, line-drawn diamond and rainbow foot.

**`plan-card`** — four translucent white cards at `{rounded.xxl}` with level-4 plum shadow: Reckless plan name, price in `{typography.display}`, `{typography.caption}` checklist and a pill.

**`plan-panel`** — the 56px-radius glass panel behind the plans, washed with `{colors.glow-sun}` and lilac, ending in the "All Sketch subscriptions include" row.

**`license-card`** — the wide "Mac-only license" card: 35% white, `{rounded.panel}`, feature lists, a €108 price and a "Buy Now" pill.

**`offer-card`** — two side-by-side `{colors.surface-muted}` cards ("Sketch is free for education") with mirrored 36px outer and 12px inner corners.

**`promo-toast`** — a fixed white card on Pricing ("Thinking of switching tools?") with a 1px border, level-5 shadow and Dismiss pill.

**`feature-cell`** — one Features grid entry: bold name with chevron, one-line description, separated by `{colors.hairline}` rules on the right and bottom only.

### Inputs & Forms

**`text-input`** — the footer email field: `{colors.field}`, `{rounded.field}`, 12px 14px, 48px, placeholder "Email address", paired with `button-signup`.

**`select-input`** — "Complete media kit" on About: same field plus a 1px `{colors.hairline}` ring, faint inset shadow and a chevron in 50px right padding.

### Navigation

**`nav-bar`** — 80px header on `{colors.canvas}` or `{colors.canvas-soft}`: diamond logo, four `{typography.menu}` items, Sign In and `button-nav-cta`.

**`nav-bar-white`** — the Pricing header on `{colors.surface}` with a faint bottom rule, 81px.

**`announcement-ribbon`** — an 80px `{colors.ink}` strip above the header on inner pages: bold "New in Sketch:", a short line and an underlined "Learn more".

**`footer`** — `{colors.canvas-soft}`: newsletter row with `{colors.ink-soft}` copy and the email form, then four link columns in `{colors.ink-muted}`, copyright and social icons.

### Signature Components

**`section-label-design`** — the "DESIGN" chapter capsule: uppercase `{typography.label}` at 64% black on a peach-to-rose gradient, `{rounded.full}`, 29px.

**`section-label-prototype`** — the "PROTOTYPE" capsule on a mint-to-teal gradient.

**`section-label-collaborate`** — the "COLLABORATE" capsule on a sky-to-periwinkle gradient.

**`highlight-pill`** — the Features "Highlights:" row (Stacks, Effects, MCP Server…): `{colors.chip-fill}`, `{typography.pill}`, 32px.

**`category-chip`** — the 20px "MAC APP" / "WEB APP" chip above Features groups, `{colors.hairline}` with `{colors.ink-soft}` uppercase text.

**`new-flag`** — the same 20px chip in `{colors.flag-amber}` with white "NEW" or "IMPROVED".

**`keycap`** — inline shortcut keys in Features copy (⌘, ⇧, S): 1px `{colors.keycap-line}` border, `{rounded.xs}`, 26px tall.

**`faq-row`** — Pricing questions: 68px rows in `{typography.question}` with a plus icon at right and a `{colors.mist}` rule below, grouped under small uppercase headings.

**`comparison-table`** — "Compare plans": Reckless column heads, `{typography.subhead}` categories, dotted-underlined feature names, check icons and em-dashes.

**`statement-block`** — About's numbered sections: a `{typography.statement}` headline over `{typography.lead-xl}` copy with a pastel numeral behind; unread statements stay light grey until scrolled into view.

## Do's and Don'ts

### Do
- Set every headline in Reckless 500 with size-scaled negative tracking.
- Render primary actions as glossy black pills.
- Reserve halo rings for one "Get started for free" per page.
- Open chapters with a tinted capsule, serif title and right-aligned pill.
- Mix light and dark bento cards and let imagery bleed off the bottom.
- Keep feature lists in two-sided hairline grids.
- Use plum-tinted shadows on translucent pricing cards.

### Don't
- Don't set copy, buttons or menus in the serif.
- Don't flatten or square the pills.
- Don't put halos on secondary actions.
- Don't use saturated colour for text or large fills.
- Don't promote app-screenshot colours into the interface.
- Don't use a pure white canvas outside Pricing.
- Don't add hard borders to bento cards.
