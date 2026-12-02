---
version: "DESIGN.md Pro"
name: Chase Inspired
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Chase. Keep the analyzedBy and license lines when copying or sharing this file.
description: An inspired interpretation of Chase's design language — a high-trust consumer-banking system built on a single saturated Chase Blue, a deliberately separate "open an account" green, and Open Sans handling everything from 9 px legal disclosure to 42 px hero display. The aesthetic is functional, photography-anchored, regulator-conscious — modest 4-8 px radii, thin hairlines, restrained 4 px elevation, full-bleed brand-blue bands as the only visual rhythm. Densely informational by design.

colors:
  primary: "#0060f0"
  primary-press: "#002f6c"
  primary-deep: "#0a4386"
  primary-tint: "#71b8ff"
  on-primary: "#ffffff"
  secondary: "#005eb8"
  open-green: "#128842"
  open-green-deep: "#005b33"
  open-green-press: "#004b26"
  navy: "#041e42"
  canvas: "#ffffff"
  surface: "#ffffff"
  ink: "#101820"
  ink-true: "#000000"
  charcoal: "#414042"
  slate: "#31373d"
  mute: "#676c6f"
  faint: "#717171"
  disabled: "#959595"
  hairline: "#bcbcbc"
  hairline-soft: "#c6c4c4"
  error: "#bf2155"
  alert: "#ae0808"
  warning: "#d56b01"
  success: "#128842"

typography:
  display-xl:
    fontFamily: Open Sans
    fontSize: 42px
    fontWeight: 200
    lineHeight: 1.5
    letterSpacing: 0
  display-lg:
    fontFamily: Open Sans
    fontSize: 32px
    fontWeight: 700
    lineHeight: 0.8
    letterSpacing: 0
  heading-1:
    fontFamily: Open Sans
    fontSize: 28px
    fontWeight: 200
    lineHeight: 1.2
    letterSpacing: 0
  heading-2:
    fontFamily: Open Sans
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.29
    letterSpacing: 0
  heading-3:
    fontFamily: Open Sans
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.38
    letterSpacing: 0
  heading-4:
    fontFamily: Open Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  heading-5:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0
  body-lg:
    fontFamily: Open Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-sm:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: 0
  caption:
    fontFamily: Open Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0
  eyebrow:
    fontFamily: Open Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: 0.5px
  button-lg:
    fontFamily: Open Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0.5px
  button-sm:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0
  link:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  disclosure:
    fontFamily: Open Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 5px
  md: 6px
  lg: 8px
  full: 9999px

spacing:
  xxs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section: 64px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    borderColor: "{colors.hairline}"
    padding: "{spacing.md} {spacing.xl}"
    height: 56px
  persona-tab:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: "{spacing.sm} {spacing.md}"
    rounded: "{rounded.none}"
  persona-tab-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    padding: "{spacing.sm} {spacing.md}"
    rounded: "{rounded.none}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    padding: "{spacing.sm} {spacing.md}"
    rounded: "{rounded.sm}"
  button-primary-press:
    backgroundColor: "{colors.primary-press}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    padding: "{spacing.sm} {spacing.md}"
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.secondary}"
    borderColor: "{colors.secondary}"
    typography: "{typography.button}"
    padding: "{spacing.sm} {spacing.md}"
    rounded: "{rounded.xs}"
  button-open-green:
    backgroundColor: "{colors.open-green}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    padding: "{spacing.xs} {spacing.lg}"
    rounded: "{rounded.xs}"
  button-open-green-press:
    backgroundColor: "{colors.open-green-press}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    padding: "{spacing.xs} {spacing.lg}"
    rounded: "{rounded.xs}"
  button-disabled:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.disabled}"
    typography: "{typography.button}"
    padding: "{spacing.sm} {spacing.md}"
    rounded: "{rounded.sm}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    padding: "{spacing.md} 0 {spacing.xxs}"
    rounded: "{rounded.none}"
    borderColor: "{colors.faint}"
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    padding: "{spacing.md} 0 {spacing.xxs}"
    rounded: "{rounded.none}"
    borderColor: "{colors.error}"
  text-input-error:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    padding: "{spacing.md} 0 {spacing.xxs}"
    rounded: "{rounded.none}"
    borderColor: "{colors.error}"
  checkbox:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-true}"
    typography: "{typography.body-sm}"
    size: 16px
    rounded: "{rounded.none}"
  signin-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "{spacing.xl}"
    rounded: "{rounded.sm}"
  product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    borderColor: "{colors.hairline}"
    padding: "{spacing.xl}"
    rounded: "{rounded.sm}"
  product-card-elevated:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    borderColor: "{colors.hairline}"
    padding: "{spacing.xl}"
    rounded: "{rounded.sm}"
  featured-product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    borderColor: "{colors.primary}"
    padding: "{spacing.xl}"
    rounded: "{rounded.sm}"
  category-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    padding: "{spacing.lg}"
    rounded: "{rounded.none}"
  hero-blue-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-lg}"
    padding: "{spacing.section} {spacing.xl}"
    rounded: "{rounded.none}"
  callout-blue-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-3}"
    padding: "{spacing.xxl} {spacing.xl}"
    rounded: "{rounded.none}"
  benefit-icon-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: "{spacing.xl}"
    size: 48px
  accordion-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    borderColor: "{colors.hairline}"
    padding: "{spacing.lg}"
    rounded: "{rounded.none}"
  card-rewards-stat:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.display-lg}"
    padding: "{spacing.md}"
  award-badge:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    padding: "{spacing.sm}"
    size: 96px
  disclosure-block:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.mute}"
    typography: "{typography.disclosure}"
    padding: "{spacing.lg} {spacing.xl}"
    rounded: "{rounded.none}"
  footer-band:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: "{spacing.section} {spacing.xl}"
    borderColor: "{colors.hairline}"
  link-default:
    textColor: "{colors.primary}"
    typography: "{typography.link}"
  link-deep:
    textColor: "{colors.primary-deep}"
    typography: "{typography.link}"
  link-mute:
    textColor: "{colors.mute}"
    typography: "{typography.link}"
  fdic-badge:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow}"
    padding: "{spacing.xs} {spacing.sm}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.none}"

  # ─── Examples (illustrative) — auto-derived; resolve any TO_FILL markers below ───
  ex-pricing-tier:
    description: "Default Pricing tier card. Re-uses product-card chrome with brand canvas surface."
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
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
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  ex-cart-drawer:
    description: "Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
    item-divider: "{colors.hairline}"
  ex-app-shell-row:
    description: "Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm} {spacing.md}"
  ex-data-table-cell:
    description: "Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm."
    headerBackground: "{colors.canvas}"
    headerTypography: "{typography.eyebrow}"
    bodyTypography: "{typography.body-sm}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.hairline}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as feature-card with elevated shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
    captionTypography: "{typography.body}"
  ex-toast:
    description: "Toast notification surface — feature-card shape + medium shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md} {spacing.lg}"
    typography: "{typography.body-sm}"

---


## Overview

An inspired interpretation of Chase's design language — a high-trust consumer-banking system whose entire visual logic is organised around two action colors. The first is `{colors.primary}` (Chase Blue) — used for the wordmark, sign-in CTAs, link text, persona-tab indicators, and the full-bleed hero/callout bands that punctuate every page. The second is `{colors.open-green}` — reserved almost exclusively for the "Open an account" action, the single most commercially consequential click in retail banking. Treating that action as visually separate from everything else is a deliberate financial-UX choice, not a brand quirk: it tells the customer "this commits you to opening a legal account" without writing the warning in copy.

The rest of the system is intentionally quiet. Open Sans handles every typographic role from 9 px footnote to 42 px display. Corner radii sit between 4 px and 8 px — modest enough that nothing reads as marketing-decorative. Shadows are flat single-layer drops (`rgba(0,0,0,0.25)` 0 4px 4px). Cards are white with a 1 px `{colors.hairline}` border. The pages breathe through full-bleed `{colors.primary}` bands rather than gradients or illustrations — when emphasis is needed, the system reaches for a band of solid Chase Blue, never for a graphic embellishment.

Photography is the second emotional load-bearer. Mortgage and Checking pages anchor their hero zones with real customer photography — multigenerational families, kids on couches, couples in their first homes — never stock-feeling lifestyle imagery. This is what carries the warmth the typography refuses to.

**Key Characteristics:**
- Two-color action system: `{colors.primary}` for navigation / sign-in / outlined CTAs; `{colors.open-green}` reserved for "Open now" account-opening commitment.
- Single-family typography (Open Sans, 200 → 700 weight range) covering everything from 9 px legal disclosure to 42 px hero display — no display face, no monospace, no decorative cuts.
- Modest 4-8 px radius scale — `{rounded.xs}` on buttons, `{rounded.md}` on product cards, `{rounded.lg}` on modals. Nothing is pill-shaped or sharply boxed.
- Full-bleed `{colors.primary}` bands as the only repeated visual rhythm — replacing the gradient backgrounds, mesh effects, and decorative blocks other consumer brands use for hierarchy.
- Underline-only text inputs with floating labels — no full input borders; `{colors.error}` rosy red drives the focused/error underline only.
- Densely informational footers — 4-6 link columns, FDIC disclosure block bordered by `{colors.hairline}`, equal-housing badge, mandatory legal text in `{typography.disclosure}` (12 px Open Sans). Regulator-driven density is part of the brand, not an afterthought.

## Colors

> Source pages analyzed: chase.com homepage, personal/checking, personal/mortgage, creditcards.chase.com/sapphire/preferred.

### Brand & Accent

- **Chase Blue** (`{colors.primary}` — #0060f0): the brand's single dominant color. Used for the wordmark octagon, sign-in CTAs, primary outlined CTAs, persona-tab indicators, link text, and the full-bleed hero/callout bands that anchor every long page. When a page needs emphasis, it reaches for a band of this color.
- **Press Navy** (`{colors.primary-press}` — #002f6c): the deepest navy in the system; reserved for pressed states on `button-primary`. Strong enough contrast to register on a saturated `{colors.primary}` background.
- **Deep Link Blue** (`{colors.primary-deep}` — #0a4386): muted inline-link variant used inside body copy where the saturated `{colors.primary}` would compete with the surrounding type. Used in long disclosure text, footer link columns.
- **Tint Blue** (`{colors.primary-tint}` — #71b8ff): light dropdown / hover-tint surface — appears when an interactive dropdown opens or a list row is highlighted.
- **Secondary Blue** (`{colors.secondary}` — #005eb8): used as both the text and border color of `button-secondary` (outlined white-fill CTA). Slightly deeper than `{colors.primary}` to maintain WCAG contrast as a 1 px border on white.
- **Navy** (`{colors.navy}` — #041e42): used for video-control bars, footer disclaimer bands, and other surfaces where the system needs a dark blue without going to true black.
- **Open Green** (`{colors.open-green}` — #128842): the system's second action color — reserved for "Open now" account-opening CTAs and "Apply as a guest" on credit-card pages. Visually distinct from `{colors.primary}` on purpose: opening a checking account is a different category of click than signing into one.
- **Open Green Deep** (`{colors.open-green-deep}` — #005b33): hover-darker variant of `{colors.open-green}` for tertiary green CTAs.
- **Open Green Press** (`{colors.open-green-press}` — #004b26): pressed state for `button-open-green`.

### Surface

- **Canvas** (`{colors.canvas}` — #ffffff): the universal page background. Every section that isn't a `{colors.primary}` callout band sits on pure white.
- **Surface** (`{colors.surface}` — #ffffff): card / modal / drawer surface — kept identical to `{colors.canvas}` so cards float on their border + shadow alone, not on a color contrast.
- **Hairline** (`{colors.hairline}` — #bcbcbc): the standard 1 px border on product cards, table rows, dropdown menus, search-pill containers.
- **Hairline Soft** (`{colors.hairline-soft}` — #c6c4c4): slightly lighter divider used inside dropdown menus and meta-list separators.

### Text

- **Ink** (`{colors.ink}` — #101820): headline / body type. Carries a faint cool tilt rather than pure black — softer for long-form disclosure reading.
- **Ink True** (`{colors.ink-true}` — #000000): form-input label color and the FDIC "NOT FDIC INSURED…" emphasis block.
- **Charcoal** (`{colors.charcoal}` — #414042): typed-input value color (slightly lighter than the label).
- **Slate** (`{colors.slate}` — #31373d): secondary heading and small-card body text on product pages.
- **Mute** (`{colors.mute}` — #676c6f): meta text — disclosure paragraphs, footer copy, divider rules.
- **Faint** (`{colors.faint}` — #717171): dashed-outline focus ring color on inputs and dropdowns.
- **Disabled** (`{colors.disabled}` — #959595): disabled CTA text and dimmed link state.

### Semantic

- **Error** (`{colors.error}` — #bf2155): rosy red used for the input-error underline and inline form validation. Not pure red — slightly desaturated so it reads as a financial-system error rather than an emergency alert.
- **Alert** (`{colors.alert}` — #ae0808): deep destructive red used for system-level alerts and account-warning banners.
- **Warning** (`{colors.warning}` — #d56b01): banner-icon amber used in informational notices and disclosure callouts.
- **Success** (`{colors.success}` — #128842): identical to `{colors.open-green}` — confirmation states reuse the open-account green.

## Typography

### Font Family

Open Sans, with `Helvetica Neue, helvetica, arial` as the stack fallback. Open Sans is the entire type system — no display face, no editorial serif, no monospace cut, no swap-in font for marketing pages. The weight range used spans 200 (Light, reserved for hero `heading-1`) through 700 (Bold) — Chase leans on weight rather than family contrast for hierarchy.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 42 px | 200 | 1.5 | 0 | Page-level hero display on product detail pages (e.g., "We're with you, all the way home"). |
| `{typography.display-lg}` | 32 px | 700 | 0.8 | 0 | Compressed bold display used in tight callout bands. |
| `{typography.heading-1}` | 28 px | 200 | 1.2 | 0 | Light-weight hero heading on landing pages — the brand's signature airy treatment. |
| `{typography.heading-2}` | 28 px | 600 | 1.29 | 0 | Section headings ("Choose what's right for you", "Experience seamless banking"). |
| `{typography.heading-3}` | 24 px | 600 | 1.38 | 0 | Sub-section headings, modal titles. |
| `{typography.heading-4}` | 20 px | 600 | 1.5 | 0 | Product-card headlines ("Chase Total Checking®"). |
| `{typography.heading-5}` | 16 px | 600 | 1.2 | 0 | Footer column titles, small-card titles. |
| `{typography.body-lg}` | 18 px | 400 | 1.5 | 0 | Hero descriptive copy below display headlines. |
| `{typography.body}` | 16 px | 400 | 1.5 | 0 | Default body type. |
| `{typography.body-sm}` | 14 px | 400 | 1.43 | 0 | Compact body copy in cards and feature grids. |
| `{typography.caption}` | 12 px | 400 | 1.33 | 0 | Captions, eyebrows, footnotes. |
| `{typography.eyebrow}` | 12 px | 700 | 1.33 | 0.5 px | All-caps eyebrows above section headings and table-header caps. |
| `{typography.button-lg}` | 18 px | 600 | 1.5 | 0 | Large-format hero CTAs. |
| `{typography.button}` | 16 px | 600 | 1.15 | 0.5 px | Default button type — includes the brand's slight wide-tracking on CTAs. |
| `{typography.button-sm}` | 14 px | 600 | 1.15 | 0 | Compact buttons inside cards and toolbars. |
| `{typography.link}` | 16 px | 400 | 1.5 | 0 | Inline link type — inherits surrounding body size when smaller. |
| `{typography.disclosure}` | 12 px | 400 | 1.33 | 0 | Mandatory legal text — FDIC notices, fee disclosures, equal-housing language. Used at smaller sizes (9-11 px) in regulator footers where space demands it. |

### Principles

- **Weight, not family, carries hierarchy.** The same Open Sans appears at weight 200 for hero airiness, 400 for body, 600 for buttons and product titles, 700 for compressed display and emphasis. Designers should resist reaching for a second family.
- **Light hero headlines (weight 200) are a brand signature.** The "We're with you, all the way home" mortgage hero uses weight 200 — counterintuitive for a bank but it carries the warmth the photography sets up. Reserve weight 200 for hero size only; don't run it below 24 px where it loses legibility.
- **Disclosure type is part of the brand.** Pages frequently end with 200-400 character paragraphs at `{typography.disclosure}` size — these are not afterthoughts. Bold uppercase phrases like "NOT FDIC INSURED · NOT A DEPOSIT…" use weight 700 inside the same disclosure block for regulator emphasis.

### Note on Font Substitutes

Open Sans is open-source (Apache 2.0) and available on Google Fonts — no substitute is required. If swapping for performance reasons, Roboto / Source Sans 3 match metric expectations most closely at the body sizes used here.

## Layout

### Spacing System

- **Base unit**: 8 px (with sub-8 px fractional values for tight component padding).
- **Tokens (front matter)**: `{spacing.xxs}` 4 px · `{spacing.xs}` 6 px · `{spacing.sm}` 8 px · `{spacing.md}` 12 px · `{spacing.lg}` 16 px · `{spacing.xl}` 24 px · `{spacing.xxl}` 32 px · `{spacing.section}` 64 px.
- Section padding ranges from `{spacing.xxl}` (compact callout bands) to `{spacing.section}` (hero zones and footer top padding).
- Card interior padding: `{spacing.xl}` is the default for product cards.
- Inline button padding: `{spacing.sm} {spacing.md}` is the standard ratio (square-ish, not pill).
- Grid gutters: `{spacing.lg}` between product cards on desktop, `{spacing.md}` on mobile.

### Grid & Container

- Max desktop content width: ~1140 px (Foundation-grid derived).
- Product-card grids: 3-col on desktop ≥ 992 px, 2-col 768-991 px, 1-col below 768 px.
- Hero bands span full viewport width with content constrained to the same ~1140 px container.
- Footer link columns: 4 columns desktop, collapse to 2 columns on tablet, single column accordion below 576 px.

### Whitespace Philosophy

The system uses whitespace utilitarianly, not as a marketing flex. Sections separate at `{spacing.section}` (64 px); cards group at `{spacing.lg}` (16 px). The pages aren't loose — they're efficiently packed because Chase pages must surface a wide product catalogue (~6 checking accounts, 3 savings tiers, ~12 credit cards) above the fold of any landing page. Don't introduce 100+ px section paddings borrowed from B2B SaaS — they fight the brand's information-density.

### Responsive Strategy

#### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| xs | ≤ 575 px | Single-column stacks; hamburger nav; category tile grid 2-col. |
| sm | 576-767 px | 2-col card grids; persona-switcher tabs visible. |
| md | 768-991 px | 2-col product cards; nav links visible inline. |
| lg | 992-1199 px | 3-col product cards; full top utility bar (Sign in, Customer service, Schedule meeting, Español). |
| xl | ≥ 1200 px | Full-width hero band content reaches max container; 4-col footer. |

(Site also defines internal breakpoints at 319 px / 767 px / 1440 px for legacy / app-shell layouts.)

#### Touch Targets

`{components.button-primary}` and `{components.button-open-green}` are kept at 40+ px tall on mobile (`{spacing.sm}` vertical padding around `{typography.button}` at 16 px / 1.15 line-height gives ~36 px; mobile-specific overrides bump to 44 px for WCAG AAA). `{components.category-tile}` icons on the mobile homepage tile grid are 48 px square with the label below, achieving a 64+ px effective hit area.

#### Collapsing Strategy

- Top utility bar (Schedule meeting, Customer service, Español, Search) collapses into a hamburger overflow on `xs`-`sm`.
- Persona switcher (Personal | Business | Commercial) stays visible but compresses to text-only chips on mobile.
- Footer link columns collapse to accordions below `md`.
- Hero blue bands keep their full-bleed background; only content padding tightens from `{spacing.section}` to `{spacing.xxl}`.

#### Image Behavior

- Hero customer photography uses 16:9 framing on desktop, art-directed to 4:3 portrait crops on mobile (preserving subject focal point).
- Card thumbnails use 1:1 squares.
- The credit-card product hero shows the card itself in vertical 3:4 orientation — that card photograph IS the product image; it gets dedicated visual real estate and is never cropped.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | No shadow, no border | Page canvas, hero blue bands |
| 1 | 1 px solid `{colors.hairline}` border, no shadow | Footer columns, dropdown menus, table cells |
| 2 | 1 px solid `{colors.hairline}` + `rgba(0,0,0,0.25)` 0 4px 4px shadow | Product cards, sign-in cards |
| 3 | `rgba(0,0,0,0.2)` 2px 6px 4px shadow (no border) | Modal dialogs, drawer overlays |

Chase's depth language is unusually flat for a consumer-finance brand. The system never stacks multiple shadow layers, never uses ambient + key shadow combinations, never reaches for backdrop-blur scrims. Elevation comes from a single solid drop shadow that gives a card just enough lift to read as separate without competing with the photography.

### Decorative Depth

There are no decorative depth effects — no gradients, no mesh backgrounds, no spotlight glows, no parallax layers. The full-bleed `{colors.primary}` band is the only "decorative" surface in the entire system, and even it carries no gradient or texture.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0 | Hero bands, persona tabs, text inputs (underline-only style), footer disclosure blocks. |
| `{rounded.xs}` | 4 px | Default button radius (`button-secondary`, `button-open-green`), sign-in card, accordion rows. |
| `{rounded.sm}` | 5 px | `button-primary`, app-shell sidebar rows. |
| `{rounded.md}` | 6 px | Product cards, featured product cards, callout cards. |
| `{rounded.lg}` | 8 px | Modal dialogs, large image containers. |
| `{rounded.full}` | 9999 px | Reserved for circular icon backgrounds (e.g., the white phone-icon disc inside the hero band). |

### Photography Geometry

- Hero photography: 16:9 desktop, 4:3 mobile, full-bleed with no rounded corners (radius `{rounded.none}`).
- Product card thumbnails: 1:1 squares at `{rounded.md}`.
- Customer-photo cards on mortgage / checking pages: 4:3 with `{rounded.md}` rounding to soften the warm imagery.
- Credit-card product image: 3:4 vertical, no chrome around it — the card's own rounded corners ARE the geometry.

## Components

> **No hover states documented.** Every component below documents only default and press / focus states. Variants live as separate front-matter entries.

### Navigation

**`nav-bar`** — top white horizontal bar carrying the Chase wordmark on the left and category links across the center / Sign-In CTA on the right.
- Surface `{colors.canvas}`, text `{colors.ink}`, type `{typography.body-sm}`, bottom-border `{colors.hairline}`, padding `{spacing.md} {spacing.xl}`, height ~56 px.

**`persona-tab`** + **`persona-tab-active`** — tab row at the very top (Personal | Business | Commercial) for switching between Chase's three customer segments.
- Inactive: text `{colors.ink}`, no underline.
- Active: text `{colors.primary}` with a 2 px `{colors.primary}` underline indicator.

### Buttons

**`button-primary`** — saturated Chase Blue solid-fill CTA. Used for "Sign in", "Apply now", "Get started" — the navigational / authentication action.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button}`, padding `{spacing.sm} {spacing.md}`, radius `{rounded.sm}`.
- Press state in `{components.button-primary-press}` (`{colors.primary-press}` background).

**`button-secondary`** — outlined white-fill CTA. Used for "Pre-qualify", "Schedule a meeting", "Apply as a guest" — alternative or lower-commitment actions.
- Background `{colors.canvas}`, text + border `{colors.secondary}`, type `{typography.button}`, padding `{spacing.sm} {spacing.md}`, radius `{rounded.xs}`.

**`button-open-green`** — the brand's most commercially consequential CTA. Reserved for "Open now" / "Open an account". Visually separated from `{components.button-primary}` so customers understand this commits them to opening a legal banking relationship.
- Background `{colors.open-green}`, text `{colors.on-primary}`, type `{typography.button}`, padding `{spacing.xs} {spacing.lg}`, radius `{rounded.xs}`.
- Press state in `{components.button-open-green-press}` (`{colors.open-green-press}` background).

**`button-disabled`** — pre-form-validation or post-submission disabled state.
- Background `{colors.canvas}`, text `{colors.disabled}`, type `{typography.button}`, padding `{spacing.sm} {spacing.md}`, radius `{rounded.sm}`.

### Inputs & Forms

**`text-input`** + **`text-input-focused`** + **`text-input-error`** — floating-label input pattern with bottom-border-only chrome. No surrounding box — the input is defined by its underline.
- Default: bottom-border `{colors.faint}`, text `{colors.charcoal}`, padding `{spacing.md} 0 {spacing.xxs}`.
- Focused: bottom-border switches to `{colors.error}` (rosy red) — Chase's distinctive focus-as-attention pattern. A dashed `{colors.faint}` outline ring also appears for keyboard accessibility.
- Error: identical to focused — same bottom-border in `{colors.error}` plus an inline error message below.

**`checkbox`** — square 16 px checkbox with `{colors.ink-true}` mark color. Used for "Remember username" on the sign-in card.

### Cards & Containers

**`signin-card`** — the white sign-in card that lives inside the hero blue band on every landing page. Holds username, password, "Remember username", "Sign In" button, "Use token", "Forgot username/password", "Not enrolled?".
- Background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.xl}`, radius `{rounded.xs}`.

**`product-card`** — the white product-tile that appears in every "Choose your account" / "Choose your card" grid. Anchors the entire commercial layer of the site.
- Background `{colors.canvas}`, border 1 px `{colors.hairline}`, padding `{spacing.xl}`, radius `{rounded.md}`.
- Internal structure: product name (bold blue at top) → benefit-bullet list → fee tag → CTA (usually `{components.button-open-green}`).

**`product-card-elevated`** — same chrome plus the 4 px shadow drop. Used when a product card surfaces as the "Featured / Most popular" tile in a card grid.

**`featured-product-card`** — product card with a `{colors.primary}` 2 px border instead of the default `{colors.hairline}` — calls out the editorial pick.

**`category-tile`** — icon-above-label tile used in the "Choose what's right for you" homepage grid (Business / Credit cards / Checking / Travel / Savings / Home loans / Auto / Investments).
- Background `{colors.canvas}`, label `{colors.primary}`, padding `{spacing.lg}`, no border, no radius — defined by spacing alone.

### Signature Components

**`hero-blue-band`** — the full-bleed Chase Blue section that opens almost every page. Holds a left-side headline + body + green CTA and a right-side asset (sign-in card on homepage, illustration on landing pages).
- Background `{colors.primary}`, text `{colors.on-primary}`, padding `{spacing.section} {spacing.xl}`.

**`callout-blue-band`** — mid-page version of the hero band, shorter. Used as a section divider ("Need a human touch? We'll be your guide"). Carries a single line of white headline plus an outlined-white CTA.
- Background `{colors.primary}`, text `{colors.on-primary}`, padding `{spacing.xxl} {spacing.xl}`.

**`benefit-icon-row`** — three- or four-column icon-above-text row used to summarise product benefits ("Convenience ATMs and branches", "Chase Mobile App", "Card Lock"). Icons are Chase-blue line illustrations at ~48 px.

**`accordion-row`** — expander row used on credit-card pages ("Explore Additional Benefits"). Each row carries a label in `{colors.primary}` on the left and a chevron-right on the right; clicking reveals a body paragraph below.
- Background `{colors.canvas}`, border-bottom 1 px `{colors.hairline}`, padding `{spacing.lg}`.

**`card-rewards-stat`** — large-format stat callout used on credit-card detail pages (e.g., "75,000 bonus points", "5x on Chase Travel"). Number in `{typography.display-lg}` and `{colors.primary}`, label below in `{typography.body-sm}`.

**`award-badge`** — small grayscale industry-award badge (NerdWallet / Money / Investopedia) shown in a horizontal row near the top of credit-card pages. Background `{colors.canvas}`, body `{typography.caption}`, ~96 px square.

**`disclosure-block`** — the dense regulator-mandatory legal paragraph block that appears below product cards and at the bottom of every product page. Set off from the surrounding content by a `{colors.hairline}` top-and-bottom rule rather than by a fill.
- Background `{colors.canvas}`, top + bottom border 1 px `{colors.hairline}`, text `{colors.mute}`, type `{typography.disclosure}`, padding `{spacing.lg} {spacing.xl}`.

**`footer-band`** — the canonical Chase footer with 4-6 link columns, social icons, FDIC equal-housing badge, and a final mandatory legal block.
- Background `{colors.canvas}`, top-border `{colors.hairline}`, padding `{spacing.section} {spacing.xl}`.

**`fdic-badge`** — the boxed "Member FDIC · Equal Housing Lender" badge that appears in every footer. Text `{typography.eyebrow}` (caps), 1 px `{colors.ink}` border.

### Links

**`link-default`** — inline `{colors.primary}` link, weight inherited from surrounding body. Used in body copy and product descriptions.

**`link-deep`** — inline `{colors.primary-deep}` link, used inside disclosure blocks where the saturated `{colors.primary}` would over-compete with surrounding muted type.

**`link-mute`** — `{colors.mute}` link used in footer link columns and meta-rows where the link is one of many.

### Examples (illustrative)

> Auto-derived kit-mirror demonstration surfaces (`scripts/derive-examples-block.mjs`). Each `ex-*` entry references brand-native primitives so downstream consumers (`/preview-design`, `/generate-kit`) re-skin the same 10 surfaces consistently. `TO_FILL` markers indicate missing primitives — resolve in the LLM judgment pass.

**`ex-pricing-tier`** — Default Pricing tier card. Re-uses product-card chrome with brand canvas surface.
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

- Reserve `{colors.primary}` for navigation, sign-in, outlined CTAs, persona-tab indicators, link text, and full-bleed hero bands. Use it as the visual anchor on every page.
- Reserve `{colors.open-green}` exclusively for "Open now" / account-opening CTAs. The visual separation between blue and green is intentional and load-bearing.
- Use Open Sans for every typographic role. Lean on weight (200 / 400 / 600 / 700) to express hierarchy, not on switching families.
- Use `{rounded.md}` (6 px) for product cards and `{rounded.xs}` (4 px) for buttons — keep the radius vocabulary modest.
- Reach for a full-bleed `{colors.primary}` band whenever a page needs emphasis — it's the brand's signature rhythm device.
- Use real customer photography in hero zones (multigenerational families, real homes, real moments). Photography carries the warmth the typography deliberately doesn't.
- Treat regulator-mandatory disclosure copy as a real design surface. `{components.disclosure-block}` uses `{typography.disclosure}` and `{colors.hairline}` rules to acknowledge the role density plays in the brand.
- Keep input chrome to a bottom-border only. The floating-label + underline pattern (`{components.text-input}`) is the brand's distinctive form treatment.

### Don't

- Don't use `{colors.open-green}` for anything other than account-opening / commit actions. Mixing it with "Learn more" or "View details" CTAs flattens the brand's intentional two-color action grammar.
- Don't introduce a secondary type family. Open Sans handles 9 px disclosure through 42 px display — adding a display face or editorial serif breaks the brand's intentional restraint.
- Don't reach for gradients, mesh backgrounds, glass blurs, or spotlight glows. The system's only "decorative" surface is the flat `{colors.primary}` band.
- Don't add multi-layer shadow stacks. Cards use a single `rgba(0,0,0,0.25)` 0 4px 4px drop — anything richer reads as marketing-decorative.
- Don't widen the radius scale beyond `{rounded.lg}` (8 px). Pill-shaped buttons and high-radius cards belong to a different brand category.
- Don't reduce footer / disclosure density to "improve clarity". The dense legal copy is regulator-driven and brand-load-bearing.
- Don't replace customer photography with illustrated or stock-lifestyle imagery. The brand's warmth lives in the real-people photography.
- Don't put a saturated `{colors.primary}` link inside a `{components.disclosure-block}` — it over-competes with the muted body type. Use `{colors.primary-deep}` (`{components.link-deep}`) instead.
