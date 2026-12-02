---
version: "DESIGN.md Pro"
name: Suno Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/suno"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Suno. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Suno's design language — a dark, listening-room interface where ivory pill buttons and a light Editorial New serif sit on near-black, cover art supplies the color, and grainy gold, red and magenta auras glow behind the hero, the app section and the pricing header."

colors:
  primary: "#f7f4ef"
  on-primary: "#101012"
  accent-pink: "#fd429c"
  aura-pink: "#e64468"
  aura-orange: "#e66121"
  premier-pink: "#fd9fcb"
  platinum-ice: "#eaf5f5"
  canvas: "#101012"
  surface-black: "#000000"
  surface: "#252529"
  surface-plan: "#19191b"
  surface-plan-premier: "#171116"
  surface-control: "#1c1c1f"
  surface-row-group: "#1c1b1d"
  surface-raised: "#313032"
  surface-white: "#ffffff"
  tag-green: "#183526"
  tag-pink: "#421e32"
  hairline: "#303032"
  hairline-soft: "#28282a"
  hairline-strong: "#333335"
  ink: "#f7f4ef"
  ink-bright: "#fcfbf9"
  ink-soft: "#c2c2c1"
  ink-muted: "#a3a3a3"
  accent-green: "#02d95c"

typography:
  display-giant:
    fontFamily: Neue Montreal
    fontSize: 140px
    fontWeight: 500
    lineHeight: 121.8px
    letterSpacing: -3.68px
  display-hero:
    fontFamily: Neue Montreal
    fontSize: 72px
    fontWeight: 500
    lineHeight: 72px
    letterSpacing: -0.96px
  display-serif:
    fontFamily: Editorial New
    fontSize: 96px
    fontWeight: 300
    lineHeight: 104px
    letterSpacing: -2.88px
  display-page:
    fontFamily: Editorial New
    fontSize: 90px
    fontWeight: 300
    lineHeight: 97.47px
    letterSpacing: -1.8px
  heading-serif:
    fontFamily: Editorial New
    fontSize: 66px
    fontWeight: 300
    lineHeight: 70.88px
    letterSpacing: -1.32px
  stat:
    fontFamily: Editorial New
    fontSize: 64px
    fontWeight: 300
    lineHeight: 64px
    letterSpacing: 0
  heading-sans:
    fontFamily: Neue Montreal
    fontSize: 64px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.64px
  heading-sale:
    fontFamily: Editorial New
    fontSize: 42px
    fontWeight: 400
    lineHeight: 52.5px
    letterSpacing: 0
  heading-md:
    fontFamily: Neue Montreal
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  price:
    fontFamily: Neue Montreal
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.75px
  plan-name:
    fontFamily: Neue Montreal
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0
  table-plan:
    fontFamily: Editorial New
    fontSize: 24px
    fontWeight: 300
    lineHeight: 36px
    letterSpacing: 0
  card-title-lg:
    fontFamily: Neue Montreal
    fontSize: 24px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.24px
  card-title:
    fontFamily: Neue Montreal
    fontSize: 20px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: -0.2px
  lead:
    fontFamily: Neue Montreal
    fontSize: 20px
    fontWeight: 400
    lineHeight: 22.6px
    letterSpacing: -0.2px
  body:
    fontFamily: Neue Montreal
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  title:
    fontFamily: Neue Montreal
    fontSize: 18px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0
  promo:
    fontFamily: Neue Montreal
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.36px
  countdown:
    fontFamily: Input Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  button-lg:
    fontFamily: Neue Montreal
    fontSize: 17px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  body-sm:
    fontFamily: Neue Montreal
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  button:
    fontFamily: Neue Montreal
    fontSize: 15px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  button-sm:
    fontFamily: Neue Montreal
    fontSize: 14px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  sidebar:
    fontFamily: Neue Montreal
    fontSize: 14px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0
  label:
    fontFamily: Neue Montreal
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  caption-body:
    fontFamily: Neue Montreal
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  footer-link:
    fontFamily: Neue Montreal
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  caption:
    fontFamily: Neue Montreal
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  legal:
    fontFamily: Neue Montreal
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  ui-small:
    fontFamily: Neue Montreal
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18.6px
    letterSpacing: 0
  badge:
    fontFamily: Neue Montreal
    fontSize: 11px
    fontWeight: 600
    lineHeight: 11px
    letterSpacing: 0
  badge-caps:
    fontFamily: Neue Montreal
    fontSize: 10px
    fontWeight: 500
    lineHeight: 15px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
  frame: 36px
  media: 48px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  section: 120px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 40px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 16px 32px
    height: 56px
  button-primary-md:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 10px 32px
    height: 48px
  button-plan-pro:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 40px
  button-plan-free:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 40px
  button-plan-premier:
    backgroundColor: "{colors.ink-bright}"
    textColor: "{colors.surface-black}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 40px
  button-plan-platinum:
    backgroundColor: "{colors.platinum-ice}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 40px
  button-ghost:
    textColor: "{colors.ink-bright}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 40px
  button-ghost-lg:
    textColor: "{colors.ink-bright}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 16px 32px
    height: 56px
  button-download:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.surface-black}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 12px 32px
    height: 48px
  button-create:
    backgroundColor: "{colors.aura-pink}"
    textColor: "{colors.surface-white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 40px
  button-prompt-chip:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 12px
    height: 36px
  button-carousel:
    backgroundColor: "{colors.surface-control}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 40px
  button-social:
    textColor: "{colors.ink-bright}"
    rounded: "{rounded.full}"
    size: 40px
  button-language:
    textColor: "{colors.ink-bright}"
    typography: "{typography.ui-small}"
    rounded: "{rounded.full}"
    padding: 6px 12px
    height: 33px
  song-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
    width: 228px
    height: 311px
  feature-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
    width: 285px
  app-store-card:
    textColor: "{colors.surface-white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: 24px
    width: 330px
  plan-card:
    backgroundColor: "{colors.surface-plan}"
    textColor: "{colors.ink-bright}"
    typography: "{typography.plan-name}"
    rounded: "{rounded.xxl}"
    padding: 20px
  plan-card-premier:
    backgroundColor: "{colors.surface-plan-premier}"
    textColor: "{colors.ink-bright}"
    typography: "{typography.plan-name}"
    rounded: "{rounded.xxl}"
    padding: 20px
  plan-card-platinum:
    backgroundColor: "{colors.surface-plan}"
    textColor: "{colors.ink-bright}"
    typography: "{typography.plan-name}"
    rounded: "{rounded.xxl}"
    padding: 20px
  product-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.xxl}"
    width: 282px
    height: 360px
  stat-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.stat}"
    rounded: "{rounded.xxl}"
    padding: 24px
  news-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title-lg}"
    rounded: "{rounded.lg}"
  media-frame:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
  media-frame-lg:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.media}"
  prompt-box:
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    width: 760px
    height: 114px
  compare-table:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: 16px
  compare-table-group-row:
    backgroundColor: "{colors.surface-row-group}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    padding: 12px 24px
  faq-item:
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    padding: 24px 0px
  sale-banner-chip:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: 8px 20px
    height: 42px
  prompt-input:
    textColor: "{colors.surface-white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 0px 4px
    height: 32px
  segmented-toggle:
    textColor: "{colors.ink}"
    typography: "{typography.caption-body}"
    rounded: "{rounded.full}"
    padding: 0px 12px
    height: 40px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    padding: 20px
    height: 80px
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 6px 12px
    height: 36px
  promo-strip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.promo}"
    height: 46px
  app-sidebar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.sidebar}"
    rounded: "{rounded.md}"
    width: 248px
  sidebar-item:
    textColor: "{colors.ink-muted}"
    typography: "{typography.sidebar}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 48px
  sidebar-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.sidebar}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 48px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.footer-link}"
    padding: 0px 20px 15px 20px
  saving-tag:
    backgroundColor: "{colors.tag-green}"
    textColor: "{colors.accent-green}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
    height: 20px
  offer-tag:
    backgroundColor: "{colors.tag-pink}"
    textColor: "{colors.accent-pink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
    height: 20px
  badge-popular:
    backgroundColor: "{colors.ink-bright}"
    textColor: "{colors.on-primary}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 4px 10px
    height: 19px
  badge-best-value:
    backgroundColor: "{colors.premier-pink}"
    textColor: "{colors.surface-black}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 4px 10px
    height: 19px
  badge-top-tier:
    backgroundColor: "{colors.platinum-ice}"
    textColor: "{colors.on-primary}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 4px 10px
    height: 19px
  table-badge-popular:
    backgroundColor: "{colors.accent-pink}"
    textColor: "{colors.ink-bright}"
    typography: "{typography.badge-caps}"
    rounded: "{rounded.md}"
    padding: 2px 4px
---

## Overview

Suno reads like a listening room with the lights down. Every page sits on `{colors.canvas}` (#101012), and almost nothing on it is colored except the music: cover art, creator videos and product clips. Text is warm ivory rather than white, and the main action is always an ivory pill with near-black type, so the interface recedes and the artwork carries the mood.

Two typefaces split the work. Editorial New Light, a high-contrast serif set large and tight, speaks for emotion ("Music is who we are."). Neue Montreal handles product language, Book for copy and Medium for buttons, titles and the 140px "The #1 AI music app". Color arrives as atmosphere: grainy fields of gold, red and magenta glow behind the home hero, the app band and the pricing header, then fade back to canvas.

Marketing pages alternate long dark pauses with dense moments (hero prompt, song carousel, feature grid, plans, FAQ). Pricing switches into the product shell: a black frame, rounded sidebar and canvas panel holding plans and a full comparison table.

**Key Characteristics:**
- Near-black canvas with warm ivory text instead of pure white
- Ivory pill as the one primary action, in four sizes
- Editorial New Light for emotional headlines, Neue Montreal for product
- Cover art and creator media provide almost all chromatic color
- Grainy gold, red and magenta auras behind key bands
- Plan tiers marked by gradient buttons and badges, not colored cards
- Tiny pink and green tags for offers and savings

## Colors

### Brand & Accent
- **Ivory** (`{colors.primary}`): every primary pill and the active sidebar item.
- **Night Label** (`{colors.on-primary}`): text on ivory pills and badges.
- **Offer Pink** (`{colors.accent-pink}`): offer figures, offer tag text, table badge.
- **Aura Pink** (`{colors.aura-pink}`): left end of the Create pill.
- **Aura Orange** (`{colors.aura-orange}`): right end of the Create pill.
- **Premier Pink** (`{colors.premier-pink}`): end of the Premier gradient.
- **Platinum Ice** (`{colors.platinum-ice}`): core of the Platinum button and badge.

### Surface
- **Canvas** (`{colors.canvas}`): page, nav, promo strip, footer, pricing panel.
- **App Frame Black** (`{colors.surface-black}`): pricing app frame and download pill text.
- **Card Graphite** (`{colors.surface}`): covers, media, product and stat cards.
- **Plan Fill** (`{colors.surface-plan}`): Free, Pro and Platinum cards.
- **Premier Tint** (`{colors.surface-plan-premier}`): the faintly pink Premier card.
- **Control Graphite** (`{colors.surface-control}`): carousel arrows.
- **Table Group Row** (`{colors.surface-row-group}`): comparison table section rows.
- **Raised Glass** (`{colors.surface-raised}`): the Free plan button.
- **Pure White** (`{colors.surface-white}`): app download pills.
- **Green Wash** (`{colors.tag-green}`): saving tag fill.
- **Pink Wash** (`{colors.tag-pink}`): offer tag fill.
- **Hairline** (`{colors.hairline}`): plan card outline.
- **Soft Hairline** (`{colors.hairline-soft}`): ghost pills, FAQ and table rules.
- **Strong Hairline** (`{colors.hairline-strong}`): social circles, footer divider.

### Text
- **Ivory Ink** (`{colors.ink}`): headlines, titles, most labels.
- **Bright Ivory** (`{colors.ink-bright}`): prices, plan names, ghost labels, footer headings.
- **Silver** (`{colors.ink-soft}`): footer links, leads, table group labels.
- **Muted Grey** (`{colors.ink-muted}`): card copy, artist names, inactive sidebar items.

### Semantic
- **Saving Green** (`{colors.accent-green}`): saving text and table check marks.

### Brand Gradient
The aura is a grainy blur of gold, red-orange and magenta behind the home hero, the app band and the plans; on pricing it becomes a magenta wash behind the sale header. The Create pill runs `{colors.aura-pink}` to `{colors.aura-orange}`. Tiers use metallic gradients: ivory to `{colors.premier-pink}` (Premier) and an aqua conic swirl around `{colors.platinum-ice}` (Platinum).

## Typography

### Font Family
Neue Montreal (400, 500, 600) carries the interface; long copy uses its Book cut at 400. Editorial New is used at 300 for display headlines, stats and comparison table plan names, and at 400 for the sale headline. Input Sans, a monospace, appears only in the sale countdown.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-giant}` | 140px | 500 | 121.8px | -3.68px | "The #1 AI music app" |
| `{typography.display-hero}` | 72px | 500 | 72px | -0.96px | Typed home hero prompt |
| `{typography.display-serif}` | 96px | 300 | 104px | -2.88px | About hero |
| `{typography.display-page}` | 90px | 300 | 97.47px | -1.8px | Custom Models hero |
| `{typography.heading-serif}` | 66px | 300 | 70.88px | -1.32px | Section titles |
| `{typography.stat}` | 64px | 300 | 64px | 0 | Stat figures |
| `{typography.heading-sans}` | 64px | 500 | 64px | -0.64px | About section titles |
| `{typography.heading-sale}` | 42px | 400 | 52.5px | 0 | Sale headline |
| `{typography.heading-md}` | 30px | 500 | 36px | 0 | "Compare Suno plans", "FAQs" |
| `{typography.price}` | 30px | 500 | 36px | -0.75px | Plan prices |
| `{typography.plan-name}` | 24px | 600 | 32px | 0 | Plan names |
| `{typography.table-plan}` | 24px | 300 | 36px | 0 | Table plan headers |
| `{typography.card-title-lg}` | 24px | 500 | 28px | -0.24px | News titles |
| `{typography.card-title}` | 20px | 500 | 24px | -0.2px | Product card titles |
| `{typography.lead}` | 20px | 400 | 22.6px | -0.2px | Leads, FAQ questions |
| `{typography.body}` | 18px | 400 | 28px | 0 | Card copy, prompt text |
| `{typography.title}` | 18px | 500 | 28px | 0 | Feature and song titles |
| `{typography.promo}` | 18px | 600 | 24px | 0.36px | Promo strip |
| `{typography.countdown}` | 18px | 400 | 28px | 0 | Sale countdown |
| `{typography.button-lg}` | 17px | 500 | 24px | 0 | Large pills |
| `{typography.body-sm}` | 16px | 400 | 24px | 0 | About copy |
| `{typography.button}` | 15px | 500 | 24px | 0 | Nav and header pills |
| `{typography.button-sm}` | 14px | 500 | 24px | 0 | Plan buttons |
| `{typography.sidebar}` | 14px | 500 | 32px | 0 | Sidebar items |
| `{typography.label}` | 14px | 500 | 20px | 0 | Table labels |
| `{typography.caption-body}` | 14px | 400 | 20px | 0 | Plan copy, toggle |
| `{typography.footer-link}` | 14px | 400 | 21px | 0 | Footer links |
| `{typography.caption}` | 12px | 500 | 16px | 0 | Tags, play counts |
| `{typography.legal}` | 12px | 400 | 18px | 0 | Copyright row |
| `{typography.ui-small}` | 12px | 500 | 18.6px | 0 | Language pill |
| `{typography.badge}` | 11px | 600 | 11px | 0 | Plan badges |
| `{typography.badge-caps}` | 10px | 500 | 15px | 0 | Table badges, uppercase |

### Principles
The serif is always Light, large and tightly tracked, never in buttons. The sans does every functional job at Medium for anything clickable; copy drops to Book in `{colors.ink-muted}`. Sizes jump from 64–140px display straight to 14–20px text.

### Note on Font Substitutes
Editorial New and Neue Montreal are commercial Pangram Pangram faces. Instrument Serif is the closest free match for Editorial New Light; Inter Tight or Inter at 400/500 stands in for Neue Montreal. JetBrains Mono can replace Input Sans in the countdown.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 20px · `{spacing.xl}` 24px · `{spacing.xxl}` 32px · `{spacing.section}` 120px.
- An 8px rhythm: plan cards pad 20px, stat and app cards 24px, pills 8px by 16px. Sections end with 120px of bottom padding.

### Grid & Container
A 1240px container with 20px side padding. Plans, features and product cards run four-up (282–291px), stats and news three-up. The FAQ splits serif title left, 680px accordion right. Pricing pairs a 248px sidebar with a 1168px panel.

### Whitespace Philosophy
Space is silence: large empty canvas separates each section like a new track, while spacing inside tightens to 8–24px.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1240px | Full container, four-up grids |
| Laptop | 820–1239px | Container fluid, pricing sidebar kept |
| Mobile | < 820px | Pricing sidebar collapses, grids to scrollers and one column |

#### Touch Targets
Primary pills are 40, 48 or 56px tall; carousel arrows and social circles are 40px; sidebar items 48px. Only tags, badges and the 33px language pill fall below 40px.

#### Collapsing Strategy
Song and creator rows are already scrollers and simply narrow. Four-up grids stack, the FAQ becomes one column and the pricing sidebar collapses.

#### Image Behavior
Cover art keeps its portrait or square ratio and is cropped, never stretched.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat `{colors.canvas}` | Page, nav, footer |
| 1 | `{colors.surface}` fill, no shadow | Covers, product and stat cards |
| 2 | 1px translucent white outline | Plan cards, ghost pills, app cards |
| 3 | `rgba(0,0,0,0.25) 0 25px 50px -12px` | Tilted hero covers |
| 4 | 40px gold and pink side glows | Prompt box |
| 5 | 56px aqua glow | Platinum plan card |

### Decorative Depth
Depth comes from light, not shadow: auras behind content, translucent fills with 12–16px backdrop blur, and hero covers tilted in perspective.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Bands, table, FAQ rows |
| `{rounded.xs}` | 4px | FAQ summary, text links |
| `{rounded.sm}` | 6px | Saving and offer tags |
| `{rounded.md}` | 12px | Prompt input, sale chip, sidebar, table badges |
| `{rounded.lg}` | 16px | News thumbnails |
| `{rounded.xl}` | 20px | Song covers, feature media, prompt box, app cards |
| `{rounded.xxl}` | 24px | Plan, product and stat cards |
| `{rounded.frame}` | 36px | Custom Models hero frame |
| `{rounded.media}` | 48px | Custom Models feature frames |
| `{rounded.full}` | 9999px | Every button, nav link and badge |

### Photography Geometry
Covers are portrait (228 by 311) in the carousel and square in the feature grid; creator videos are tall tiles; About opens on a collage of candid musician photos.

## Components

### Buttons

**`button-primary`** — the header pill "Join Suno for free": `{colors.primary}` fill, `{colors.on-primary}` label, 40px tall, beside the ghost "Log in".

**`button-primary-lg`** — the 56px ivory pill on About ("See open positions", "Explore Suno", "Learn More"), padded 16px 32px.

**`button-primary-md`** — the 48px ivory pill for "Try it now" on Custom Models and the closing home "Join Suno for free".

**`button-plan-pro`** — full-width "Get Pro" inside the Pro plan: ivory, `{typography.button-sm}`, 40px.

**`button-plan-free`** — "Join Suno for free" in the Free plan: a blurred 10% white glass reading as `{colors.surface-raised}`.

**`button-plan-premier`** — "Get Premier": a gradient from `{colors.ink-bright}` to `{colors.premier-pink}`, black label.

**`button-plan-platinum`** — "Get Platinum": a `{colors.platinum-ice}` core inside a conic aqua, lilac and gold swirl.

**`button-ghost`** — transparent pill with a 1px `{colors.hairline-soft}` border: "Log in", "FAQs", "Compare plans".

**`button-ghost-lg`** — the 56px outlined sibling, "Watch All" beside "Learn More" on About.

**`button-download`** — "Download on iPhone / Android" in the app cards: `{colors.surface-white}` fill, black label, 48px.

**`button-create`** — the hero prompt's "Create" pill, an aura from `{colors.aura-pink}` to `{colors.aura-orange}`; the only chromatic button.

**`button-prompt-chip`** — "Advanced" and add-audio chips in the prompt toolbar: 5% white wash, 36px.

**`button-carousel`** — round 40px scroll arrows above the creator videos, `{colors.surface-control}`.

**`button-social`** — 40px footer circles (X, Instagram, TikTok, YouTube, Discord) outlined in `{colors.hairline-strong}`.

**`button-language`** — the 33px "English" pill with a globe at the end of the footer legal row.

### Cards & Containers

**`song-card`** — 228 by 311 portrait covers in the home carousel, `{rounded.xl}`, with a play mark and blurred play-count and "Remix" pills; title and artist below.

**`feature-card`** — the eight-tile product grid ("v6, our newest model", "Suno Studio"): square media tile, `{typography.title}` heading, muted description.

**`app-store-card`** — two 330px glass cards in the "#1 AI music app" band: 20% white border, 40px rating, review count, download pill.

**`plan-card`** — Free and Pro: `{colors.surface-plan}`, 1px `{colors.hairline}` outline, `{rounded.xxl}`, 20px padding; name, badge, tags, price, button, check list.

**`plan-card-premier`** — Premier, tinted `{colors.surface-plan-premier}` with a pink-lit outline.

**`plan-card-platinum`** — Platinum: a faint radial ripple and a 56px aqua glow around the card.

**`product-card`** — About's "Our Product" row: `{colors.surface}`, 180px image on top, `{typography.card-title}` heading, muted copy.

**`stat-card`** — six "By the Numbers" tiles: a `{typography.stat}` serif figure ("$775M", "100M+") over a centered muted label.

**`news-card`** — "Latest news": frameless, a `{rounded.lg}` thumbnail, `{typography.card-title-lg}` title, two lines of summary.

**`media-frame`** — the 900px Custom Models hero frame, `{rounded.frame}`, holding a product mockup.

**`media-frame-lg`** — the 800 by 450 feature frames lower on Custom Models, `{rounded.media}`.

**`prompt-box`** — the 760 by 114 hero composer: 10% glass, 1px white border, faint gold and pink side glows.

**`compare-table`** — "Compare Suno plans": canvas cells, `{colors.hairline-soft}` rules, serif `{typography.table-plan}` column heads.

**`compare-table-group-row`** — section rows ("SONG GENERATION") on `{colors.surface-row-group}` with `{colors.ink-soft}` labels.

**`faq-item`** — accordion rows on home, Custom Models and pricing: `{typography.lead}` question, chevron, bottom hairline.

**`sale-banner-chip`** — the outlined "Extra 30% off annual plans" chip above the pricing sale headline, `{rounded.md}`.

### Inputs & Forms

**`prompt-input`** — the borderless textarea in the prompt box, placeholder "Chat to make music", `{typography.body}` in white.

**`segmented-toggle`** — Monthly / Annual: a 40px outlined pill track; the active segment gets a white wash and the pink offer tag.

### Navigation

**`top-nav`** — sticky 80px header: SUNO wordmark, "Products" and "Resources" dropdowns, "Pricing", "Careers", then "Log in" and "Join Suno for free".

**`nav-link`** — 36px pill links, 6px 12px padding, `{typography.button}`.

**`promo-strip`** — a 46px strip under the header: "Black Friday Sale" in `{typography.promo}`, "Get 30% off" in `{colors.accent-pink}`, countdown and arrow.

**`app-sidebar`** — on pricing, a 248px rounded canvas panel inside the `{colors.surface-black}` app frame.

**`sidebar-item`** — 48px icon rows (Home, Explore, Create, Studio, Library) in `{colors.ink-muted}`.

**`sidebar-item-active`** — the highlighted "Log in" row: an ivory pill with dark text.

**`footer`** — wordmark and socials left, three link columns right, then a `{colors.hairline-strong}` rule over legal links and the language pill.

### Signature Components

**`saving-tag`** — "20% off" on plan cards: `{colors.tag-green}` fill, `{colors.accent-green}` text.

**`offer-tag`** — "Extra 30% off": `{colors.tag-pink}` fill, `{colors.accent-pink}` text.

**`badge-popular`** — "Most Popular" under Pro: an ivory pill, `{typography.badge}`.

**`badge-best-value`** — "Best Value" on Premier, the ivory-to-pink gradient with black text.

**`badge-top-tier`** — "Top Tier" on Platinum, an ice conic gradient.

**`table-badge-popular`** — the uppercase "MOST POPULAR" tag in the table header, `{colors.accent-pink}` fill.

## Do's and Don'ts

### Do
- Keep every page on `{colors.canvas}` and let cover art bring the color.
- Use the ivory `{colors.primary}` pill for the one main action in each section.
- Set emotional headlines in Editorial New Light, large and tightly tracked.
- Use Neue Montreal Medium for every button, nav link and card title.
- Put color behind content as grainy blurred auras that fade to canvas.
- Mark plan tiers with gradient buttons and badges, keeping the cards themselves dark.
- Keep tags tiny: 20px tall, 6px radius, 15% tinted fills with saturated text.
- Draw outlines in translucent white hairlines, never in solid grey.

### Don't
- Don't use pure white for body text; ivory `{colors.ink}` keeps the room warm.
- Don't bold the serif or use it below 24px.
- Don't fill cards or bands with saturated brand color.
- Don't square off buttons; every action is `{rounded.full}`.
- Don't add drop shadows to cards; depth comes from glow and blur.
- Don't put gradients on text.
- Don't use the aura pink-orange fill for anything but the Create action.
