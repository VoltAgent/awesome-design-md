---
version: "DESIGN.md Pro"
name: Ghost Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/ghost"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Ghost. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Ghost's design language — a confident open-source publishing brand set in bold Inter, moving through white, slate, navy and near-black bands, with small black 6px buttons, a per-page accent (electric lime or hot pink) on the closing call to action, and full-bleed product frames that carry most of the color."

colors:
  primary: "#15171a"
  on-primary: "#ffffff"
  accent-lime: "#d1ff19"
  accent-pink: "#ff247d"
  accent-amber: "#fec137"
  lime-deep: "#1a2e05"
  lime-soft: "#bef264"
  panel-red: "#d73228"
  forecast-violet: "#3b1f98"
  forecast-plum: "#86279b"
  canvas: "#ffffff"
  surface-navy: "#0f172a"
  surface-slate: "#e2e8f0"
  canvas-soft: "#f1f5f9"
  surface-grey: "#f3f4f6"
  surface-code: "#f0f6f9"
  ink: "#000000"
  ink-hero: "#112220"
  ink-strong: "#111827"
  body-slate: "#334155"
  body-grey: "#374151"
  link-slate: "#475569"
  ink-muted: "#64748b"
  ink-soft: "#6b7280"
  muted-grey: "#9ca3af"
  on-dark-muted: "#94a3b8"
  on-dark-soft: "#cbd5e1"
  hairline: "#e5e7eb"
  tile-line: "#e5e5e5"
  control-line: "#d1d5db"
  code-line: "#e1eaef"
  divider-dark: "#1f2937"
  slider-track: "#e0e3e8"
  tag-green: "#dcfce7"
  tag-green-ink: "#166534"

typography:
  display:
    fontFamily: Inter
    fontSize: 96px
    fontWeight: 700
    lineHeight: 96px
    letterSpacing: -2.4px
  stat:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: 700
    lineHeight: 72px
    letterSpacing: 0
  heading-page:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: 0
  statement:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 700
    lineHeight: 64.8px
    letterSpacing: -1.2px
  heading-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 700
    lineHeight: 55.2px
    letterSpacing: -1.2px
  heading-split:
    fontFamily: Inter
    fontSize: 45px
    fontWeight: 700
    lineHeight: 40.5px
    letterSpacing: 0
  heading-md:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.9px
  heading-tile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: 0
  link-statement:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.9px
  quote:
    fontFamily: Georgia
    fontSize: 36px
    fontWeight: 400
    lineHeight: 54px
    letterSpacing: 0
  heading-sm:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: 600
    lineHeight: 39px
    letterSpacing: 0
  lead:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  link-lead:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0
  quote-sm:
    fontFamily: Georgia
    fontSize: 24px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  button-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0
  button-hero:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0
  title:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 22.5px
    letterSpacing: 0
  eyebrow-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 600
    lineHeight: 15px
    letterSpacing: 1.5px
  body:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22.5px
    letterSpacing: 0
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0
  button-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 21px
    letterSpacing: 0
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  caption:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19.5px
    letterSpacing: 0
  eyebrow:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 12px
    letterSpacing: 1.2px
  tag:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0
  code:
    fontFamily: Menlo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 72px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    height: 39px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-hero}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 61px
  button-plan:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 32px
    height: 37px
  button-closer-lime:
    backgroundColor: "{colors.accent-lime}"
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 16px 24px
    height: 62px
  button-closer-pink:
    backgroundColor: "{colors.accent-pink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 16px 24px
    height: 62px
  button-showcase:
    backgroundColor: "{colors.lime-deep}"
    textColor: "{colors.lime-soft}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 39px
  button-announcement:
    backgroundColor: "{colors.accent-amber}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 39px
  button-toggle-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 39px
  button-toggle:
    textColor: "{colors.ink-soft}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 39px
  link-statement:
    textColor: "{colors.ink-muted}"
    typography: "{typography.link-statement}"
  link-accent:
    textColor: "{colors.accent-lime}"
    typography: "{typography.link-lead}"
  link-inline:
    textColor: "{colors.ink-strong}"
    typography: "{typography.body-lg}"
  chip-label:
    backgroundColor: "{colors.surface-grey}"
    textColor: "{colors.body-grey}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 37px
  tag-new:
    backgroundColor: "{colors.tag-green}"
    textColor: "{colors.tag-green-ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.full}"
    padding: 2px 8px
    height: 22px
  status-chip:
    backgroundColor: "{colors.body-slate}"
    textColor: "{colors.on-dark-soft}"
    typography: "{typography.tag}"
    rounded: "{rounded.xs}"
    padding: 0px 4px
    height: 18px
  arrow-chip:
    textColor: "{colors.accent-pink}"
    rounded: "{rounded.full}"
    padding: 4px
    size: 24px
  code-chip:
    backgroundColor: "{colors.surface-code}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.code}"
    padding: 3.6px 7.2px
  hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-hero}"
    typography: "{typography.display}"
  hero-split:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-split}"
  product-frame-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
  product-frame-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  band-navy:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    padding: 72px 24px
  band-slate:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    padding: 72px 24px
  band-mist:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    padding: 72px 36px
  band-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    padding: 45px 24px 0px
  closer-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.muted-grey}"
    typography: "{typography.heading-lg}"
    padding: 126px 0px
  feature-tile-red:
    backgroundColor: "{colors.panel-red}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.none}"
  feature-tile-black:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-tile}"
    rounded: "{rounded.none}"
  feature-tile-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.none}"
  feature-tile-white:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-tile}"
    rounded: "{rounded.none}"
  plan-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 24px 0px 32px
  comparison-table:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  publisher-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-strong}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 24px
  showcase-tile:
    textColor: "{colors.on-primary}"
    typography: "{typography.title}"
  integration-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    size: 96px
  stat-block:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.stat}"
  testimonial-quote:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
  address-blockquote:
    textColor: "{colors.ink-strong}"
    typography: "{typography.body-lg}"
  forecast-panel:
    backgroundColor: "{colors.forecast-violet}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
  range-slider:
    backgroundColor: "{colors.slider-track}"
    textColor: "{colors.accent-pink}"
    height: 6px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: 94px
  policy-sidebar-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
  footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.body}"
    padding: 0px 24px
---

## Overview

Ghost sells a publishing platform like a confident magazine: huge, tight-tracked Inter headlines, plain short sentences, and little decoration beyond the product itself. The homepage opens on a centered 96px headline in a near-black green (`{colors.ink-hero}`), then a full-width dark dashboard frame that straddles a white and a slate band. The page then alternates navy, slate, white and near-black bands, each with a small uppercase kicker, a 48px headline and 24px copy.

Density is low and type is large. Chrome is minimal: the everyday action is a compact black 6px button ("Get Started — free"), and color arrives through accents rather than surfaces. Each page picks one accent for its closer: electric lime on home, publishers and contact, hot pink on pricing, where pink also drives the slider, check marks and "Unlimited" cells.

Pricing sits on a white-to-grey gradient with four plan cards and a long comparison table. Publishers uses a mosaic of square-cornered feature tiles on a pale mist band, Georgia pull quotes and a publication card grid. Contact is a narrow legal-style column with a policy sidebar.

**Key Characteristics:**
- Inter at weight 700 for every headline, with negative tracking only on the largest sizes.
- Band rhythm on the homepage: white, dark product frame, slate, navy, slate, navy, white, near-black, white, near-black closer and footer.
- Compact black buttons with 6px corners; only the closer button grows to 62px tall with 8px corners.
- One accent per page (lime or pink) for the closer CTA, its kicker and the footer's highlighted link.
- Product frames with 16px corners carry most of the imagery; site chrome stays monochrome.
- Square-cornered feature tiles on publishers versus rounded 8px cards on pricing and publication grids.
- Georgia serif reserved for testimonial quotes.

## Colors

### Brand & Accent
- **Ghost Black** (`{colors.primary}`): nav CTA, showcase band, closer, footer and dark product frame.
- **On Primary** (`{colors.on-primary}`): text on every dark surface.
- **Electric Lime** (`{colors.accent-lime}`): closer button, dark-band kickers and accent links.
- **Hot Pink** (`{colors.accent-pink}`): pricing closer and kicker, slider fill, check marks, "Unlimited" values and arrow chips.
- **Launch Amber** (`{colors.accent-amber}`): only the "Just launched: Ghost 6.0 →" pill above the hero.
- **Deep Lime** (`{colors.lime-deep}`) and **Soft Lime** (`{colors.lime-soft}`): fill and label of the "Learn more →" buttons on the showcase band.
- **Editorial Red** (`{colors.panel-red}`): the "Create your own editorial brand." tile on publishers.
- **Forecast Violet** (`{colors.forecast-violet}`) and **Forecast Plum** (`{colors.forecast-plum}`): the two stops of the earnings forecast panel.

### Surface
- **Canvas** (`{colors.canvas}`): page background, nav, plan and publication cards.
- **Navy** (`{colors.surface-navy}`): the site-design and audience feature bands.
- **Slate** (`{colors.surface-slate}`): the editor and rich-media bands, and the lower half behind the hero dashboard.
- **Mist** (`{colors.canvas-soft}`): the publishers page's tile and card bands.
- **Grey** (`{colors.surface-grey}`): the pricing label chip and the bottom of the pricing gradient.
- **Code** (`{colors.surface-code}`): inline code chips on contact.

### Text
- **Ink** (`{colors.ink}`): headlines and nav labels on white.
- **Hero Ink** (`{colors.ink-hero}`): the homepage hero headline only.
- **Strong Ink** (`{colors.ink-strong}`): contact headings, inline links, the active billing toggle and publication card titles.
- **Body Slate** (`{colors.body-slate}`): 24px body copy on light bands; also the status chip fill.
- **Body Grey** (`{colors.body-grey}`): contact prose and the pricing label chip.
- **Link Slate** (`{colors.link-slate}`): underlined attribution links under quotes.
- **Muted** (`{colors.ink-muted}`): eyebrows on light bands and the arrow links "Try Ghost completely free for 14 days →".
- **Soft** (`{colors.ink-soft}`): publication card descriptions and the inactive billing toggle.
- **Muted Grey** (`{colors.muted-grey}`): the grey part of the closer headline and showcase categories.
- **On-Dark Muted** (`{colors.on-dark-muted}`): footer links and legal row.
- **On-Dark Soft** (`{colors.on-dark-soft}`): body copy on navy and the status chip label.

### Semantic
- **Hairline** (`{colors.hairline}`): the contact page rule.
- **Tile Line** (`{colors.tile-line}`): the 1px border of integration tiles.
- **Control Line** (`{colors.control-line}`): the active billing toggle border.
- **Code Line** (`{colors.code-line}`): code chip border.
- **Dark Divider** (`{colors.divider-dark}`): rules between showcase rows on the near-black band.
- **Slider Track** (`{colors.slider-track}`): the unfilled range track.
- **Success Tag** (`{colors.tag-green}` on `{colors.tag-green-ink}`): the "NEW" tag in plan feature lists.

### Brand Gradient
The forecast panel on publishers runs `linear-gradient(to left top, {colors.forecast-violet}, {colors.forecast-plum})` behind white type. The pricing page body fades from `{colors.canvas}` to `{colors.surface-grey}` top to bottom. Both are the only gradients in chrome.

## Typography

### Font Family
Ghost self-hosts Inter as the variable font InterVariable (weights 100 to 900, optical size 32) with stylistic sets `cv10`, `cv11`, `ss01` and `ss03` switched on, which gives the single-storey "a" and flat-topped figures seen in every headline. Georgia sets testimonial quotes; Menlo sets inline code.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 96px | 700 | 96px | -2.4px | Homepage hero |
| `{typography.stat}` | 72px | 700 | 72px | 0 | "$100,000,000+" |
| `{typography.heading-page}` | 56px | 800 | 56px | 0 | Contact page title |
| `{typography.statement}` | 48px | 700 | 64.8px | -1.2px | Homepage intro statement |
| `{typography.heading-lg}` | 48px | 700 | 55.2px | -1.2px | Band headlines, pricing title, closer |
| `{typography.heading-split}` | 45px | 700 | 40.5px | 0 | Publishers hero |
| `{typography.heading-md}` | 36px | 700 | 36px | -0.9px | Feature subheads, "Works with everything." |
| `{typography.heading-tile}` | 36px | 700 | 54px | 0 | Publishers tile headlines |
| `{typography.link-statement}` | 36px | 600 | 54px | -0.9px | Large arrow link |
| `{typography.quote}` | 36px | 400 | 54px | 0 | Georgia pull quotes |
| `{typography.heading-sm}` | 26px | 600 | 39px | 0 | Forecast title |
| `{typography.lead}` | 24px | 400 | 36px | 0 | Band body copy |
| `{typography.link-lead}` | 24px | 600 | 36px | 0 | Accent arrow link on navy |
| `{typography.quote-sm}` | 24px | 400 | 36px | 0 | Publishers hero quote |
| `{typography.body-lg}` | 20px | 400 | 36px | 0 | Contact prose |
| `{typography.button-lg}` | 20px | 600 | 30px | 0 | Closer button, card titles |
| `{typography.button-hero}` | 18px | 400 | 27px | 0 | Publishers hero button |
| `{typography.title}` | 18px | 600 | 22.5px | 0 | Showcase names, audience label |
| `{typography.eyebrow-lg}` | 15px | 600 | 15px | 1.5px | Closer kicker, uppercase |
| `{typography.body}` | 15px | 400 | 22.5px | 0 | Nav, footer, table cells |
| `{typography.button}` | 14px | 600 | 21px | 0 | Nav CTA, chips |
| `{typography.button-sm}` | 14px | 500 | 21px | 0 | Plan buttons, billing toggle |
| `{typography.body-sm}` | 14px | 400 | 21px | 0 | Plan subtitles, legal row |
| `{typography.caption}` | 13px | 400 | 19.5px | 0 | Policy sidebar |
| `{typography.eyebrow}` | 12px | 700 | 12px | 1.2px | Band kickers, uppercase |
| `{typography.tag}` | 12px | 600 | 18px | 0 | "NEW", "99.9%" |
| `{typography.code}` | 18px | 400 | 18px | 0 | Inline code |

### Principles
Headlines are bold and short, often two stacked sentences, sometimes with the second in `{colors.muted-grey}` for a quieter echo. Negative tracking starts at 36px. Kickers are tiny uppercase 12px with wide tracking, so the jump to the headline is dramatic. Body copy stays regular weight and large; light weights never appear.

### Note on Font Substitutes
Inter is free on Google Fonts; load it with the same stylistic sets to keep the alternate glyphs. Georgia and Menlo are system fonts; fall back to a generic serif and monospace.

## Layout

### Spacing System
An 8px base: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 48px for the most common gap between stacked blocks, and `{spacing.section}` 72px as vertical band padding. The closer band uses 126px top and bottom.

### Grid & Container
Content sits in a 1400px max-width container with 24px side gutters (36px on publishers). Text columns cap at 672px. Showcase rows are a 4-column grid, plan cards a 4-column grid, publication cards a 3-column grid with 28px gaps, and the publishers tiles a 2-column mosaic of 671px halves with a full-width tile above.

### Whitespace Philosophy
Space comes from band padding and large type, not from cards. Most sections are a kicker, headline and copy on the left with a product frame bleeding to the right, separated from the next band by a color change rather than a rule.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Wide | 1400px | Container stops growing |
| Desktop | 1280px | Product frames narrow |
| Laptop | 1024px | Four-up grids drop to two |
| Tablet | 768px | Split bands stack, nav collapses |
| Small | 640px | Single column cards |
| Phone | 500px | Display type scales down |
| Narrow | 400px | Tightest gutters |

#### Touch Targets
The nav CTA and toggles are 39px tall and plan buttons 37px; the closer button is 62px and integration tiles 96px square, comfortably above 44px.

#### Collapsing Strategy
Split bands stack copy above the product frame; the 4-up showcase and plan grids fall to two then one column; the comparison table keeps its row labels and scrolls the plan columns.

#### Image Behavior
Product frames scale proportionally and bleed off the right edge of split bands. Showcase and publication images keep a fixed landscape crop at full card width.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | None | Bands, feature tiles, footer |
| 1 | `0 0 1px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.03)` | Black buttons, billing toggle, publication cards |
| 2 | `0 4px 6px -1px`, `0 2px 4px -2px` at 10% black | Smallest integration tiles |
| 3 | `0 10px 15px -3px`, `0 4px 6px -4px` at 10% black | Integration tiles, forecast plan card |
| 4 | Inset 1px ring plus `0 20px 25px -5px` at 10% black | Plan cards |
| 5 | `0 25px 50px -12px rgba(0,0,0,0.25)` | Front-most integration tiles |

### Decorative Depth
The integration cloud uses the shadow ladder as fake perspective: tiles nearer the viewer get deeper shadows. Elsewhere depth comes from color bands and the dark product frame overlapping two bands.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Publishers feature tiles, bands |
| `{rounded.xs}` | 4px | Status chip |
| `{rounded.sm}` | 6px | Black buttons, billing toggle |
| `{rounded.md}` | 8px | Closer button, plan and publication cards |
| `{rounded.lg}` | 16px | Product frames, forecast panel |
| `{rounded.xl}` | 24px | Integration tiles |
| `{rounded.full}` | 9999px | Announcement pill, label chip, tags, arrow chip |

### Photography Geometry
Showcase and publication images are landscape crops with square corners inside their card; the hero dashboard frame rounds only its top corners at 16px so it reads as a window rising out of the band.

## Components

### Buttons

**`button-primary`**: "Get Started — free" in the nav on every page. Black fill, white SemiBold 14px, 6px corners, 8px 16px padding, 39px tall, level-1 shadow.

**`button-primary-lg`**: publishers hero "Get started now — free", 320px wide, 61px tall, 16px padding, Regular 18px label.

**`button-plan`**: pure black "Try for free" / "Get in touch" spanning each plan card, 37px tall, 8px 32px padding.

**`button-closer-lime`**: "Start publishing now →" in the closer on home, publishers and contact. Lime fill, black SemiBold 20px, 8px corners, 62px tall.

**`button-closer-pink`**: the same closer on pricing in pink with a white label.

**`button-showcase`**: "Learn more →" on each showcase row, deep lime fill, soft lime text.

**`button-announcement`**: the amber "Just launched: Ghost 6.0 →" pill above the hero.

**`button-toggle-active`**: selected "Yearly billing" on pricing, white with a 1px `{colors.control-line}` border.

**`button-toggle`**: unselected "Monthly billing", no fill, soft grey label.

**`link-statement`**: "Try Ghost completely free for 14 days →", 36px SemiBold muted slate.

**`link-accent`**: lime "Explore Ghost themes →" on the navy band.

**`link-inline`**: underlined strong-ink links in contact prose.

### Cards & Containers

**`hero`**: amber pill, centered 96px headline in hero ink, then the dark product frame.

**`hero-split`**: publishers hero; 45px headline, a narrow left column with 24px copy, the large black button and a Georgia quote, a full-bleed photo right.

**`product-frame-dark`**: near-black dashboard window with 16px top corners.

**`product-frame-light`**: white 1280px editor sheet with 16px corners on the slate band.

**`band-navy`**: lime kicker, white 48px headline, soft slate body, product frame right.

**`band-slate`**: muted kicker, black headline, body slate copy.

**`band-mist`**: publishers background behind tiles and cards.

**`band-dark`**: near-black showcase band with Publishers, Creators and Businesses rows split by `{colors.divider-dark}` rules.

**`closer-band`**: centered accent kicker, grey 48px headline with the live count in white, "Today, it's your turn.", then the closer button.

**`feature-tile-red`**: full-width red tile, white 48px headline, publication screenshot.

**`feature-tile-black`**: pure black half tile, "Your audience. Your data."

**`feature-tile-dark`**: Ghost black tile, "An editor worth writing in."

**`feature-tile-white`**: white half tiles such as "Team-friendly."

**`plan-card`**: white, 8px corners, inset ring plus level-4 shadow; uppercase plan name, grey subtitle, 48px price, check list, black button.

**`comparison-table`**: grouped rows with 15px labels and four white plan columns; pink checks and "Unlimited", grey dashes, row rules at 5% black.

**`publisher-card`**: white, 8px corners, landscape image, then a 20px title, soft grey description, bold URL and pink arrow chip.

**`showcase-tile`**: image over an 18px white name with a grey category right.

**`stat-block`**: "$100,000,000+" at 72px white on near-black.

**`testimonial-quote`**: centered 36px Georgia quote with an underlined source link.

**`address-blockquote`**: contact's italic address, 20px Medium with a left rule.

### Inputs & Forms

**`range-slider`**: 6px sliders on pricing and the forecast panel; translucent slate track, pink fill, pink-ringed thumb.

**`code-chip`**: inline Menlo code, pale blue fill, 1px `{colors.code-line}` border, about 5px corners.

### Navigation

**`top-nav`**: 94px white bar; logo, Product and Resources with chevrons, Explore, Pricing; "Sign in" at 70% black and the black CTA.

**`policy-sidebar-nav`**: contact's 13px policy link column.

**`footer`**: near-black; logo row, five link columns with white headings and muted links, one accent link, status chip and legal row.

### Signature Components

**`chip-label`**: grey pill "Ghost(Pro) plans & pricing".

**`tag-new`**: green "NEW" pill in plan lists.

**`status-chip`**: footer "99.9%" uptime chip.

**`arrow-chip`**: 24px pink-outlined arrow circle on publication cards.

**`integration-tile`**: 96px white squares, 24px corners, tile-line border, stepped shadows.

**`forecast-panel`**: violet-to-plum gradient, 16px corners, 26px title, two sliders and a revenue figure.

## Do's and Don'ts

### Do
- Keep headlines bold Inter, two short sentences, with negative tracking only at 36px and above.
- Use the compact black 6px button for everyday actions and reserve the 62px accent button for the closer.
- Pick one accent per page and apply it to the closer button, its kicker and the footer highlight together.
- Alternate full-width bands for rhythm instead of separating sections with rules.
- Put product frames on 16px corners and let them bleed past the band edge.
- Use square-cornered tiles in mosaics and 8px corners on cards that hold lists or links.
- Set testimonial quotes in Georgia, centered, with an underlined source link.

### Don't
- Don't use lime and pink on the same page.
- Don't use the amber pill for anything but the release announcement.
- Don't add shadows to bands or feature tiles; depth belongs to cards, buttons and integration tiles.
- Don't set body copy below 15px on marketing pages or in light weights.
- Don't round the big publishers tiles.
- Don't take colors from screenshots, creator sites or publication logos into the interface.
