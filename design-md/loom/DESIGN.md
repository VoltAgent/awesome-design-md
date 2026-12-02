---
version: "DESIGN.md Pro"
name: Loom Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/loom"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Loom. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: An analysis of Loom's design language — a friendly, video-first SaaS system built on crisp white paper, a single confident cobalt blue, and oversized pillowy rounded surfaces. Charlie Display sets warm humanist headlines while Charlie Text carries calm body copy; pastel feature cards, full-bleed cobalt bands, and a charcoal enterprise block give the long marketing pages a soft, rhythmic cadence.

colors:
  primary: "#1868db"
  on-primary: "#ffffff"
  blue-soft: "#e9f2fe"
  blue-light: "#4d8ced"
  accent-purple: "#964ac0"
  accent-purple-soft: "#f8eefe"
  canvas: "#ffffff"
  canvas-soft: "#f0f1f2"
  surface: "#ffffff"
  surface-dark: "#1f1f21"
  surface-overlay: "#2b2c2f"
  ink: "#292a2e"
  muted: "#7d818a"
  faint: "#8c8f97"
  on-dark: "#ffffff"
  hairline: "#e4e2e7"

typography:
  display-xl:
    fontFamily: Charlie Display
    fontSize: 90px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: 0
    fontFeature: ss01, ss02, ss08
  display-lg:
    fontFamily: Charlie Display
    fontSize: 70px
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: 0
    fontFeature: ss01, ss02, ss08
  display-md:
    fontFamily: Charlie Display
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: 0
    fontFeature: ss01, ss02, ss08
  heading-lg:
    fontFamily: Charlie Display
    fontSize: 35px
    fontWeight: 700
    lineHeight: 1.27
    letterSpacing: 0
    fontFeature: ss01, ss02, ss08
  heading-md:
    fontFamily: Charlie Display
    fontSize: 27px
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: 0
    fontFeature: ss01, ss02, ss08
  title:
    fontFamily: Charlie Text
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.52
    fontFeature: ss08
  subtitle:
    fontFamily: Charlie Text
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: Charlie Text
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: ss08
  body-lg:
    fontFamily: Charlie Text
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-strong:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
  body-sm:
    fontFamily: Charlie Text
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  link:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    fontFeature: ss08
  button:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.16px
  button-sm:
    fontFamily: Charlie Text
    fontSize: 14.4px
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: 0.144px
  eyebrow:
    fontFamily: Charlie Text
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: 0
    fontFeature: ss01, ss02, ss08
  caption:
    fontFamily: Charlie Text
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.5

rounded:
  xs: 2px
  sm: 12px
  input: 14px
  md: 24px
  lg: 44px
  xl: 72px
  full: 9999px

spacing:
  hairline: 1px
  xxs: 6px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  section: 40px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "{spacing.md} {spacing.xl}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm} {spacing.xl}"
  button-primary-pressed:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm} {spacing.xl}"
  button-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm} {spacing.xl}"
  button-disabled:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.faint}"
    rounded: "{rounded.full}"
  text-link-arrow:
    textColor: "{colors.primary}"
    typography: "{typography.link}"
  eyebrow-label:
    textColor: "{colors.muted}"
    typography: "{typography.eyebrow}"
  hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-lg}"
    padding: "{spacing.section}"
  video-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  feature-pastel-card:
    backgroundColor: "{colors.accent-purple-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.section}"
  feature-band-blue:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.section}"
  nested-blue-card:
    backgroundColor: "{colors.blue-light}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  enterprise-band-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.lg}"
    padding: "{spacing.section}"
  badge-pill:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "{spacing.xxs} {spacing.sm}"
  pricing-tier-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xl}"
  pricing-table-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: "{spacing.sm} {spacing.md}"
  faq-accordion:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xl}"
  testimonial-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: "{spacing.section}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "{spacing.sm} {spacing.md}"
  logo-strip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.faint}"
    padding: "{spacing.xl} {spacing.section}"
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
    padding: "{spacing.section}"

  # ─── Examples (illustrative) — auto-derived; resolve any TO_FILL markers below ───
  ex-pricing-tier:
    description: "Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface."
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xl}"
  ex-pricing-tier-featured:
    description: "Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode)."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xl}"
  ex-product-selector:
    description: "What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  ex-cart-drawer:
    description: "Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
    item-divider: "{colors.hairline}"
  ex-app-shell-row:
    description: "Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm} {spacing.md}"
  ex-data-table-cell:
    description: "Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm."
    headerBackground: "{colors.canvas-soft}"
    headerTypography: "{typography.eyebrow}"
    bodyTypography: "{typography.body-sm}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.hairline}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as feature-card with elevated shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.md}"
    padding: "{spacing.section}"
    captionTypography: "{typography.body}"
  ex-toast:
    description: "Toast notification surface — feature-card shape + medium shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm} {spacing.md}"
    typography: "{typography.body-sm}"

---


## Overview

Loom looks the way its product feels: a quick, friendly video left on a colleague's desk. The marketing system is built on bright white paper, a single confident cobalt blue (`{colors.primary}` — #1868db), and surfaces rounded so generously they read as soft rather than sharp. There is no chrome-heavy enterprise austerity here; the long scrolling pages breathe through whitespace, then punctuate that calm with full-bleed bursts of saturated colour — a cobalt blue blog band, a charcoal enterprise block — before returning to white.

The defining gesture is the **oversized corner radius**. Pill buttons run fully round (`{rounded.full}`), media frames soften at `{rounded.lg}` (24px), and the signature pastel feature cards bow out at `{rounded.xl}` (72px) — large enough that a lavender card holding a product mockup reads more like a rounded tile than a rectangle. Two warm humanist typefaces carry the voice: **Charlie Display** for bold, friendly headlines and **Charlie Text** for relaxed, generously-leaded body copy, both with stylistic-set features (`ss01`, `ss02`, `ss08`) switched on.

Colour is used sparingly and with intent. Cobalt blue is the only true brand action colour — it owns every primary CTA, every inline arrow link, and the big editorial bands. A small supporting cast appears around the product story: a discovery purple (`{colors.accent-purple}`) for AI and connection moments, and tinted pastels (`{colors.blue-soft}`, `{colors.accent-purple-soft}`) that wash the illustrative feature cards. Everything else is near-black ink on white.

**Key Characteristics:**
- One decisive action colour: cobalt blue `{colors.primary}` owns every primary CTA, inline link, and editorial band — no competing accent.
- Pillowy geometry: fully-round pill buttons (`{rounded.full}`) over 72px pastel feature cards (`{rounded.xl}`) and 24px media frames (`{rounded.md}`).
- Warm humanist type pairing: `{typography.display-lg}` (Charlie Display) headlines over calm `{typography.body}` (Charlie Text) copy, stylistic sets on.
- White-paper base with rhythmic colour bursts — cobalt blue band → charcoal enterprise block — punctuating an otherwise airy, whitespace-driven scroll.
- Soft pastel illustration surfaces (`{colors.accent-purple-soft}`, `{colors.blue-soft}`) frame product mockups instead of hard-edged screenshots.
- Page rhythm: white hero → cobalt feature band → white pastel-card features → cobalt editorial band → charcoal enterprise block → white footer.

## Colors

> Source pages analyzed: home, screen recorder, enterprise, pricing. Cobalt blue and near-black ink recur on every page; purple intensifies on the screen-recorder story; the table-border grey appears on pricing.

### Brand & Accent
- **Cobalt Blue** (`{colors.primary}` — #1868db): The single brand action colour. Owns primary pill CTAs, inline arrow links, the full-bleed editorial band, and active-tab indicators. Reserve it for action — never decorative fill.
- **Sky Light** (`{colors.blue-light}` — #4d8ced): A lighter cobalt used for nested cards inside the blue editorial band and small product accents.
- **Blurple Wash** (`{colors.blue-soft}` — #e9f2fe): Pale blue tint behind badges, pills, and soft highlight surfaces.
- **Discovery Purple** (`{colors.accent-purple}` — #964ac0): Secondary accent tied to AI and connection moments — text inside the lavender feature card, the screen-recorder story sections.
- **Lavender Wash** (`{colors.accent-purple-soft}` — #f8eefe): Pale lavender surface for premium/upgrade and AI feature cards.

### Surface
- **Paper** (`{colors.canvas}` — #ffffff): The default page and card background. The system lives on white.
- **Mist** (`{colors.canvas-soft}` — #f0f1f2): Faint grey for alternating section bands, FAQ accordion surfaces, and disabled fills.
- **Charcoal** (`{colors.surface-dark}` — #1f1f21): Near-black surface for the enterprise block and dark pill buttons.
- **Slate Overlay** (`{colors.surface-overlay}` — #2b2c2f): One step up from charcoal for elevated chrome inside dark sections.
- **Hairline** (`{colors.hairline}` — #e4e2e7): 1px borders and dividers, most visible in the pricing comparison table grid.

### Text
- **Ink** (`{colors.ink}` — #292a2e): Near-black for headings and body copy on light surfaces. The dominant text colour.
- **Muted** (`{colors.muted}` — #7d818a): Secondary text, captions, footer links.
- **Faint** (`{colors.faint}` — #8c8f97): Disabled text, faded logo-strip marks.
- **On Dark** (`{colors.on-dark}` — #ffffff): Headings and body inside the cobalt band and charcoal enterprise block.

## Typography

### Font Family
Two proprietary humanist sans faces carry the entire system:
- **Charlie Display** — bold, friendly display face for all headlines (`{typography.display-xl}` through `{typography.heading-md}`). Warm geometric-humanist character; always rendered at weight 700 with stylistic sets `ss01`, `ss02`, `ss08` enabled.
- **Charlie Text** — calm, highly readable text face for everything else: subheads, lead paragraphs, body, buttons, captions, and links. Stylistic set `ss08` is enabled on lead and editorial copy.

**Note on font substitutes:** Charlie is not publicly licensable. For an open-source rebuild, pair a warm humanist display face with a calm humanist text face — **Plus Jakarta Sans** or **Mona Sans** for display, and **Inter** or **Plus Jakarta Sans** for text — and keep the generous line-heights (1.5 body, 1.65 lead) so the relaxed rhythm survives the substitution.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 90px | 700 | 1.0 | 0 | Pricing / enterprise hero headline |
| `{typography.display-lg}` | 70px | 700 | 1.03 | 0 | Home hero headline |
| `{typography.display-md}` | 48px | 700 | 1.14 | 0 | Major section headline |
| `{typography.heading-lg}` | 35px | 700 | 1.27 | 0 | Section heading |
| `{typography.heading-md}` | 27px | 700 | 1.33 | 0 | Sub-section / card heading |
| `{typography.title}` | 28px | 400 | 1.52 | — | Large testimonial / lead statement |
| `{typography.subtitle}` | 24px | 400 | 1.5 | — | Secondary subheading |
| `{typography.lead}` | 19px | 400 | 1.65 | — | Hero subtitle, lead paragraph |
| `{typography.body-lg}` | 18px | 400 | 1.5 | — | Emphasis body, FAQ questions |
| `{typography.body}` | 16px | 400 | 1.5 | — | Default body copy |
| `{typography.body-strong}` | 16px | 700 | 1.5 | — | Bold inline emphasis |
| `{typography.body-sm}` | 15px | 400 | 1.5 | — | Dense body, table cells |
| `{typography.link}` | 16px | 700 | 1.5 | — | Inline cobalt arrow links |
| `{typography.button}` | 16px | 600 | 1.5 | 0.16px | Pill button label |
| `{typography.button-sm}` | 14.4px | 600 | 1.0 | 0.144px | Compact button label |
| `{typography.eyebrow}` | 13px | 700 | 1.45 | 0 | Uppercase overline (e.g. "FROM OUR BLOG") |
| `{typography.caption}` | 13px | 600 | 1.5 | — | Badge text, fine print |

### Principles
- Headlines are short, declarative, and friendly — set tight (line-height 1.0–1.33) in Charlie Display 700 so they feel confident without shouting.
- Body copy is deliberately relaxed: 1.5–1.65 line-height gives the long feature pages an unhurried, readable rhythm.
- The uppercase `{typography.eyebrow}` overline is the only all-caps moment — used as a small section label above headlines.
- Stylistic sets (`ss01`, `ss02`, `ss08`) are on throughout, giving Charlie its rounded, humanist letterforms.

## Layout

### Spacing System
- **Base unit**: 8px.
- **Tokens**: `{spacing.hairline}` 1px · `{spacing.xxs}` 6px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 20px · `{spacing.xl}` 24px · `{spacing.xxl}` 32px · `{spacing.section}` 40px.
- Card interiors use `{spacing.xl}`–`{spacing.section}`; pill buttons pad `{spacing.sm}` vertical by `{spacing.xl}` horizontal; section labels sit `{spacing.md}` above their headline.

### Grid & Container
- Centered max-width content column (~1200px) on a full-bleed white canvas.
- Feature sections alternate a two-column split (text column + media/pastel-card column) with full-width centered statement blocks ("The easiest screen recorder you'll ever use").
- The cobalt editorial band and charcoal enterprise block are full-bleed colour fields with their own rounded inner container.

### Whitespace Philosophy
Whitespace is the primary grouping device. Sections are separated by large vertical gaps of white rather than rules or borders; the eye is paced by colour bands appearing at intervals. Inside the pastel cards, generous padding lets a single mockup float with air around it.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1280px | Full two-column feature splits; nav links inline with both pill CTAs |
| Laptop | 1024–1279px | Container narrows; spacing compresses; splits hold |
| Tablet | 768–1023px | Two-column splits begin stacking; pastel cards go full-width |
| Mobile | ≤ 767px | Single column; nav collapses to hamburger; CTAs stack full-width |

#### Touch Targets
Pill buttons (`{components.button-primary}`) hold a comfortable ≥44px tap height via `{spacing.sm}` vertical padding on `{typography.button}`. Nav links and accordion rows meet the same minimum on mobile.

#### Collapsing Strategy
The inline desktop nav (logo · links · "Get Loom for free" · "Contact Sales") collapses to logo + hamburger below 768px. Two-column feature rows stack to media-over-text. Pastel feature cards and the cobalt/charcoal bands span full width with reduced section padding. Pricing's wide comparison table becomes horizontally scrollable or accordion-grouped.

#### Image Behavior
Product mockups sit inside rounded media frames (`{rounded.lg}`) or pastel cards (`{rounded.xl}`); they scale fluidly within their container and keep their corner radius at every width. Hero video uses a `{rounded.lg}` frame with a centered cobalt play affordance.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | No shadow; separation by colour field + large radius | Pastel cards, colour bands, most sections |
| 1 — Resting pill | `0 4px 6.4px rgba(0,0,0,0.03)` | White secondary pill button, small floating chips |
| 2 — Floating card | `0 2px 6px rgba(0,0,0,0.04)`, `0 5px 18px rgba(0,0,0,0.06)`, `0 24px 83px rgba(0,0,0,0.1)` | Hero video card, elevated product mockups, modals/toasts |

Loom leans on **colour and radius** for depth far more than on shadow. The signature elevation is the deep, soft, three-layer card shadow used sparingly on the hero media card — everything else floats flat on its own coloured field.

### Decorative Depth
- Full-bleed cobalt and charcoal bands create depth by colour contrast against the white scroll.
- Pastel cards (`{colors.accent-purple-soft}`, `{colors.blue-soft}`) act as soft backdrops that push product mockups forward without a hard frame.
- A transparent 4.56px focus ring expands around interactive elements on keyboard focus.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 2px | Minimal-radius utility chrome (table corners, fine controls) |
| `{rounded.sm}` | 12px | Pricing cards, FAQ accordion rows, compact media |
| `{rounded.input}` | 14px | Form fields (text/number inputs) |
| `{rounded.md}` | 24px | Media frames, hero video, nested cards, colour-band inner containers |
| `{rounded.lg}` | 44px | Large media tiles and full-bleed band containers |
| `{rounded.xl}` | 72px | Signature oversized pastel feature cards |
| `{rounded.full}` | 9999px | Pill buttons, video controls, badges, avatar chips |

### Photography Geometry
Mockups and video frames are presented at soft-cornered rectangles (`{rounded.md}`–`{rounded.lg}`), never hard-edged. Avatars and recorder bubbles are fully round (`{rounded.full}`). Pastel illustration cards are the most extreme expression of the brand's softness at `{rounded.xl}`.

## Components

> No hover states documented. Component specs cover Default and Active/Pressed only; variants are separate `components:` entries.

### Buttons

**`button-primary`** — the cobalt pill CTA ("Get Loom for free", "Download now", "Learn more" on dark)
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button}`, fully round `{rounded.full}`, padding `{spacing.sm} {spacing.xl}`. The everyday action button across hero, feature sections, and the enterprise block.

**`button-primary-pressed`** — press state
- Same fill `{colors.primary}` and `{rounded.full}`; the press is expressed kinetically (a slight `scale` + downward nudge), not by a colour change.

**`button-secondary`** — the white pill ("Contact Sales", "Install Chrome Extension")
- Background `{colors.canvas}`, text `{colors.ink}`, type `{typography.button}`, fully round `{rounded.full}`, padding `{spacing.sm} {spacing.xl}`, with a soft resting shadow (Elevation 1). Used beside the primary CTA on light surfaces.

**`button-dark`** — the charcoal pill ("Explore our blog") used inside the cobalt editorial band
- Background `{colors.surface-dark}`, text `{colors.on-dark}`, type `{typography.button}`, fully round `{rounded.full}`, padding `{spacing.sm} {spacing.xl}`.

**`button-disabled`**
- Background `{colors.canvas-soft}`, text `{colors.faint}`, fully round `{rounded.full}`.

**`text-link-arrow`** — inline cobalt link with trailing arrow ("Record now →", "Start sharing →")
- Text `{colors.primary}`, type `{typography.link}` (16px / 700). The quiet, in-flow alternative to a pill CTA.

### Cards & Containers

**`hero`** — centered home hero
- White `{colors.canvas}` field, ink `{colors.ink}` headline at `{typography.display-lg}`, lead subtitle, a CTA row (`button-primary` + `button-secondary`), and a `video-card` below.

**`video-card`** — rounded media frame holding the hero video
- Surface `{colors.surface}`, `{rounded.lg}`, Elevation 2 shadow, centered cobalt play affordance.

**`feature-pastel-card`** — the signature oversized pastel tile
- Pale fill (`{colors.accent-purple-soft}` lavender or `{colors.blue-soft}`), ink text, `{rounded.xl}` (72px), padding `{spacing.section}`. Frames a single product mockup or chat bubble with generous air.

**`feature-band-blue`** — full-bleed cobalt editorial band
- Background `{colors.primary}`, text `{colors.on-primary}`, rounded inner container `{rounded.lg}`, padding `{spacing.section}`. Hosts an eyebrow + white headline + nested cards + a `button-dark`.

**`nested-blue-card`** — blue-on-blue card inside the editorial band
- Background `{colors.blue-light}`, text `{colors.on-primary}`, `{rounded.md}`, padding `{spacing.xl}`, with a white `text-link-arrow`.

**`enterprise-band-dark`** — charcoal "Loom for Enterprise" block
- Background `{colors.surface-dark}`, text `{colors.on-dark}`, rounded container `{rounded.lg}`, padding `{spacing.section}`, with a `button-primary` cobalt CTA for contrast.

**`pricing-tier-card`** — plan card in the pricing header grid
- White `{colors.canvas}`, ink text, light `{rounded.sm}` corners, padding `{spacing.xl}`, separated by `{colors.hairline}` dividers.

**`faq-accordion`** — collapsible FAQ row (pricing, screen recorder)
- Surface `{colors.canvas-soft}`, ink text, question at `{typography.body-lg}`, `{rounded.sm}`, padding `{spacing.xl}`.

**`testimonial-card`** — large quote block ("Hear from our users")
- White `{colors.canvas}`, quote set in `{typography.title}`, `{rounded.md}`, padding `{spacing.section}`, with a small round avatar.

### Inputs & Forms

**`text-input`** — number / text field (pricing seat selector)
- Background `{colors.canvas}`, text `{colors.ink}`, type `{typography.body}`, `{rounded.input}` (14px), padding `{spacing.sm} {spacing.md}`. Keyboard focus draws the transparent expanding focus ring.

### Navigation

**`nav-bar`** — top navigation
- White `{colors.canvas}` bar, ink `{colors.ink}` links at `{typography.body}`, padding `{spacing.md} {spacing.xl}`. Slots: Atlassian Loom logo · text links (Sign in) · `button-primary` ("Get Loom for free") · `button-secondary` ("Contact Sales"). Collapses to logo + hamburger on mobile.

**`footer`** — large light link footer
- White `{colors.canvas}`, muted `{colors.muted}` links at `{typography.body-sm}`, padding `{spacing.section}`, organized into multi-column link groups above a fine-print row.

### Signature Components

**`badge-pill`** — small rounded tag
- Background `{colors.blue-soft}`, text `{colors.primary}` at `{typography.caption}`, fully round `{rounded.full}`, padding `{spacing.xxs} {spacing.sm}`.

**`eyebrow-label`** — uppercase section overline
- Text `{colors.muted}` at `{typography.eyebrow}` (uppercase). Sits above section headlines and on the cobalt band ("FROM OUR BLOG").

**`pricing-table-cell`** — comparison-table cell
- White `{colors.canvas}`, ink text at `{typography.body-sm}`, padding `{spacing.sm} {spacing.md}`, gridded by `{colors.hairline}` borders; feature availability marked with cobalt checkmarks.

**`logo-strip`** — customer logo row
- White `{colors.canvas}`, marks rendered in faint `{colors.faint}` monochrome, padding `{spacing.xl} {spacing.section}`.

### Examples (illustrative)

> Auto-derived kit-mirror demonstration surfaces (`scripts/derive-examples-block.mjs`). Each `ex-*` entry references brand-native primitives so downstream consumers (`/preview-design`, `/generate-kit`) re-skin the same 10 surfaces consistently. `TO_FILL` markers indicate missing primitives — resolve in the LLM judgment pass.

**`ex-pricing-tier`** — Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface.
- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-pricing-tier-featured`** — Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode).
- Properties: `backgroundColor`, `textColor`, `rounded`, `padding`

**`ex-product-selector`** — What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery).
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-cart-drawer`** — Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart).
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
- Reserve `{colors.primary}` for action — primary CTAs, inline arrow links, active indicators, and the editorial band. It is the only true action colour.
- Lead with white space; let `{colors.canvas}` carry most of the page and introduce colour bands at intervals for rhythm.
- Use the full radius scale expressively — fully-round pills, `{rounded.md}` media, `{rounded.xl}` pastel cards — to keep the brand's pillowy softness.
- Keep headlines short and friendly in Charlie Display 700; let `{typography.lead}` and `{typography.body}` breathe at 1.5–1.65 line-height.
- Frame product mockups inside pastel cards (`{colors.accent-purple-soft}`, `{colors.blue-soft}`) rather than hard-edged screenshots.
- Pair a cobalt `button-primary` with a white `button-secondary` for the standard CTA duo.

### Don't
- Don't introduce a second action colour. Discovery purple (`{colors.accent-purple}`) is a storytelling accent, not a button.
- Don't square off the brand's signature surfaces — pills must be `{rounded.full}` and feature cards `{rounded.xl}`, never sharp rectangles.
- Don't over-shadow. Depth comes from colour fields and radius; reserve the deep three-layer shadow for the floating hero media card.
- Don't set body copy tight — the relaxed 1.5+ line-height is part of the calm voice.
- Don't tint the neutral text greys with the brand blue; ink and muted greys stay neutral against the cobalt accents.
- Don't crowd the colour bands; a cobalt or charcoal block needs generous internal padding (`{spacing.section}`) to read as a deliberate pause.
