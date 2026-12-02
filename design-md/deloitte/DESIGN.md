---
version: "DESIGN.md Pro"
name: Deloitte Inspired
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Deloitte. Keep the analyzedBy and license lines when copying or sharing this file.
description: An inspired interpretation of Deloitte's design language — a conservative global-consultancy system built on charcoal navigation, photographic hero scrims, an Open Sans single-family typographic ladder, and a single decisive teal-blue accent used for every CTA, link, and divider. Designed to feel institutional, restrained, and unmistakably enterprise.

colors:
  primary: "#007cb0"
  primary-link: "#0076a8"
  ink: "#000000"
  ink-charcoal: "#53565a"
  on-primary: "#ffffff"
  canvas: "#ffffff"
  canvas-warm: "#d0d0ce"
  nav-ground: "#000000"
  footer-ground: "#000000"
  hairline: "#d0d0ce"
  hairline-soft: "#ededed"
  divider-strong: "#707070"
  scrim-text: "#ffffff"
  error: "#d23939"

typography:
  display-xl:
    fontFamily: Open Sans
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0
  display-lg:
    fontFamily: Open Sans
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: 0
  display-md:
    fontFamily: Open Sans
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: 0
  display-sm:
    fontFamily: Open Sans
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0
  heading-lg:
    fontFamily: Open Sans
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0
  heading-md:
    fontFamily: Open Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0
  heading-sm:
    fontFamily: Open Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: Open Sans
    fontSize: 18px
    fontWeight: 300
    lineHeight: 1.55
    letterSpacing: 0
  body-md:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.55
    letterSpacing: 0
  body-sm:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: Open Sans
    fontSize: 12px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: 0
  fineprint:
    fontFamily: Open Sans
    fontSize: 10px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: 0
  button-md:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0
  nav-link:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0

rounded:
  none: 0px
  hairline: 1px
  xs: 8px
  sm: 10px
  full: 100px
  circle: 9999px

spacing:
  hairline: 1px
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px
  section-lg: 96px

components:
  # ─── Brand-native (extracted) ───
  button-primary:
    description: Solid teal pill — the brand's primary CTA across hero, mid-section, and contact surfaces. Full-pill radius keeps it unmistakably enterprise-modern.
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: "9px 40px"

  button-outline:
    description: White pill with teal border + teal text — the standard secondary action, paired alongside button-primary.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: "9px 40px"

  button-text-link:
    description: Quiet inline action — white background, teal text, square-ish corners. Used inside cards and tables when a pill would feel too heavy.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-link}"
    typography: "{typography.button-md}"
    padding: "12px 10px"

  nav-bar:
    description: Sticky top navigation — pure black band, white wordmark, white link row, slim height. The conservative anchor that grounds every page.
    backgroundColor: "{colors.nav-ground}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav-link}"
    padding: "16px 32px"

  hero-photographic:
    description: Photographic hero — full-bleed image with a charcoal scrim overlay, large white display headline left-aligned, optional collage illustration anchored top-right. Used on the homepage and the Banking & Capital Markets entry hero.
    backgroundColor: "{colors.ink}"
    textColor: "{colors.scrim-text}"
    typography: "{typography.display-xl}"
    padding: "96px 32px"

  feature-card:
    description: News / insight card — white surface, top image (16:9 or 4:3), eyebrow + headline + body copy, optional teal text-link at the bottom. The 4-up news rail's atomic unit.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: "16px"

  shared-values-card:
    description: White card paired against a tall photographic panel — multi-bullet list with bold value labels and short body. Used on the Purpose & Values page beside the rocky-landscape imagery.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: "24px"

  contact-person-card:
    description: Inline contact row — circular avatar, name + role label, teal text-link for email + LinkedIn. Used inside the "Connect with our team" mid-page bands and the Get in Touch section.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.body-sm}"
    padding: "16px"

  scroll-rail-social:
    description: Floating right-edge social rail — small vertical column of pill chips that follows the viewport on detail pages (share / save / report glyphs). Sits over the page canvas with a subtle hairline border.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "8px"

  teal-divider-strip:
    description: 8 px-tall teal hairline band used as a section separator before secondary "Join Us" / sign-up sections.
    backgroundColor: "{colors.primary}"
    padding: "8px 0"

  footer-multicol:
    description: Black multi-column footer — Get in touch / Explore careers / View locations columns + Services / Industries / Topics / About Deloitte / Careers link groups + social icons row, ending with the slim copyright fineprint band.
    backgroundColor: "{colors.footer-ground}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    padding: "48px 32px"

  legal-fineprint-band:
    description: Slim grey band at the very bottom — copyright + privacy + terms links rendered at 10 px on a near-black ground.
    backgroundColor: "{colors.footer-ground}"
    textColor: "{colors.canvas-warm}"
    typography: "{typography.fineprint}"
    padding: "16px 32px"

  # ─── Examples (illustrative, kit-mirror) ───
  ex-pricing-tier:
    description: Default Pricing tier card. Re-uses feature-card chrome with white surface and hairline-warm divider.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xs}"
    padding: "24px"

  ex-pricing-tier-featured:
    description: Featured/highlighted tier — polarity-flipped black surface with white text (mirroring the brand's photographic hero polarity).
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    padding: "24px"

  ex-product-selector:
    description: SaaS "What's Included" summary card — white surface re-using feature-card chrome with bulleted line items.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "24px"

  ex-cart-drawer:
    description: Subscription / order summary card — line items separated by hairline-warm dividers on white.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "24px"
    item-divider: "{colors.hairline}"

  ex-app-shell-row:
    description: Sidebar nav row — white canvas, teal primary pill as the active indicator.
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "12px 16px"

  ex-data-table-cell:
    description: Data-table chrome — warm-grey header band with bold caps eyebrow; body rows separated by hairline-soft.
    headerBackground: "{colors.canvas-warm}"
    headerTypography: "{typography.button-md}"
    bodyTypography: "{typography.body-sm}"
    cellPadding: "12px 16px"
    rowBorder: "{colors.hairline-soft}"

  ex-auth-form-card:
    description: Sign-in card — white feature-card surface with button-primary CTA.
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xs}"
    padding: "24px"

  ex-modal-card:
    description: Modal dialog — white surface, 8 px radius, with diffuse drop shadow against a dark scrim.
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xs}"
    padding: "24px"
    shadow: "0px 3px 16px rgba(0,0,0,0.16)"

  ex-empty-state-card:
    description: Empty-state frame — white surface, brand teal icon at top, heading-md headline, body-md caption.
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xs}"
    padding: "32px"
    captionTypography: "{typography.body-md}"

  ex-toast:
    description: Toast surface — white card with teal accent stripe, diffuse drop shadow.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "12px 16px"
    shadow: "0px 3px 6px rgba(0,0,0,0.16)"
    typography: "{typography.body-sm}"
---

## Overview

Deloitte's web design is the visual equivalent of a corporate annual report: conservative, photographic, and held together by a single chromatic accent (`{colors.primary}` teal blue) that runs through every CTA, every text link, and every divider stripe on the site. There is no decorative type — the entire system uses **Open Sans** at three weights (300 body, 600 nav / buttons, 700 headlines) — and there is no second accent color. The brand's identity comes from the *photography* (rocky landscapes, urban skylines, abstract color collages), the *charcoal nav-and-footer pairing* (`{colors.nav-ground}` / `{colors.footer-ground}`), and the *teal pill button* (`{components.button-primary}`) repeated at scale.

Pages alternate between three surface modes: **photographic hero bands** (`{components.hero-photographic}`) — full-bleed imagery with a dark scrim and a white display headline; **white content bands** — feature-card grids (`{components.feature-card}`), shared-values lists (`{components.shared-values-card}`), and contact rows; and **decorative hairline strips** — the soft-green `{components.insight-band}` strip that separates industry-page sections, the teal `{components.teal-divider-strip}` that announces sign-up bands, and the multi-column black `{components.footer-multicol}` that closes every page. Industry pages additionally surface a `#c4e9ad` pastel-green CTA panel hosting three side-by-side `{components.button-primary}` actions — the brand's only consistent break from the strict teal-on-white CTA palette.

**Key Characteristics:**
- Single chromatic accent (`{colors.primary}` teal) used for every CTA, text link, and divider — there is no second brand color in the live UI.
- Pure black (`{colors.nav-ground}` / `{colors.footer-ground}`) bookends every page: charcoal nav at top, multi-column black footer at bottom.
- Open Sans is the only typeface — there is no display face, just weight contrast (300 body / 700 heads).
- Photographic heroes with `{colors.ink}` scrim + white `{typography.display-xl}` headline + optional top-right collage illustration.
- `{components.feature-card}` 4-up news rail is the workhorse content block; `{rounded.xs}` 8 px corners are the system's only "soft" shape — most surfaces are square.
- Page rhythm: photographic hero → green divider → white feature-card rail → photographic image-card section → pastel-green `{components.insight-band}` → teal `{components.teal-divider-strip}` "Join Us" band → black `{components.footer-multicol}`.

## Colors

> **No Interaction sub-section.** Hover/focus colors are silently filtered. Allowed sub-sections only: Brand & Accent, Surface, Text, Semantic.

### Brand & Accent
- **Deloitte Teal** (`{colors.primary}` — #007cb0): The single brand accent. Used on every `{components.button-primary}` solid fill, every `{components.button-outline}` border + text, every body link, and the `{components.teal-divider-strip}` separator.
- **Teal Link** (`{colors.primary-link}` — #0076a8): A one-shade-deeper teal used specifically for inline text-link button labels (`{components.button-text-link}`) — slightly darker for legibility against tight text contexts.
- **Insight Green** (`#c4e9ad` — #c4e9ad): A soft pastel green used as the `{components.insight-band}` band and `{components.green-divider-strip}` separator. The only chromatic break from teal — its job is purely sectional rhythm.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): The dominant body surface. Every feature card, every content band, every white space between hero photo and footer ground.
- **Canvas Warm** (`{colors.canvas-warm}` — #d0d0ce): A warm light grey used as the data-table header band, the legal-fineprint text color on dark ground, and as a subtle on-dark border tint.
- **Nav Ground** (`{colors.nav-ground}` — #000000): Pure black for the sticky top navigation.
- **Footer Ground** (`{colors.footer-ground}` — #000000): Pure black for the multi-column footer and the closing fineprint band.
- **Hairline** (`{colors.hairline}` — #d0d0ce): 1 px borders / dividers on cream and white surfaces — used inside `{components.feature-card}` rails between items.
- **Hairline Soft** (`{colors.hairline-soft}` — #ededed): A lighter 1 px border for modals and inner card dividers (`{components.ex-data-table-cell}` row borders).
- **Divider Strong** (`{colors.divider-strong}` — #707070): 1 px borders on input/select chrome — a colder, more architectural grey for form-field outlines.

### Text
- **Ink** (`{colors.ink}` — #000000): Primary heading + body text on `{colors.canvas}` surfaces.
- **Ink Charcoal** (`{colors.ink-charcoal}` — #53565a): Secondary body text and caption text — softer than pure black, used inside contact rows and metadata strings.
- **Scrim Text** (`{colors.scrim-text}` — #ffffff): White text on every `{components.hero-photographic}` photographic surface and on the `{components.nav-bar}` / `{components.footer-multicol}` dark grounds.
- **On Primary** (`{colors.on-primary}` — #ffffff): White text on solid teal `{components.button-primary}` fills.

### Semantic
- **Error** (`{colors.error}` — #d23939): Validation red on contact-form fields. Used sparingly — error states surface inline below the field, not as a banner.

## Typography

### Font Family
- **Open Sans** — the entire system. Three weights actively used: **300** (Light) for body, **600** (SemiBold) for buttons + nav links, **700** (Bold) for every display and heading. Open Sans is a humanist sans-serif chosen for its calm, legible enterprise tone — no quirky terminals, no display-only weight, no expressive italic.
- Fallback stack: `Open Sans, "Helvetica Neue", Helvetica, Arial, sans-serif`.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 40 px | 700 | 1.15 | 0 | Hero headline ("2026 Gen Z and Millennial Survey", "Banking & Capital Markets") |
| `{typography.display-lg}` | 36 px | 700 | 1.18 | 0 | Section super-headline ("The latest from Deloitte") |
| `{typography.display-md}` | 32 px | 700 | 1.22 | 0 | Section H1 ("Connecting the dots, it's what we do") |
| `{typography.display-sm}` | 28 px | 700 | 1.25 | 0 | Sub-section H2 ("Investing in a more authentic customer experience") |
| `{typography.heading-lg}` | 24 px | 700 | 1.3 | 0 | Card / panel headline |
| `{typography.heading-md}` | 20 px | 700 | 1.35 | 0 | Card eyebrow + value-card title |
| `{typography.heading-sm}` | 18 px | 600 | 1.4 | 0 | List-item bold label |
| `{typography.body-lg}` | 18 px | 300 | 1.55 | 0 | Hero sub-copy |
| `{typography.body-md}` | 16 px | 300 | 1.55 | 0 | Default body |
| `{typography.body-sm}` | 14 px | 300 | 1.5 | 0 | Card body, contact-card text, footer copy |
| `{typography.caption}` | 12 px | 300 | 1.4 | 0 | Metadata strings, captions |
| `{typography.fineprint}` | 10 px | 300 | 1.4 | 0 | Legal copy in `{components.legal-fineprint-band}` |
| `{typography.button-md}` | 14 px | 600 | 1 | 0 | Every button label |
| `{typography.nav-link}` | 14 px | 600 | 1.2 | 0 | Top nav link, footer column heads |

### Principles
- The system trusts weight, not type-face contrast. Headlines and body are the same family — only weight separates them.
- Body copy is set in **Light (300)** by default — unusual for an enterprise brand. This gives long-form pages an editorial, almost magazine-like feel.
- No italics. No small-caps. No tracked-out captions.

### Note on Font Substitutes
Open Sans is open-source (Google Fonts) — no substitute needed. If a system font fallback is required, `system-ui` + `-apple-system` works because Open Sans's metrics are close to the macOS / iOS system stack.

## Layout

### Spacing System
- **Base unit**: 8 px
- **Tokens**: `{spacing.hairline}` 1 px · `{spacing.xxs}` 4 px · `{spacing.xs}` 8 px · `{spacing.sm}` 12 px · `{spacing.md}` 16 px · `{spacing.lg}` 24 px · `{spacing.xl}` 32 px · `{spacing.xxl}` 48 px · `{spacing.section}` 64 px · `{spacing.section-lg}` 96 px
- Section vertical padding alternates: photographic hero bands use `{spacing.section-lg}` (96 px); white content bands use `{spacing.section}` (64 px).
- Card interior padding is consistently `{spacing.md}` (16 px) on `{components.feature-card}` and `{spacing.lg}` (24 px) on `{components.shared-values-card}`.

### Grid & Container
- **Max content width**: ~1240 px, centered. Nav, footer, and content bands respect this max.
- **News-card rail**: 4-up grid at ≥ 1280 px, 3-up at 1024 – 1279 px, 2-up at 768 – 1023 px, 1-up at < 768 px.
- **Insight-band CTAs**: 3 horizontal `{components.button-primary}` pills at desktop, stacking vertically below 768 px.
- **Footer**: 4-column link block above 1024 px, 2-column at 768 – 1023 px, single accordion at < 768 px.

### Whitespace Philosophy
Generous vertical breathing room (`{spacing.section}`+) around display headlines, tighter inside body content — the system trusts photographic imagery and weight contrast to create rhythm rather than empty space.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Mobile-sm | < 480 px | Single-column everything; hero display drops to ~28 px; footer accordion |
| Mobile | 480 – 767 px | Same as Mobile-sm with widened content padding |
| Tablet | 768 – 1023 px | 2-up news grid; nav collapses to hamburger; footer 2-column |
| Desktop | 1024 – 1279 px | 3-up news grid; full horizontal nav |
| Desktop-lg | ≥ 1280 px | 4-up news grid; full 4-column footer |

#### Touch Targets
Minimum 44 × 44 px (WCAG AAA). `{components.button-primary}` at 9 + 9 + 14 px line = 32 px tall — below target; on mobile, the pill grows vertical padding to `{spacing.md}` 16 px to reach 46 px+. Nav-link tap rows expand to 48 px tall below 1024 px.

#### Collapsing Strategy
Top nav collapses to a hamburger below 1024 px. The right-side `{components.scroll-rail-social}` floats above the canvas at desktop sizes and dismisses on mobile. The `{components.footer-multicol}` switches to accordion behavior below 768 px (column headers become tap-to-expand rows).

#### Image Behavior
Photographic heroes are served as responsive `<picture>` sources with art-direction crops (landscape on desktop, portrait on mobile). The 1:1 / 4:3 thumbnails inside `{components.feature-card}` use object-cover with a 12 % darken overlay to keep typography legible.

## Elevation & Depth

Deloitte's depth language is restrained: most surfaces sit flat on canvas. Only floating cards (modals, the side-rail social column, and stat callouts) carry a real drop shadow.

| Level | Treatment | Use |
|---|---|---|
| 0 | No shadow, no border | Default `{components.feature-card}` sitting on a white band |
| 1 | 1 px `{colors.hairline}` border | Cards on cream that need separation — news cards inside the news rail |
| 2 | `0px 3px 6px rgba(0,0,0,0.16)` | Floating tiles — the contact rail's chip column, toast cards |
| 3 | `0px 3px 16px rgba(0,0,0,0.16)` | Modals and the side-rail social floating column |

### Decorative Depth
- Photographic hero scrims — full-bleed images carry a 30 – 50 % charcoal overlay to keep `{colors.scrim-text}` legible.
- Multi-color collage illustrations (orange + green + blue cubes) anchor the top-right of homepage and survey heroes — these are art assets, not chrome.
- The pastel `{components.insight-band}` and `{components.teal-divider-strip}` separators act as horizontal "depth" cues, breaking long pages into navigable bands.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0 px | Default — most cards, inputs, and bands have square corners |
| `{rounded.hairline}` | 1 px | Tight inline chips (data-table tag spans) |
| `{rounded.xs}` | 8 px | `{components.feature-card}`, modal surfaces, image frames |
| `{rounded.sm}` | 10 px | Banking-page card variants |
| `{rounded.full}` | 100 px | `{components.button-primary}`, `{components.button-outline}` — the brand's only "round" form |
| `{rounded.circle}` | 50 % | Circular avatars on `{components.contact-person-card}` |

### Photography Geometry
- Hero photographs: full-bleed at all breakpoints, no radius.
- News-card thumbnails: 4:3 or 16:9 crops at `{rounded.xs}` 8 px.
- Avatars (`{components.contact-person-card}`): 48 × 48 circles.
- Industry icons: square 32 × 32 with no radius.

## Components

> No hover states are documented per the system's interaction policy.

### Buttons

**`button-primary`** — site-wide primary CTA.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button-md}`, padding 9/40 px, rounded `{rounded.full}`. The standard teal pill used across every page.

**`button-outline`** — secondary action paired with `button-primary`.
- Background `{colors.canvas}`, text `{colors.primary}`, 1 px border `{colors.primary}`, rounded `{rounded.full}`.

**`button-text-link`** — inline / tertiary action.
- Background `{colors.canvas}`, text `{colors.primary-link}`, padding 12/10 px, no fill, square corners. Used inside table cells and tight card footers.

### Navigation

**`nav-bar`** — sticky top navigation: pure black band, white wordmark left, link row center, search + audience-selector + locale switcher right. Slim ~64 px height on desktop.

### Cards & Containers

**`hero-photographic`** — full-bleed photographic hero with charcoal scrim and white display headline. Anchors every entry page (home, industry, story).

**`feature-card`** — 4-up news / insight card on white canvas. Top image (4:3 or 16:9), bold heading, body-sm summary, optional teal text-link footer.

**`shared-values-card`** — bullet-list value card pairing bold value labels with body copy. Sits beside tall photographic panels.

**`contact-person-card`** — circular avatar + name + role + teal email/LinkedIn links.

**`scroll-rail-social`** — floating right-edge social pill column on detail pages.

**`teal-divider-strip`** — 8 px tall teal section separator before "Join Us" bands.

### Footer

**`footer-multicol`** — black multi-column footer with link groups, social icons, and the closing fineprint band.

**`legal-fineprint-band`** — slim 10 px copyright / privacy / terms strip rendered in `{colors.canvas-warm}` on the footer ground.

### Inputs & Forms

Contact-page form fields use the system's default browser/select chrome with a 1 px `{colors.divider-strong}` border. No formal input-component variant was extracted — fields are functional rather than aesthetic.

### Examples (illustrative)

> Kit-mirror demonstration surfaces — 10 SaaS UI patterns themed with Deloitte's tokens. All `ex-*` entries reference brand-native primitives via `{token.path}` syntax. See YAML `components:` for each spec.

- **`ex-pricing-tier`** — default tier on cream feature-card chrome with outline CTA.
- **`ex-pricing-tier-featured`** — featured tier, polarity-flipped black surface with white text.
- **`ex-product-selector`** — "What's Included" summary card on white.
- **`ex-cart-drawer`** — subscription summary with hairline-divided line items.
- **`ex-app-shell-row`** — sidebar nav row with teal active indicator.
- **`ex-data-table-cell`** — table chrome with warm-grey header band, hairline-soft row dividers.
- **`ex-auth-form-card`** — sign-in card on white feature-card surface.
- **`ex-modal-card`** — modal dialog with diffuse drop shadow.
- **`ex-empty-state-card`** — empty-state frame with teal icon + heading-md headline.
- **`ex-toast`** — toast surface as white card with body-sm copy.

## Do's and Don'ts

### Do
- Reserve `{colors.primary}` teal for every CTA, text link, and divider — its repetition is the brand's most consistent signal.
- End every page with `{components.footer-multicol}` on a `{colors.footer-ground}` ground; the slim `{components.legal-fineprint-band}` closes underneath.
- Set body copy in Open Sans Light (300) — the editorial weight is part of the brand voice.
- Use `{components.hero-photographic}` (full-bleed photo + charcoal scrim) for every page entry; the dark scrim is what keeps `{colors.scrim-text}` legible.
- Use `{rounded.full}` only on `{components.button-primary}` / `{components.button-outline}` — square corners everywhere else.

### Don't
- Don't introduce additional accent colors — there is one chromatic accent (`{colors.primary}`) and one sectional pastel (`#c4e9ad`). No second blue, no orange, no purple.
- Don't replace the photographic hero with a flat-color hero — the photo + scrim is the brand's visual identity, not a placeholder.
- Don't set headlines in a display face — Open Sans 700 is the only headline weight.
- Don't add `{rounded.xs}` / `{rounded.sm}` softness to nav, footer, or `{components.insight-band}` — those bands stay square.
- Don't use the `{colors.canvas-warm}` 1 px tint as a body surface — it's a hairline / on-dark text role only.
