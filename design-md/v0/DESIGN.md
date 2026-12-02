---
version: "DESIGN.md Pro"
name: v0 Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with v0. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of v0's design language — a near-monochrome product site on an off-white canvas, where a single prompt box carries the home page, Geist headlines run with tight negative tracking, every surface is a white panel edged by a faint hairline, and the only filled color is a near-black pill or square-cornered button."

colors:
  primary: "#171717"
  on-primary: "#ffffff"
  canvas: "#fafafa"
  surface: "#ffffff"
  surface-muted: "#f2f2f2"
  hairline: "#ebebeb"
  hairline-strong: "#e4e4e7"
  input-border: "#c9c9c9"
  ink: "#171717"
  ink-black: "#000000"
  ink-muted: "#4d4d4d"

typography:
  display-xl:
    fontFamily: Geist
    fontSize: 72px
    fontWeight: 600
    lineHeight: 72px
    letterSpacing: -4.32px
  display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: 450
    lineHeight: 64px
    letterSpacing: -3.84px
  heading-xl:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: 450
    lineHeight: 56px
    letterSpacing: -3.36px
  heading-statement:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: 600
    lineHeight: 56px
    letterSpacing: -2.88px
  heading-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -1.28px
  quote:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -1.28px
  heading-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.96px
  heading-md-book:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: 450
    lineHeight: 32px
    letterSpacing: -0.96px
  card-title:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.4px
  faq-question:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0
  lead:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-app:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  table-model:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.32px
  label:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  nav-link:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  button-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  caption:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  fine-print:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  badge:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
  mono:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0

rounded:
  none: 0px
  xxs: 2px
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
  block: 64px
  band: 80px
  section: 144px

components:
  button-header-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0 12px
    height: 32px
  button-header-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0 12px
    height: 32px
  button-pill-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 40px
  button-pill-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 40px
  button-pill-large:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 0 20px
    height: 48px
  button-browse:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 16px
    height: 40px
  button-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 8px
    height: 32px
  button-send-disabled:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.input-border}"
    rounded: "{rounded.sm}"
    size: 28px
  button-icon-round:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.full}"
    size: 32px
  chip-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  announcement-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.full}"
    padding: 0 8px 0 12px
    height: 32px
  badge-popular:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 2px 8px
    height: 20px
  prompt-box:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 12px
    height: 108px
  model-menu-button:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    padding: 0 8px
    height: 28px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-app}"
    height: 64px
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.sm}"
    padding: 6px 12px
    height: 32px
  nav-link-active:
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.sm}"
    padding: 6px 12px
    height: 32px
  audience-tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    height: 22px
  audience-tab-active:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    height: 22px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    padding: 16px 24px
  feature-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.xl}"
    padding: 32px 32px 16px
    height: 352px
  feature-card-statement:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-statement}"
    rounded: "{rounded.xl}"
    height: 412px
  integration-badge:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
    size: 88px
  template-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
  template-card-mobile:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    width: 340px
  cta-block:
    textColor: "{colors.ink}"
    typography: "{typography.heading-statement}"
    rounded: "{rounded.xl}"
    padding: 64px 48px
  pricing-grid:
    rounded: "{rounded.xxs}"
  pricing-tier:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 32px
  pricing-tier-featured:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 32px
  model-pricing-table:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: 20px 16px
  faq-row:
    textColor: "{colors.ink}"
    typography: "{typography.faq-question}"
    rounded: "{rounded.sm}"
    padding: 18px 12px
    height: 68px
  capability-column:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    padding: 24px 0 0
  testimonial:
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
  publish-flow-chip:
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
    height: 46px
  template-mosaic:
    rounded: "{rounded.xs}"
    width: 189px
  video-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xs}"
    width: 920px
  logo-row:
    textColor: "{colors.ink}"
    height: 32px
  checklist-item:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
---

## Overview

v0 presents itself the way the product works: a blank page and a text box. The home page opens on an off-white `{colors.canvas}` (#fafafa) with a 64px top bar, a small announcement pill, one centred question ("What do you want to create?") and a 690px white prompt box. Template rows, a feature card grid and a closing call to action follow in the same monochrome frame. There is no brand color: the only filled controls are near-black `{colors.primary}` (#171717) buttons, and every card is a white `{colors.surface}` panel outlined by a 1px `{colors.hairline}`.

The marketing pages (Pricing, Enterprise, iOS) turn the volume up through type rather than color. Headlines are set in Geist at 56–72px with very tight tracking, pricing is a hairline-ruled grid with square columns, and Enterprise runs as a long editorial scroll of logos, a thumbnail wall, a video, quotes and a pricing pair. All color lives in content: thumbnails, integration logos and the product video.

Density is low and the column wide (1,216–1,376px); sections are separated by 80–144px of empty canvas, never by colored bands.

**Key Characteristics:**
- One near-black fill (`{colors.primary}`) for every primary action; secondaries are white with a hairline.
- Off-white canvas with white panels; depth is a 1px border or an 8% black ring, almost never a shadow.
- Geist for headlines with tracking near −6% of the size; Inter for the app-shell controls on the home page.
- Two button shapes: 6px rectangles in the header, full pills in page content.
- Color appears only inside community thumbnails, illustrations and logos.
- Page rhythm: white-on-canvas hero → template grid → card grid → logo row → closing CTA → hairline-free footer.

## Colors

### Brand & Accent
- **Near Black** (`{colors.primary}` — #171717): "Sign Up", "Get Started", "Select Plan" on the Plus tier, "Talk to an expert" and the home "Get Started" pill.
- **On Primary** (`{colors.on-primary}` — #ffffff): labels on near-black buttons.

### Surface
- **Canvas** (`{colors.canvas}` — #fafafa): page background on every page, the top bar, the footer and the template thumbnail wells.
- **Surface** (`{colors.surface}` — #ffffff): feature cards, the prompt box, outline buttons, chips, the featured Plus pricing column and the second Enterprise pricing panel.
- **Surface Muted** (`{colors.surface-muted}` — #f2f2f2): the disabled send button inside the prompt box.
- **Hairline** (`{colors.hairline}` — #ebebeb): card outlines, pricing grid rules, table row dividers, the "Popular" badge fill and the 1px rule under the top bar (black at 8% over white).
- **Hairline Strong** (`{colors.hairline-strong}` — #e4e4e7): the outline of "Log In" and the "Browse all" button under the template grid.
- **Input Border** (`{colors.input-border}` — #c9c9c9): the 1px outline of the prompt box and the arrow icon on the disabled send button.

### Text
- **Ink** (`{colors.ink}` — #171717): headlines, card titles, active nav links, prices, FAQ questions and quotes.
- **Ink Black** (`{colors.ink-black}` — #000000): the "Anything. Anyone. Anywhere." display headline on the iOS page.
- **Ink Muted** (`{colors.ink-muted}` — #4d4d4d): nav links, card descriptions, chip labels, footer links, table headers, FAQ numbers and testimonial roles.

## Typography

### Font Family
Geist carries headlines, marketing body copy, tables and the footer; Geist Mono appears only in the "Publish" step of the Enterprise deploy flow. Inter sets the app-shell controls on the home page: nav links, buttons, chips, template titles and the default body.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 72px | 600 | 72px | −4.32px | iOS page headline |
| `{typography.display}` | 64px | 450 | 64px | −3.84px | Enterprise hero headline |
| `{typography.heading-xl}` | 56px | 450 | 56px | −3.36px | Marketing section headlines, prices |
| `{typography.heading-statement}` | 48px | 600 | 56px | −2.88px | "Prompt. Build. Publish.", closing CTA |
| `{typography.heading-lg}` | 32px | 600 | 40px | −1.28px | Home question, "Ship mobile sites" |
| `{typography.quote}` | 32px | 400 | 40px | −1.28px | Enterprise testimonials |
| `{typography.heading-md}` | 24px | 600 | 32px | −0.96px | "Start with a template" |
| `{typography.heading-md-book}` | 24px | 450 | 32px | −0.96px | "Model pricing" |
| `{typography.card-title}` | 20px | 600 | 26px | −0.4px | Feature card and capability titles |
| `{typography.faq-question}` | 20px | 400 | 32px | 0 | FAQ questions and numbers |
| `{typography.lead}` | 18px | 400 | 28px | 0 | Hero and section subtitles |
| `{typography.body}` | 16px | 400 | 24px | 0 | Marketing body, lists |
| `{typography.body-app}` | 16px | 400 | 24px | 0 | Home page body (Inter) |
| `{typography.table-model}` | 16px | 600 | 24px | −0.32px | Model names in the pricing table |
| `{typography.label}` | 14px | 500 | 20px | 0 | Tier names, footer headings, tabs |
| `{typography.body-sm}` | 14px | 400 | 20px | 0 | Plan features, footer links, prompt text |
| `{typography.nav-link}` | 14px | 400 | 20px | 0 | Top bar links |
| `{typography.button}` | 14px | 500 | 20px | 0 | Buttons and chips |
| `{typography.button-lg}` | 16px | 500 | 24px | 0 | Closing "Get Started" pill |
| `{typography.caption}` | 13px | 400 | 16px | 0 | Model descriptions |
| `{typography.fine-print}` | 13px | 400 | 18px | 0 | Tax note under pricing |
| `{typography.badge}` | 11px | 500 | 20px | 0.2px | "Popular" badge |
| `{typography.mono}` | 14px | 400 | 20px | 0 | "Publish" flow chip |

### Principles
Size steps are large and tracking scales with them: roughly −6% at display sizes, −4% at 32px, −2% at 20px, zero at body sizes. Weight is restrained: marketing headlines sit at 450, product-page headings at 600, and nothing goes heavier. Muted grey `{colors.ink-muted}` does the work other sites give to a second color, separating descriptions, roles and table headers from ink headlines.

### Note on Font Substitutes
Geist and Geist Mono are open-source (Vercel) and available on Google Fonts. Where weight 450 is unsupported, use 500.

## Layout

### Spacing System
An 8px base with half steps: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px for card and tier padding, `{spacing.xxl}` 48px, `{spacing.block}` 64px for the CTA block, `{spacing.band}` 80px between home sections and `{spacing.section}` 144px above marketing page titles.

### Grid & Container
The home page centres a 1,216px column with three-up card grids and narrow gutters; the prompt box is 690px wide. Pricing and Enterprise use a 1,376px column with 32px side margins: a four-column pricing grid, two-column testimonial and pricing pairs, and a four-column capability row.

### Whitespace Philosophy
Space is the separator. There are no colored bands; sections float on `{colors.canvas}` with 80–144px between them, and headlines often sit alone on their row with a single pill button to the right.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Desktop | ≥1280px | Full 1,216–1,376px column, three and four-up grids |
| Laptop | 1024px | Grids tighten; pricing stays four-up |
| Tablet | 768px | Card and pricing grids drop to two columns |
| Mobile | 640px and below | Single column; header links collapse |

#### Touch Targets
Header buttons are 32px tall, page pills 40px and the closing pill 48px; chips are 32px. On touch screens the 40px pills are the comfortable minimum.

#### Collapsing Strategy
Grids step from three or four columns to two, then one. The top bar keeps the logo and one near-black button.

#### Image Behavior
Template thumbnails keep a 16:9 crop inside 8px wells; mobile templates keep a tall portrait crop; the Enterprise mosaic is masonry and fades into the canvas at its lower edge.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat `{colors.canvas}` | Page, top bar, footer, pricing columns |
| 1 | 1px `{colors.hairline}` outline on `{colors.surface}` | Feature cards, chips, outline pills, pricing grid |
| 2 | 1px ring of black at 8% (`0 0 0 1px`) | Template thumbnails, mobile template cards |
| 3 | 1px `{colors.input-border}` outline | Prompt box |
| 4 | Wide, soft drop shadow | Integration badges in "Sync with a repo" |

### Decorative Depth
Linear fades to `{colors.canvas}` mask the edges of the home logo marquee, the third row of template cards behind "Browse all" and the bottom of the Enterprise mosaic. The top bar gains a `0 1px 0` hairline rule once the page scrolls.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Pricing tier columns |
| `{rounded.xxs}` | 2px | Pricing grid frame |
| `{rounded.xs}` | 4px | Video frame, mosaic tiles, "Publish" chip, audience tabs |
| `{rounded.sm}` | 6px | Header buttons, nav links, model selector, send button, FAQ rows |
| `{rounded.md}` | 8px | Template thumbnails, "Browse all" buttons |
| `{rounded.lg}` | 12px | Prompt box, mobile template cards |
| `{rounded.xl}` | 16px | Feature cards, closing CTA block |
| `{rounded.full}` | 9999px | Pills, chips, badges, avatars, integration badges |

### Photography Geometry
There is no photography. Images are community app screenshots: 16:9 thumbnails, tall phone-width captures and a masonry wall, each in a small 4–8px corner. Creator avatars are 36px circles.

## Components

### Buttons

**`button-header-primary`** — "Sign Up" on the home page, "Get Started" on marketing pages, at the right of the top bar.
- `{colors.primary}` fill and 1px border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.sm}`, padding 0 12px, 32px tall.

**`button-header-outline`** — "Log In", left of "Sign Up" on the home page.
- `{colors.surface}` fill with a 1px `{colors.hairline-strong}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.sm}`, padding 0 12px, 32px tall, sitting directly left of the near-black button.

**`button-pill-primary`** — "Select Plan" on the Plus tier and "Talk to an expert" in the Enterprise hero and closing block.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 0 16px, 40px tall. Always paired with a `button-pill-outline` beside it or in sibling columns.

**`button-pill-outline`** — "Start Building", "Select Plan", "Contact Us", "Learn more", "Explore plans", "All pricing and plans".
- `{colors.surface}` fill with a 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.full}`, padding 0 16px, 40px tall. "All pricing and plans" uses 12px padding.

**`button-pill-large`** — "Get Started" centred under "Start building with v0" on the home page.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.full}`, padding 0 20px, 48px tall. The largest button on the site.

**`button-browse`** — "Browse all" centred over the faded third row of template cards.
- `{colors.surface}` fill with a 1px `{colors.hairline-strong}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.md}`, padding 0 16px, 40px tall

**`button-ghost`** — "Browse all ›" at the right end of the template section header and "Browse all" beside "Ship mobile sites".
- No fill and no visible border, `{colors.ink}` label in `{typography.button}` with a chevron, `{rounded.md}`, padding 0 8px, 32px tall.

**`button-send-disabled`** — the arrow button at the bottom-right of the prompt box before anything is typed.
- `{colors.surface-muted}` fill, `{colors.input-border}` arrow icon, `{rounded.sm}`, 28px square, 1px border of black at 8%. A microphone icon sits just to its left.

**`button-icon-round`** — the refresh circle closing the suggestion chip row.
- `{colors.surface}` fill with a 1px `{colors.hairline}` border, `{colors.ink-muted}` refresh icon, `{rounded.full}`, 32px square

### Cards & Containers

**`feature-card`** — "Sync with a repo", "Deploy to Vercel", "Edit with design mode" and five more in the home three-up grid.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{rounded.xl}`, text padding 32px 32px 16px, 352px tall. Title in `{typography.card-title}` `{colors.ink}`, description in `{typography.body-app}` `{colors.ink-muted}`, then a monochrome illustration below.

**`feature-card-statement`** — the first card of the grid, "Prompt. Build. Publish.", standing 412px tall.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{rounded.xl}`, 412px tall. The headline in `{typography.heading-statement}` `{colors.ink}` over a two-line `{colors.ink-muted}` description, vertically centred with no illustration.

**`integration-badge`** — the v0 and GitHub marks inside "Sync with a repo".
- `{colors.surface}` circles at `{rounded.full}`, 88px across, side by side, each carrying a black logo and a wide, soft drop shadow, the only real shadow on the site.

**`template-card`** — "Image Generation Playground", "Brillance SaaS Landing Page" in the three-up "Start with a template" grid.
- Thumbnail well in `{colors.canvas}` at `{rounded.md}` with an 8% black ring, 389×219px. Below: a 36px avatar, the title in `{typography.button}` `{colors.ink}`, and view and like counts in `{colors.ink-muted}`.

**`template-card-mobile`** — the four portrait cards under "Ship mobile sites".
- 340px wide, `{rounded.lg}`, 8% black ring, a tall phone-width capture inside. Title in `{typography.button}` `{colors.ink}` with avatar and counts below, as in `template-card`.

**`cta-block`** — "Start building with v0" above the footer.
- No fill, `{rounded.xl}`, padding 64px 48px. Centred headline in `{typography.heading-statement}` `{colors.ink}`, one `{typography.lead}` line in `{colors.ink-muted}`, then `button-pill-large` below.

**`pricing-grid`** — the four-column plan table on Pricing and the two-column pair on Enterprise.
- 1px `{colors.hairline}` frame at `{rounded.xxs}` with 1px vertical rules between columns. Columns share one bottom-aligned button row.

**`pricing-tier`** — the Free, Business and Enterprise columns.
- Transparent on `{colors.canvas}`, `{colors.ink}` text, `{rounded.none}`, padding 32px. Tier name in `{typography.label}`, price in `{typography.heading-xl}` with a `{colors.ink-muted}` unit, a hairline, then features in `{typography.body-sm}`.

**`pricing-tier-featured`** — the Plus column, carrying the "Popular" badge and the only near-black button in the grid.
- `{colors.surface}` fill, otherwise identical to `pricing-tier`: `{colors.ink}` text in `{typography.body-sm}`, `{rounded.none}`, padding 32px. White against the canvas columns is its only emphasis.

**`model-pricing-table`** — "Model pricing" rows for v0 Mini, Pro, Max and Max Fast.
- No fill, `{colors.ink}` prices in `{typography.body-sm}` at weight 500, cell padding 20px 16px, 1px `{colors.hairline}` row dividers. Model names in `{typography.table-model}`, descriptions in `{typography.caption}`, headers in `{colors.ink-muted}`.

**`capability-column`** — "Security & governance", "Cloud & integration" and two more under "Built for the Fortune 500".
- No fill, 1px `{colors.hairline}` top rule, padding 24px 0 0. Title in `{typography.card-title}` `{colors.ink}`, three items in `{typography.body}` `{colors.ink-muted}`, four columns across.

**`testimonial`** — Vanta, Speakeasy and Code and Theory quotes on Enterprise.
- No fill, `{colors.ink}` quote in `{typography.quote}` under the customer wordmark. Below: the name in `{typography.label}` `{colors.ink}` and the role in `{colors.ink-muted}`.

**`video-frame`** — the product video beside the audience tabs on Enterprise.
- `{colors.surface}` fill behind the video, `{rounded.xs}`, 920px wide, with native video controls.

**`template-mosaic`** — the masonry wall of community app thumbnails under the Enterprise logo row.
- Seven columns of linked tiles, each 189px wide at `{rounded.xs}`, with varying heights. The wall fades into `{colors.canvas}` at its bottom edge.

### Inputs & Forms

**`prompt-box`** — the "Ask v0 to build…" composer at the centre of the home page.
- `{colors.surface}` fill, 1px `{colors.input-border}` border, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.lg}`, padding 12px, 108px tall, 690px wide. `model-menu-button` sits bottom-left; microphone and `button-send-disabled` bottom-right.

**`model-menu-button`** — "v0 Max" with a chip icon and chevron inside the prompt box.
- No fill, `{colors.ink-muted}` 13px Inter label at weight 500, `{rounded.sm}`, padding 0 8px, 28px tall

**`chip-pill`** — the suggestion row ("Contact Form", "Image Editor", "Mini Game", "Finance Calculator") and the category row ("Apps and Games", "Landing Pages").
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{colors.ink-muted}` label and icon in `{typography.button}`, `{rounded.full}`, padding 0 12px, 32px tall, a line icon before each label.

### Navigation

**`nav-bar`** — the top bar on every page: logo, "Templates", "Enterprise", "Pricing", "iOS", "Students", "FAQ", then the header buttons.
- `{colors.canvas}` fill, `{colors.ink}` logo, `{typography.body-app}` base, 64px tall, logo flush left and buttons flush right. A 1px `{colors.hairline}` rule appears under it on scroll.

**`nav-link`** — the inactive top bar links.
- No fill, `{colors.ink-muted}` text in `{typography.nav-link}`, `{rounded.sm}`, padding 6px 12px, 32px tall. "Templates" adds a chevron and opens a menu.

**`nav-link-active`** — the link of the current page ("Enterprise" on Enterprise, "Home" on the home page).
- `{colors.ink}` text in `{typography.nav-link}`, `{rounded.sm}`, padding 6px 12px, 32px tall, otherwise identical to `nav-link`.

**`audience-tab`** — "Consultants", "Designers", "Developers", "Go-to-Market" in the Enterprise audience list.
- No fill, `{colors.ink-muted}` text in `{typography.label}`, `{rounded.xs}`, 22px tall, stacked in a column left of `video-frame`.

**`audience-tab-active`** — "Product Managers", the open tab, with its description shown beneath it.
- `{colors.ink}` text in `{typography.label}`, `{rounded.xs}`, 22px tall. A two-line `{typography.body-sm}` description in `{colors.ink-muted}` opens under it.

**`footer`** — the four-column link footer closing every page.
- `{colors.canvas}` fill, `{colors.ink-muted}` links in `{typography.body-sm}`, padding 16px 24px. The logo sits left; "Product", "Company", "Resources", "Social" headings in `{typography.label}` `{colors.ink}`; external links carry an outbound-arrow icon.

### Signature Components

**`announcement-pill`** — "Use your ChatGPT plan in v0" above the home question.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{colors.ink}` text in `{typography.nav-link}` with "ChatGPT plan" in bold, `{rounded.full}`, padding 0 8px 0 12px, 32px tall, a logo before and a chevron after.

**`badge-popular`** — "Popular" next to the Plus tier name.
- `{colors.hairline}` fill, `{colors.ink}` text in `{typography.badge}`, `{rounded.full}`, padding 2px 8px, 20px tall, set inline right after the tier name.

**`faq-row`** — the fifteen numbered questions under "Frequently Asked Questions".
- No fill, `{colors.ink}` question in `{typography.faq-question}`, `{rounded.sm}`, padding 18px 12px, 68px tall. A two-digit `{colors.ink-muted}` number leads and a chevron closes the row.

**`checklist-item`** — the plan features in every pricing tier.
- `{colors.ink}` text in `{typography.body-sm}` after a 16px filled circular check in `{colors.ink}`, one feature per row. Enterprise's "You can just ship it" list uses plain `{colors.ink-muted}` check strokes instead.

**`publish-flow-chip`** — "Publish" at the start of the Enterprise deploy flow row.
- No fill, 1px `{colors.hairline}` border, `{colors.ink}` text in `{typography.mono}`, `{rounded.xs}`, padding 12px 16px, 46px tall, followed by arrows, the Vercel triangle and device icons.

**`logo-row`** — customer wordmarks (Stripe, Pinterest, Brex, Klaviyo, Mercado Libre, Vanta).
- `{colors.ink}` marks about 32px tall, spread across the full column on Enterprise. On the home page the same marks run as a grey marquee with canvas fades at both ends.

## Do's and Don'ts

### Do
- Keep `{colors.primary}` for the one most important action in a view: "Sign Up" in the header, the Plus tier's "Select Plan", "Talk to an expert".
- Pair every near-black button with a `button-pill-outline` or `button-header-outline` on `{colors.surface}` and a hairline.
- Use `{rounded.sm}` rectangles in the top bar and app shell, `{rounded.full}` pills in page content.
- Set headlines in Geist with negative tracking scaled to size, as in `{typography.heading-xl}` (−3.36px at 56px).
- Build cards as `{colors.surface}` panels on `{colors.canvas}` with a 1px `{colors.hairline}` border, like `feature-card`.
- Mark the featured pricing column by switching it to `{colors.surface}` and adding `badge-popular`, nothing louder.
- Use `{colors.ink-muted}` for every secondary line: descriptions, units, roles, table headers.
- Let community thumbnails in `template-card` bring the color; keep the frame around them grey.

### Don't
- Don't introduce an accent color for buttons, links or badges; the system is monochrome.
- Don't add drop shadows to cards; use `{colors.hairline}` borders or the 8% ring of `template-card`.
- Don't round pricing columns; `pricing-tier` stays square inside a 2px `pricing-grid` frame.
- Don't use bold weights above 600 for headlines or tracking at zero for display sizes.
- Don't put colored bands between sections; separate them with `{spacing.band}` or `{spacing.section}` of canvas.
- Don't mix the header button shape into page bodies: no 6px rectangles beside pills.
- Don't take palette colors from thumbnails, illustrations or the product video.
