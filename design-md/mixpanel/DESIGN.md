---
version: "DESIGN.md Pro"
name: Mixpanel Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/mixpanel"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Mixpanel. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Mixpanel's design language — a pale, hairline-ruled analytics brand set in Garnett, with graphite and soft-grey pill buttons, prismatic violet-to-coral light behind the product, and deep wine, pine and indigo chapters that carry pastel titles and frosted controls."

colors:
  primary: "#1f2023"
  on-primary: "#ffffff"
  accent-violet: "#7856ff"
  accent-lavender: "#dad0ff"
  accent-orchid: "#c856ff"
  accent-coral: "#ff824d"
  canvas: "#fafafa"
  surface: "#ffffff"
  surface-control: "#ededed"
  surface-wine: "#33001f"
  wine-control: "#471a35"
  surface-pine: "#00332a"
  pine-control: "#1a4840"
  pine-rule: "#1f4c44"
  surface-indigo: "#150040"
  indigo-control: "#2c1a52"
  hairline: "#eaeaea"
  input-border: "#cccccc"
  ink: "#1f2023"
  ink-muted: "#4b4b4b"
  ink-subtle: "#8f8f91"
  on-wine: "#ffbfb1"
  on-pine: "#c4f1ed"
  check-wash: "#dbf7f4"

typography:
  display:
    fontFamily: Garnett
    fontSize: 48px
    fontWeight: 500
    lineHeight: 57.6px
    letterSpacing: -0.96px
  stat:
    fontFamily: Garnett
    fontSize: 42px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: 0.84px
  quote:
    fontFamily: ABC Arizona Text
    fontSize: 40px
    fontWeight: 300
    lineHeight: 48px
    letterSpacing: 0
  heading-lg:
    fontFamily: Garnett
    fontSize: 36px
    fontWeight: 500
    lineHeight: 43.2px
    letterSpacing: -0.72px
  price:
    fontFamily: Garnett
    fontSize: 36px
    fontWeight: 600
    lineHeight: 43.2px
    letterSpacing: -0.72px
  heading-sm:
    fontFamily: Garnett
    fontSize: 28px
    fontWeight: 500
    lineHeight: 33.6px
    letterSpacing: -0.28px
  title:
    fontFamily: Garnett
    fontSize: 22px
    fontWeight: 500
    lineHeight: 26.4px
    letterSpacing: 0
  button:
    fontFamily: Garnett
    fontSize: 16px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  body-strong:
    fontFamily: Garnett
    fontSize: 16px
    fontWeight: 500
    lineHeight: 25.6px
    letterSpacing: 0.32px
  body:
    fontFamily: Garnett
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25.6px
    letterSpacing: 0.32px
  body-sm:
    fontFamily: Garnett
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0.28px
  nav-link:
    fontFamily: Garnett
    fontSize: 14px
    fontWeight: 500
    lineHeight: 16.8px
    letterSpacing: 0.28px
  button-sm:
    fontFamily: Garnett
    fontSize: 12px
    fontWeight: 500
    lineHeight: 12px
    letterSpacing: 0
  caption:
    fontFamily: Garnett
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20.16px
    letterSpacing: 0.24px
  micro:
    fontFamily: Garnett
    fontSize: 10px
    fontWeight: 400
    lineHeight: 16.8px
    letterSpacing: 0.2px
  eyebrow:
    fontFamily: Apercu Pro
    fontSize: 12px
    fontWeight: 500
    lineHeight: 21.6px
    letterSpacing: 2.4px

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
  xxl: 24px
  frame: 40px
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
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 8px 8px 14px
    height: 40px
  button-secondary:
    backgroundColor: "{colors.surface-control}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 8px 8px 14px
    height: 40px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 4px 6px 4px 14px
    height: 28px
  button-secondary-sm:
    backgroundColor: "{colors.surface-control}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 4px 6px 4px 14px
    height: 28px
  button-wine:
    backgroundColor: "{colors.wine-control}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 8px 8px 14px
    height: 40px
  button-pine:
    backgroundColor: "{colors.pine-control}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 8px 8px 14px
    height: 40px
  button-indigo:
    backgroundColor: "{colors.indigo-control}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 8px 8px 14px
    height: 40px
  button-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 8px 8px 14px
    height: 40px
  button-icon-plus:
    backgroundColor: "{colors.accent-lavender}"
    textColor: "{colors.surface-indigo}"
    rounded: "{rounded.full}"
    size: 28px
  input-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 12px 32px 12px 12px
    height: 48px
  select-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 48px
  textarea-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 12px 32px 12px 12px
    height: 112px
  input-email-quote:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 4px 4px 0px
    height: 48px
  toggle-billing:
    backgroundColor: "{colors.indigo-control}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 2px
  range-slider:
    backgroundColor: "{colors.accent-violet}"
    textColor: "{colors.on-primary}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
  nav-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    height: 64px
  showcase-tab:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  showcase-tab-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent-violet}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  rail-tab:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.micro}"
    rounded: "{rounded.none}"
    padding: 16px 8px
    height: 69px
  footer:
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xxl}"
    padding: 160px 32px 32px 32px
  footer-strip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 16px
  glass-tray:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 4px
  feature-tag:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
  feature-tag-ai:
    textColor: "{colors.accent-orchid}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
  governance-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 16px
  benefit-item:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
  quote-panel:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
  resource-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    padding: 16px
  chapter-wine:
    backgroundColor: "{colors.surface-wine}"
    textColor: "{colors.on-wine}"
    typography: "{typography.heading-sm}"
  chapter-pine:
    backgroundColor: "{colors.surface-pine}"
    textColor: "{colors.on-pine}"
    typography: "{typography.heading-sm}"
  stat-cell:
    backgroundColor: "{colors.surface-pine}"
    textColor: "{colors.on-pine}"
    typography: "{typography.stat}"
  trust-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 8px 16px 8px 8px
    height: 48px
  include-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    padding: 4px 16px
    height: 28px
  plan-card-shell:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 4px
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  estimator-panel:
    backgroundColor: "{colors.surface-indigo}"
    textColor: "{colors.on-primary}"
    typography: "{typography.price}"
    rounded: "{rounded.xxl}"
    padding: 24px
  compare-panel:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xxl}"
    padding: 32px
  compare-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0px 24px
    height: 70px
  check-chip:
    backgroundColor: "{colors.check-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  faq-band:
    backgroundColor: "{colors.surface-indigo}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.xxl}"
    padding: 80px 64px
  faq-row:
    backgroundColor: "{colors.surface-indigo}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.xl}"
    padding: 16px
    height: 60px
  form-frame:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.frame}"
    padding: 16px
---

## Overview

Mixpanel's marketing site is a pale, quiet analytics brand built on one rule: the page is a ruled grid. An off-white canvas (`{colors.canvas}`) is divided by 1px `{colors.hairline}` lines into columns and cells, so the homepage reads like a printed spec sheet with the product dropped into it. Headlines are calm 48px Garnett Medium with tight tracking; everything else is small, lightly tracked and grey.

Two materials do the expressive work. The first is prismatic light: soft vertical columns shifting from violet through orchid and peach to coral, behind the hero product tray, the sticky feature panels, the pricing plans and the closing call to action. The second is the deep chapter: full-width wine (`{colors.surface-wine}`), pine (`{colors.surface-pine}`) and indigo (`{colors.surface-indigo}`) bands with pastel titles and tinted pills. The homepage runs light hero → ruled sticky features → wine chapter → benefits and quote → pine chapter → resources → prismatic closing band → glass footer; pricing runs plans over a violet-to-indigo horizon → comparison table → indigo FAQ → footer.

Interaction is carried by one shape: the pill with a small trailing chevron, graphite to lead and soft grey to follow.

**Key Characteristics:**
- Hairline-ruled off-white grid framing every light section
- Graphite and soft-grey pills with a trailing chevron
- Prismatic violet-to-coral light behind product and plans
- Wine, pine and indigo chapters with pastel titles and tinted pills
- Garnett Medium headlines with negative tracking
- One light italic serif, reserved for the customer quote
- Rounded glass (16–40px) over gradients, square cells on the grid

## Colors

### Brand & Accent
- **Graphite** (`{colors.primary}`): every leading pill ("Book a Demo", "Get Quote", "Submit").
- **On Graphite** (`{colors.on-primary}`): labels on graphite and on dark-chapter pills.
- **Mixpanel Violet** (`{colors.accent-violet}`): active tab, benefit icons, filled slider track.
- **Lavender** (`{colors.accent-lavender}`): round plus buttons in the pricing FAQ.
- **Orchid** (`{colors.accent-orchid}`): cool stop of the AI outline and AI tag label.
- **Coral** (`{colors.accent-coral}`): warm stop of the AI outline and prismatic columns.

### Surface
- **Canvas** (`{colors.canvas}`): homepage background, compare panel, email field, chips.
- **White** (`{colors.surface}`): header, pricing body, plan cards, compare rows, fields.
- **Soft Grey** (`{colors.surface-control}`): secondary pills such as "Contact Sales".
- **Wine** (`{colors.surface-wine}`): the "Your personal analyst" chapter.
- **Wine Control** (`{colors.wine-control}`): pills on wine.
- **Pine** (`{colors.surface-pine}`): the Forrester business-case chapter.
- **Pine Control** (`{colors.pine-control}`): the "Download Report" pill.
- **Pine Rule** (`{colors.pine-rule}`): stat cell outlines.
- **Indigo** (`{colors.surface-indigo}`): pricing FAQ band and estimator panel.
- **Indigo Control** (`{colors.indigo-control}`): "Explore Startup Program" pill and billing toggle track.
- **Hairline** (`{colors.hairline}`): grid rules and tab dividers.
- **Field Border** (`{colors.input-border}`): contact form field outlines.

### Text
- **Ink** (`{colors.ink}`): headlines, nav labels, secondary pill labels.
- **Muted Ink** (`{colors.ink-muted}`): body copy, 70% black over canvas.
- **Subtle Ink** (`{colors.ink-subtle}`): the header "Log In" link.
- **Peach** (`{colors.on-wine}`): titles on wine.
- **Mint** (`{colors.on-pine}`): titles and figures on pine.

### Semantic
- **Included Wash** (`{colors.check-wash}`): chip behind comparison-table check marks.

### Brand Gradient
Prismatic columns run from `{colors.accent-violet}` through orchid and peach to `{colors.accent-coral}` as blurred vertical strips. AI surfaces use a 1px outline from `{colors.accent-orchid}` to `{colors.accent-coral}` at 101°. The pricing hero and footer use a vertical horizon from white through peach and violet into near-black indigo.

## Typography

### Font Family
Garnett is the brand face in Regular (400), Medium (500) and Semibold (600, prices only). ABC Arizona Text Light Italic (300) sets the customer quote. Apercu Pro Medium sets the uppercase, widely tracked footer column labels.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 48px | 500 | 57.6px | -0.96px | Hero and section statements |
| `{typography.stat}` | 42px | 400 | 42px | 0.84px | Pine stat figures |
| `{typography.quote}` | 40px | 300 | 48px | 0 | Customer quote |
| `{typography.heading-lg}` | 36px | 500 | 43.2px | -0.72px | Contact title, estimator, FAQ title |
| `{typography.price}` | 36px | 600 | 43.2px | -0.72px | Estimated price |
| `{typography.heading-sm}` | 28px | 500 | 33.6px | -0.28px | Feature and plan headings |
| `{typography.title}` | 22px | 500 | 26.4px | 0 | Chapter feature titles, compare groups |
| `{typography.button}` | 16px | 500 | 16px | 0 | 40px pills |
| `{typography.body-strong}` | 16px | 500 | 25.6px | 0.32px | Benefit titles, FAQ questions |
| `{typography.body}` | 16px | 400 | 25.6px | 0.32px | Lead copy, form fields |
| `{typography.body-sm}` | 14px | 400 | 21px | 0.28px | Supporting copy, tags |
| `{typography.nav-link}` | 14px | 500 | 16.8px | 0.28px | Header menu labels |
| `{typography.button-sm}` | 12px | 500 | 12px | 0 | 28px pills |
| `{typography.caption}` | 12px | 400 | 20.16px | 0.24px | Tab labels, notes, footer links |
| `{typography.micro}` | 10px | 400 | 16.8px | 0.2px | Rail labels, slider ticks |
| `{typography.eyebrow}` | 12px | 500 | 21.6px | 2.4px | Uppercase footer column labels |

### Principles
Size carries hierarchy more than weight; almost nothing goes above Medium. Large sizes get negative tracking so headlines feel dense; small sizes get positive tracking (0.24–0.32px) so grey copy stays legible on the off-white canvas. Button labels use a 1:1 line height so pill height comes from padding alone.

### Note on Font Substitutes
Garnett, ABC Arizona Text and Apercu Pro are licensed. Close substitutes: Instrument Sans for Garnett, Newsreader Light Italic for ABC Arizona Text, Inter Medium for Apercu Pro.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 48px · `{spacing.section}` 80px.
- Pills pad 8px 8px 8px 14px to leave room for the chevron. Light sections pad 80px top and 48px sides; the FAQ band pads 80px by 64px; the footer opens with 160px of empty glass.

### Grid & Container
A 1440px frame with 48px margins drawn as visible hairlines. The sticky feature section uses an 88px icon rail, a text column and a 604px gradient panel. Benefits sit in a ruled two-by-two, resources in a ruled three-up. Pricing narrows to 1118px for the compare panel and 900px for the FAQ.

### Whitespace Philosophy
Space is held inside ruled cells, not between floating cards. Empty cells above and below chapters act as breathing room, and short copy leaves each cell a large empty field.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Wide | ≥ 1440px | Full ruled frame |
| Desktop | 1200–1439px | Frame scales, margins hold |
| Laptop | 992–1199px | Tighter feature columns |
| Tablet | 808–991px | Feature panels stack below text |
| Mobile | 500–807px | Single column, plans stack |
| Small | < 500px | Compact header, scrolling tabs |

#### Touch Targets
Main pills are 40px, header pills 28px, form fields 48px, FAQ rows 60px and compare rows 70px.

#### Collapsing Strategy
Header menus collapse behind a toggle; the icon rail and showcase tabs become horizontal scrollers; chapters stack art over copy; plans stack Free, Growth, Enterprise.

#### Image Behavior
Feature art and the report cover crop inside gradient panels; the duotone portrait crops to its column.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat canvas with hairline rules | Grid, benefit and resource cells |
| 1 | 1px inset ring in `{colors.hairline}` | Product tray panels |
| 2 | Frosted glass: 20% white, inner highlight, 30px diffuse glow | Plan shells, trust pill, glass tray |
| 3 | Indigo-tinted shadow, 40px blur at 30% | Estimator panel |

### Decorative Depth
Depth comes from light, not shadow: prismatic columns glow behind glass, dark chapters carry a fine dot-matrix texture along their edges, and the footer is a dark scrim over the page's own gradient.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Grid cells, chapters, tabs |
| `{rounded.xs}` | 4px | Feature tags, billing toggle segment |
| `{rounded.sm}` | 8px | Form fields, compare rows, governance callout |
| `{rounded.md}` | 10px | Include chips |
| `{rounded.lg}` | 12px | Inner plan card |
| `{rounded.xl}` | 16px | Plan shell, glass tray, FAQ rows |
| `{rounded.xxl}` | 24px | FAQ band, compare panel, estimator, footer |
| `{rounded.frame}` | 40px | Contact form frame, pricing hero band |
| `{rounded.full}` | 9999px | Every pill button |

### Photography Geometry
Portraits are square violet duotones. Customer logos sit in ruled cells or one grey switcher bar.

## Components

### Buttons

**`button-primary`** — the graphite 40px pill leading every light section: "Book a Demo", "Get Quote" in the Enterprise plan, "Submit" on the contact form. White label, chevron close to the right edge.

**`button-secondary`** — the soft-grey partner: "Get Started Free", "Explore Mixpanel AI", "Watch Video", "Sign Up". Over the prismatic hero it turns slightly translucent.

**`button-primary-sm`** — the 28px graphite header CTA "Get Started Free", also "Start Free" above the compare columns.

**`button-secondary-sm`** — the 28px grey "Contact Sales" header pill; the same pill labels "Explore Support", "Explore Docs" and "Explore Community".

**`button-wine`** — "Explore MCP" and "Explore Headless": a pill only slightly lighter than the wine band, so it reads as a tint of the chapter.

**`button-pine`** — "Download Report", the same tinted treatment on pine.

**`button-indigo`** — "Explore Startup Program", a white-tinted pill on the indigo pricing horizon.

**`button-white`** — "Buy Online" in the estimator: the only solid white pill, used where graphite would vanish.

**`button-icon-plus`** — the 28px lavender circle with an indigo plus ending each FAQ row.

### Cards & Containers

**`glass-tray`** — the translucent frame (16px corners, 4px padding) holding the hero product showcase over the prismatic columns.

**`feature-tag`** — the tag above each sticky feature heading ("Analytics"): pale lavender wash, 1px violet outline, violet icon, ink label.

**`feature-tag-ai`** — the AI variant ("Mixpanel AI", "Mixpanel MCP"): orchid-to-coral outline, orchid label, sparkle icon.

**`governance-card`** — the callout under each feature ("AI Data Governance"): white card with a 1px orchid-to-coral border, underlined title, grey note.

**`benefit-item`** — one of four ruled cells under "Why the best product builders choose Mixpanel": violet icon, Medium title, 12px grey note.

**`quote-panel`** — the testimonial row: violet duotone portrait, customer logo, 40px italic serif quote, attribution, "Watch Video" pill and a grey logo switcher.

**`resource-cell`** — the three ruled cells "Partner with experts", "Learn on your own terms", "Tap into fellow pros", each with a violet icon and small grey pill.

**`chapter-wine`** — the wine chapter: dot-textured edges, peach title, ruled cells alternating gradient art and copy.

**`chapter-pine`** — the pine chapter: Forrester wordmark, mint title, stat cells and a report cover.

**`stat-cell`** — "29 K", "354 %", "6 mos": mint 42px figures with small units, outlined in `{colors.pine-rule}`.

**`trust-pill`** — the frosted 48px "Trusted by 29,000+ companies" pill with an avatar stack above the pricing headline.

**`include-chip`** — the quiet chips after "All plans include:": canvas-grey fill, 10px corners, no border.

**`plan-card-shell`** — the frosted outer shell of each plan: 20% white glass, 16px corners, 4px padding, inner highlight and soft glow over the violet horizon.

**`plan-card`** — the inner white plan card (12px corners): plan name, 28px headline ("Free forever", "Starts at $0", "Let's chat"), CTA, check list and "Preferred by" logos, fading to 70% white at the bottom.

**`estimator-panel`** — the indigo glass panel beside "Estimate your Growth plan price": billing toggle, 36px Semibold price, cost notes, slider and "Buy Online".

**`compare-panel`** — the 24px-cornered canvas panel holding the plan comparison, with collapsible groups ("Usage", "Analysis") in 22px Medium with a chevron.

**`compare-row`** — a 70px row: feature name left, values centered per plan; rows alternate white and transparent.

**`check-chip`** — the mint circle behind each included check; excluded features use a grey circle with a cross.

**`faq-band`** — the indigo band with 24px corners and the white "Frequently Asked Questions" title.

**`faq-row`** — a 60px question row: 16px corners, white hairline at about 20%, white Medium question, lavender plus.

### Inputs & Forms

**`input-text`** — contact fields (First Name, Company Email): white, 1px `{colors.input-border}` outline, 8px corners, 48px high, asterisked placeholders.

**`select-field`** — Company Size and Topic: the same outlined field with a right chevron.

**`textarea-field`** — the comments box revealed by "+ Additional Comments", 112px high.

**`input-email-quote`** — the Enterprise inline field: canvas-grey capsule with "Email" placeholder and the graphite "Get Quote" pill docked inside.

**`toggle-billing`** — Yearly / Monthly: white-tinted track with 6px corners, active segment tinted mint.

**`range-slider`** — the event-volume slider: violet track and ring thumb, grey step dots, 10px labels from 1M to 20M+.

**`form-frame`** — the contact form container: 40px corners, peach-to-violet-to-indigo gradient frame around a white card with the fields, "Submit" and a consent note.

### Navigation

**`nav-bar`** — the 64px header: wordmark, Platform, Solutions, Resources and Pricing, globe icon, grey "Log In", then the grey and graphite 28px pills. White when scrolled.

**`showcase-tab`** — the tab strip across the hero tray (Mixpanel AI, Analytics, Session Replay, Experiments, Metric Trees): canvas cells split by hairlines.

**`showcase-tab-active`** — the selected tab: white cell, violet icon and label.

**`rail-tab`** — the sticky feature section's 88px icon rail, one 69px cell per product; the active icon turns violet.

**`footer`** — the rounded glass footer: dark scrim over the page gradient, uppercase tracked column labels, white 12px links with chevrons, wordmark and social icons.

**`footer-strip`** — the contact page's canvas bar with 8px corners, copyright and legal links.

## Do's and Don'ts

### Do
- Keep pages on the off-white canvas with visible hairline rules.
- Pair a graphite pill with a soft-grey pill, both with a chevron.
- Tint pills from their band on dark chapters.
- Title wine chapters in peach and pine chapters in mint.
- Keep prismatic light behind product, plans and the closing call to action.
- Reserve the orchid-to-coral outline for AI surfaces.

### Don't
- Don't fill buttons with violet; it belongs to icons, active states and the slider.
- Don't shadow grid cells; elevation belongs to glass over gradients.
- Don't use pure white for the homepage background.
- Don't mix wine, pine and indigo in one chapter.
- Don't use the italic serif outside the quote.
- Don't take chart colors from the product showcase into the interface.
