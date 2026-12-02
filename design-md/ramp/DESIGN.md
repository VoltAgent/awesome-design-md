---
version: "DESIGN.md Pro"
name: Ramp Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/ramp"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Ramp. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Ramp's design language — a quiet, near-monochrome finance system on white and warm stone surfaces, set entirely in one regular-weight grotesque, where a single acid-lime fill marks every primary action and a charcoal fill marks every secondary one."

colors:
  primary: "#e4f222"
  on-primary: "#0c0a08"
  ink: "#0c0a08"
  ink-muted: "#6d6c6b"
  canvas: "#ffffff"
  canvas-soft: "#f4f2f0"
  hairline: "#d2cecb"
  hairline-soft: "#e5e7eb"
  card-border: "#dfdddb"
  charcoal: "#1a1919"
  on-charcoal: "#ffffff"
  on-charcoal-muted: "#a3a3a3"

typography:
  display:
    fontFamily: Lausanne
    fontSize: 64px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: 0
  heading-xl:
    fontFamily: Lausanne
    fontSize: 48px
    fontWeight: 400
    lineHeight: 50px
    letterSpacing: 0
  heading-lg:
    fontFamily: Lausanne
    fontSize: 40px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: 0
  heading-md:
    fontFamily: Lausanne
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0
  heading-sm:
    fontFamily: Lausanne
    fontSize: 24px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  title:
    fontFamily: Lausanne
    fontSize: 20px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0
  lead:
    fontFamily: Lausanne
    fontSize: 18px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body:
    fontFamily: Lausanne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-tight:
    fontFamily: Lausanne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0
  body-sm:
    fontFamily: Lausanne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  eyebrow:
    fontFamily: Lausanne
    fontSize: 10px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: 0.5px

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 12px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  block: 40px
  block-lg: 48px
  band: 64px
  band-lg: 80px
  section: 128px

components:
  announcement-bar:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-charcoal}"
    typography: "{typography.body-sm}"
    height: 40px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0px 20px
    height: 42px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 0px 20px
    height: 52px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
    height: 34px
  button-dark:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0px 20px
    height: 42px
  button-dark-sm:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-charcoal}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 12px 16px
    height: 34px
  button-soft:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0px 20px
    height: 42px
  text-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
  email-capture:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xl}"
    padding: 4px
  email-capture-input:
    textColor: "{colors.ink}"
    typography: "{typography.body-tight}"
    rounded: "{rounded.lg}"
    padding: 0px 16px 0px 20px
    height: 52px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 16px 0px 0px 24px
    height: 60px
  feature-card:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
  product-card:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
  pricing-tier:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.md}"
    padding: 40px 32px
  pricing-tier-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.md}"
    padding: 40px 32px
  tier-tab:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 16px
  tier-tab-featured:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 16px
  tier-tab-enterprise:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 16px
  comparison-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    padding: 16px 0px
  cta-banner:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
    padding: 64px
  logo-grid-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
  footer:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-charcoal}"
    typography: "{typography.body-sm}"
    padding: 128px 0px

  ex-pricing-tier:
    description: "Default pricing tier card, mirroring pricing-tier: white surface, hairline outline, 8px corners."
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.md}"
    padding: "{spacing.block} {spacing.xxl}"
  ex-pricing-tier-featured:
    description: "Featured tier, mirroring pricing-tier-featured: Ramp keeps it white and marks it with a 3px primary outline instead of a dark fill."
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.block} {spacing.xxl}"
  ex-product-selector:
    description: "What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery)."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-cart-drawer:
    description: "Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart)."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    item-divider: "{colors.hairline}"
  ex-app-shell-row:
    description: "Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm} {spacing.md}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.xl}"
    padding: "{spacing.block} {spacing.xxl}"
---


## Overview

Ramp reads like a well-kept ledger: white pages, warm stone panels and near-black type, with almost nothing decorative between them. The whole system runs on one regular-weight grotesque at every size, so hierarchy comes from scale and from a two-tone trick in headlines, where the first clause sits in full `{colors.ink}` and the continuation drops to `{colors.ink-muted}` in the same line.

Color is rationed. `{colors.primary}` (#e4f222), an acid lime, is the only chromatic brand color and it appears almost exclusively as a button fill or a highlight tab: the nav "See a demo", the hero "Get started for free", the featured pricing tier. Everything that is not the primary action is `{colors.charcoal}` (#1a1919), `{colors.canvas-soft}` (#f4f2f0) or white. Product mockups, photography and customer logos carry the rest of the visual interest.

Across the home, pricing, demo and products pages the rhythm is the same: a white canvas, a hero headline at 64px, stone-colored cards at a 12px radius, generous 128px section breaks, then a charcoal footer that the last white section overlaps with rounded corners.

**Key Characteristics:**
- One typeface, Lausanne, used at weight 400 everywhere; no bold headings.
- `{colors.primary}` reserved for primary action fills and the featured-tier accent.
- Two-tone headlines: lead clause in `{colors.ink}`, continuation in `{colors.ink-muted}`.
- Stone `{colors.canvas-soft}` cards at `{rounded.xl}` instead of shadows for grouping.
- Small, consistent action radii: `{rounded.sm}` (6px) for buttons and inputs, `{rounded.md}` (8px) for the large hero CTA and pricing tiers.
- Charcoal bookends: `{colors.charcoal}` announcement bar on top and footer at the bottom.
- Page rhythm: white hero → logo grid → stone product cards → photographic band → white editorial sections → stone CTA banner → charcoal footer.

## Colors

### Brand & Accent
- **Ramp Lime** (`{colors.primary}` — #e4f222): fill of every primary CTA, the featured pricing tab and the 3px border of the featured pricing tier.
- **On Lime** (`{colors.on-primary}` — #0c0a08): label color on lime fills.
- **Charcoal** (`{colors.charcoal}` — #1a1919): secondary CTA fill ("Get started", "Contact sales", "View Demo"), the announcement bar, the enterprise pricing tab and the footer.
- **On Charcoal** (`{colors.on-charcoal}` — #ffffff): labels and links on charcoal.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page background, pricing tiers, inputs.
- **Stone** (`{colors.canvas-soft}` — #f4f2f0): product and feature cards, the soft button, the free-tier tab, the CTA banner and the products-page hero band.
- **Hairline** (`{colors.hairline}` — #d2cecb): pricing tier outlines, input borders, comparison-table row rules.
- **Hairline Soft** (`{colors.hairline-soft}` — #e5e7eb): the customer logo grid lines.
- **Card Border** (`{colors.card-border}` — #dfdddb): the 1px outline on stone feature cards and the hero email capture.

### Text
- **Ink** (`{colors.ink}` — #0c0a08): headlines, body copy, nav labels.
- **Ink Muted** (`{colors.ink-muted}` — #6d6c6b): ink at 60% on white; headline continuations, subheads, card descriptions, feature lists, text links.
- **On Charcoal Muted** (`{colors.on-charcoal-muted}` — #a3a3a3): white at 60% on charcoal; footer legal copy and secondary footer links.

## Typography

### Font Family
Lausanne, a neutral Swiss grotesque, is the only brand face. It is used at weight 400 for every role, from the 64px display line to 10px eyebrows.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 64px | 400 | 64px | 0 | Page heroes ("Time is money. Save both.") |
| `{typography.heading-xl}` | 48px | 400 | 50px | 0 | Section statements |
| `{typography.heading-lg}` | 40px | 400 | 42px | 0 | Products page section titles |
| `{typography.heading-md}` | 28px | 400 | 32px | 0 | Two-tone section intros, plan names and prices |
| `{typography.heading-sm}` | 24px | 400 | 28px | 0 | Sub-section titles |
| `{typography.title}` | 20px | 400 | 26px | 0 | Card titles, hero subheads, CTA banner title |
| `{typography.lead}` | 18px | 400 | 24px | 0 | Hero supporting line |
| `{typography.body}` | 16px | 400 | 24px | 0 | Body copy, buttons, links |
| `{typography.body-tight}` | 16px | 400 | 22px | 0 | Card descriptions, testimonials, input text |
| `{typography.body-sm}` | 14px | 400 | 20px | 0 | Nav, footer, pricing feature lists |
| `{typography.eyebrow}` | 10px | 400 | 15px | 0.5px | Uppercase metric labels above the hero |

### Principles
Weight never changes, so emphasis comes from size and from color: a headline is split into a full-ink clause and a muted continuation instead of bold and regular. Tight line heights on display sizes (1.0 at 64px) keep large statements compact.

### Note on Font Substitutes
Lausanne is a commercial typeface. Inter is the closest open substitute; keep it at weight 400 and keep the tight display line height.

## Layout

### Spacing System
- **Base unit**: 8px, with 4px and 12px half-steps.
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 20px · `{spacing.xl}` 24px · `{spacing.xxl}` 32px · `{spacing.block}` 40px · `{spacing.block-lg}` 48px · `{spacing.band}` 64px · `{spacing.band-lg}` 80px · `{spacing.section}` 128px.
- Sections are separated by `{spacing.section}`; pricing tiers pad `{spacing.block}` × `{spacing.xxl}`; the CTA banner pads `{spacing.band}`.

### Grid & Container
A centered column about 1312px wide inside a 1440px viewport, with 64px side margins. Product cards run three-up, feature cards two-up then three-up, pricing three-up; the products page adds a left category rail beside a two-up card grid.

### Whitespace Philosophy
Large empty margins around few elements. Sections hold one statement and one action, and cards are separated by gutters rather than rules.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1280px | Full multi-column grids |
| Laptop | 1024–1279px | Narrower gutters, grids kept |
| Tablet | 768–1023px | Three-up grids drop to two-up; nav condenses |
| Mobile | < 768px | Single column; nav collapses to a menu; pricing tiers stack |

#### Touch Targets
`{component.button-primary}` and `{component.button-dark}` are 42px tall and `button-primary-lg` 52px; the 34px nav buttons sit inside a taller bar.

#### Collapsing Strategy
Grids collapse from three to two to one column, the hero email capture stacks its input above `button-primary-lg`, and the nav links fold into a menu while the lime CTA stays visible.

#### Image Behavior
Product mockups and photography sit inside `{rounded.xl}` frames and scale with their card; customer photography is full-bleed inside its frame.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat `{colors.canvas}` | Page background |
| 1 | Flat `{colors.canvas-soft}` fill | Product and feature cards, CTA banner |
| 2 | 1px `{colors.hairline}` or `{colors.card-border}` outline | Pricing tiers, feature cards, inputs |

Ramp uses no drop shadows on its own surfaces; depth comes from the stone fill against white and from hairline outlines.

### Decorative Depth
The CTA banner carries a pale lime diagonal-stripe artwork on its right edge, and the personalization section sits on a soft grey photographic texture. The hero mockup area uses a faint dotted grid behind the product screenshot.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Logo grid cells, table rows |
| `{rounded.xs}` | 4px | Small inline tags |
| `{rounded.sm}` | 6px | Buttons, inputs, nav CTAs |
| `{rounded.md}` | 8px | Large hero CTA, pricing tiers, tier tabs |
| `{rounded.lg}` | 10px | Email capture input |
| `{rounded.xl}` | 12px | Cards, CTA banner, media frames, email capture wrapper |
| `{rounded.full}` | 9999px | Video play pills |

### Photography Geometry
Customer portraits and product media sit in `{rounded.xl}` frames, usually in a 1:1 or 4:3 crop beside a testimonial; logos are monochrome in a square grid.

## Components

### Buttons

**`button-primary`** — the lime CTA used in sections and on pricing.
- Background `{colors.primary}`, label `{colors.on-primary}`, type `{typography.body}`, rounded `{rounded.sm}`, padding 0 20px, 42px tall.

**`button-primary-lg`** — the hero "Get started for free" that sits inside the email capture.
- Same fill as `button-primary`, rounded `{rounded.md}`, 52px tall.

**`button-primary-sm`** — the nav "See a demo".
- `{colors.primary}` fill, `{typography.body-sm}`, rounded `{rounded.sm}`, padding 12px 16px, 34px tall.

**`button-dark`** — the charcoal secondary action ("Contact sales", "View Demo", "Get my recommendations").
- Background `{colors.charcoal}`, label `{colors.on-charcoal}`, rounded `{rounded.sm}`, padding 0 20px.

**`button-dark-sm`** — the nav "Get started".
- `{colors.charcoal}` fill, `{typography.body-sm}`, rounded `{rounded.sm}`, padding 12px 16px.

**`button-soft`** — the stone tertiary action ("View Demo" beside a lime CTA, the free tier's "Get started for free").
- Background `{colors.canvas-soft}`, label `{colors.ink}`, rounded `{rounded.sm}`, padding 0 20px.

**`text-link`** — "Read the report →", "Learn more →".
- `{colors.ink-muted}`, `{typography.body}`, followed by a small arrow; no underline.

### Cards & Containers

**`feature-card`** — the large product tiles on the home page ("Cards & Expenses that handle themselves").
- `{colors.canvas-soft}` fill, 1px `{colors.card-border}` outline, `{rounded.xl}`. A two-tone `{typography.title}` heading at the top left, a small white arrow button at the top right, and a product mockup bleeding off the bottom.

**`product-card`** — the products page tiles ("Corporate cards", "Expense management").
- `{colors.canvas-soft}` fill, no outline, `{rounded.xl}`. Title in `{typography.body}` ink, description in `{typography.body-tight}` `{colors.ink-muted}`, then a `text-link`.

**`pricing-tier`** — the Free and Enterprise plan columns.
- `{colors.canvas}` fill, 1px `{colors.hairline}` outline, `{rounded.md}`, padding 40px 32px. Plan name and price in `{typography.heading-md}` (price in `{colors.ink-muted}`), an email field, a full-width button, a hairline divider, then a `{typography.body-sm}` feature list with check icons.

**`pricing-tier-featured`** — the Plus column.
- Same as `pricing-tier` with a 3px `{colors.primary}` outline instead of the hairline. Unlike the common dark featured card, Ramp keeps the featured tier white and marks it only with the lime border and tab.

**`tier-tab`** — the label straddling the top edge of each pricing tier ("AI-assisted").
- `{colors.canvas-soft}` fill, `{typography.body}`, `{rounded.md}`, padding 4px 16px.

**`tier-tab-featured`** — "AI-powered" on the Plus tier: `{colors.primary}` fill, `{colors.on-primary}` label.

**`tier-tab-enterprise`** — "AI-tailored" on the Enterprise tier: `{colors.charcoal}` fill, `{colors.on-charcoal}` label.

**`comparison-row`** — the feature comparison table on pricing.
- `{colors.canvas}`, a 1px `{colors.hairline}` bottom rule, padding 16px 0, label in `{colors.ink-muted}` with a dotted underline. Group headers sit on a 1px `{colors.ink}` rule.

**`cta-banner`** — "See what agents can automate."
- `{colors.canvas-soft}` fill, `{rounded.xl}`, padding 64px; `{typography.title}` heading, muted supporting line, a `button-dark` on the right and the lime stripe artwork behind it.

**`logo-grid-cell`** — the customer logo grid on the home page.
- `{colors.canvas}` cells divided by `{colors.hairline-soft}` lines, monochrome logos in `{colors.ink-muted}`, one cell replaced by a photographic customer story card.

### Inputs & Forms

**`email-capture`** — the hero and footer "What's your work email?" group.
- A `{colors.canvas}` wrapper with a 1px `{colors.card-border}` outline, `{rounded.xl}` and 4px padding, holding `email-capture-input` and `button-primary-lg` side by side.

**`email-capture-input`** — the field inside it: transparent, `{typography.body-tight}`, `{rounded.lg}`, padding 0 16px 0 20px, 52px tall.

**`text-input`** — standalone fields ("Company website", pricing email fields).
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{rounded.sm}`, 60px tall with the label floating at the top (padding 16px 0 0 24px).

### Navigation

**`announcement-bar`** — a 40px `{colors.charcoal}` strip above the nav with one `{typography.body-sm}` line in `{colors.on-charcoal}` and an underlined link.

**`nav-bar`** — `{colors.canvas}` bar: the Ramp wordmark, five `{typography.body-sm}` menu items (Products, Customers, Partners, Resources with chevrons, then Pricing), and on the right "Sign in", `button-primary-sm` and `button-dark-sm`.

**`footer`** — `{colors.charcoal}`, padding 128px 0. Six link columns in `{typography.body-sm}`, `{colors.on-charcoal}` headings and `{colors.on-charcoal-muted}` links, a hairline divider, legal copy, and a dark version of `email-capture`. The last white section above it ends with rounded bottom corners that overlap the charcoal.

### Signature Components

The two-tone headline (ink clause + muted continuation) and the lime-bordered featured pricing tier are Ramp's most recognizable patterns; both are covered by the typography roles and `pricing-tier-featured` above.

### Examples (illustrative)

> Illustrative demonstration surfaces. Each `ex-*` entry is composed only from the brand-native tokens and components above, so these example screens are re-skinned with the brand's own colors, type and radii.

**`ex-pricing-tier`** — Default pricing tier card, mirroring `pricing-tier`: white surface, hairline outline, 8px corners.
- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-pricing-tier-featured`** — Featured tier, mirroring `pricing-tier-featured`: white with a 3px `{colors.primary}` outline instead of a dark fill.
- Properties: `backgroundColor`, `textColor`, `rounded`, `padding`

**`ex-product-selector`** — What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery).
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-cart-drawer`** — Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart).
- Properties: `backgroundColor`, `rounded`, `padding`, `item-divider`

**`ex-app-shell-row`** — Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator.
- Properties: `backgroundColor`, `activeIndicator`, `rounded`, `padding`

**`ex-auth-form-card`** — Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside.
- Properties: `backgroundColor`, `rounded`, `padding`

## Do's and Don'ts

### Do
- Use `{colors.primary}` only as the fill of the main action on a surface, or to mark the featured pricing tier.
- Pair every lime action with a charcoal or stone alternative, never with a second lime button.
- Keep all text at weight 400 and build emphasis with size and the ink / muted split.
- Group content on `{colors.canvas-soft}` cards at `{rounded.xl}` instead of shadows.
- Keep buttons and inputs at `{rounded.sm}`; reserve `{rounded.md}` for the large hero CTA and pricing tiers.
- Separate sections with `{spacing.section}` and let each hold one statement and one action.

### Don't
- Don't use `{colors.primary}` for text, icons or large background areas.
- Don't add drop shadows to cards or buttons.
- Don't bold headlines or mix in a second typeface.
- Don't invert the featured pricing tier to a dark card; it stays white with a lime outline.
- Don't round buttons into pills; full rounding is only for small video controls.
- Don't introduce extra accent hues; the palette is lime, charcoal, stone and ink.
