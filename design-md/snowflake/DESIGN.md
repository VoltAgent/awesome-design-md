---
version: "DESIGN.md Pro"
name: Snowflake Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Snowflake. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Snowflake's design language — a bright enterprise site on white and cool-grey bands, where one sky blue carries every primary action, highlighted headline line and link, heavy Texta display type shouts in two-tone black and blue, pill buttons in uppercase sit beside softly shadowed white cards, and a deep navy footer closes every page."

colors:
  primary: "#249edc"
  on-primary: "#ffffff"
  primary-deep: "#11567f"
  canvas: "#ffffff"
  surface-hero: "#fbfbfb"
  surface-soft: "#f6f9fa"
  surface-card: "#fafafa"
  tag-fill: "#ecf1f5"
  surface-footer: "#042130"
  footer-card: "#031d2a"
  footer-tile: "#031a26"
  ink: "#000000"
  ink-deep: "#101314"
  ink-soft: "#1a1a1a"
  ink-body: "#535862"
  ink-muted: "#666666"
  on-footer-muted: "#b4bcc1"
  hairline: "#cccccc"
  hairline-soft: "#e5e5e5"
  rule-header: "#a0bbcc"
  rule-subbar: "#d2d1d4"
  rule-chip: "#d9d9d9"
  rule-sky: "#c4e8f8"
  rule-footer: "#68777f"

typography:
  display-hero:
    fontFamily: Texta
    fontSize: 80px
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: -0.887px
  display:
    fontFamily: Texta
    fontSize: 64px
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: 0
  price-display:
    fontFamily: Texta
    fontSize: 64px
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: 0
  heading-xl:
    fontFamily: Texta
    fontSize: 48px
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: 0
  heading-lg:
    fontFamily: Texta
    fontSize: 40px
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: 0
  heading-feature:
    fontFamily: Texta
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0
  heading-md:
    fontFamily: Texta
    fontSize: 32px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: 0
  heading-case:
    fontFamily: Texta
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0
  title:
    fontFamily: Texta
    fontSize: 24px
    fontWeight: 800
    lineHeight: 26px
    letterSpacing: 0
  title-sm:
    fontFamily: Texta
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0
  label-lg:
    fontFamily: Texta
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: 0
  eyebrow-lg:
    fontFamily: Texta
    fontSize: 18px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: 0.45px
  nav-link:
    fontFamily: Texta
    fontSize: 17px
    fontWeight: 800
    lineHeight: 16px
    letterSpacing: 0
  eyebrow:
    fontFamily: Texta
    fontSize: 16px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: 0.4px
  button:
    fontFamily: Texta
    fontSize: 16px
    fontWeight: 800
    lineHeight: 20px
    letterSpacing: 0
  tab:
    fontFamily: Texta
    fontSize: 16px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0
  button-sm:
    fontFamily: Texta
    fontSize: 14px
    fontWeight: 800
    lineHeight: 18px
    letterSpacing: 0
  micro:
    fontFamily: Texta
    fontSize: 13px
    fontWeight: 800
    lineHeight: 14.6px
    letterSpacing: 0
  body-lead:
    fontFamily: Lato
    fontSize: 18px
    fontWeight: 500
    lineHeight: 25px
    letterSpacing: 0
  body-lg:
    fontFamily: Lato
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0
  body-strong:
    fontFamily: Lato
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0
  body:
    fontFamily: Lato
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-sm:
    fontFamily: Lato
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  tag:
    fontFamily: Lato
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  caption:
    fontFamily: Lato
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  xxl: 24px
  pill: 45px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 16px 32px
    height: 54px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 16px 32px
    height: 54px
  button-hero-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 14px 24px
    height: 54px
  button-hero-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 14px 24px
    height: 54px
  button-nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
    height: 36px
  button-nav-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
    height: 36px
  button-black:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 16px 32px
    height: 54px
  button-on-blue:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 16px 32px
    height: 54px
  button-outline-on-blue:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 16px 32px
    height: 54px
  button-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: 12px 24px
    height: 44px
  button-pause:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.full}"
    size: 44px
  link-cta:
    textColor: "{colors.primary}"
    typography: "{typography.eyebrow-lg}"
  link-arrow:
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  hero-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 4px 5px 5px 8px
    height: 32px
  promo-banner:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    height: 168px
  promo-banner-lg:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
    height: 182px
  product-tile:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
  feature-ribbon:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 58px
  spotlight-panel-blue:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.lg}"
  spotlight-panel-sky:
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.lg}"
  case-study-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-case}"
    rounded: "{rounded.xxl}"
    padding: 40px 24px 24px 64px
  filter-tab:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 42px
  filter-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 42px
  resource-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
  content-tag:
    backgroundColor: "{colors.tag-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.xs}"
    padding: 3px 6px
    height: 22px
  cta-banner:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.xl}"
    height: 196px
  pricing-tier:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: 24px
  pricing-tier-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: 24px
  storage-price-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.price-display}"
    rounded: "{rounded.sm}"
    padding: 24px
  feature-panel-soft:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-feature}"
    rounded: "{rounded.xl}"
  resource-row-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
  locations-card:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.md}"
    padding: 24px
  contact-form-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: 48px 64px
  product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.lg}"
  industry-stat-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.heading-xl}"
    rounded: "{rounded.lg}"
    padding: 28px
  industry-chip:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 16px
    height: 34px
  video-testimonial:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  faq-row:
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
  orbit-node:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    padding: 12px
    size: 118px
  input-underline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 12px 8px 12px 0px
    height: 43px
  select-underline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 12px 8px 12px 0px
    height: 43px
  textarea-outlined:
    backgroundColor: "{colors.canvas}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 12px 8px
    height: 78px
  select-pricing:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 47px
  input-footer:
    backgroundColor: "{colors.footer-card}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 12px 18px
    height: 47px
  select-footer:
    backgroundColor: "{colors.footer-card}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 12px 18px
    height: 47px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    padding: 0px 6.5%
    height: 74px
  nav-subbar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    height: 57px
  nav-jump-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    height: 55px
  footer:
    backgroundColor: "{colors.surface-footer}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
  footer-newsletter-card:
    backgroundColor: "{colors.footer-card}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.xl}"
  button-social:
    backgroundColor: "{colors.footer-tile}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    size: 48px
---

## Overview

Snowflake's marketing site reads like a confident enterprise brochure: white pages, cool-grey bands, and one sky blue (`{colors.primary}`) carrying every primary action, highlighted headline line, inline link and price. Headlines are set in Texta at weight 900 with very tight leading, often uppercase ("SIMPLIFY ENTERPRISE DATA AND AI", "STREAMLINE YOUR ARCHITECTURE. SMASH DATA SILOS."), and they almost always split into a black first line and a blue second line. That two-tone headline is the single most recognisable move on the site.

Density is moderate. Sections sit on a 1,253px column with generous vertical space, and content arrives in rows of three: icon feature columns, product tiles, resource cards, industry stat cards. Cards are white with soft blue-grey shadows or faint hairlines. Buttons are uppercase pills, filled or outlined blue, with black and white pills reserved for coloured backgrounds.

Across home, pricing, platform and contact pages the rhythm repeats: white hero over a faint grid illustration, white feature rows, a `{colors.surface-soft}` band for customers or benefits, then a blue `cta-banner` ("WHERE DATA DOES MORE") overlapping the navy `footer`. The navy and `{colors.primary-deep}` are the only dark tones.

**Key Characteristics:**
- Two-tone headlines: first line `{colors.ink}`, second line `{colors.primary}`, both in heavy Texta.
- Uppercase pill buttons at `{rounded.pill}` in `{typography.button}`, filled or outlined in blue.
- Uppercase grey eyebrows (`{typography.eyebrow}`) above every section heading.
- White cards lifted by a two-layer blue-grey shadow rather than borders.
- Line-art icons in `{colors.primary}` above three-column feature text.
- A blue closing banner that straddles the white page and the navy footer.

## Colors

### Brand & Accent
- **Snowflake Blue** (`{colors.primary}` — #249edc): pill fills, highlighted headline lines, prices, links, the CoCo panel and the closing banner.
- **On Primary** (`{colors.on-primary}` — #ffffff): labels on blue pills and text on blue or navy panels.
- **Deep Blue** (`{colors.primary-deep}` — #11567f): the feature ribbon, video testimonial band, contact-form text and underlines.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page background, cards, header, pricing tiers.
- **Hero Grey** (`{colors.surface-hero}` — #fbfbfb): the home hero band behind the grid illustration.
- **Soft Band** (`{colors.surface-soft}` — #f6f9fa): customers and benefits bands, inactive tabs, industry chips.
- **Card Grey** (`{colors.surface-card}` — #fafafa): product tiles, tab track, trial and migration panels.
- **Tag Fill** (`{colors.tag-fill}` — #ecf1f5): content-type tags such as "EBOOK".
- **Footer Navy** (`{colors.surface-footer}` — #042130): the footer band.
- **Footer Card** (`{colors.footer-card}` — #031d2a): the newsletter card and its fields.
- **Footer Tile** (`{colors.footer-tile}` — #031a26): the social icon tiles.

### Text
- **Ink** (`{colors.ink}` — #000000): headlines, card titles, header links, the black pill.
- **Ink Deep** (`{colors.ink-deep}` — #101314): the first lines of the home hero headline.
- **Ink Soft** (`{colors.ink-soft}` — #1a1a1a): links in the product page's floating jump bar.
- **Body** (`{colors.ink-body}` — #535862): card descriptions and checklists.
- **Muted** (`{colors.ink-muted}` — #666666): section eyebrows, price notes, industry chips.
- **Footer Muted** (`{colors.on-footer-muted}` — #b4bcc1): copyright and legal links in the footer.

### Semantic
- **Hairline** (`{colors.hairline}` — #cccccc): pricing tier outlines and the pricing select border.
- **Soft Hairline** (`{colors.hairline-soft}` — #e5e5e5): resource card outlines and link-list dividers.
- **Header Rule** (`{colors.rule-header}` — #a0bbcc): the 1px line under the main header.
- **Sub-bar Rule** (`{colors.rule-subbar}` — #d2d1d4): the line under the pricing sub-bar.
- **Chip Rule** (`{colors.rule-chip}` — #d9d9d9): the hero announcement chip outline.
- **Sky Rule** (`{colors.rule-sky}` — #c4e8f8): the hero pause button ring.
- **Footer Rule** (`{colors.rule-footer}` — #68777f): newsletter field outlines.

## Typography

### Font Family
Texta (a geometric sans) carries every headline, eyebrow, button and nav link, mostly at weights 800 and 900. Lato carries body copy, lists, form fields and footer links at 400, with 500 and 700 for leads and FAQ questions.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `display-hero` | 80px | 900 | 0.8 | -0.887px | Home hero "The Agentic Enterprise" |
| `display` | 64px | 900 | 0.84 | 0 | Section headings, often uppercase |
| `price-display` | 64px | 900 | 1.2 | 0 | "$23.00" storage price |
| `heading-xl` | 48px | 900 | 0.9 | 0 | "WHERE DATA DOES MORE", "OPTIMIZED STORAGE", "2K", "84%" |
| `heading-lg` | 40px | 900 | 0.95 | 0 | Spotlight titles, tier prices, FAQ heading |
| `heading-feature` | 40px | 700 | 1 | 0 | "Start your 30-day Snowflake trial today" |
| `heading-md` | 32px | 800 | 0.95 | 0 | Product card titles |
| `heading-case` | 30px | 700 | 1 | 0 | Case-study headline |
| `title` | 24px | 800 | 26px | 0 | Card and tier titles |
| `title-sm` | 22px | 800 | 1.2 | 0 | Newsletter heading |
| `label-lg` | 20px | 800 | 1.1 | 0 | Footer column heads, "EASY" labels |
| `eyebrow-lg` | 18px | 800 | 1.1 | 0.45px | "VIEW PRICING", panel eyebrows |
| `nav-link` | 17px | 800 | 16px | 0 | Header menu items |
| `eyebrow` | 16px | 800 | 1.1 | 0.4px | Uppercase section labels |
| `button` | 16px | 800 | 20px | 0 | Pill buttons, uppercase |
| `tab` | 16px | 700 | 26px | 0 | Filter tabs, jump-bar links |
| `button-sm` | 14px | 800 | 18px | 0 | Nav pills, sub-bar links, chips |
| `micro` | 13px | 800 | 14.6px | 0 | Orbit diagram node labels |
| `body-lead` | 18px | 500 | 25px | 0 | Home hero paragraph |
| `body-lg` | 18px | 400 | 26px | 0 | Section intros, checklists |
| `body-strong` | 18px | 700 | 26px | 0 | FAQ questions |
| `body` | 16px | 400 | 24px | 0 | Card copy, links |
| `body-sm` | 14px | 400 | 21px | 0 | Form fields, footer links |
| `tag` | 12px | 500 | 16px | 0 | Content tags, uppercase |
| `caption` | 12px | 400 | 16px | 0 | Consent notes |

### Principles
Display type is compressed vertically: line heights below 1 make two-line headlines read as one solid block, and the colour split does the separating. Uppercase is reserved for Texta (headings, eyebrows, buttons, tags); Lato is always sentence case. Weight, not size, separates levels below 24px: an 800 Texta label next to 400 Lato copy at the same size is the normal pairing.

### Note on Font Substitutes
Texta is a commercial typeface. Figtree at 800–900 is the closest freely available match for its round geometric forms; Lato is on Google Fonts as is.

## Layout

### Spacing System
An 8px base: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 48px, and `{spacing.section}` 96px between major bands. Card interiors use 24px, 28px or 40px.

### Grid & Container
Content sits in a 1,253px column with 6.5% side padding. Feature rows, resource cards and industry cards use three equal columns; pricing uses four joined columns; the contact page splits into copy left and a form card right.

### Whitespace Philosophy
Bands are separated by space, not rules; colour changes (white to `{colors.surface-soft}` and back) mark chapters. Headings centre above card grids and left-align in two-column blocks.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behavior |
|---|---|---|
| Wide | 1536px | Container capped |
| Desktop | 1280px | Full mega-menu header |
| Tablet | 1024px | Card rows reduce to two columns |
| Small tablet | 768px | Two-column blocks stack |
| Mobile | 576px | Single column, full-width pills |
| Small | 425px | Display sizes step down |

#### Touch Targets
Content pills are 54px tall, form submits 44px, nav pills 36px, the pause button 44px, and footer social tiles 48px.

#### Collapsing Strategy
Three-up rows step to two and then one column; the four pricing tiers stack; the header collapses to the logo, a menu control and the "Start for free" pill.

#### Image Behavior
Resource-card images fill the top edge to edge; promo banners keep an image block left; case-study photos are cropped diagonally.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | 1px `{colors.hairline}` or `{colors.hairline-soft}` outline | Pricing tiers, resource cards, product tiles |
| 1 | rgba(152,162,179,0.25) 0 2px 6px + rgba(152,162,179,0.1) 0 10px 20px | Promo banners, case-study card, product cards, active tab |
| 2 | rgba(0,0,0,0.12) 0 4px 16px | Contact form card |
| 3 | rgba(0,0,0,0.08) 0 2px 12px + 1px 4% ring | Floating jump bar |
| 4 | 0 0 1.5px rgba(0,0,0,0.26) + two 6% drops | Industry stat cards |
| 5 | rgba(178,192,199,0.35) 0 0 11px 2px | Orbit diagram nodes |

### Decorative Depth
The home and platform heroes sit on a faint blue grid of squares with line icons and dashed connector boxes. The platform page's orbit diagram glows with a radial blue halo, and a dotted blue half-tone appears behind the contact form and the benefits heading.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Pricing tiers, underline fields |
| `xs` | 2px | Content tags |
| `sm` | 4px | Industry chips, footer fields, storage card |
| `md` | 8px | Promo banner, feature ribbon, textarea, social tiles |
| `lg` | 12px | Resource cards, product tiles, spotlight panels |
| `xl` | 16px | Closing banner, form card, soft panels, newsletter card |
| `xxl` | 24px | Case-study card |
| `pill` | 45px | Every button |
| `full` | 9999px | Tabs, jump bar, pause button, orbit nodes |

### Photography Geometry
Portraits are cut into diagonal parallelograms with a blue rounded bar behind them; resource thumbnails are flat rectangles under a curved white edge; the large snowflake mark is cropped off panel corners.

## Components

### Buttons

**`button-primary`** — the main call to action: "Watch now", "Download now", "Get started" on Enterprise, "Use the pricing calculator", "Visit the migration hub".
- `{colors.primary}` fill with a matching 1px border, `{colors.on-primary}` uppercase label in `{typography.button}`, `{rounded.pill}`, padding 16px 32px, 54px tall.

**`button-outline`** — the secondary pill: "View customers", "Get started" on Standard, "Talk to sales", "Explore Snowflake AI".
- `{colors.canvas}` fill, 1px `{colors.primary}` border, `{colors.primary}` label in `{typography.button}`, `{rounded.pill}`, padding 16px 32px, 54px tall.

**`button-hero-primary`** — "Why Snowflake" in the home hero.
- `{colors.primary}` fill with a 2px blue border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.pill}`, padding 14px 24px, 54px tall; the heavier border sets the hero pair apart.

**`button-hero-outline`** — "Start for free" beside it.
- `{colors.canvas}` fill, 2px `{colors.primary}` border, `{colors.primary}` label in `{typography.button}`, `{rounded.pill}`, padding 14px 24px, 54px tall, set right of the filled pill.

**`button-nav-cta`** — "Start for free" at the right end of the header.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-sm}` uppercase, `{rounded.pill}`, padding 8px 16px, 36px tall; the only filled control in the header.

**`button-nav-outline`** — "Contact sales" just left of it.
- `{colors.canvas}` fill, 1px `{colors.primary}` border and label in `{typography.button-sm}`, `{rounded.pill}`, padding 8px 16px, 36px tall; "Sign in" before it is plain uppercase text.

**`button-black`** — "Discover Snowflake CoCo" inside the blue spotlight panel.
- `{colors.ink}` fill with a 1px black border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.pill}`, padding 16px 32px, 54px tall, used where blue would vanish.

**`button-on-blue`** — "Start for free" in the closing banner.
- `{colors.canvas}` fill with a 1px white border, `{colors.primary-deep}` label in `{typography.button}`, `{rounded.pill}`, padding 16px 32px, 54px tall.

**`button-outline-on-blue`** — "Watch a demo" beside it.
- Transparent over the `{colors.primary}` banner, 1px `{colors.on-primary}` border and label in `{typography.button}`, `{rounded.pill}`, padding 16px 32px, 54px tall.

**`button-submit`** — "Submit" on the contact form and "Subscribe now" in the footer.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-sm}` at weight 700, `{rounded.pill}`, padding 12px 24px, 44px tall; full form width (432px) on the contact card.

**`button-pause`** — the round control at the bottom right of the home hero animation.
- `{colors.canvas}` fill, 1px `{colors.rule-sky}` ring, `{colors.primary-deep}` pause glyph, `{rounded.full}`, 44px square size.

**`button-social`** — the X, LinkedIn, Facebook and YouTube icons at the bottom right.
- `{colors.footer-tile}` fill, white glyph in `{colors.on-primary}`, `{rounded.md}`, 48px square size four in a row.

**`link-cta`** — "View pricing ›" beside the hero pill in the platform block.
- `{colors.primary}` text in `{typography.eyebrow-lg}` uppercase with a small chevron; no fill or border, it stands where a second pill would.

**`link-arrow`** — "Read now ›", "Watch the video", "View All Features ›", "Explore CoWork ›".
- `{colors.primary}` text in `{typography.body}` with a thin chevron; in link lists each sits under a 1px `{colors.hairline-soft}` divider with 16px top padding.

### Cards & Containers

**`hero-chip`** — "NEW Product announcements from Expedition 26 ›" above the home headline.
- `{colors.canvas}` fill at 80% with a 1px `{colors.rule-chip}` border, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.md}`, padding 4px 5px 5px 8px, 32px tall; "NEW" in blue.

**`promo-banner`** — the full-width strip "NEW EBOOK / Turn your AI investment into revenue proof" on the home page.
- `{colors.canvas}` fill, `{rounded.md}`, 168px tall, level 1 shadow. A blue image block left, a `{typography.eyebrow}` blue label, a `{typography.title}` `{colors.ink}` title, body copy, then `button-primary` right.

**`promo-banner-lg`** — the platform page version, "Many AI agent pilots never make it to production".
- `{colors.canvas}` fill, `{rounded.xl}`, 182px tall, level 1 shadow, `{colors.ink}` title in `{typography.title}`; otherwise identical to `promo-banner`, with "Get the ebook" on the right.

**`product-tile`** — the six tiles under "STREAMLINE YOUR ARCHITECTURE" (Platform, Data Engineering, Analytics, AI).
- `{colors.surface-card}` fill inside a 1px `{colors.hairline-soft}` outline, `{rounded.lg}`. A blue line icon, a `{typography.title}` `{colors.ink}` name, then `{colors.ink-body}` copy in `{typography.body}`.

**`feature-ribbon`** — the strip "Fully managed service · Universal security & governance · Cross-cloud ecosystem" under the tiles.
- `{colors.primary-deep}` fill, `{colors.on-primary}` items in `{typography.body-lg}` each after a circled check, `{rounded.md}`, padding 16px, 58px tall, centred.

**`spotlight-panel-blue`** — the "SNOWFLAKE COCO" half of the two-up product spotlight.
- `{colors.primary}` fill, `{colors.on-primary}` uppercase title in `{typography.heading-lg}`, `{rounded.lg}`. White `{typography.body-lg}` copy, a `button-black`, then an app screenshot bleeding off the bottom.

**`spotlight-panel-sky`** — the "SNOWFLAKE COWORK" half beside it.
- A pale sky artwork with diagonal light facets fills the panel, `{colors.ink}` title in `{typography.heading-lg}`, `{rounded.lg}`, black copy and a `button-primary`; same layout as `spotlight-panel-blue`.

**`case-study-card`** — the Shalion story in the customers band.
- `{colors.canvas}` fill, `{rounded.xxl}`, level 1 shadow; left column padded 40px 24px 24px 64px with logo, blue industry line, `{typography.heading-case}` `{colors.ink}` headline, body, link, and a "2K" stat behind a 4px blue left bar.

**`filter-tab`** — "News", "Events", "Webinars" above the latest-resources row.
- `{colors.surface-soft}` fill, `{colors.ink}` uppercase label in `{typography.tab}`, `{rounded.full}`, padding 8px 24px, 42px tall, inside a `{colors.surface-card}` track with 4px padding.

**`filter-tab-active`** — "Featured", the selected tab.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.tab}`, `{rounded.full}`, padding 8px 24px, 42px tall, with the level 1 shadow lifting it from the track.

**`resource-card`** — "The GTM Leader's Blueprint for AI Transformation" and its neighbours.
- `{colors.canvas}` fill, 1px `{colors.hairline-soft}` outline, `{rounded.lg}`. A blue cover image on top, a `content-tag`, a `{typography.title}` `{colors.ink}` title, then a `link-arrow`. Three per row.

**`content-tag`** — "EBOOK", "REPORT", "COURSE", "DOCS".
- `{colors.tag-fill}` fill, `{colors.ink}` uppercase text in `{typography.tag}`, `{rounded.xs}`, padding 3px 6px, 22px tall, often led by a small coloured dot.

**`cta-banner`** — "WHERE DATA DOES MORE" closing every page.
- `{colors.primary}` fill, `{rounded.xl}`, 196px tall, half over white and half over the footer. A white snowflake mark, the two-line title in `{typography.heading-xl}` (`{colors.ink}` then white), then `button-on-blue` and `button-outline-on-blue`.

**`pricing-tier`** — Standard, Business Critical and Virtual Private Snowflake.
- `{colors.canvas}` fill, 1px `{colors.hairline}` outline, square corners, padding 24px. Icon, `{colors.ink}` name in `{typography.title}`, description, `{typography.heading-lg}` blue price "/ per credit ($USD)", `button-outline`, checklist.

**`pricing-tier-featured`** — Enterprise, the "MOST POPULAR" column.
- `{colors.canvas}` fill with a 1px `{colors.primary}` outline, square corners, padding 24px, `{colors.ink}` name in `{typography.title}`; a blue strip labelled "MOST POPULAR" sits above it, and its pill is `button-primary`.

**`storage-price-card`** — "On-Demand Storage" beside "OPTIMIZED STORAGE".
- `{colors.canvas}` fill, 1px `{colors.hairline}` outline, `{rounded.sm}`, padding 24px; "$23.00" centred in `{typography.price-display}` `{colors.primary}`, units below, a rule, then small print with a blue link.

**`feature-panel-soft`** — "MIGRATE TO THE AI DATA CLOUD" on pricing and "Start your 30-day Snowflake trial today" on platform.
- `{colors.surface-card}` fill, 1px `{colors.hairline-soft}` outline, `{rounded.xl}`, padding 40px; `{typography.heading-feature}` `{colors.ink}` title, checklist, `button-primary`, a giant blue snowflake cropped at the corner.

**`resource-row-card`** — the stacked "Definitive Guide to Managing Spend in Snowflake" list beside the migration panel.
- `{colors.canvas}` fill, 1px `{colors.hairline-soft}` outline, `{rounded.xl}`. A square image left, then a `content-tag`, a `{typography.title}` `{colors.ink}` title and a `link-arrow`.

**`locations-card`** — "LOCATIONS" on the contact page.
- `{colors.surface-soft}` fill (a 10% `{colors.rule-header}` tint), 1px `{colors.hairline}` border, `{rounded.md}`, padding 24px; `{typography.eyebrow}` uppercase title in `{colors.ink}`, body, then "See our locations ›".

**`contact-form-card`** — the form on the contact sales page.
- `{colors.canvas}` fill, `{rounded.xl}`, padding 48px 64px, level 2 shadow. Eight `input-underline` fields, a `textarea-outlined`, a `{colors.primary-deep}` consent line in `{typography.body-sm}`, then `button-submit`.

**`product-card`** — "Snowflake CoWork" and "Snowflake CoCo" under "AGENTS FOR ANY USER".
- `{colors.canvas}` fill, `{rounded.lg}`, level 1 shadow. A product screenshot on top, an eyebrow, a centred `{typography.heading-md}` `{colors.ink}` title, copy, and a centred `link-arrow`.

**`industry-stat-card`** — the AT&T, Siemens and Kimberly-Clark cards on the platform page.
- `{colors.canvas}` fill, `{rounded.lg}`, padding 28px, level 4 shadow. An `industry-chip`, a `{colors.primary}` stat ("84%", "10M+", "$1B") in `{typography.heading-xl}`, copy, a hairline, then logo and "Read the story ›".

**`industry-chip`** — "TELECOM", "MANUFACTURING", "RETAIL & CONSUMER GOODS".
- `{colors.surface-soft}` fill, `{colors.ink-muted}` uppercase text in `{typography.button-sm}`, `{rounded.sm}`, padding 8px 16px, 34px tall.

**`video-testimonial`** — the Under Armour quote band on the platform page.
- `{colors.primary-deep}` base under a full-bleed photo, `{rounded.md}`, padding 48px; a white quote in large Texta, name and title below, and a 96px round play control at 20% white.

**`faq-row`** — "Is the Snowflake platform serverless?" and five more questions.
- No fill; `{colors.ink}` question in `{typography.body-strong}` after a thin chevron, stacked in the right column beside a "Frequently asked questions" heading.

**`orbit-node`** — "Software & App Integration" and the other satellites around the central snowflake.
- `{colors.canvas}` circle, `{rounded.full}`, 118px size, padding 12px, level 5 glow, centred `{colors.ink-muted}` label in `{typography.micro}`, linked by a dotted blue orbit.

### Inputs & Forms

**`input-underline`** — "First Name", "Company Name", "Business Email Address", "Phone Number" on the contact form.
- `{colors.canvas}` fill, `{colors.primary-deep}` text in `{typography.body-sm}`, square corners, only a 1px `{colors.primary-deep}` bottom rule, padding 12px 8px 12px 0px, 43px tall.

**`select-underline`** — "Country" on the contact form.
- `{colors.canvas}` fill, `{colors.primary-deep}` text in `{typography.body-sm}`, square corners, 1px bottom rule, padding 12px 8px 12px 0px, 43px tall, with a thin chevron at the right.

**`textarea-outlined`** — "Comments", the only boxed field on the contact form.
- `{colors.canvas}` fill, full 1px `{colors.primary-deep}` border, `{typography.body-sm}`, `{rounded.md}`, padding 12px 8px, 78px tall, placeholder in deep blue.

**`select-pricing`** — "Platform: AWS" and "Region: US East (Northern Virginia)" on the pricing page.
- Light grey field with a 1px `{colors.hairline}` border, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.sm}`, padding 12px, 47px tall, 240px wide, after a `{typography.button-sm}` uppercase label.

**`input-footer`** — "Business Email Address" and "Company Name" in the newsletter card.
- `{colors.footer-card}` fill, 1px `{colors.rule-footer}` border, `{colors.on-primary}` text in `{typography.body-sm}`, `{rounded.sm}`, padding 12px 18px, 47px tall.

**`select-footer`** — "Country" in the newsletter card.
- `{colors.footer-card}` fill, 1px `{colors.rule-footer}` border, `{colors.on-primary}` text in `{typography.body-sm}`, `{rounded.sm}`, padding 12px 18px, 47px tall, white chevron; a 17px checkbox follows.

### Navigation

**`nav-bar`** — the main header on every page.
- `{colors.canvas}` fill, 74px tall, padding 0px 6.5%, 1px `{colors.rule-header}` bottom rule. Logo, then "Product", "Solutions", "Why Snowflake", "Resources", "Developers", "Pricing" in `{typography.nav-link}` `{colors.ink}` with chevrons; globe, search, "Sign in", then both nav pills.

**`nav-subbar`** — the "PRICING OPTIONS" bar under the header on the pricing page.
- `{colors.canvas}` fill, 57px tall, 1px `{colors.rule-subbar}` rule. A blue uppercase title left; "Overview", "Cost optimization", "Pricing calculator", "Resources" right in `{typography.button-sm}` `{colors.ink}`, the active one blue and underlined.

**`nav-jump-bar`** — the floating in-page menu on the platform page ("Overview", "Solution", "Differentiators", "Benefits").
- `{colors.canvas}` fill, `{rounded.full}`, 55px tall, level 3 shadow; links in `{typography.tab}` `{colors.ink-soft}`, padding 10px 20px each, centred under the promo banner.

**`footer`** — the navy footer on every page.
- `{colors.surface-footer}` fill, `{colors.on-primary}` links in `{typography.body-sm}` under `{typography.label-lg}` blue heads (Product, Industries, Company, Learn, Support); legal row in `{colors.on-footer-muted}`, then footnotes.

**`footer-newsletter-card`** — "Subscribe to our monthly newsletter" at the right of the footer.
- `{colors.footer-card}` fill, `{rounded.xl}`, `{colors.on-primary}` title in `{typography.title-sm}`, intro copy, two `input-footer` fields, a `select-footer`, a consent checkbox, and `button-submit`.

## Do's and Don'ts

### Do
- Split headlines into a `{colors.ink}` first line and a `{colors.primary}` second line in `{typography.display}`.
- Use `button-primary` for the main action and `button-outline` for the alternative; keep both uppercase in `{typography.button}` at `{rounded.pill}`.
- Switch to `button-black` or `button-on-blue` whenever a pill sits on a `{colors.primary}` surface.
- Put an uppercase `{typography.eyebrow}` label in `{colors.ink-muted}` above every section heading.
- Lift cards with the level 1 shadow or a `{colors.hairline-soft}` outline, never both heavy.
- Build feature rows in threes: blue line icon, `{typography.title}` title, `{colors.ink-body}` copy.
- Close each page with `cta-banner` overlapping the `footer`.
- Mark the featured pricing column only with a blue outline and the "MOST POPULAR" strip, as `pricing-tier-featured` does.

### Don't
- Don't set Lato in uppercase or Texta in light weights; Texta stays at 700–900.
- Don't introduce a second accent colour; `{colors.primary-deep}` and the navy are the only extra blues.
- Don't round pricing tiers or underline fields; they stay square at `{rounded.none}`.
- Don't box the contact fields; `input-underline` uses only a bottom rule, and only `textarea-outlined` is fully outlined.
- Don't use loose line heights on display type; `{typography.display}` stays below 1.
- Don't put filled blue pills on the `{colors.primary}` banner; use `button-outline-on-blue`.
- Don't replace grey `{colors.surface-soft}` bands with tinted colours; the page rhythm is white and cool grey.
