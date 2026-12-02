---
version: "DESIGN.md Pro"
name: Nuxt Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Nuxt. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Nuxt's design language — a dark-native developer site on near-black neutrals, where Outfit display headlines, a single mint-green accent and hairline-ringed panels frame code windows, module and template catalogues, and long-form documentation in one consistent Nuxt UI kit."

colors:
  primary: "#00dc82"
  on-primary: "#171717"
  primary-light: "#75edae"
  primary-tint: "#091f16"
  primary-ring: "#083e28"
  glow: "#083723"
  violet: "#a684ff"
  violet-tint: "#201c29"
  violet-ring: "#372d4c"
  vue-green: "#42b883"
  vite-purple: "#a156fe"
  nitro-pink: "#fb848e"
  canvas: "#0a0a0a"
  surface-band: "#0f0f0f"
  surface-card: "#111111"
  surface-raised: "#171717"
  surface-inverse: "#ffffff"
  hairline: "#262626"
  hairline-strong: "#404040"
  ink: "#e5e5e5"
  ink-strong: "#ffffff"
  ink-soft: "#d4d4d4"
  ink-muted: "#a1a1a1"
  ink-subtle: "#737373"
  success: "#00dc82"
  error: "#ff6467"
  warning: "#fdc700"

typography:
  display:
    fontFamily: Outfit
    fontSize: 72px
    fontWeight: 500
    lineHeight: 72px
    letterSpacing: -1.8px
  heading-xl:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -1.2px
  heading-lg:
    fontFamily: Outfit
    fontSize: 36px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: 0
  heading-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0
  eyebrow:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0
  footer-heading:
    fontFamily: Outfit
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  lead:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0
  lead-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  card-title:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0
  title:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  prose:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  body-sm:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22.5px
    letterSpacing: 0
  button-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  caption:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  label:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  micro:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 500
    lineHeight: 12px
    letterSpacing: 0
  code:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 80px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 40px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
    height: 32px
  button-subtle-lg:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 40px
  button-white:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 36px
  button-white-sm:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
    height: 32px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 36px
  button-outline-sm:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
    height: 32px
  button-subtle:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
    height: 40px
  button-ghost:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 4px 12px
    height: 32px
  button-icon-xs:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 24px
    width: 32px
  button-subscribe:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 36px
  badge-announcement:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 4px 12px
    height: 28px
  badge-version:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 4px 6px
    height: 20px
  badge-official:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 24px
  badge-official-pill:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    padding: 4px 6px
    height: 20px
  badge-sponsor:
    backgroundColor: "{colors.violet-tint}"
    textColor: "{colors.violet}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 24px
  badge-tier:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 24px
  chip-category:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
    height: 28px
  chip-filter-active:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 6px 10px
    height: 28px
  chip-filter:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 6px 10px
    height: 28px
  chip-feedback:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 4px 10px
    height: 26px
  card-feature:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
  card-docs-cta:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.none}"
    padding: 16px
  card-tool:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    height: 228px
  card-stat:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    height: 96px
  card-open-source:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 208px
  module-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    height: 207px
  card-showcase:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    height: 436px
  card-template:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px 16px 12px
    height: 337px
  card-share-template:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.lead-sm}"
    rounded: "{rounded.lg}"
    height: 372px
  card-pager:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    padding: 32px 24px
    height: 181px
  testimonial-band:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    height: 220px
  sponsor-grid:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
  callout-tip:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary-light}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
  inline-code:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
  input-command:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 44px
    height: 40px
  input-search-module:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 40px
    height: 36px
  select-sort:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 40px 8px 12px
    height: 36px
  select-filter-xs:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 6px 32px
    height: 28px
  input-search-xs:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 6px 10px 6px 32px
    height: 28px
  input-newsletter:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 36px
  input-ask-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.lg}"
    padding: 8px 40px 8px 12px
    height: 36px
  command-bar:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: 40px
  kbd:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 0px 4px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    height: 64px
  top-nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    padding: 6px 10px
    height: 32px
  top-nav-link-active:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    padding: 6px 10px
    height: 32px
  docs-tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    padding: 6px 10px
    height: 32px
  docs-tab-active:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    padding: 6px 10px
    height: 32px
  docs-sidebar-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    padding: 6px 10px
    height: 32px
  docs-sidebar-link-active:
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
  docs-toc-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 4px 0px
    height: 28px
  docs-toc-link-active:
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 4px 0px
    height: 28px
  segmented-tab-active:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0px 12px
    height: 32px
  segmented-tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0px 12px
    height: 32px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    padding: 48px 0px
  hero-code-window:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.code}"
    rounded: "{rounded.xl}"
    height: 540px
  hero-glow-band:
    backgroundColor: "{colors.glow}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.display}"
  logo-strip:
    textColor: "{colors.ink-muted}"
    typography: "{typography.eyebrow}"
  module-icon-wall:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.display}"
  carousel-dot-active:
    backgroundColor: "{colors.surface-inverse}"
    rounded: "{rounded.full}"
    size: 12px
---

## Overview

Nuxt's site is a dark-native developer product page built from its own Nuxt UI kit. The canvas is `{colors.canvas}` (#0a0a0a), sections are separated by a single `{colors.hairline}` rule rather than color changes, and every panel is a near-black `{colors.surface-card}` with a 1px ring instead of a shadow. Against this monochrome field one accent does all the brand work: the mint `{colors.primary}` (#00dc82) colours the second line of the hero headline, the "Get started" CTA, active nav and docs links, the version badge and every "Official" tag.

Typography splits cleanly in two. Outfit, a rounded geometric sans at weight 500 with tight negative tracking, carries display and section headlines; Inter handles everything functional, from 15px card descriptions to 12px chips. Code is a first-class citizen: the home hero pairs the headline with a tabbed file-tree code window, the templates page leads with a copyable `pnpm create` command bar, and docs prose embeds ringed inline code.

Density changes by page type. The home page is spacious, with tall bands holding one idea each. The modules and templates catalogues are dense three- and four-column grids of ringed cards with stats, badges and icon actions, preceded by search, sort and chip filters. Docs use a classic three-column layout with a left sidebar, a 16/28 reading column and a right "On this page" rail.

**Key Characteristics:**
- Near-black neutral ladder: `{colors.canvas}`, `{colors.surface-band}`, `{colors.surface-card}`, `{colors.surface-raised}`
- One mint accent, plus a light `{colors.primary-light}` and tinted 10% fills with 25% rings for badges and callouts
- Outfit 500 headlines with negative tracking over Inter UI text
- 1px inset rings (`{colors.hairline-strong}`) instead of borders on buttons and inputs
- White `button-white` fills for most section CTAs; green is reserved for the main "Get started" path
- A soft green glow fades down from the header on hero bands
- Rhythm: glow hero, logo strip, gradient feature band, testimonial strip, ringed card grids, sponsor table, footer

## Colors

### Brand & Accent
- **Nuxt Green** (`{colors.primary}` — #00dc82): "Get started" and "Start reading docs" fills, the second headline line, active nav, docs and TOC links, prose links, badge text.
- **On Primary** (`{colors.on-primary}` — #171717): labels on green and white buttons.
- **Green Light** (`{colors.primary-light}` — #75edae): text inside docs tip callouts.
- **Green Tint** (`{colors.primary-tint}` — #091f16): 10% green fill behind announcement, version and Official badges and tip callouts.
- **Green Ring** (`{colors.primary-ring}` — #083e28): 25% green inset ring around those badges and the callout border.
- **Hero Glow** (`{colors.glow}` — #083723): the top stop of the green glow under the header on home and templates heroes.
- **Sponsor Violet** (`{colors.violet}` — #a684ff): "Sponsor" badge text on module cards.
- **Violet Tint** (`{colors.violet-tint}` — #201c29): 10% violet fill of the Sponsor badge.
- **Violet Ring** (`{colors.violet-ring}` — #372d4c): 25% violet ring of the Sponsor badge.
- **Vue Green** (`{colors.vue-green}` — #42b883): "vuejs.org" link and card tint in the proven-tools row.
- **Vite Purple** (`{colors.vite-purple}` — #a156fe): "vite.dev" link and its card tint.
- **Nitro Pink** (`{colors.nitro-pink}` — #fb848e): "nitro.build" link and its card tint.

### Surface
- **Canvas** (`{colors.canvas}` — #0a0a0a): page background, header base, outline buttons, inputs, template cards.
- **Band** (`{colors.surface-band}` — #0f0f0f): top stop of the vertical gradient on feature, modules and sponsor sections.
- **Card** (`{colors.surface-card}` — #111111): module, stat, showcase and share-template cards, testimonial strip, code window shell.
- **Raised** (`{colors.surface-raised}` — #171717): subtle buttons, tier badges, kbd, inline code, active segmented tab, command bar.
- **Inverse** (`{colors.surface-inverse}` — #ffffff): white CTA fills and the active carousel dot.
- **Hairline** (`{colors.hairline}` — #262626): section rules, card rings, header bottom border, dashed card dividers.
- **Hairline Strong** (`{colors.hairline-strong}` — #404040): inset rings on outline buttons, inputs, selects, tier badges and inline code.

### Text
- **Ink** (`{colors.ink}` — #e5e5e5): body copy, docs prose, button labels on dark fills.
- **Ink Strong** (`{colors.ink-strong}` — #ffffff): headlines, card titles, input text.
- **Ink Soft** (`{colors.ink-soft}` — #d4d4d4): the share-template lead paragraph.
- **Ink Muted** (`{colors.ink-muted}` — #a1a1a1): nav links, hero leads, descriptions, footer links, sidebar links.
- **Ink Subtle** (`{colors.ink-subtle}` — #737373): the "44" template count and the "$" prompt.

### Semantic
- **Success** (`{colors.success}` — #00dc82): the check icon and "Builds with Nuxt 4.7.1" line on passing template cards; same hex as the brand green.
- **Error** (`{colors.error}` — #ff6467): "Build failing" and "Install failing" status lines on template cards.
- **Warning** (`{colors.warning}` — #fdc700): "Builds with Nuxt 3.15.1" lines for templates on an older major.

### Brand Gradient
The hero glow runs from `{colors.glow}` directly under the header to `{colors.canvas}` about 170px lower. Section bands fade from `{colors.surface-band}` to `{colors.canvas}` top to bottom. Each proven-tools card carries a 10% diagonal tint of its tool color from the top-left corner.

## Typography

### Font Family
Outfit (geometric, weight 500) for display, section, docs and footer headings; Inter (400/500/600) for all interface and reading text; `ui-monospace` for code windows, inline code and counts.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| display | 72px | 500 | 72px | -1.8px | Home and modules hero h1 |
| heading-xl | 48px | 500 | 48px | -1.2px | Section h2, templates h1 |
| heading-lg | 36px | 500 | 40px | 0 | Docs page title |
| heading-md | 24px | 500 | 32px | 0 | Docs h2, "Share Your Template" |
| eyebrow | 18px | 500 | 28px | 0 | "Chosen by leading companies worldwide" |
| footer-heading | 14px | 500 | 20px | 0 | Footer column titles |
| lead | 20px | 400 | 32px | 0 | Hero sub-copy |
| lead-sm | 18px | 400 | 28px | 0 | Share-template lead |
| card-title | 18px | 600 | 28px | 0 | Tool card and docs CTA titles |
| title | 16px | 600 | 24px | 0 | Feature, module and template names |
| body | 16px | 400 | 24px | 0 | Default UI text |
| prose | 16px | 400 | 28px | 0 | Docs paragraphs |
| body-sm | 15px | 400 | 22.5px | 0 | Feature and template descriptions |
| button-lg | 16px | 500 | 24px | 0 | Hero buttons |
| button | 14px | 500 | 20px | 0 | Section buttons, nav links |
| caption | 14px | 400 | 20px | 0 | Inputs, module descriptions, footer links |
| label | 12px | 500 | 16px | 0 | Badges, chips, small icon buttons |
| micro | 10px | 500 | 12px | 0 | Template Official pill |
| code | 14px | 400 | 20px | 0 | Code window, inline code |

### Principles
Outfit only ever appears at weight 500, and the larger it gets the tighter it tracks (-1.8px at 72px, -1.2px at 48px), which keeps long headlines compact. Inter does the reading work; descriptions sit at 15px rather than 14px for comfort on dark backgrounds. Emphasis comes from color, not weight: the hero second line and "372+" switch to `{colors.primary}` at the same weight.

### Note on Font Substitutes
Outfit and Inter are both free Google Fonts. `ui-monospace` resolves to the platform monospace (SF Mono, Menlo, Consolas); JetBrains Mono is a close stand-in.

## Layout

### Spacing System
A 4px base: `{spacing.xxs}` 4px inside badges, `{spacing.xs}` 8px and `{spacing.sm}` 12px button padding, `{spacing.md}` 16px card padding, `{spacing.lg}` 24px and `{spacing.xl}` 32px gutters, `{spacing.xxl}` 48px footer padding, `{spacing.section}` 80px between major bands.

### Grid & Container
Content sits in a 1376px column inside 32px side padding at a 1440px viewport. The home features use a 4-column grid, module cards 3 columns, template cards 4 columns, the proven-tools row 3 joined panels, and docs a sidebar, reading column and right rail.

### Whitespace Philosophy
Bands are tall and quiet on the home page, each holding one headline, one lead and one button. Catalogue pages trade whitespace for scanning density, but keep 24px gutters between cards so the rings read as separate objects.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behaviour |
|---|---|---|
| sm | 640px | Single-column cards, stacked hero buttons |
| lg | 1024px | Hero splits into copy and code window; docs sidebar and rail appear |

#### Touch Targets
Primary buttons are 36–40px tall; chips and small icon buttons drop to 24–28px and rely on surrounding spacing.

#### Collapsing Strategy
Below 1024px the header links fold into a menu, the hero code window stacks under the copy, and docs sidebars collapse behind a toggle.

#### Image Behavior
Template thumbnails are cropped 16:9 to the card width; showcase screenshots sit inset inside ringed cards; module logos are fixed 32px squares.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat `{colors.canvas}` | Page, footer, template cards |
| 1 | `{colors.surface-card}` + 1px `{colors.hairline}` ring | Module, stat, showcase cards, testimonial strip |
| 2 | `{colors.surface-raised}` + 1px inset `{colors.hairline-strong}` ring | Subtle buttons, tier badges, kbd |
| 3 | Inset ring plus 0 10px 15px -3px and 0 4px 6px -4px black at 10% | Floating docs ask bar |

### Decorative Depth
Depth is drawn with light, not shadow: the green header glow, the band gradients and the colored corner tints of the proven-tools cards. The header itself is `{colors.canvas}` at 75% opacity so content dims beneath it.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| none | 0px | Docs CTA tile, testimonial strip |
| xs | 4px | Version badge, kbd, TOC links, feature cells |
| sm | 6px | Buttons, inputs, selects, square badges, inline code |
| md | 8px | Cards, sponsor grid, pager card |
| lg | 12px | Share-template panel, ask bar |
| xl | 16px | Hero code window outer corners |
| full | 9999px | Announcement badge, filter chips, feedback chips, avatars, dots |

### Photography Geometry
Avatars are circles; contributor photos sit in small rounded squares; template thumbnails run edge to edge at the top of the card with square corners.

## Components

### Buttons

**`button-primary`** — "Get started" in the home hero, the single green action on the page.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.sm}`, padding 8px 12px, 40px tall. No border or shadow; `button-subtle-lg` sits immediately to its right.

**`button-primary-sm`** — "Start reading docs" in the docs CTA tile and "Send" in docs feedback.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}`, padding 6px 10px, 32px tall, with a trailing arrow icon.

**`button-subtle-lg`** — "Nuxt in 100 seconds" beside the hero CTA, opening the intro video.
- `{colors.surface-raised}` fill, `{colors.ink}` label in `{typography.button-lg}`, `{rounded.sm}`, padding 8px 12px, 40px tall, 1px inset `{colors.hairline-strong}` ring and a circled play icon after the label.

**`button-white`** — "Explore all modules", "Learn how to deploy now", "Become a sponsor", "Submit Template".
- `{colors.surface-inverse}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}`, padding 8px 12px, 36px tall, usually with a trailing arrow, heart or GitHub icon.

**`button-white-sm`** — "View all websites" under the showcase headline.
- `{colors.surface-inverse}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}`, padding 6px 10px, 32px tall; otherwise identical to `button-white`.

**`button-outline`** — "View all sponsors" beside "Become a sponsor".
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.button}`, `{rounded.sm}`, padding 8px 12px, 36px tall, drawn by a 1px inset `{colors.hairline-strong}` ring rather than a border.

**`button-outline-sm`** — "Start contributing" inside the open-source card.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.button}`, `{rounded.sm}`, padding 6px 10px, 32px tall, inset `{colors.hairline-strong}` ring and a trailing GitHub mark.

**`button-subtle`** — "Preview" to the right of the templates command bar.
- `{colors.surface-raised}` fill, `{colors.ink}` label in `{typography.button}`, `{rounded.sm}`, padding 6px 10px, 40px tall, inset `{colors.hairline}` ring and a trailing arrow.

**`button-ghost`** — "Ask Nuxi" in the header, followed by icon-only search, theme and GitHub buttons.
- `{colors.canvas}` fill (transparent on the header), `{colors.ink}` label in `{typography.button}`, `{rounded.sm}`, padding 4px 12px, 32px tall, with the Nuxi mascot icon before the label.

**`button-icon-xs`** — the "+" (add module) and terminal (copy install command) buttons at the foot of each module card.
- `{colors.canvas}` fill, `{colors.ink}` icon in `{typography.label}`, `{rounded.sm}`, padding 4px 8px, 24px tall and 32px wide, inset `{colors.hairline-strong}` ring; two stand side by side.

**`button-subscribe`** — "Subscribe" joined to the footer newsletter field.
- `{colors.surface-inverse}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}` on the right corners only (left corners square where it meets the input), padding 8px 12px, 36px tall.

### Cards & Containers

**`badge-announcement`** — "Nuxt 4.7 is out →" above the hero headline.
- `{colors.primary-tint}` fill, `{colors.primary}` text in `{typography.button}` at weight 600, `{rounded.full}`, padding 4px 12px, 28px tall, 1px inset `{colors.primary-ring}` ring and a trailing arrow.

**`badge-version`** — "v4.7.1" beside the Nuxt wordmark in the header.
- `{colors.primary-tint}` fill, `{colors.primary}` text in `{typography.label}` at weight 600, `{rounded.xs}`, padding 4px 6px, 20px tall, inset `{colors.primary-ring}` ring.

**`badge-official`** — "Official" in the top-right of official module cards.
- `{colors.primary-tint}` fill, `{colors.primary}` text in `{typography.label}`, `{rounded.sm}`, padding 4px 8px, 24px tall, inset `{colors.primary-ring}` ring.

**`badge-official-pill`** — "Official" beside template names on template cards.
- `{colors.primary-tint}` fill, `{colors.primary}` text in `{typography.micro}`, `{rounded.full}`, padding 4px 6px, 20px tall, inset `{colors.primary-ring}` ring; smaller and rounder than `badge-official`.

**`badge-sponsor`** — "Sponsor" on paid placements at the top of the modules grid.
- `{colors.violet-tint}` fill, `{colors.violet}` text in `{typography.label}`, `{rounded.sm}`, padding 4px 8px, 24px tall, inset `{colors.violet-ring}` ring; otherwise identical to `badge-official`.

**`badge-tier`** — "Diamond", "Platinum", "Gold" in the top-left of sponsor grid rows.
- `{colors.surface-raised}` fill, `{colors.ink}` text in `{typography.label}`, capitalised, `{rounded.sm}`, padding 4px 8px, 24px tall, inset `{colors.hairline-strong}` ring.

**`chip-category`** — the modules filter cloud: "Official", "AI", "Analytics", "Animation" and 26 more.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.label}`, `{rounded.sm}`, padding 6px 10px, 28px tall, inset `{colors.hairline-strong}` ring and a 16px line icon before each label; chips wrap centred in four rows.

**`chip-filter-active`** — "All" at the start of the templates category row.
- `{colors.surface-raised}` fill, `{colors.ink-strong}` text in `{typography.label}`, `{rounded.full}`, padding 6px 10px, 28px tall, no ring.

**`chip-filter`** — "SaaS", "Dashboard", "AI", "Docs" and the other template categories.
- `{colors.canvas}` fill (transparent), `{colors.ink-muted}` text in `{typography.label}`, `{rounded.full}`, padding 6px 10px, 28px tall; plain text until selected.

**`chip-feedback`** — "Very helpful", "Helpful", "Not helpful", "Confusing" under docs pages.
- `{colors.surface-card}` fill, `{colors.ink-muted}` text in `{typography.label}`, `{rounded.full}`, padding 4px 10px, 26px tall, 1px `{colors.hairline}` border, beside a small Nuxi mascot.

**`card-feature`** — the twelve home feature cells ("Zero Configuration", "Rendering Modes", "Routing & Layouts").
- No fill, `{colors.ink-muted}` description in `{typography.body-sm}` under a `{typography.title}` `{colors.ink-strong}` title and a 20px green line icon, `{rounded.xs}`, four per row.

**`card-docs-cta`** — "Deep dive into Nuxt now" occupying the last feature cell.
- `{colors.surface-card}` fill, `{colors.ink}` title in `{typography.card-title}`, square corners (`{rounded.none}`), padding 16px, with `button-primary-sm` "Start reading docs" below.

**`card-tool`** — "Frontend with Vue.js", "Bundler with Vite", "Server with Nitro".
- `{colors.canvas}` base with a 10% diagonal tint of `{colors.vue-green}`, `{colors.vite-purple}` or `{colors.nitro-pink}`, `{colors.ink-muted}` body in `{typography.caption}`, `{rounded.md}` on the outer corners only, 228px tall, 1px `{colors.hairline}` border, joined in one row.

**`card-stat`** — "15M Monthly downloads", "61.2K GitHub Stars", "102k Followers", "32k Members".
- `{colors.surface-card}` fill, `{colors.ink}` text in `{typography.caption}`, `{rounded.md}`, 96px tall, 1px `{colors.hairline}` ring, a 32px brand icon tile left of a bold figure and label; two stack on each side.

**`card-open-source`** — the centred "Open source" card between the stat columns.
- `{colors.surface-card}` fill, `{colors.ink-muted}` line in `{typography.body}`, `{rounded.md}`, 208px tall, `{colors.hairline}` ring, title in 20px Inter 600 and `button-outline-sm` "Start contributing" below.

**`module-card`** — every entry of the modules grid and the home module carousel ("@nuxt/ui", "@nuxt/content").
- `{colors.surface-card}` fill, `{colors.ink-muted}` description in `{typography.caption}`, `{rounded.md}`, 207px tall, `{colors.hairline}` ring. A 32px logo, `{typography.title}` name, dashed `{colors.hairline}` divider, download, star and health stats, two `button-icon-xs`.

**`card-showcase`** — "Louis Vuitton", "Nintendo", "Trade Republic" in the showcase carousel.
- `{colors.surface-card}` fill, `{colors.ink-strong}` name in `{typography.title}`, `{rounded.md}`, 436px tall, `{colors.hairline}` ring, with a ringed site screenshot inset 16px below the name.

**`card-template`** — "Docus", "HackerNews", "Movies", "AI Chatbot" in the templates grid.
- `{colors.canvas}` fill, `{colors.ink-muted}` description in `{typography.body-sm}`, `{rounded.md}`, body padding 16px 16px 12px, 337px tall, `{colors.hairline}` ring; thumbnail on top, then name, `badge-official-pill` and a green "Builds with Nuxt 4.7.1" status line.

**`card-share-template`** — the "Share Your Template" panel closing the templates page.
- `{colors.surface-card}` fill, `{colors.ink-soft}` lead in `{typography.lead-sm}`, `{rounded.lg}`, 372px tall, `{colors.hairline}` ring; `{typography.heading-md}` title, then `button-white` "Submit Template" and a "Read the Requirements ↗" text link.

**`card-pager`** — the docs next-page card ("Installation").
- `{colors.canvas}` fill, `{colors.ink-muted}` description in `{typography.caption}`, `{rounded.md}`, padding 32px 24px, 181px tall, 1px `{colors.hairline}` border, right-aligned title and a 32px circular `{colors.surface-raised}` arrow chip.

**`testimonial-band`** — the Evan You quote strip between the feature grid and proven tools.
- Full-width `{colors.surface-card}` fill, `{colors.ink}` quote in `{typography.caption}`, square corners (`{rounded.none}`), 220px tall, `{colors.hairline}` ring, oversized grey quote marks and a 40px circular avatar with name and role.

**`sponsor-grid`** — the tiered sponsor table under "Sponsors".
- `{colors.canvas}` fill, `{colors.ink}` sponsor names in `{typography.title}`, `{rounded.md}`, 1px `{colors.hairline}` border with hairline row and column dividers; a `badge-tier` in each row's corner and centred logo plus name.

**`callout-tip`** — the lightbulb tip in docs ("If you want to play around with Nuxt in your browser…").
- `{colors.primary-tint}` fill, `{colors.primary-light}` text in `{typography.caption}` with 24px line height, `{rounded.sm}`, padding 12px 16px, 1px `{colors.primary-ring}` border, links underlined in `{colors.primary}`.

**`inline-code`** — `.vue`, `app/pages/`, `tsconfig.json` in docs prose.
- `{colors.surface-raised}` fill, `{colors.ink-strong}` text in `{typography.code}` at weight 500, `{rounded.sm}`, padding 2px 6px, 1px `{colors.hairline-strong}` border.

### Inputs & Forms

**`input-command`** — "npm create nuxt@latest" under the hero buttons, a read-only install line.
- `{colors.canvas}` fill, `{colors.ink-strong}` text in `{typography.body}`, `{rounded.sm}`, padding 8px 44px, 40px tall, inset `{colors.hairline-strong}` ring, a terminal prompt icon left and a copy button right.

**`input-search-module`** — "Search a module…" in the modules hero.
- `{colors.surface-raised}` fill, `{colors.ink-strong}` text in `{typography.caption}`, `{rounded.sm}`, padding 8px 40px, 36px tall, inset `{colors.hairline-strong}` ring, a search icon left and a `kbd` "/" right.

**`select-sort`** — "Downloads" sort select beside the module search, followed by a square sort-direction button.
- `{colors.canvas}` fill, `{colors.ink-strong}` value in `{typography.caption}`, `{rounded.sm}`, padding 8px 40px 8px 12px, 36px tall, inset `{colors.hairline-strong}` ring and a chevron.

**`select-filter-xs`** — "Any status" and "Recommended" in the templates filter row.
- `{colors.canvas}` fill, `{colors.ink-strong}` value in `{typography.label}`, `{rounded.sm}`, padding 6px 32px, 28px tall, inset `{colors.hairline}` ring, a leading icon and trailing chevron.

**`input-search-xs`** — "Search templates…" at the right end of the templates filter row.
- `{colors.canvas}` fill, `{colors.ink-strong}` text in `{typography.label}`, `{rounded.sm}`, padding 6px 10px 6px 32px, 28px tall, inset `{colors.hairline}` ring and a search icon.

**`input-newsletter`** — "you@domain.com" in the footer newsletter block.
- `{colors.canvas}` fill, `{colors.ink-strong}` text in `{typography.caption}`, `{rounded.sm}` on the left corners only, padding 8px 12px, 36px tall, inset `{colors.hairline-strong}` ring; `button-subscribe` closes it on the right.

**`input-ask-bar`** — "Ask anything…" floating at the bottom of docs pages.
- `{colors.canvas}` fill, `{colors.ink-strong}` text in `{typography.caption}`, `{rounded.lg}`, padding 8px 40px 8px 12px, 36px tall, inset `{colors.hairline-strong}` ring plus the level 3 shadow, with `kbd` hints and a green send button.

**`command-bar`** — "$ pnpm create nuxt@latest my-nuxt-app -t minimal" on the templates page.
- `{colors.surface-raised}` fill, `{colors.ink}` text in `{typography.label}` monospace, `{rounded.sm}`, 40px tall, 1px `{colors.hairline}` border, package-manager icons left, a `{colors.ink-subtle}` "$" prompt and a copy icon right.

**`kbd`** — keyboard hints "/" in the module search and "⌘ I" in the ask bar.
- `{colors.surface-raised}` fill, `{colors.ink}` glyph in `{typography.label}` at 11px uppercase, `{rounded.xs}`, padding 0px 4px, inset `{colors.hairline-strong}` ring.

### Navigation

**`top-nav`** — the sticky 64px header on every page.
- `{colors.canvas}` at 75% opacity, `{colors.ink-muted}` links in `{typography.button}`, 64px tall, 1px `{colors.hairline}` bottom border. Logo and `badge-version` left, seven centred links ("Docs", "Modules", "Templates", "Showcase", "Nuxters", "Updates", "More"), `button-ghost` and icons right.

**`top-nav-link`** — "Docs", "Modules", "Showcase" and the other header links.
- `{colors.ink-muted}` text in `{typography.button}`, padding 6px 10px, 32px tall, no fill or underline.

**`top-nav-link-active`** — the current section in the header ("Modules" on the modules page).
- `{colors.primary}` text in `{typography.button}`, padding 6px 10px, 32px tall; color alone marks it.

**`docs-tab`** — the docs section row: "Structure", "Guide", "API", "Deploy", "Examples", "Community".
- `{colors.ink-muted}` text in `{typography.button}`, padding 6px 10px, 32px tall, with a line icon before each label, in a hairline-ruled 48px bar.

**`docs-tab-active`** — "Get Started" when browsing that section.
- `{colors.primary}` text and icon in `{typography.button}`, padding 6px 10px, 32px tall, with a green underline on the bar's bottom rule.

**`docs-sidebar-link`** — "Installation", "Configuration", "Views" in the docs left column.
- `{colors.ink-muted}` text in `{typography.caption}`, padding 6px 10px, 32px tall, each with a 16px line icon.

**`docs-sidebar-link-active`** — "Introduction" when it is the current page.
- `{colors.primary}` text and icon in `{typography.caption}` at weight 600, `{rounded.sm}`, no fill.

**`docs-toc-link`** — entries of the right-hand "On this page" rail.
- `{colors.ink-muted}` text in `{typography.caption}`, `{rounded.xs}`, padding 4px 0px, 28px tall, nested entries indented beside a thin `{colors.hairline}` rail.

**`docs-toc-link-active`** — the section in view ("Automation and Conventions").
- `{colors.primary}` text in `{typography.caption}`, `{rounded.xs}`, padding 4px 0px, 28px tall, with the rail segment beside it in green.

**`segmented-tab-active`** — "Minimal" in the templates starter switcher and the hero code-window tabs.
- `{colors.surface-raised}` fill, `{colors.ink-strong}` text in `{typography.button}`, `{rounded.sm}`, padding 0px 12px, 32px tall, 1px `{colors.hairline}` ring and a leading icon.

**`segmented-tab`** — "Nuxt UI", "Content", "Module", "Nuxt 5 Nightly"; "Routing", "Data Fetching" in the code window.
- `{colors.ink-muted}` text in `{typography.button}`, `{rounded.sm}`, padding 0px 12px, 32px tall, transparent until selected.

**`footer`** — the four-column footer under a hairline carrying the Nuxt mark.
- `{colors.canvas}` fill, `{colors.ink-muted}` links in `{typography.caption}`, padding 48px 0px. "Community", "Explore", "Enterprise" in `{typography.footer-heading}`, then the newsletter; a bottom bar holds the copyright and five social icons.

### Signature Components

**`hero-code-window`** — the tabbed editor beside the home headline ("Minimal", "Routing", "Data Fetching", "Auto-Imports", "API Routes").
- `{colors.surface-card}` shell, `{colors.ink-strong}` code in `{typography.code}`, `{rounded.xl}` on the left corners, 540px tall, hairline ring; inside, a file tree and a `{colors.canvas}` code pane bleed off the right edge.

**`hero-glow-band`** — the top of the home and templates heroes.
- A `{colors.glow}` to `{colors.canvas}` vertical fade directly under the header, behind a `{typography.display}` headline in `{colors.ink-strong}` whose second line switches to `{colors.primary}`.

**`logo-strip`** — "Chosen by leading companies worldwide" with Louis Vuitton, Nintendo, GitLab, Prada, Back Market and Microsoft.
- `{colors.ink-muted}` label in `{typography.eyebrow}` above a single row of monochrome grey wordmarks, left-aligned, no dividers or cards.

**`module-icon-wall`** — the faded grid of module logos behind "Build faster with 372+ Nuxt Modules".
- Rounded logo tiles on `{colors.canvas}` that fade out toward the centre, under a centred `{typography.display}` `{colors.ink-strong}` headline with "372+" in `{colors.primary}`.

**`carousel-dot-active`** — pagination under the module and showcase carousels.
- `{colors.surface-inverse}` dot at 12px, `{rounded.full}`; inactive dots are dark grey and sit in a single centred row of nine or ten.

## Do's and Don'ts

### Do
- Keep the page on `{colors.canvas}` and separate sections with a `{colors.hairline}` rule, not with lighter bands.
- Reserve `{colors.primary}` for the main path: `button-primary`, active links, `badge-official` and the second headline line.
- Use `button-white` for secondary section CTAs on dark bands, paired with `button-outline` when two actions sit together.
- Draw button and input edges as 1px inset rings in `{colors.hairline-strong}`; cards use `{colors.hairline}`.
- Set headlines in Outfit 500 with the negative tracking of `{typography.display}` and `{typography.heading-xl}`.
- Build status tags as 10% tints with 25% rings (`{colors.primary-tint}`, `{colors.violet-tint}`).
- Show real code: `hero-code-window`, `command-bar` and `inline-code` are part of the brand.
- Keep corners at `{rounded.sm}` for controls and `{rounded.md}` for cards.

### Don't
- Don't fill large areas with green; the glow at the top of `hero-glow-band` is the only green surface.
- Don't add drop shadows to cards; only the floating `input-ask-bar` carries one.
- Don't set body text in pure white; use `{colors.ink}` and keep `{colors.ink-strong}` for headings and input values.
- Don't bold Outfit beyond 500 or use it for interface labels.
- Don't use `{colors.error}` or `{colors.warning}` outside build-status lines.
- Don't mix pill and square shapes in one group: `chip-filter` rows are all `{rounded.full}`, `chip-category` clouds all `{rounded.sm}`.
- Don't put tool colors like `{colors.vue-green}` on buttons; they belong to their tool cards only.
