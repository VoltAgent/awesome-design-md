---
version: "DESIGN.md Pro"
name: McKinsey Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/mckinsey"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with McKinsey. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: An analysis of McKinsey & Company's design language — a flagship consulting brand built on a stark editorial foundation of light-weight oversized McKinsey Sans headlines, full-bleed photography, and razor-sharp zero-radius chrome, anchored by an electric-blue action color over a deep-navy and cool-gray neutral system that reads as authoritative, restrained, and unmistakably corporate.

colors:
  primary: "#2251ff"
  primary-pressed: "#1c44dc"
  primary-tint: "#d9e8fc"
  on-primary: "#ffffff"
  deep-blue: "#051c2c"
  cyan: "#00a9f4"
  status-blue: "#1e32e6"
  ink: "#000000"
  text: "#333333"
  text-muted: "#666666"
  hint: "#757575"
  canvas: "#ffffff"
  canvas-soft: "#f7f7f7"
  canvas-softer: "#fafafa"
  surface: "#ffffff"
  hover-gray: "#f1f3fd"
  active-gray: "#e3e6fc"
  hairline: "#e6e6e6"
  hairline-strong: "#d0d0d0"
  tag-bg: "#d0d0d0"
  tag-checked: "#4d4d4d"
  disabled-bg: "#e6e6e6"
  disabled-text: "#b3b3b3"
  error: "#d51f31"
  accent-pink: "#e6a0c8"
  accent-pale-blue: "#aae6f0"

typography:
  display-xl:
    fontFamily: McKinsey Sans
    fontSize: 92px
    fontWeight: 300
    lineHeight: 96px
    letterSpacing: 0
  display:
    fontFamily: McKinsey Sans
    fontSize: 64px
    fontWeight: 300
    lineHeight: 76.8px
    letterSpacing: 0
  display-md:
    fontFamily: McKinsey Sans
    fontSize: 44px
    fontWeight: 300
    lineHeight: 52px
    letterSpacing: 0
  heading-lg:
    fontFamily: McKinsey Sans
    fontSize: 36px
    fontWeight: 500
    lineHeight: 43.2px
    letterSpacing: 0
  heading:
    fontFamily: McKinsey Sans
    fontSize: 24px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  heading-light:
    fontFamily: McKinsey Sans
    fontSize: 24px
    fontWeight: 300
    lineHeight: 28px
    letterSpacing: 0
  body-lg:
    fontFamily: McKinsey Sans
    fontSize: 18px
    fontWeight: 300
    lineHeight: 28px
    letterSpacing: 0
  body:
    fontFamily: McKinsey Sans
    fontSize: 16px
    fontWeight: 300
    lineHeight: 24px
    letterSpacing: 0
  body-sm:
    fontFamily: McKinsey Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: McKinsey Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  eyebrow:
    fontFamily: McKinsey Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.02em
  caption:
    fontFamily: McKinsey Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 8px
  lg: 10px
  xl: 20px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 40px
  xxl: 48px
  section: 64px
  section-lg: 80px

components:
  nav-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 16px

  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px

  button-primary-disabled:
    backgroundColor: "{colors.disabled-bg}"
    textColor: "{colors.disabled-text}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px

  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.status-blue}"
    borderColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px

  button-tertiary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px

  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 24px

  button-icon-radial:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 48px

  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.none}"
    padding: 16px

  select-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 16px

  tag:
    backgroundColor: "{colors.tag-bg}"
    textColor: "{colors.text}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 4px 8px

  tag-checked:
    backgroundColor: "{colors.tag-checked}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 4px 8px

  editorial-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading}"
    rounded: "{rounded.none}"
    padding: 24px

  report-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 24px

  feature-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 24px

  feature-card-elevated:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 24px

  subscribe-band:
    backgroundColor: "{colors.deep-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 32px

  job-listing-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 32px

  alert-bar:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.status-blue}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 16px

  footer:
    backgroundColor: "{colors.deep-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    padding: 64px

  # ─── Examples (illustrative) — kit-mirror surfaces ───
  ex-pricing-tier:
    description: "Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface."
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  ex-pricing-tier-featured:
    description: "Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode)."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  ex-product-selector:
    description: "What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  ex-cart-drawer:
    description: "Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
    item-divider: "{colors.hairline}"
  ex-app-shell-row:
    description: "Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "{spacing.xs} {spacing.sm}"
  ex-data-table-cell:
    description: "Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm."
    headerBackground: "{colors.canvas-soft}"
    headerTypography: "{typography.eyebrow}"
    bodyTypography: "{typography.body-sm}"
    cellPadding: "{spacing.xs} {spacing.sm}"
    rowBorder: "{colors.hairline}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as feature-card with elevated shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  ex-empty-state-card:
    description: "Empty-state illustration frame."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
    captionTypography: "{typography.body}"
  ex-toast:
    description: "Toast notification surface — feature-card shape + medium shadow."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm} {spacing.md}"
    typography: "{typography.body-sm}"

---


## Overview

McKinsey's site reads like the cover of a serious report. The default surface is pure white `{colors.canvas}` carrying near-black ink `{colors.ink}`, and the whole system is built to let oversized, **light-weight** McKinsey Sans headlines (`{typography.display}` — 64px at weight 300) carry the page almost alone. The thinness of the display type against the boldness of its scale is the signature move: a 64px headline at weight 300 feels confident and quiet at the same time, the typographic equivalent of a measured voice in a boardroom.

The one chromatic action color is an **electric blue** `{colors.primary}` (#2251FF) — reserved for primary CTAs, links, and the active-state accents. It sits against a **deep navy** `{colors.deep-blue}` (#051C2C) that anchors dark bands (the subscribe strip, the footer, full-bleed editorial cards) and a long, disciplined cool-gray neutral ladder (#FAFAFA → #333333) that handles every surface, hairline, and tag. A **cyan** `{colors.cyan}` (#00A9F4) and a couple of soft functional accents (pink, pale-blue) surface only inside data-illustration artwork, never as chrome.

What makes the system unmistakable is its **refusal to round anything**. Buttons, inputs, cards, and image frames are all razor-sharp at `{rounded.none}` (0px) — the only exceptions are 2px filter tags and the circular black **radial arrow icon button** (`{rounded.full}`) that punctuates heroes and cards. Photography runs full-bleed inside sharp rectangles with category eyebrows and headlines overlaid. The result is editorial, restrained, and authoritative — depth comes from contrast and full-bleed imagery, not from shadow or curvature.

**Key Characteristics:**
- Oversized **light-weight** (300) McKinsey Sans display headlines — thin type at monumental scale is the core signature.
- One electric-blue action color `{colors.primary}` (#2251FF) over a deep-navy `{colors.deep-blue}` anchor and a long cool-gray neutral ladder.
- **Zero-radius chrome** everywhere (`{rounded.none}`) — sharp rectangles on buttons, inputs, cards, and image frames.
- The black circular **radial arrow icon button** (`{rounded.full}`) as the recurring interactive punctuation.
- Full-bleed editorial photography inside sharp frames with category eyebrows + overlaid headlines.
- Flat, shadow-light depth — separation comes from color contrast, hairlines, and full-bleed imagery.
- Dark navy bands (`{colors.deep-blue}`) for the subscribe strip and footer punctuate the white editorial flow.

## Colors

Source pages analyzed: the homepage and the careers job-search page.

> The system is overwhelmingly neutral — white, near-black, and a long cool-gray ladder — with a single electric-blue action color and a deep navy anchor. Cyan and the soft functional accents live only inside illustration artwork.

### Brand & Accent
- **Electric Blue** (`{colors.primary}` — #2251FF): The single action color. Primary CTA fill, links, active-state accents, icon highlights.
- **Electric Blue Pressed** (`{colors.primary-pressed}` — #1C44DC): The active/pressed step of the electric blue.
- **Electric Blue Tint** (`{colors.primary-tint}` — #D9E8FC): A pale electric-blue wash for selected/hover backgrounds.
- **Status Blue** (`{colors.status-blue}` — #1E32E6): A fractionally deeper blue used for secondary-button label text.
- **Deep Navy** (`{colors.deep-blue}` — #051C2C): The dark anchor — subscribe band, footer, full-bleed editorial card backgrounds, loaders.
- **Cyan** (`{colors.cyan}` — #00A9F4): A data-illustration accent only — never page chrome.

### Surface
- **White** (`{colors.canvas}` / `{colors.surface}` — #ffffff): Default editorial canvas and card surface.
- **Soft Gray** (`{colors.canvas-soft}` — #F7F7F7) and **Softer Gray** (`{colors.canvas-softer}` — #FAFAFA): Faint alternating-band and panel surfaces.
- **Hover Gray** (`{colors.hover-gray}` — #F1F3FD) and **Active Gray** (`{colors.active-gray}` — #E3E6FC): Cool blue-gray interaction surfaces.
- **Hairline** (`{colors.hairline}` — #E6E6E6) and **Strong Hairline** (`{colors.hairline-strong}` — #D0D0D0): The 1px dividers and input borders.

### Text
- **Ink** (`{colors.ink}` — #000000): Headlines and high-contrast body, the default text color.
- **Text** (`{colors.text}` — #333333): The standard paragraph gray.
- **Muted** (`{colors.text-muted}` — #666666): Secondary metadata.
- **Hint** (`{colors.hint}` — #757575): Placeholder and hint text.

### Semantic
- **Error** (`{colors.error}` — #D51F31): Validation and form-error text.
- **Disabled** (`{colors.disabled-bg}` — #E6E6E6 fill / `{colors.disabled-text}` — #B3B3B3 text): Disabled control state.
- **Tag** (`{colors.tag-bg}` — #D0D0D0 / `{colors.tag-checked}` — #4D4D4D): Filter-tag default and checked states.

### Brand Gradient
The brand uses no chrome-level gradient. The only color events beyond the core neutral + electric blue are the soft functional accents — `{colors.accent-pink}` (#E6A0C8) and `{colors.accent-pale-blue}` (#AAE6F0) — which appear exclusively inside data-illustration artwork (impact-report graphics, infographics), not as system surfaces.

## Typography

### Font Family
A single proprietary family does all the work:
- **McKinsey Sans** — a humanist sans used at every level, from the 92px display headline down to 12px captions. The system relies on a wide weight range: **300 (light)** for all large display type and body, **500 (medium)** for headings, **700 (bold)** for eyebrows and category labels.

Fallback stack: `"Helvetica Neue", Calibri, Corbel, Helvetica, Roboto, sans-serif` (with `TheSansArabic` and `Noto Sans JP` for non-Latin scripts).

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 92px | 300 | 96px | 0 | Largest marketing display headline |
| `{typography.display}` | 64px | 300 | 76.8px | 0 | Hero / page display headline (light) |
| `{typography.display-md}` | 44px | 300 | 52px | 0 | Section headlines (light) |
| `{typography.heading-lg}` | 36px | 500 | 43.2px | 0 | Bold sub-headers, job titles |
| `{typography.heading}` | 24px | 500 | 36px | 0 | Card and block headings |
| `{typography.heading-light}` | 24px | 300 | 28px | 0 | Light sub-headings on dark bands |
| `{typography.body-lg}` | 18px | 300 | 28px | 0 | Lead paragraphs, large inputs |
| `{typography.body}` | 16px | 300 | 24px | 0 | Default body |
| `{typography.body-sm}` | 14px | 400 | 20px | 0 | Secondary body, metadata |
| `{typography.button}` | 18px | 400 | 24px | 0 | Button labels |
| `{typography.eyebrow}` | 14px | 700 | 20px | 0.02em | Category eyebrows ("REPORT", "Consulting") |
| `{typography.caption}` | 12px | 400 | 16px | 0 | Captions, tags |

### Principles
The defining choice is **weight inversion against scale**: the bigger the type, the lighter it gets. Display headlines run at weight 300; only mid-size headings and job titles firm up to 500; bold (700) is reserved for the small, tracked-out category eyebrows. This produces the calm, editorial authority the brand is known for — never shouting, always large.

### Note on Font Substitutes
McKinsey Sans is proprietary — substitute with **Inter** or the brand's own fallback **Helvetica Neue**, preserving the weight discipline (300 for display, 500 for headings, 700 for eyebrows). A light-weight humanist sans is essential; a substitute that lacks a usable 300 weight loses the entire character.

## Layout

### Spacing System
- **Base unit**: 8px (0.5rem).
- **Tokens (front matter)**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 16px · `{spacing.md}` 24px · `{spacing.lg}` 32px · `{spacing.xl}` 40px · `{spacing.xxl}` 48px · `{spacing.section}` 64px · `{spacing.section-lg}` 80px.
- The scale is a strict 8px multiple ladder (4 / 8 / 16 / 24 / 32 / 40 / 48 / 56 / 64 / 72 / 80) — disciplined and consistent across every page.

### Grid & Container
Content sits in fixed page-wrapper widths (~1312px / 1216px / 928px / 768px). The homepage runs an editorial mosaic of full-bleed image cards in 2- and 3-column arrangements; careers runs a single-column job-listing stack. The dark bands (subscribe, footer) go full-bleed edge to edge.

### Whitespace Philosophy
Whitespace frames the light headlines generously — heroes are mostly air around one large, thin statement. Editorial cards, by contrast, are full-bleed and dense, image filling the frame to the sharp edges. The contrast between airy headline space and edge-to-edge imagery is deliberate.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1312px | Full editorial mosaic; multi-column card grids; ~1312px wrapper |
| Laptop | 928–1311px | Wrapper steps to 1216 / 928px; grids drop toward 2-up |
| Tablet | 768–927px | Wrapper 768px; nav condenses to a menu trigger; grids 2-up → 1-up |
| Mobile | < 768px | Single column; display type scales down sharply; full-width CTAs and inputs |

#### Touch Targets
Primary actions (`button-primary`) clear 44px height at 8/24px padding plus the 18px label. The `button-icon-radial` is a 48px circle. Search and select inputs are tall (16px padding) for comfortable touch.

#### Collapsing Strategy
The white top nav collapses its link cluster behind a hamburger trigger below the tablet breakpoint while keeping the "McKinsey & Company" wordmark and the search affordance. The editorial card mosaic reflows from 3-up to 2-up to a single stacked column; the dark subscribe band and footer stack their columns; large display headlines step down through the 92 → 64 → 44px ladder.

#### Image Behavior
Editorial photography is full-bleed inside sharp zero-radius rectangles, with a category eyebrow and headline overlaid in white over a darkened lower region. Data illustrations (impact-report artwork) sit inside white report cards. Images crop to fill rather than letterbox.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | No shadow; `{colors.hairline}` border or full-bleed color | Default cards, inputs, job rows, editorial frames |
| 1 — Band | Solid `{colors.deep-blue}` or `{colors.canvas-soft}` color block | Subscribe strip, footer, alternating sections |
| Image | Full-bleed photography with a dark gradient scrim under overlaid text | Editorial cards |

McKinsey's depth is almost entirely **flat**. There is no shadow vocabulary in the chrome — surfaces separate through color contrast (white card on soft-gray band, white text on deep-navy), 1px hairlines, and full-bleed imagery. The only "lift" is the tonal step between the white canvas and the deep-navy bands.

### Decorative Depth
Depth is editorial, not material: full-bleed photography with text-overlay scrims, the deep-navy band rhythm, and isometric data illustrations (which carry the cyan / pink / pale-blue functional accents). No drop shadows, no glows, no gradients in the chrome.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Buttons, inputs, cards, image frames — the dominant sharp-rectangle vocabulary |
| `{rounded.xs}` | 2px | Filter tags, small chips |
| `{rounded.sm}` | 4px | Minor utility containers |
| `{rounded.md}` | 8px | Occasional rounded panels |
| `{rounded.lg}` | 10px | Larger rounded containers |
| `{rounded.xl}` | 20px | Rare large rounded surfaces |
| `{rounded.full}` | 9999px | The circular radial icon button, avatar dots |

The system is defined by its sharpness: `{rounded.none}` is the default for virtually all chrome. The radius scale exists (2–20px) but is used sparingly — tags at 2px, the circular icon button at full. The contrast between the all-sharp chrome and the single perfect circle is the shape signature.

### Photography Geometry
All imagery is framed in sharp `{rounded.none}` rectangles, full-bleed to the frame edge. Editorial cards crop photography to fill; impact-report illustrations sit on white inside sharp report cards. Avatars and the radial icon button are the only circles (`{rounded.full}`).

## Components

> Hover states are not documented. Each spec covers Default and, where genuinely extracted, Pressed/Disabled states. Variants live as separate `components:` entries.

### Navigation

**`nav-bar`** — top navigation
- A white `{colors.surface}` bar with the "McKinsey & Company" wordmark, the primary menu in `{typography.body}` `{colors.ink}`, a search affordance, and "Sign in / Subscribe". Zero-radius, hairline-bottom-bordered, `{spacing.sm}` (16px) padding. Careers carries a secondary menu row and a light-gray "Employment Fraud Alert" `alert-bar` above it.

### Buttons

**`button-primary`** — primary CTA ("Explore Careers")
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button}`, padding `8px 24px`, rounded `{rounded.none}`. Disabled state in `button-primary-disabled` (`{colors.disabled-bg}` fill, `{colors.disabled-text}` label).

**`button-secondary`** — outlined blue button
- Background `{colors.surface}`, label `{colors.status-blue}`, 1px `{colors.primary}` border, type `{typography.button}`, padding `8px 24px`, rounded `{rounded.none}`.

**`button-tertiary`** — outlined black button
- Background `{colors.surface}`, label `{colors.ink}`, 1px `{colors.ink}` border, type `{typography.button}`, padding `8px 24px`, rounded `{rounded.none}`.

**`button-light`** — white button on imagery / dark bands ("Read the report", "Subscribe")
- Background `{colors.surface}`, label `{colors.ink}`, type `{typography.button}`, padding `8px 24px`, rounded `{rounded.none}`.

**`button-icon-radial`** — circular arrow icon button
- A solid `{colors.ink}` (black) circle with a white arrow glyph, rounded `{rounded.full}`, size 48px. The recurring "continue / explore" punctuation in heroes and cards — the brand's signature interactive mark.

### Inputs & Forms

**`search-input`** — job/insight search field (careers)
- Background `{colors.surface}`, text `{colors.ink}`, 1px `{colors.hairline-strong}` border, type `{typography.body-lg}`, padding `{spacing.sm}` (16px), rounded `{rounded.none}`. A magnifier icon sits at the left.

**`select-input`** — filter dropdown ("Locations")
- Background `{colors.surface}`, text `{colors.ink}`, 1px `{colors.hairline-strong}` border, type `{typography.body}`, padding `{spacing.sm}`, rounded `{rounded.none}`, chevron at the right.

### Cards & Containers

**`editorial-card`** — full-bleed image card
- A `{colors.ink}` / photography surface with a category eyebrow (`{typography.eyebrow}`) and a headline in `{colors.on-primary}` overlaid over the lower region, rounded `{rounded.none}`, padding `{spacing.md}` (24px). The homepage mosaic tile.

**`report-card`** — illustration + CTA card
- Background `{colors.surface}`, text `{colors.ink}`, type `{typography.body}`, rounded `{rounded.none}`, padding `{spacing.md}`. Holds a data illustration above a headline and a `button-light` ("Read the report").

**`feature-card`** + **`feature-card-elevated`** — content cards
- Background `{colors.surface}`, text `{colors.ink}`, 1px `{colors.hairline}` border, type `{typography.body}`, rounded `{rounded.none}`, padding `{spacing.md}`. The elevated variant drops the border for a soft band separation (the system is shadow-free).

### Signature Components

**`subscribe-band`** — newsletter strip
- Full-bleed `{colors.deep-blue}` band, white text `{colors.on-primary}`, type `{typography.body}`, rounded `{rounded.none}`, padding `{spacing.lg}` (32px). Holds an email input and an electric-blue `button-primary` ("Subscribe").

**`job-listing-row`** — careers result row
- Background `{colors.surface}`, type `{typography.body}`, 1px `{colors.hairline}` bottom border, padding `{spacing.lg}` (32px). A category eyebrow (`{typography.eyebrow}`), a bold job title (`{typography.heading-lg}`), a description, and a row of location text-links ending in a "+ N More" link.

**`tag`** + **`tag-checked`** — filter pills
- Default: `{colors.tag-bg}` fill, `{colors.text}` label. Checked: `{colors.tag-checked}` fill, white label. Type `{typography.caption}`, rounded `{rounded.xs}` (2px), padding `4px 8px`.

**`alert-bar`** — notice strip
- Full-width `{colors.canvas-soft}` band with `{colors.status-blue}` text in `{typography.body-sm}`, rounded `{rounded.none}`, padding `{spacing.sm}`. The careers "Employment Fraud Alert" lockup.

### Footer

**`footer`** — site footer
- Full-bleed `{colors.deep-blue}` band, white text `{colors.on-primary}`, type `{typography.body}`, padding `{spacing.section}` (64px). Multi-column link lists closing every page in the deep-navy anchor.

### Examples (illustrative)

> Auto-derived kit-mirror demonstration surfaces (`scripts/derive-examples-block.mjs`). Each `ex-*` entry references brand-native primitives so downstream consumers (`/preview-design`, `/generate-kit`) re-skin the same 10 surfaces consistently.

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
- Reserve `{colors.primary}` (electric blue) for action — CTAs, links, active accents — never as a decorative fill.
- Set large display headlines in McKinsey Sans at weight 300 (`{typography.display}`) — thin type at monumental scale is the brand voice.
- Keep all chrome razor-sharp at `{rounded.none}` — buttons, inputs, cards, and image frames are zero-radius rectangles.
- Use the black circular `button-icon-radial` (`{rounded.full}`) as the recurring "continue / explore" punctuation.
- Anchor dark moments with `{colors.deep-blue}` (#051C2C) bands — subscribe strip, footer, full-bleed editorial cards.
- Build depth from full-bleed photography, hairlines, and color contrast — not from shadows or gradients.
- Reserve bold weight (700) for small tracked-out category eyebrows (`{typography.eyebrow}`) only.

### Don't
- Don't round the chrome — rounded buttons or cards break the sharp-rectangle signature (only tags at 2px and the radial circle are exceptions).
- Don't set display headlines in a heavy weight — the light (300) display is the brand's defining character.
- Don't introduce a second flat accent beyond `{colors.primary}`; cyan and the soft functional accents belong inside illustrations only.
- Don't add drop shadows or gradients to chrome — the system is deliberately flat.
- Don't use `{colors.text}` gray for headlines or `{colors.primary}` blue for long-form body text.
- Don't tighten the spacing off the 8px ladder — the disciplined rhythm is part of the corporate restraint.
