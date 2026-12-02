---
version: "DESIGN.md Pro"
name: PayPal Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/paypal"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with PayPal. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: An analysis of PayPal's design language — a monochrome-first marketing system where black ink and white canvas carry colossal PayPal Pro headlines at weight 900, and color arrives as full-bleed surface moments. sky-blue hero and ticker bands, a royal-blue statement band with giant type, and black media bands framing product photography. Actions are bordered pills (3px black ring at 32px radius, or full 1000px capsules), cards run 16-40px soft corners around photography, and the one warm note is a small yellow "New" badge with navy text.

colors:
  primary: "#000000"          # Ink Black — filled CTAs, media bands, app band, footer
  on-primary: "#ffffff"       # White — labels on black fills
  canvas: "#ffffff"           # Canvas — page background
  canvas-soft: "#f0f2f9"      # Soft Cloud — alternating section bands, form bands
  sky: "#60cdff"              # Sky Blue — hero band, save/ticker bands, accent type on black
  royal: "#002991"            # Royal Blue — the giant-type statement band, business accents
  navy: "#001c64"             # Deep Navy — badge text, footer chrome accents
  badge-yellow: "#ffd140"     # Badge Yellow — the "New" chip fill
  ink: "#000000"              # Ink — headlines and body
  slate: "#545d68"            # Slate — secondary text
  gray: "#696969"             # Gray — muted copy
  border-gray: "#929496"      # Border Gray — input/select borders
  silver: "#cccccc"           # Silver — quiet hairlines, disabled tints

typography:
  display-mega:
    fontFamily: PayPal Pro
    fontSize: 149px
    fontWeight: 900
    lineHeight: 1.0
    letterSpacing: 0
  display-xl:
    fontFamily: PayPal Pro
    fontSize: 96px
    fontWeight: 900
    lineHeight: 1.0
    letterSpacing: 0
  heading-xl:
    fontFamily: PayPal Pro
    fontSize: 61px
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: 0
  heading-lg:
    fontFamily: PayPal Pro
    fontSize: 39px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: 0
  heading-md:
    fontFamily: PayPal Pro
    fontSize: 31px
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: 0
  body-xl:
    fontFamily: Plain
    fontSize: 25px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: Plain
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0
  body-md:
    fontFamily: Plain
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  body-strong:
    fontFamily: Plain
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0
  link-label:
    fontFamily: PayPal Pro
    fontSize: 16px
    fontWeight: 900
    lineHeight: 1.4
    letterSpacing: 0
  ui-md:
    fontFamily: PayPalOpen-Medium
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0
  ui-small:
    fontFamily: PayPalSansSmall-Regular
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0
  caption:
    fontFamily: Plain
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 12px
  lg: 16px
  xl: 25px
  xxl: 32px
  giant: 39.9936px
  pill: 1000px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-md}"
  button-nav-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-md}"
    rounded: "{rounded.xl}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.xxl}"
    padding: 12px 28.8px
  button-outlined:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.xxl}"
    padding: 12px 28.8px
  button-capsule:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: 15px 35px
  segmented-control:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-md}"
    rounded: "{rounded.full}"
  segmented-control-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui-md}"
    rounded: "{rounded.full}"
  badge-new:
    backgroundColor: "{colors.badge-yellow}"
    textColor: "{colors.navy}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  chip-industry:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-md}"
    rounded: "{rounded.xs}"
  hero-band-sky:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    typography: "{typography.display-xl}"
  statement-band-royal:
    backgroundColor: "{colors.royal}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-mega}"
  media-band-black:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-xl}"
  photo-card:
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.lg}"
  card-large:
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.giant}"
  solution-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    typography: "{typography.body-md}"
  comparison-table-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 28px 11px 10px
  textarea-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 0px 11px 10px
  select-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
  form-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  logo-marquee:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
  carousel-dots:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  app-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.sky}"
    typography: "{typography.display-xl}"
  footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui-md}"

  # ─── Examples (illustrative) — auto-derived; resolve any TO_FILL markers below ───
  ex-pricing-tier:
    description: "Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface."
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    borderColor: "{colors.silver}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-pricing-tier-featured:
    description: "Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode)."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-product-selector:
    description: "What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery)."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-cart-drawer:
    description: "Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart)."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
    item-divider: "{colors.silver}"
  ex-app-shell-row:
    description: "Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.xs} {spacing.md}"
  ex-data-table-cell:
    description: "Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm."
    headerBackground: "{colors.canvas-soft}"
    headerTypography: "{typography.caption}"
    bodyTypography: "{typography.body-md}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.silver}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as feature-card with elevated shadow."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    captionTypography: "{typography.body-md}"
  ex-toast:
    description: "Toast notification surface — feature-card shape + medium shadow."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md} {spacing.xl}"
    typography: "{typography.body-md}"

---


## Overview

PayPal's marketing surface is a typography-first poster system. The voice is **PayPal Pro at weight 900** — and only 900 — set enormous: headlines regularly clear 96px and stretch toward 364px on the homepage, kerned tight and stacked like signage. Around that voice, the system is radically monochrome: `{colors.ink}` on `{colors.canvas}`, with `Plain` at weight 500 doing all the explaining underneath.

Color never decorates — it arrives as a *place*. Whole sections flood to `{colors.sky}` (the hero and the save/ticker bands), to `{colors.royal}` (the giant-type statement band), or to `{colors.primary}` black (media bands holding phone mockups, the closing app band, the footer). Between these moments, `{colors.canvas-soft}` provides a barely-there cloud tint for alternating bands and form sections. Photography is treated as material: full-bleed product shots cropped into `{rounded.lg}`–`{rounded.giant}` cards, often with giant type laid straight across them.

Actions follow the poster logic: a black capsule or a white pill with an emphatic **3px black ring** at `{rounded.xxl}`, swelling to full `{rounded.pill}` capsules for the everyday "Learn more / Contact Sales / Sign Up" tier. The single warm note in the entire system is the tiny `{colors.badge-yellow}` "New" chip with `{colors.navy}` text.

**Key Characteristics:**
- One display voice: PayPal Pro 900 at poster scale (`{typography.display-mega}`, `{typography.display-xl}`) — no lighter display weights exist.
- Color as surface, not accent: full-bleed `{colors.sky}`, `{colors.royal}`, and `{colors.primary}` bands between white sections.
- Bordered-pill actions: 3px black ring at `{rounded.xxl}`, or full `{rounded.pill}` capsules; fills are black or white only.
- Photography-as-material: full-bleed product shots in `{rounded.lg}`/`{rounded.giant}` cards, frequently captioned in giant type.
- The lone warm accent: the `{colors.badge-yellow}` + `{colors.navy}` "New" badge at `{rounded.sm}`.
- Page rhythm: white → sky hero → white features → black media band → royal statement → sky save band → black app band → black footer.
- Forms are quiet engineering: floating-label inputs at `{rounded.xs}` with 1px `{colors.border-gray}` borders on `{colors.canvas-soft}` bands.

## Colors

### Brand & Accent
- **Ink Black** (`{colors.primary}` — #000000): the marketing system's true primary — filled CTAs, media bands, the app band, the footer.
- **Sky Blue** (`{colors.sky}` — #60cdff): the brand's brightest surface — homepage hero band, the save/ticker bands, and accent type on black grounds.
- **Royal Blue** (`{colors.royal}` — #002991): the deep statement band carrying giant white type; also the wordmark's dark blue. Business-page text accents.
- **Badge Yellow** (`{colors.badge-yellow}` — #ffd140): exclusively the small "New" chip fill.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page ground.
- **Soft Cloud** (`{colors.canvas-soft}` — #f0f2f9): alternating section bands, the form-section ground.
- **Deep Navy** (`{colors.navy}` — #001c64): badge text and deep chrome accents.

### Text
- **Ink** (`{colors.ink}` — #000000): headlines and primary body.
- **Slate** (`{colors.slate}` — #545d68): secondary text on business surfaces.
- **Gray** (`{colors.gray}` — #696969): muted supporting copy.
- **Border Gray** (`{colors.border-gray}` — #929496): input and select borders.
- **Silver** (`{colors.silver}` — #cccccc): quiet hairlines and disabled tints.

### Semantic
The marketing surface ships no semantic palette — validation styling stays inside product flows, not these pages.

## Typography

### Font Family
Four proprietary families with strict roles. **PayPal Pro** (weight 900 only) owns every headline and even small emphatic labels like the arrow-links. **Plain** (500/700) is the body voice. **PayPalOpen** (Medium/Regular) handles nav and UI microcopy; **PayPalSansSmall** (700) covers the smallest UI captions.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-mega}` | 149px | 900 | 1.0 | 0 | Poster headlines (scales fluidly up to ~364px on the homepage) |
| `{typography.display-xl}` | 96px | 900 | 1.0 | 0 | Hero and band headlines |
| `{typography.heading-xl}` | 61px | 900 | 1.05 | 0 | Section headlines |
| `{typography.heading-lg}` | 39px | 900 | 1.1 | 0 | Sub-section headlines |
| `{typography.heading-md}` | 31px | 900 | 1.15 | 0 | Card headlines, arrow-link headers |
| `{typography.body-xl}` | 25px | 500 | 1.4 | 0 | Ledes |
| `{typography.body-lg}` | 20px | 500 | 1.45 | 0 | Section body |
| `{typography.body-md}` | 16px | 500 | 1.5 | 0 | Default body |
| `{typography.body-strong}` | 16px | 700 | 1.5 | 0 | Button labels, emphasized rows |
| `{typography.link-label}` | 16px | 900 | 1.4 | 0 | "Developer resources →" arrow links |
| `{typography.ui-md}` | 14px | 500 | 1.45 | 0 | Nav links, small UI |
| `{typography.ui-small}` | 12px | 700 | 1.4 | 0 | Smallest UI captions |
| `{typography.caption}` | 12px | 500 | 1.4 | 0 | Badge text, fine print |

### Principles
- The display voice has exactly one weight: 900. Hierarchy is pure size — from 31px card heads to 364px posters.
- Tracking stays 0; the heavy cut supplies all the density.
- Body never competes: Plain 500 sits far below the display register, with 700 reserved for buttons and emphasis.
- Even micro-labels can shout: arrow-links borrow the 900 display cut at 16px.

### Note on Font Substitutes
All four families are proprietary. **Archivo Black** (or Inter at 900) approximates PayPal Pro's heavy poster cut; **Inter** 500/700 stands in for Plain and the Open/SansSmall UI tiers.

## Layout

### Spacing System
- **Base unit**: 8px with a 4px half-step.
- **Tokens**: `{spacing.xxs}` 4 · `{spacing.xs}` 8 · `{spacing.sm}` 12 · `{spacing.md}` 16 · `{spacing.lg}` 20 · `{spacing.xl}` 24
- Buttons pad 12×28.8 (pill tier 15×35); badges 4×8; inputs use tall floating-label padding (28/11/10). Sections breathe at multi-step verticals far above the token scale.

### Grid & Container
A centered ~1140px column inside full-bleed color bands. Features run 2-3-up card grids; comparison content goes full-width tabular; the business form pairs copy (left) with a white form card (right) on a `{colors.canvas-soft}` band.

### Whitespace Philosophy
Whitespace belongs to the type. Poster headlines get entire viewports; bands hard-cut against each other with no transitional gradients — the page reads as stacked billboards.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Mobile | <752px | Nav collapses; poster type steps down aggressively; card grids stack; bands keep full-bleed color |
| Tablet | 752–1024px | 3-up grids drop to 2-up; display sizes step down a register |
| Laptop | 1024–1152px | Tightened gutters, full grids |
| Desktop | ≥1152px | Full poster scale; container caps ~1140px |

#### Touch Targets
All pill CTAs clear 44px+ heights (12px vertical padding on 3px-ring pills; 15px on capsules); nav pills at `{rounded.xl}` keep generous hit areas.

#### Collapsing Strategy
Bands never lose their color at any width — only the type scale and column counts collapse. The comparison table scrolls horizontally on narrow viewports; the form card stacks under its copy.

#### Image Behavior
Photography is art-directed per band: full-bleed crops inside `{rounded.lg}`/`{rounded.giant}` masks, phone mockups centered on black bands, logo marquees as single scrolling rows.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on band color | Almost everything — the system is poster-flat |
| 1 | 1px `{colors.border-gray}` / `{colors.silver}` lines | Inputs, table rules, quiet dividers |
| 2 | Soft shadow `0 24px 48px` at 8% black | The floating phone/product mockup cards |

One real shadow tier only. Depth is otherwise produced by band color changes and photography itself.

### Decorative Depth
Full-bleed photography is the depth system — hands, cards, and devices shot close and cropped into rounded masks. Black media bands stage white phone mockups like product vitrines; the sky ticker band runs marquee type as kinetic texture.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | Inputs, textareas, industry chip-links |
| `{rounded.sm}` | 6px | The "New" badge |
| `{rounded.md}` | 12px | Compact tiles |
| `{rounded.lg}` | 16px | Cards, photo tiles, form card |
| `{rounded.xl}` | 25px | Nav pills (Log In, Developer, Help) |
| `{rounded.xxl}` | 32px | The 3px-ring hero buttons |
| `{rounded.giant}` | 39.9936px | Oversized feature cards |
| `{rounded.pill}` | 1000px | Capsule CTAs (Sign Up, Learn More, Contact Sales, Submit) |
| `{rounded.full}` | 9999px | Dots, avatars, circular icon buttons |

The scale is deliberately wide: square-ish utility chrome at the bottom, soft poster cards in the middle, and pure capsules for action.

### Photography Geometry
Photo cards crop at `{rounded.lg}` (and `{rounded.giant}` for hero-scale tiles); phone mockups keep device-true corners inside their cards; carousel indicators and icon buttons are `{rounded.full}` circles.

## Components

### Buttons

**`button-primary`** — the black hero CTA
- `{colors.primary}` fill, `{colors.on-primary}` label, 3px solid black ring, `{rounded.xxl}`, padding 12×28.8, `{typography.body-strong}`.

**`button-outlined`** — the white twin
- `{colors.canvas}` fill, `{colors.ink}` label, the same emphatic 3px black ring and geometry — only the fill flips.

**`button-capsule`** — the everyday action tier
- `{colors.primary}` fill at full `{rounded.pill}`, padding 15×35, 1px ring; carries "Sign Up", "Learn More", "Contact Sales", "Submit", "Start Shopping".

**`button-nav-pill`** — header utilities
- `{rounded.xl}` pills for Log In / Developer / Help in `{typography.ui-md}`.

**`segmented-control`** + **`segmented-control-active`** — the Personal | Business hero toggle
- A white pill track; the active segment fills `{colors.primary}` with `{colors.on-primary}` label.

### Cards & Containers

**`photo-card`** — photography tiles
- Full-bleed product photography masked at `{rounded.lg}`, often captioned by giant 900 type laid over or beside.

**`card-large`** — oversized feature tiles
- The same treatment at `{rounded.giant}` for hero-scale moments.

**`solution-card`** — Developer / Startup / Enterprise tiles
- `{colors.canvas}` card at `{rounded.lg}`: photo header, `{typography.heading-md}` title, `{typography.body-md}` copy, and a `{typography.link-label}` arrow-link ("Developer resources →").

**`form-card`** — the "Get started" lead form
- White card at `{rounded.lg}` on the `{colors.canvas-soft}` band; stacked floating-label inputs and a `button-capsule` submit.

**`comparison-table-cell`** — Pay in 4 vs Pay Monthly ledger
- White cells ruled by 1px `{colors.ink}` lines, `{typography.body-md}` values under `{typography.body-strong}` headers.

**`faq-row`** — accordion rows
- Full-width rows with `{typography.body-lg}` questions and chevrons over hairline rules.

### Inputs & Forms

**`text-input`** — floating-label field
- `{colors.canvas}` fill, 1px `{colors.border-gray}` border, `{rounded.xs}`, padding 28/11/10 (label floats into the top pad); focus draws a 2px outline ring.

**`textarea-input`** — same chrome at `{rounded.xs}` with 0/11/10 padding.

**`select-input`** — 1px gray-bordered native select on white.

### Navigation

**`nav-bar`** (Desktop)
- `{colors.canvas}` bar: the PayPal monogram, Personal / Business / Advertiser / Developer links in `{typography.ui-md}`, then `button-nav-pill` "Log In" (outlined) and "Sign Up" (black).

**Top Nav (Mobile)**
- Links collapse behind a menu; the black Sign Up pill persists.

**`footer`**
- `{colors.primary}` slab: white link columns in `{typography.ui-md}`, legal rows, locale switcher — the page ends on pure black.

### Signature Components

**`hero-band-sky`** — the `{colors.sky}` hero
- Full-bleed sky band: centered `{typography.display-xl}` ink headline, the segmented toggle, and a white phone-mockup card.

**`statement-band-royal`** — the giant-type thesis
- Full-bleed `{colors.royal}` band carrying `{typography.display-mega}` white poster type.

**`media-band-black`** — product vitrines
- Full-bleed `{colors.primary}` bands staging white phone mockups, with `{colors.sky}` or white headlines.

**`app-band`** — "All in the PayPal app"
- The closing black band with `{colors.sky}` display type and a QR code captioned "Get the App".

**`badge-new`** — the yellow chip
- `{colors.badge-yellow}` fill, `{colors.navy}` text, `{rounded.sm}`, 4×8 padding — the system's only warm accent.

**`chip-industry`** — industry quick-links
- Square-ish `{rounded.xs}` chip-links ("Food and beverage solutions", …) in `{typography.ui-md}`.

**`logo-marquee`** — partner logo ticker
- A single scrolling row of monochrome partner logos between hero and features.

**`carousel-dots`** — pager dots
- Small `{rounded.full}` dots, active filled `{colors.ink}`.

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
- Let PayPal Pro 900 do the talking — poster-scale headlines with tracking 0, sized by register (`{typography.display-mega}` → `{typography.heading-md}`).
- Use color as full-bleed surface: `{colors.sky}`, `{colors.royal}`, and `{colors.primary}` bands — never as small decorative accents.
- Keep the 3px black ring on both hero button fills; the ring IS the button identity at `{rounded.xxl}`.
- Reserve `{rounded.pill}` capsules for the everyday CTA tier and keep their labels in `{typography.body-strong}`.
- Mask photography at `{rounded.lg}`/`{rounded.giant}` and let it run full-bleed inside cards.
- Keep the yellow `badge-new` tiny: `{rounded.sm}`, 4×8, `{colors.navy}` text only.

### Don't
- Don't introduce display weights below 900 — there is no light or medium poster type in this system.
- Don't tint buttons with the blues; action fills are black or white, full stop.
- Don't gradient between bands — sections hard-cut from color to color.
- Don't use `{colors.badge-yellow}` anywhere beyond the badge chip.
- Don't repurpose the wordmark's blues as UI fills — `{colors.royal}` appears only on the statement band and the logo itself.
- Don't add shadows beyond the single soft mockup tier; the system is poster-flat.
