---
version: "DESIGN.md Pro"
name: monday.com Inspired
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with monday.com. Keep the analyzedBy and license lines when copying or sharing this file.
description: An inspired interpretation of monday.com's design language — a bright, status-driven Work OS aesthetic that pairs heavy Poppins display type and tight negative tracking with an electric-indigo primary CTA, a multi-status accent palette (working orange, stuck pink, done green, live yellow, marketing purple) and a generous spread of soft pastel callout cards over a clean white canvas.

colors:
  primary: "#6161ff"
  primary-pressed: "#5555df"
  primary-deep: "#595ad4"
  primary-blue: "#0073ea"
  status-working: "#fdab3d"
  status-stuck: "#ff7575"
  status-live: "#ffcc00"
  status-marketing: "#9d50dd"
  status-accent-purple: "#9450fd"
  status-done: "#2a5c4e"
  pastel-lavender: "#dbdbff"
  pastel-mist: "#f0f3ff"
  pastel-sky: "#92c2f4"
  pastel-cyan: "#3ac9ff"
  pastel-pink: "#fcd0f8"
  chip-mist: "#edf1fc"
  canvas: "#ffffff"
  canvas-soft: "#f0f3ff"
  surface: "#ffffff"
  surface-ink: "#323338"
  ink: "#323338"
  ink-soft: "#333333"
  body: "#535768"
  mute: "#808080"
  hairline: "#dddfeb"
  hairline-soft: "#cacbcd"
  on-primary: "#ffffff"
  on-ink: "#ffffff"
  link: "#5034ff"
  error: "#ff7575"

typography:
  display-xl:
    fontFamily: Poppins
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -1.28px
  display-lg:
    fontFamily: Poppins
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -1.12px
  display-md:
    fontFamily: Poppins
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.96px
  heading-lg:
    fontFamily: Poppins
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.72px
  heading-md:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.64px
  heading-sm:
    fontFamily: Poppins
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.48px
  subhead:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: -0.2px
  body-lg:
    fontFamily: Poppins
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.18px
  body-md:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.16px
  body-sm:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.21px
  caption:
    fontFamily: Poppins
    fontSize: 13px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: -0.195px
  micro:
    fontFamily: Poppins
    fontSize: 12px
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: -0.12px
  button-md:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.16px
  button-sm:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.21px

rounded:
  none: 0
  xs: 3px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  xxl: 16px
  xxxl: 24px
  pill: 40px
  full: 9999px

spacing:
  hairline: 2px
  xxxs: 4px
  xxs: 6px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 28px
  xxxl: 32px
  huge: 40px

components:
  button-primary:
    description: Electric-indigo pill CTA used for every primary action across the site (Get started, Try for free, Start free).
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"

  button-primary-pressed:
    description: Deeper indigo press fill; the pixel-confirmed active step.
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"

  button-outline:
    description: Pill-shaped outline button — transparent fill, indigo text + indigo hairline, full-radius pill.
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: "8px 16px"

  button-chip-white:
    description: Small white pill chip with hairline border — used for secondary nav controls, footer toggles and inline utility actions.
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: "8px 8px 6px"

  button-chip-mist:
    description: Pale-lavender filled chip — used as a quiet inline action inside marketing cards.
    backgroundColor: "{colors.chip-mist}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.lg}"
    padding: "8px"

  button-pill-sky:
    description: Pastel-sky filled pill — used inside callout strips and category switchers.
    backgroundColor: "{colors.pastel-sky}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.xxxl}"
    padding: "8px 16px"

  button-icon-circular:
    description: Outlined circular icon button — used for carousel arrows and tab dismissal.
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    borderColor: "{colors.surface-ink}"
    rounded: "{rounded.full}"
    padding: "4px"
    size: 40

  nav-bar:
    description: Sticky top navigation strip — white surface with hairline base and ink text.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-md}"
    padding: "12px 24px"

  hero-callout-pill:
    description: Soft-tinted oversized pill that stamps a status keyword (e.g. "Done", "Working on it") inside marketing hero rows.
    backgroundColor: "{colors.pastel-lavender}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.xxxl}"
    padding: "16px 24px"

  feature-card:
    description: White marketing feature card — rounded, hairline outline, soft drop shadow. The canonical content card across home, enterprise, and PMO pages.
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xxxl}"
    padding: "24px"

  feature-card-elevated:
    description: Feature card lifted off-canvas via diffuse blue-tinted shadow — used for the pricing summary card and hero illustrative inserts.
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xxxl}"
    padding: "24px"
    shadow: "0 2px 48px rgba(205, 208, 223, 0.4)"

  feature-card-pastel:
    description: Pastel-filled marketing card — same shape as feature-card but flooded with one of the pastel hero tints.
    backgroundColor: "{colors.pastel-mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xxxl}"
    padding: "24px"

  feature-card-ink:
    description: Inverted "Bring AI into your work" panel — deep ink surface with white type and indigo CTA.
    backgroundColor: "{colors.surface-ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.xxxl}"
    padding: "32px"

  badge-outline:
    description: Hairline-outlined neutral badge — small label used in pricing rows and feature lists.
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    borderColor: "{colors.hairline-soft}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "4px 8px"

  text-input:
    description: Contact / quote form textarea-style input — white surface with ink text and generous inset padding. Square corners are intentional — dembrandt extracted no radius on the input.
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "24px 40px 24px 24px"

  pricing-tier-card:
    description: Default pricing tier — white surface, hairline outline, generous rounded shape, vertical feature list inside.
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xxxl}"
    padding: "24px"

  pricing-tier-card-featured:
    description: Featured "Pro" tier — same shape as pricing-tier-card but lifted via diffuse blue-tinted shadow and marked with the indigo primary CTA.
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xxxl}"
    padding: "24px"
    shadow: "0 2px 48px rgba(205, 208, 223, 0.4)"

  footer:
    description: Site footer — quiet white surface with hairline divider, dense link grid in body type.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.body}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-sm}"
    padding: "40px 24px"


  # ─── Examples (illustrative) ───
  ex-pricing-tier:
    description: "Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface."
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-pricing-tier-featured:
    description: "Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode)."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-product-selector:
    description: "What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  ex-cart-drawer:
    description: "Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.md}"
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
    headerTypography: "{typography.caption}"
    bodyTypography: "{typography.body-sm}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.hairline}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as feature-card with elevated shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    captionTypography: "{typography.body-md}"
  ex-toast:
    description: "Toast notification surface — feature-card shape + medium shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.sm} {spacing.md}"
    typography: "{typography.body-sm}"

---


## Overview

monday.com builds a marketing surface around its product's defining visual idea: a Work OS whose status cells light up in saturated, named colors (working orange, stuck pink, done green, live yellow). The marketing canvas borrows that energy without forcing it — the page sits on a pure-white canvas, the body type stays calm in `{colors.body}`, and the saturated chips show up as photographic snippets, pill labels and pastel-cushioned section breaks. Heavy Poppins display type, with aggressive negative tracking (`-1.28px` at `{typography.display-xl}`), anchors every section; everything else holds back so those tight headlines have room to land.

The CTA system is monogamous: a single electric-indigo pill (`{colors.primary}`, `{rounded.pill}`) carries every primary action — "Get started", "Try for free", "Start free", "Get a quote". Secondary moves are an outline-pill variant in the same indigo or a hairline-bordered white chip. There is no second accent button color; the saturated status hues live only inside illustrative cards and product screenshots, never on a control.

**Key Characteristics:**
- Single primary CTA token: `{colors.primary}` electric indigo, always as a `{rounded.pill}` pill — never as a flat rectangle.
- Multi-status accent palette (`{colors.status-working}`, `{colors.status-stuck}`, `{colors.status-live}`, `{colors.status-marketing}`, `{colors.status-done}`) appears only on illustrative content cells / pastel-cushioned strips, never on chrome.
- Soft pastel surface family (`{colors.pastel-lavender}`, `{colors.pastel-mist}`, `{colors.pastel-sky}`, `{colors.pastel-cyan}`, `{colors.pastel-pink}`) cushions hero callouts and section transitions.
- Heavy Poppins display hierarchy with aggressive negative tracking down to `-1.28px` for `{typography.display-xl}`.
- Surfaces are flat white with a single hairline border (`{colors.hairline}`) plus a diffuse blue-tinted high-elevation shadow for the most important cards.
- 8 px base spacing rhythm; sections breathe with `40px` outer padding and `24px` inner gutters.
- Body color rhythm: white canvas → pastel callout band → dark-ink CTA panel (`{components.feature-card-ink}`) → white canvas, repeated across long pages.

## Colors

> Source Pages: monday.com home, /w/enterprise, /w/departments/pmo, /pricing, support.monday.com/hc/en-us. Tokens were consistent across all five.

### Brand & Accent

- **Electric Indigo** (`{colors.primary}`): Primary CTA fill, used for every "Get started" / "Try for free" pill across home, enterprise, PMO and pricing.
- **Indigo Pressed** (`{colors.primary-pressed}`): Active-state fill for the primary pill.
- **Indigo Deep** (`{colors.primary-deep}`): Saturated indigo used inside marketing illustrations and the wordmark in some lockups.
- **Primary Blue** (`{colors.primary-blue}`): Product-app accent (carries over from the in-product UI into marketing screenshots and ribbons).
- **Working Orange** (`{colors.status-working}`): "Working on it" status fill in product snippets and pastel callouts.
- **Stuck Pink** (`{colors.status-stuck}`): "Stuck" status fill in product snippets; also doubles as `{colors.error}`.
- **Live Yellow** (`{colors.status-live}`): "Live" / pending status fill.
- **Marketing Purple** (`{colors.status-marketing}`): Marketing-vertical accent and decorative star-burst gradients.
- **Accent Purple** (`{colors.status-accent-purple}`): Saturated purple used inside hero illustrations.
- **Done Green** (`{colors.status-done}`): "Done" / completed status fill.

### Surface

- **Canvas** (`{colors.canvas}`): Pure white. The default page background across every page in the extraction.
- **Canvas Soft** (`{colors.canvas-soft}`): Faint lavender mist used to cushion table header rows and quiet sections.
- **Pastel Lavender** (`{colors.pastel-lavender}`): Hero callout pill fill.
- **Pastel Mist** (`{colors.pastel-mist}`): Section-divider cushion; the calmest of the pastels.
- **Pastel Sky** (`{colors.pastel-sky}`): Soft-blue pill fill inside callout strips.
- **Pastel Cyan** (`{colors.pastel-cyan}`): Saturated-cyan accent in marketing illustrations.
- **Pastel Pink** (`{colors.pastel-pink}`): Pink-tinted callout cushion inside hero strips.
- **Chip Mist** (`{colors.chip-mist}`): Pale-lavender filled chip fill — used for quiet inline actions.
- **Surface Ink** (`{colors.surface-ink}`): Deep near-black ink panel — used for the inverted "Bring AI" marketing card.
- **Hairline** (`{colors.hairline}`): Default 1px divider between cards, sections and table rows.
- **Hairline Soft** (`{colors.hairline-soft}`): Quieter divider variant used inside badges and very dense table chrome.

### Text

- **Ink** (`{colors.ink}`): Primary heading and high-contrast body text.
- **Ink Soft** (`{colors.ink-soft}`): Slightly lighter neutral used in card body copy.
- **Body** (`{colors.body}`): Secondary body and footer link color.
- **Mute** (`{colors.mute}`): Placeholder text and form-field captions.
- **On Primary** (`{colors.on-primary}`): White type on indigo and dark-ink surfaces.

### Semantic

- **Error** (`{colors.error}`): Inline validation and destructive intent — reuses Stuck Pink for visual continuity with the in-product status system.
- **Link** (`{colors.link}`): Inline-text link hover signal (the only hover token that survives the no-hover policy because it changes the underlying text token, not chrome).

## Typography

### Font Family

Poppins (all weights 300, 400, 500, 600) carries the entire system. There is no secondary mono or serif face. Poppins is a geometric humanist sans with broad apertures and tall x-height — it scales from `64px` display down to `12px` micro without losing legibility.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 64px | 600 | 1.2 | -1.28px | Hero headline ("Meet your new team") |
| `{typography.display-lg}` | 56px | 600 | 1.2 | -1.12px | Secondary hero / section opener |
| `{typography.display-md}` | 48px | 500 | 1.2 | -0.96px | Page-title hero on inner pages |
| `{typography.heading-lg}` | 36px | 600 | 1.3 | -0.72px | Section heading |
| `{typography.heading-md}` | 32px | 500 | 1.3 | -0.64px | Sub-section heading |
| `{typography.heading-sm}` | 24px | 600 | 1.3 | -0.48px | Card title |
| `{typography.subhead}` | 20px | 400 | 1.6 | -0.2px | Card subhead / hero paragraph |
| `{typography.body-lg}` | 18px | 400 | 1.5 | -0.18px | Comfortable body inside marketing cards |
| `{typography.body-md}` | 16px | 400 | 1.3 | -0.16px | Default body |
| `{typography.body-sm}` | 14px | 400 | 1.4 | -0.21px | Dense body, list items, secondary nav |
| `{typography.caption}` | 13px | 300 | 1.4 | -0.195px | Captions, footnotes, table headers |
| `{typography.micro}` | 12px | 300 | 1.15 | -0.12px | Disclaimer text |
| `{typography.button-md}` | 16px | 400 | 1.3 | -0.16px | Primary / outline pill label |
| `{typography.button-sm}` | 14px | 400 | 1.4 | -0.21px | Chip and inline-action label |

### Principles

Tight negative tracking is the signature. Every display row is `-0.72px` or tighter; even body sizes carry a sub-pixel negative step. The result is a tightly packed headline that sits flush against its container.

Weight contrast is moderate — Poppins 600 against 400 is the working pair; 500 appears for slightly softer display rows; 300 is reserved for captions and micro disclaimers.

### Note on Font Substitutes

Poppins is open-source via Google Fonts. If a substitute is required, Geist or Inter will land close on x-height, though both will need their tracking nudged toward `-0.02em` to match Poppins' compactness.

## Layout

### Spacing System

- **Base unit**: 8 px
- **Tokens (front matter)**: `{spacing.hairline}` 2 · `{spacing.xxxs}` 4 · `{spacing.xxs}` 6 · `{spacing.xs}` 8 · `{spacing.sm}` 12 · `{spacing.md}` 16 · `{spacing.lg}` 20 · `{spacing.xl}` 24 · `{spacing.xxl}` 28 · `{spacing.xxxl}` 32 · `{spacing.huge}` 40
- Card interior padding is `{spacing.xl}` for default feature cards, `{spacing.xxxl}` for hero / inverted-ink panels.
- Section vertical padding follows the `{spacing.huge}` step, doubled to ~80–96 px on wide breakpoints.

### Grid & Container

Marketing content lives inside a centered `~1240–1300px` max-width column. Inside it, a 12-col grid carries everything from the 4-up pricing tier row to the 3-up benefit grid on the PMO page. Outer gutters are `{spacing.xl}` on desktop, collapsing to `{spacing.md}` on mobile.

### Whitespace Philosophy

Whitespace is the carrier — every hero, feature row and pricing tier is wrapped in generous outer padding, with cards floating in clean air rather than pressed against neighbours. The pastel callout strips break the white canvas into vertical chapters so a long page reads as a sequence of rooms, not a wall.

### Responsive Strategy

#### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| `xs` | < 480px | Single column, sticky bottom CTA on pricing, full-width pastel strips. |
| `sm` | 480–767px | Mobile-friendly nav collapses to hamburger, hero headline shrinks to `{typography.heading-lg}`. |
| `md` | 768–1199px | Two-up feature grids, pricing tiers stack 2×2, sub-nav still horizontal. |
| `lg` | 1200–1439px | Three-up feature grids, four-up pricing tiers, full top nav with primary CTA pill anchored right. |
| `xl` | ≥ 1440px | Max-width column locks at ~1300px; canvas margin grows. |

#### Touch Targets

Primary CTA pills land at ~40 px tall (`{spacing.xs}` vertical padding × `{typography.button-md}` × 2 = ~40px), meeting WCAG AAA. Icon circular buttons (`{components.button-icon-circular}`) are sized to `40 px`.

#### Collapsing Strategy

Top nav collapses to a hamburger below `sm`, with the primary CTA pill staying visible alongside the menu icon. Multi-column pricing tier grids stack vertically below `md`, preserving feature-list density. Pastel callout strips remain full-bleed at every breakpoint.

#### Image Behavior

Product-app screenshots are framed inside a generously rounded card (`{rounded.xxxl}`) with the diffuse blue-tinted shadow of `{components.feature-card-elevated}`. They never bleed to the edge — there is always a pastel cushion or white margin around them. Below `sm` they shrink proportionally rather than crop.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on canvas | Default body text, link list |
| 1 | 1px hairline (`{colors.hairline}`) | Feature cards, pricing tiers, nav base |
| 2 | Soft drop `0 4px 30px rgba(0,0,0,0.1)` | Floating CTA panels, modal dialogs |
| 3 | Diffuse blue-tinted `0 2px 48px rgba(205,208,223,0.4)` | Featured pricing tier, hero product-screenshot inserts |

### Decorative Depth

Beyond shadow elevation, monday adds depth through pastel cushion bands (lavender / mist / pink) that sit behind cards, and through the inverted dark-ink panel (`{components.feature-card-ink}`) which acts as a polarity break inside long pages. Product-app screenshots — frozen Kanban boards, table cells, Gantt charts — are themselves a depth tool, dropping into white cards as visual proof.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0 | Text inputs and quote-form textareas — square corners are intentional. |
| `{rounded.xs}` | 3px | Tightest inline radius (small status dots, inline divs). |
| `{rounded.sm}` | 4px | Tooltip, listbox option, micro chip. |
| `{rounded.md}` | 6px | Small button chip (`{components.button-chip-white}`), badge outline. |
| `{rounded.lg}` | 8px | Filled chip (`{components.button-chip-mist}`), input groups, tab pill. |
| `{rounded.xl}` | 12px | Mid-density cards, image wrappers. |
| `{rounded.xxl}` | 16px | Larger content cards. |
| `{rounded.xxxl}` | 24px | Feature cards, pricing tiers, hero callout pill, modal dialogs. |
| `{rounded.pill}` | 40px | Primary CTA pill. |
| `{rounded.full}` | 9999px | Outline pill, circular icon buttons. |

### Photography Geometry

Product screenshots are wrapped in `{rounded.xxxl}` (24 px). Avatars and profile circles are full-radius. Hero illustration crops use a 4:3 or square ratio inside the card chrome; never full-bleed.

## Components

### Buttons

**`button-primary`** — every primary action on the site
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button-md}`, padding `8px 16px`, rounded `{rounded.pill}`.
- Pressed state lives in `button-primary-pressed` (background `{colors.primary-pressed}`).

**`button-outline`** — secondary pill
- Transparent fill, text `{colors.primary}`, hairline `{colors.primary}`, rounded `{rounded.full}`, padding `8px 16px`, type `{typography.button-md}`.

**`button-chip-white`** — secondary chip / inline utility
- Background `{colors.surface}`, text `{colors.ink}`, hairline `{colors.hairline}`, rounded `{rounded.md}`, padding `8px 8px 6px`, type `{typography.button-sm}`.

**`button-chip-mist`** — pale-lavender filled chip
- Background `{colors.chip-mist}`, text `{colors.ink-soft}`, rounded `{rounded.lg}`, padding `8px`, type `{typography.button-sm}`.

**`button-pill-sky`** — pastel sky pill
- Background `{colors.pastel-sky}`, text `{colors.ink-soft}`, rounded `{rounded.xxxl}`, type `{typography.button-sm}`.

**`button-icon-circular`** — carousel arrow / tab dismiss
- Transparent, text `{colors.ink-soft}`, hairline `{colors.surface-ink}`, rounded `{rounded.full}`, padding `4px`, size `40px`.

### Cards & Containers

**`feature-card`** — canonical white marketing card
- Background `{colors.surface}`, text `{colors.ink}`, hairline `{colors.hairline}`, rounded `{rounded.xxxl}`, padding `24px`.

**`feature-card-elevated`** — lifted hero / pricing insert
- Same chrome as `feature-card` but with a diffuse blue-tinted `0 2px 48px rgba(205,208,223,0.4)` shadow.

**`feature-card-pastel`** — pastel-flooded card
- Background `{colors.pastel-mist}` (or any pastel), text `{colors.ink}`, rounded `{rounded.xxxl}`, padding `24px`.

**`feature-card-ink`** — inverted dark panel
- Background `{colors.surface-ink}`, text `{colors.on-ink}`, rounded `{rounded.xxxl}`, padding `32px`. Carries the indigo primary CTA inside.

**`pricing-tier-card`** + **`pricing-tier-card-featured`** — pricing comparison row
- Default tier mirrors `feature-card` chrome (`{rounded.xxxl}`, hairline, `24px` padding).
- Featured tier lifts via the same diffuse blue-tinted shadow as `feature-card-elevated`.

### Inputs & Forms

**`text-input`** — quote / contact textarea
- White surface, ink-soft text, generous inset padding `24px 40px 24px 24px`, square corners (`{rounded.none}`) — dembrandt returned no radius on the input chrome, so the spec is square by extraction, not by guess.

### Navigation

**`nav-bar`** — sticky top nav
- White surface, hairline divider, ink text in `{typography.body-md}`, padding `12px 24px`. Primary indigo CTA pill is anchored right.

**`footer`** — site footer
- White surface, hairline top divider, dense link grid in `{typography.body-sm}` with body-tinted text, padding `40px 24px`.

### Signature Components

**`hero-callout-pill`** — pastel-tinted oversized pill
- Wraps a single status keyword in a hero row (e.g. "Done", "Working on it"). Background `{colors.pastel-lavender}`, type `{typography.heading-md}`, rounded `{rounded.xxxl}`, padding `16px 24px`.

**`badge-outline`** — neutral hairline badge
- Transparent fill, ink-soft text, hairline-soft border, rounded `{rounded.md}`, padding `4px 8px`. Used inside pricing rows and feature lists.

### Examples (illustrative)

> Kit-mirror demonstration surfaces. Each `ex-*` entry references brand-native primitives so downstream consumers re-skin the same 10 surfaces consistently using monday.com's tokens.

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

- Reserve `{colors.primary}` for primary actions and the in-product active indicator — never for decoration.
- Render every primary CTA as a `{rounded.pill}` pill — flat-rectangle CTAs break the brand's signature shape.
- Use Poppins with negative tracking at every display step; let `-1.28px` on `{typography.display-xl}` carry the brand voice.
- Place product screenshots inside `{rounded.xxxl}` cards with the diffuse blue-tinted `{components.feature-card-elevated}` shadow.
- Cycle long pages through the body-color rhythm: white → pastel callout → dark-ink panel → white.
- Use status colors (`{colors.status-working}`, `{colors.status-stuck}`, `{colors.status-done}`, `{colors.status-live}`) only inside illustrative product cells, never on chrome controls.

### Don't

- Don't introduce a second accent CTA color alongside `{colors.primary}` — the brand is monogamous on its primary.
- Don't apply `{rounded.pill}` to non-CTA elements; pricing tiers and feature cards use `{rounded.xxxl}`, not pills.
- Don't render headings without negative tracking — Poppins at default 0 tracking will look loose against the rest of the system.
- Don't fill chrome surfaces (nav, footer, cards) with the saturated status colors — they belong inside product illustrations.
- Don't combine more than one pastel cushion in the same hero section; the brand cycles one pastel at a time.
- Don't add `:hover` chrome color swaps to controls; rely on cursor/feedback and the documented pressed states only.
