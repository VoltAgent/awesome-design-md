---
version: "DESIGN.md Pro"
name: GitLab Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with GitLab. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of GitLab's design language — a square-cornered, near-black and off-white enterprise system that alternates graphite bands with paper-white pricing grids, sets everything in GitLab Sans with a monospaced GitLab Mono voice for eyebrows and stats, and spends its color only on a purple-pink-orange gradient rendered as pixel dither."

colors:
  primary: "#18171d"
  on-primary: "#fcfbfc"
  accent-link: "#7759c2"
  brand-orange: "#fc6d26"
  brand-pink: "#e53c97"
  tab-violet: "#7225ba"
  promo-peach: "#fcdfd2"
  canvas: "#fcfbfc"
  surface-soft: "#f2f1f5"
  surface-strong: "#e8e7eb"
  surface-white: "#ffffff"
  surface-announcement: "#35333b"
  surface-dark-tile: "#36353a"
  surface-dark-raised: "#3a3a3f"
  hairline: "#d1d0d3"
  hairline-dark: "#45424d"
  ink: "#18171d"
  ink-muted: "#74717a"
  ink-subtle: "#a2a1a6"
  ink-inverse-soft: "#f7f7f5"
  ink-placeholder: "#666666"

typography:
  display:
    fontFamily: GitLab Sans
    fontSize: 96px
    fontWeight: 660
    lineHeight: 99.84px
    letterSpacing: -2.88px
  heading-1:
    fontFamily: GitLab Sans
    fontSize: 64px
    fontWeight: 660
    lineHeight: 68px
    letterSpacing: -1.92px
  heading-2:
    fontFamily: GitLab Sans
    fontSize: 40px
    fontWeight: 660
    lineHeight: 42px
    letterSpacing: -0.8px
  heading-3:
    fontFamily: GitLab Sans
    fontSize: 32px
    fontWeight: 580
    lineHeight: 36px
    letterSpacing: -0.64px
  heading-4:
    fontFamily: GitLab Sans
    fontSize: 24px
    fontWeight: 580
    lineHeight: 28px
    letterSpacing: -0.48px
  lead:
    fontFamily: GitLab Sans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 31.92px
    letterSpacing: -0.48px
  accordion-question:
    fontFamily: GitLab Sans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: -0.48px
  card-label:
    fontFamily: GitLab Sans
    fontSize: 18px
    fontWeight: 660
    lineHeight: 28px
    letterSpacing: 0
  body-lg:
    fontFamily: GitLab Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0
  body:
    fontFamily: GitLab Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-strong:
    fontFamily: GitLab Sans
    fontSize: 16px
    fontWeight: 660
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: GitLab Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0
  label-bold:
    fontFamily: GitLab Sans
    fontSize: 14px
    fontWeight: 660
    lineHeight: 22px
    letterSpacing: 0
  button:
    fontFamily: GitLab Sans
    fontSize: 18px
    fontWeight: 660
    lineHeight: 22.5px
    letterSpacing: 0
  button-link:
    fontFamily: GitLab Sans
    fontSize: 18px
    fontWeight: 580
    lineHeight: 20px
    letterSpacing: 0
  form-label:
    fontFamily: GitLab Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 19.2px
    letterSpacing: 0
  input:
    fontFamily: GitLab Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 16.8px
    letterSpacing: 0
  eyebrow-mono:
    fontFamily: GitLab Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  eyebrow-mono-sm:
    fontFamily: GitLab Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  stat-mono:
    fontFamily: GitLab Mono
    fontSize: 64px
    fontWeight: 500
    lineHeight: 84px
    letterSpacing: -1.92px

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 16px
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
  announcement-bar:
    backgroundColor: "{colors.surface-announcement}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    height: 52px
  nav-header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: 0px 24px
    height: 68px
  nav-header-overlay:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    padding: 0px 24px
    height: 69px
  button-nav-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 11px 16px
    height: 45px
  button-nav-ghost:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.xs}"
    padding: 8px
    height: 40px
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    padding: 40px 16px
  tab-faq-category:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: 0px 24px
    height: 68px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 11px 16px
    height: 47px
  button-primary-inverse:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 11px 16px
    height: 47px
  button-hero-gradient:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-link}"
    rounded: "{rounded.none}"
    padding: 24px
    height: 72px
    width: 370px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 11px 16px
    height: 47px
  button-tertiary:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    padding: 11px 16px 11px 0px
    height: 45px
  button-tertiary-on-dark:
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    padding: 11px 16px 11px 0px
    height: 45px
  button-text-link:
    textColor: "{colors.accent-link}"
    typography: "{typography.body}"
    padding: 11px 16px 11px 0px
    height: 46px
  button-banner:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-link}"
    rounded: "{rounded.xs}"
    padding: 12px 16px
    height: 46px
  button-banner-square:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-link}"
    rounded: "{rounded.none}"
    padding: 12px 16px
    height: 46px
  button-disabled:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 11px 16px
    height: 47px
  button-carousel:
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 40px
  card-hero-tile:
    backgroundColor: "{colors.surface-dark-tile}"
    textColor: "{colors.on-primary}"
    typography: "{typography.card-label}"
    rounded: "{rounded.none}"
    padding: 24px
    width: 370px
  card-feature:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-3}"
    rounded: "{rounded.none}"
  card-numbered:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-inverse-soft}"
    typography: "{typography.heading-4}"
    rounded: "{rounded.none}"
    padding: 24px
    height: 243px
  card-stat:
    backgroundColor: "{colors.surface-dark-raised}"
    textColor: "{colors.on-primary}"
    typography: "{typography.stat-mono}"
    rounded: "{rounded.none}"
    width: 370px
  card-resource:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-inverse-soft}"
    typography: "{typography.heading-4}"
    rounded: "{rounded.none}"
  banner-flex:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-4}"
    rounded: "{rounded.none}"
    height: 194px
  pricing-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 52px
  pricing-tab:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 52px
  tier-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-1}"
    rounded: "{rounded.none}"
    padding: 32px 24px
  tier-card-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-1}"
    rounded: "{rounded.none}"
    padding: 32px 24px
  credits-note-promo:
    backgroundColor: "{colors.promo-peach}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  credits-note:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 8px 16px
  badge-pill:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.full}"
    padding: 2px 8px
    height: 26px
  badge-promo:
    backgroundColor: "{colors.promo-peach}"
    textColor: "{colors.ink}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.full}"
    padding: 2px 8px
    height: 26px
  compare-accordion:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-3}"
    rounded: "{rounded.sm}"
    padding: 24px 32px
    height: 86px
  flex-tier-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-3}"
    rounded: "{rounded.none}"
    padding: 32px 0px
  credits-unlock-panel:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 32px
  faq-row:
    textColor: "{colors.ink}"
    typography: "{typography.accordion-question}"
    rounded: "{rounded.none}"
    padding: 16px 0px
    height: 70px
  faq-row-dark:
    textColor: "{colors.ink-inverse-soft}"
    typography: "{typography.card-label}"
    rounded: "{rounded.none}"
    padding: 24px 0px
    height: 74px
  capability-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-3}"
    rounded: "{rounded.none}"
    padding: 48px
  capability-row:
    textColor: "{colors.ink}"
    typography: "{typography.card-label}"
    rounded: "{rounded.none}"
    padding: 16px 6px
    height: 60px
  deploy-card:
    backgroundColor: "{colors.surface-dark-raised}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-4}"
    rounded: "{rounded.none}"
    padding: 24px
  integration-tile:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: 32px 24px
    height: 118px
  spotlight-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-4}"
    rounded: "{rounded.none}"
    padding: 48px
  form-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-4}"
    rounded: "{rounded.md}"
    padding: 32px
  input-text:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-placeholder}"
    typography: "{typography.input}"
    rounded: "{rounded.xs}"
    padding: 14px
    height: 48px
  select:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-placeholder}"
    typography: "{typography.input}"
    rounded: "{rounded.xs}"
    padding: 14px
    height: 48px
  form-label:
    textColor: "{colors.ink}"
    typography: "{typography.form-label}"
  form-support-note:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 40px
  sales-accordion-row:
    textColor: "{colors.ink}"
    typography: "{typography.card-label}"
    rounded: "{rounded.none}"
    height: 66px
  hero-grid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display}"
    height: 976px
  logo-marquee:
    backgroundColor: "{colors.ink}"
    padding: 32px 48px
  gradient-dither-band:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
---

## Overview

GitLab's marketing site reads like an engineering console that has learned to sell. The palette is almost colorless: a graphite near-black (`{colors.ink}` #18171d) and a faintly cool paper white (`{colors.canvas}` #fcfbfc), with two lavender-tinted greys for panels. Bands alternate between the two, so a home page scroll runs dark hero, white feature grid, dark "One control plane" block, dark industry stats, white closing CTA, dark footer. Pricing, sales and platform pages open on white and drop into graphite further down.

Color arrives only as GitLab's purple, pink and orange gradient, and never as a flat button. It is rendered as pixel dither: halftone squares fading from `{colors.accent-link}` through `{colors.brand-pink}` to `{colors.brand-orange}` behind product screenshots, the sales form and the closing CTA. Grey pixel-staircase mosaics climb the edges of white and dark sections, a deliberate 8-bit texture.

Geometry is strict. Cards, tiles, banners and the oversized hero CTA are square, separated by 1px hairlines; only buttons and form fields take a 4px corner, and only pills go fully round. Type is GitLab Sans at an unusual 660 weight for headlines with tight negative tracking, paired with GitLab Mono for bracketed eyebrows such as "[ AI ORCHESTRATION ]" and large stat numerals.

**Key Characteristics:**
- Graphite and paper-white bands alternate; no colored section fills.
- Brand gradient appears only as pixel dither, gradient text or translucent fills.
- Square cards with 1px `{colors.hairline}` or `{colors.hairline-dark}` borders.
- Buttons are 47px, 4px-cornered, ink or paper filled, never colored.
- GitLab Mono carries eyebrows, version tags and stat numerals.
- Headlines at weight 660 with tracking near -3% of size.
- Purple `{colors.accent-link}` is reserved for text links and "Show all" controls.

## Colors

### Brand & Accent
- **Primary Ink** (`{colors.primary}` — #18171d): fill of "Get free trial", "Buy Premium", "Get pricing" and the active pricing tab.
- **On Primary** (`{colors.on-primary}` — #fcfbfc): labels on ink buttons, headlines on dark bands.
- **Link Purple** (`{colors.accent-link}` — #7759c2): "Learn more about Premium", "Contact support", "Show all"; first stop of the brand gradient.
- **Brand Orange** (`{colors.brand-orange}` — #fc6d26): platform and sales line icons, last stop of the gradient, start of the featured tier border.
- **Brand Pink** (`{colors.brand-pink}` — #e53c97): middle stop of the gradient on the hero CTA, "19.6" tag and dither bands.
- **Accent Violet** (`{colors.tab-violet}` — #7225ba): 3px underline of the active FAQ category tab.
- **Promo Peach** (`{colors.promo-peach}` — #fcdfd2): warm end of the credits notes and "New" / "Coming soon" pills.

### Surface
- **Canvas** (`{colors.canvas}` — #fcfbfc): page background, light header, tier and feature cards.
- **Surface Soft** (`{colors.surface-soft}` — #f2f1f5): pills, credits panel, "Compare all features" bar, marketplace band.
- **Surface Strong** (`{colors.surface-strong}` — #e8e7eb): inactive pricing tab, FAQ section band, sales accordion dividers.
- **Surface White** (`{colors.surface-white}` — #ffffff): sales form inputs and select.
- **Announcement Graphite** (`{colors.surface-announcement}` — #35333b): base of the top announcement bar under its gradient image.
- **Dark Tile** (`{colors.surface-dark-tile}` — #36353a): translucent hero tiles "What's new in GitLab" and "BLOG".
- **Dark Raised** (`{colors.surface-dark-raised}` — #3a3a3f): industry stat cards and deployment cards.
- **Hairline** (`{colors.hairline}` — #d1d0d3): borders of tier, feature, capability and integration cards; disabled button fill.
- **Hairline Dark** (`{colors.hairline-dark}` — #45424d): borders of numbered cards, carousel buttons, resource dividers.

### Text
- **Ink** (`{colors.ink}` — #18171d): headlines and body on light bands.
- **Ink Muted** (`{colors.ink-muted}` — #74717a): descriptions, "Sign in", "Step 1/2", disabled labels.
- **Ink Subtle** (`{colors.ink-subtle}` — #a2a1a6): body copy and mono eyebrows on dark bands.
- **Ink Inverse Soft** (`{colors.ink-inverse-soft}` — #f7f7f5): card titles, quote names and FAQ questions on graphite.
- **Placeholder** (`{colors.ink-placeholder}` — #666666): text inside sales form fields.

### Brand Gradient
The gradient runs `{colors.accent-link}` → `{colors.brand-pink}` → `{colors.brand-orange}` at -90deg. On the hero "Try for free" tile it is laid at 30% opacity over graphite; on "19.6" it clips to text; in bands it becomes halftone pixel dither.

## Typography

### Font Family
GitLab Sans is the single sans family for headlines, body, buttons and nav, used at weights 400, 580, 600, 660 and 700. GitLab Mono covers eyebrows, version tags, the "BUILD WITH GITLAB" stamp and stat numerals at 400 and 500.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 96px | 660 | 99.84px | -2.88px | Hero H1, "Own what's next" |
| `{typography.heading-1}` | 64px | 660 | 68px | -1.92px | Section titles, page H1, tier prices |
| `{typography.heading-2}` | 40px | 660 | 42px | -0.8px | Marketplace headline |
| `{typography.heading-3}` | 32px | 580 | 36px | -0.64px | Feature card and panel titles |
| `{typography.heading-4}` | 24px | 580 | 28px | -0.48px | Numbered, resource, deploy card titles |
| `{typography.lead}` | 24px | 400 | 31.92px | -0.48px | Hero subtitle, section intros |
| `{typography.accordion-question}` | 24px | 400 | 28px | -0.48px | Pricing FAQ questions |
| `{typography.card-label}` | 18px | 660 | 28px | 0 | Capability rows, footer headings, quote names |
| `{typography.body-lg}` | 18px | 400 | 26px | 0 | Icon card descriptions |
| `{typography.body}` | 16px | 400 | 24px | 0 | Body, nav links, tabs |
| `{typography.body-strong}` | 16px | 660 | 20px | 0 | Announcement bar |
| `{typography.body-sm}` | 14px | 400 | 22px | 0 | Card descriptions, notes |
| `{typography.label-bold}` | 14px | 660 | 22px | 0 | Pills, "Features include:" |
| `{typography.button}` | 18px | 660 | 22.5px | 0 | All filled and outline buttons |
| `{typography.button-link}` | 18px | 580 | 20px | 0 | Hero CTA, banner buttons |
| `{typography.form-label}` | 16px | 600 | 19.2px | 0 | Sales form labels |
| `{typography.input}` | 14px | 400 | 16.8px | 0 | Input and select values |
| `{typography.eyebrow-mono}` | 14px | 400 | 24px | 0 | Uppercase eyebrows |
| `{typography.eyebrow-mono-sm}` | 12px | 400 | 18px | 0 | Hero tile eyebrows |
| `{typography.stat-mono}` | 64px | 500 | 84px | -1.92px | Industry stat numerals |

### Principles
Headlines use weight 660, between semibold and bold, with tracking at exactly -3% of size, so large type looks dense and engineered. Card titles drop to 580 at -2%. Buttons stay at 660 and 18px, larger than body copy, so a CTA always outweighs text near it. Mono is used only for metadata and numbers, always uppercase in eyebrows, often wrapped in brackets or prefixed with "//".

### Note on Font Substitutes
GitLab Sans derives from Inter; substitute Inter at 600–700. GitLab Mono derives from JetBrains Mono, the closest substitute.

## Layout

### Spacing System
An 8px base: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 48px. Sections pad `{spacing.section}` 96px to 120px vertically and 48px at the sides.

### Grid & Container
Content sits in a 1170px container with a 1110px inner column. Feature cards run two-up, numbered and add-on cards three-up, icon cards four-up, and pricing tiers three-up at 373px each. Sales and capability layouts split 50/50.

### Whitespace Philosophy
Space is generous between sections and tight inside them. Hairlines, not gaps, divide card groups, so grids read as tables rather than floating tiles.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key changes |
|---|---|---|
| Desktop wide | 1440px | Full 1170px container |
| Desktop | 1280px | Side padding tightens |
| Tablet landscape | 1024px | Nav collapses to menu trigger |
| Tablet | 768px | Grids drop to one or two columns |
| Mobile | 576px | Single column, stacked CTAs |
| Small mobile | 375px | Display type scales down |

#### Touch Targets
Buttons are 45–47px tall, inputs 48px, carousel controls 40px, pricing tabs 52px.

#### Collapsing Strategy
The desktop nav collapses to a menu trigger below 1024px. Tier cards, numbered cards and the sales split stack; the FAQ category strip scrolls horizontally with arrow buttons.

#### Image Behavior
Product screenshots sit inside dark media panels at fixed aspect; dither bands crop to width; logo marquees scroll continuously.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, 1px hairline border | Cards, tiers, tiles |
| 1 | `rgba(0,0,0,0.15) 0 2px 10px` | Sales form card |
| 2 | `rgba(0,0,0,0.15) 0 2px 15px` | Spotlight card |
| 3 | Five-layer soft shadow up to 81px offset | Nav dropdown menus |
| Glass | `backdrop-filter: blur(10–14px)` on translucent white | Overlay header, hero tiles, deploy cards |

### Decorative Depth
Depth comes from texture, not shadow: halftone dither of the brand gradient behind screenshots, grey pixel-staircase mosaics on band edges, a faint dot grid and vertical guide lines across the hero.

## Shapes

### Border Radius Scale
| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Cards, tiles, banners, hero CTA |
| `{rounded.xs}` | 4px | Buttons, inputs, selects |
| `{rounded.sm}` | 8px | Pricing tabs (top corners), compare bar, support note |
| `{rounded.md}` | 16px | Dropdown menus, sales form card bottom |
| `{rounded.full}` | 9999px | Pills, carousel buttons |

### Photography Geometry
There is no photography. Visuals are dark UI screenshots with rounded window chrome, isometric 3D illustrations and monochrome customer logos at uniform height.

## Components

### Buttons

**`button-primary`** — "Get free trial" in the light header, "Buy Premium", "Get pricing" and "Get your free trial" on white bands.
- `{colors.primary}` fill with a matching 1px border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.xs}`, padding 11px 16px, 47px tall, no shadow.

**`button-primary-inverse`** — "Get free trial" in the overlay header and "Talk to sales" on graphite bands.
- `{colors.canvas}` fill with a 1px canvas border, `{colors.ink}` label in `{typography.button}`, `{rounded.xs}`, padding 11px 16px, 47px tall.

**`button-hero-gradient`** — "Try for free" under the home hero subtitle, with a right arrow.
- Translucent gradient over `{colors.ink}`, `{colors.on-primary}` label in `{typography.button-link}`, square corners `{rounded.none}`, padding 24px, 72px tall, 370px wide, 1px white border at 20% and 12.5px backdrop blur.

**`button-outline`** — "Get started" on the Free tier, "Try for free" beside "Buy Premium", "Buy GitLab Credits".
- `{colors.canvas}` fill, 1px `{colors.ink}` border, `{colors.ink}` label in `{typography.button}`, `{rounded.xs}`, padding 11px 16px, 47px tall, full tier width when alone.

**`button-tertiary`** — "View pricing", "Contact sales" and "Explore all integrations" beside filled buttons.
- No fill or border, `{colors.ink}` label in `{typography.button}` and chevron, padding 11px 16px 11px 0px so text aligns flush left, 45px tall.

**`button-tertiary-on-dark`** — "View recent updates" and "Read the case study" on graphite platform bands.
- No fill, `{colors.on-primary}` label in `{typography.button}` with a trailing chevron, padding 11px 16px 11px 0px, 45px tall; otherwise identical to `button-tertiary`.

**`button-text-link`** — "Learn more about Premium" under each tier and "Learn more" on add-on cards.
- No fill, `{colors.accent-link}` label in `{typography.body}`, underlined in tier cards, padding 11px 16px 11px 0px, 46px tall.

**`button-banner`** — "Learn more about GitLab Flex" at the right of the dark Flex banner on the platform page.
- `{colors.canvas}` fill with 1px canvas border, `{colors.ink}` label in `{typography.button-link}`, `{rounded.xs}`, padding 12px 16px, 46px tall, opposite the banner copy.

**`button-banner-square`** — "Discover GitLab Flex" in the home page Flex banner.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.button-link}`, square corners `{rounded.none}`, padding 12px 16px, 46px tall; otherwise identical to `button-banner`.

**`button-disabled`** — "Continue" in the sales form before a choice is made.
- `{colors.hairline}` fill and border, `{colors.ink-muted}` label in `{typography.button}` with a chevron, `{rounded.xs}`, padding 11px 16px, 47px tall, spanning the full 480px form width.

**`button-carousel`** — arrows beside the "1 / 6" counter above the customer quote.
- Transparent fill, 1px `{colors.hairline-dark}` ring, `{colors.on-primary}` chevron, `{rounded.full}`, 40px square size, two in a row 8px apart.

### Cards & Containers

**`card-hero-tile`** — "What's new in GitLab" (tag "19.6") and a "BLOG" tile, staggered on the hero grid.
- `{colors.surface-dark-tile}` translucent fill, `{colors.on-primary}` title in `{typography.card-label}`, mono eyebrow above, `{rounded.none}`, padding 24px, 370px wide.

**`card-feature`** — "[ AI ORCHESTRATION ]", "[ PLATFORM ]" and full-width "[ SECURITY ]" under "Ship faster."
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` title in `{typography.heading-3}`, `{rounded.none}`; dark screenshot or dither panel on top, then eyebrow, description, tertiary link.

**`card-numbered`** — "01 One source of context", "02", "03" on the dark control-plane band.
- `{colors.ink}` fill, 1px `{colors.hairline-dark}` border, `{colors.ink-inverse-soft}` title in `{typography.heading-4}`, `{rounded.none}`, padding 24px, 243px tall; gradient-tinted mono numeral and arrow on top.

**`card-stat`** — "[ FINANCIAL SERVICES ] 1M", "13x", "6x", "99%" staggered across the industries grid.
- `{colors.surface-dark-raised}` fill, `{colors.on-primary}` numeral in `{typography.stat-mono}`, `{rounded.none}`, 370px wide; a bracketed mono header row above a hairline, caption and customer logo below.

**`card-resource`** — three columns "WHAT'S NEW", "BLOG", "BLOG" under the quote carousel on the home page.
- `{colors.ink}` fill, `{colors.ink-inverse-soft}` title in `{typography.heading-4}`, `{rounded.none}`, 1px `{colors.hairline-dark}` dividers, a small pink square before each mono eyebrow, `{colors.ink-subtle}` summary.

**`banner-flex`** — "[ GITLAB FLEX ] Commit once, adjust anytime with flexible pricing" closing the home feature grid.
- `{colors.ink}` fill, `{colors.on-primary}` title in `{typography.heading-4}`, `{rounded.none}`, 194px tall; copy on the left, `button-banner-square` on the right.

**`pricing-tab-active`** — "GitLab.com", the selected segment of the deployment switch above the tiers.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body}`, `{rounded.sm}` on the top corners only, padding 0px 8px, 52px tall, 230px wide, slanted right edge.

**`pricing-tab`** — "Self Managed" and "Dedicated", the unselected segments.
- `{colors.surface-strong}` fill (the last fades to soft grey), `{colors.ink}` label in `{typography.body}`, `{rounded.sm}` top corners, padding 0px 8px, 52px tall; otherwise identical to `pricing-tab-active`.

**`tier-card`** — the "Free" and "Ultimate" plan columns.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` price in `{typography.heading-1}`, `{rounded.none}`, padding 32px 24px; name, description, price, button, credits note, then a checklist with purple ticks.

**`tier-card-featured`** — "Premium" with the "Most popular" pill.
- `{colors.canvas}` fill, `{colors.ink}` price in `{typography.heading-1}`, `{rounded.none}`, padding 32px 24px; a 1px border graded from `{colors.brand-orange}` to hot pink, with paired "Buy Premium" and outline buttons.

**`credits-note-promo`** — "$8 included GitLab Credits per user/month…" inside Premium and Ultimate.
- Gradient fill fading from near-white to `{colors.promo-peach}`, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.none}`, padding 8px 16px, full tier width.

**`credits-note`** — "AI features can be accessed via the purchase of GitLab Credits add-on." in the Free tier.
- `{colors.surface-soft}` fill, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.none}`, padding 8px 16px; the neutral twin of `credits-note-promo`.

**`badge-pill`** — "Most popular", "Available for Premium", "Available on all plans".
- `{colors.surface-soft}` fill, `{colors.ink}` text in `{typography.label-bold}` (availability pills drop to 400), `{rounded.full}`, padding 2px 8px, 26px tall, wrapping in rows 8px apart.

**`badge-promo`** — "New" on credit unlock cards and "Coming soon" on Advanced Capacity.
- Peach gradient ending in `{colors.promo-peach}`, `{colors.ink}` text in `{typography.label-bold}`, `{rounded.full}`, padding 2px 8px, 26px tall.

**`compare-accordion`** — the "Compare all features" bar with a plus icon below the tiers.
- `{colors.surface-soft}` fill inside a 1px `{colors.surface-strong}` frame, `{colors.ink}` label in `{typography.heading-3}`, `{rounded.sm}`, padding 24px 32px, 86px tall, full container width.

**`flex-tier-card`** — the "GitLab Flex" row on pricing: copy left, three checks and "Get pricing" right.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` title in `{typography.heading-3}`, `{rounded.none}`, padding 32px 0px, a vertical hairline splitting the two halves.

**`credits-unlock-panel`** — the "What credits unlock" right half of the GitLab Credits panel, stacking "GitLab Orbit" and "Secrets Manager" cards.
- `{colors.surface-soft}` fill, `{colors.ink}` text in `{typography.body}`, `{rounded.none}`, padding 32px; inner white cards carry hairline borders and pills.

**`capability-card`** — "Key Platform Capabilities" on the platform page, overlapping the dither band.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` title in `{typography.heading-3}`, `{rounded.none}`, padding 48px; two columns of rows, "Show all" in purple top right.

**`capability-row`** — "Planning", "Source Code Management", "Application Security" rows with a chevron.
- No fill, `{colors.ink}` label in `{typography.card-label}`, `{rounded.none}`, padding 16px 6px, 60px tall, 1px `{colors.hairline}` divider below; groups end with a peach replacement note.

**`deploy-card`** — "Self-managed", "GitLab.com", "GitLab Dedicated" on the "Run it your way" band.
- `{colors.surface-dark-raised}` translucent fill with 14px backdrop blur, `{colors.on-primary}` title in `{typography.heading-4}`, `{rounded.none}`, padding 24px, orange line icon above, stacked 8px apart.

**`integration-tile`** — logo tiles for AWS, Google Cloud, Cursor, PagerDuty, Slack and Jira.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{rounded.none}`, padding 32px 24px, 118px tall, logo centred in full color, two-up grid with 8px gaps.

**`spotlight-card`** — "Are you just managing tools…" on a dotted grey band.
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.heading-4}`, `{rounded.none}`, padding 48px, level 2 shadow; copy and "Get your DevOps maturity score" left, illustration right.

**`faq-row`** — pricing FAQ questions such as "What is a user?" on the grey band.
- No fill, `{colors.ink}` question in `{typography.accordion-question}`, `{rounded.none}`, padding 16px 0px, 70px tall, 1px `{colors.hairline}` divider and a plus icon on the right.

**`faq-row-dark`** — platform FAQ "What is GitLab?" and siblings on graphite.
- No fill, `{colors.ink-inverse-soft}` question in `{typography.card-label}`, `{rounded.none}`, padding 24px 0px, 74px tall, 1px `{colors.hairline-dark}` divider, plus icon right.

### Inputs & Forms

**`form-card`** — "Step 1/2, How can we help you?" floating on the sales page dither half.
- `{colors.canvas}` fill, `{colors.ink}` heading in `{typography.heading-4}`, `{rounded.md}` on bottom corners, padding 32px, level 1 shadow; an ink progress track caps the top edge.

**`input-text`** — "Work email address", the second field of the sales form.
- `{colors.surface-white}` fill, 1px `{colors.ink}` border, `{colors.ink-placeholder}` text in `{typography.input}`, `{rounded.xs}`, padding 14px, 48px tall, 480px wide, label above.

**`select`** — "What would you like to discuss?" showing "Select an option".
- `{colors.surface-white}` fill, 1px `{colors.ink}` border, `{colors.ink-placeholder}` text in `{typography.input}`, `{rounded.xs}`, padding 14px, 48px tall, chevron right; matches `input-text`.

**`form-label`** — "What would you like to discuss?" and "Work email address" above each field.
- `{colors.ink}` text in `{typography.form-label}`, sitting 8px above its field with 24px between field groups.

**`form-support-note`** — "Need billing or technical help? Contact support." above the first field.
- `{colors.surface-soft}` fill, `{colors.ink-muted}` text in `{typography.body}` with a `{colors.accent-link}` link, `{rounded.sm}`, padding 8px 12px, 40px tall.

**`sales-accordion-row`** — "Compare plans and get a custom quote", "FAQs" and two more left of the form.
- No fill, `{colors.ink}` label in `{typography.card-label}`, `{rounded.none}`, 66px tall, 1px `{colors.surface-strong}` dividers, an orange line icon before and a plus after.

### Navigation

**`announcement-bar`** — "GitLab Orbit is generally available…" with "Read the announcement →" across the top.
- `{colors.surface-announcement}` base under a graphite-to-gradient image, `{colors.on-primary}` text in `{typography.body-strong}`, 52px tall, link underlined.

**`nav-header`** — the light header on pricing, sales and platform: logo, "Platform", "Solutions", "Pricing", "Resources".
- `{colors.canvas}` fill, `{colors.ink}` links in `{typography.body}`, padding 0px 24px, 68px tall; search icon, "Request a demo", "Get free trial", "Sign in", globe at right.

**`nav-header-overlay`** — the same header over the home hero.
- `{colors.ink}` tinted at 10% with 10px backdrop blur, `{colors.on-primary}` links in `{typography.body}`, padding 0px 24px, 69px tall; "Get free trial" switches to `button-primary-inverse`.

**`button-nav-secondary`** — "Request a demo" in the header.
- `{colors.canvas}` fill matching the bar, `{colors.ink}` label in `{typography.button}`, `{rounded.xs}`, padding 11px 16px, 45px tall; reads as bold text, turning canvas-colored on the overlay header.

**`button-nav-ghost`** — "Sign in" at the far right of the header.
- No fill, `{colors.ink-muted}` label in `{typography.body}`, `{rounded.xs}`, padding 8px, 40px tall; becomes canvas-colored on the overlay header.

**`tab-faq-category`** — "License and Subscription", "Payments and Pricing" and more above the pricing FAQ.
- No fill, `{colors.ink}` label in `{typography.body}`, padding 0px 24px, 68px tall; the active tab gets a 3px `{colors.tab-violet}` underline, the strip floats with a soft shadow.

**`footer`** — link columns "Pricing", "Platform", "Solutions", "Resources", "Company" beside the wordmark.
- `{colors.ink}` fill, `{colors.on-primary}` links in `{typography.body}`, headings in `{typography.card-label}`, padding 40px 16px; social icons, a hairline rule and trademark line close it.

### Signature Components

**`hero-grid`** — the home hero "Speed you can trust, all the way to production".
- `{colors.ink}` fill, `{colors.on-primary}` headline in `{typography.display}`, 976px tall; faint dot dither, vertical guide lines, staggered `card-hero-tile` pair and a vertical "BUILD WITH GITLAB" mono stamp.

**`logo-marquee`** — the scrolling customer strip: Barclays, Thales, Ericsson, NVIDIA and others.
- `{colors.ink}` fill on home, padding 32px 48px, monochrome logos fading at both edges; on pricing it reappears in ink on canvas under "Trusted by".

**`gradient-dither-band`** — the closing "Start building faster today" and "Own what's next" blocks.
- `{colors.canvas}` fill with a soft pink-to-orange glow or pixel dither of the brand gradient, `{colors.ink}` headline in `{typography.display}`, `button-primary` and `button-tertiary` centred below.

## Do's and Don'ts

### Do
- Keep every call to action ink or paper: `button-primary` on light bands, `button-primary-inverse` on graphite.
- Pair a filled button with `button-tertiary`, a bare label and chevron, never with a second filled button.
- Draw card groups with 1px `{colors.hairline}` on light and `{colors.hairline-dark}` on dark, at `{rounded.none}`.
- Reserve `{rounded.xs}` for buttons and fields and `{rounded.full}` for `badge-pill` and `badge-promo`.
- Render the brand gradient as dither, gradient text or a translucent fill, as on `button-hero-gradient`.
- Set eyebrows in `{typography.eyebrow-mono}`, uppercase and bracketed.
- Use `{colors.accent-link}` only for text links and "Show all" toggles.
- Alternate graphite and paper bands so each section change reads as a hard edge.

### Don't
- Don't fill a button or band with `{colors.brand-orange}`, `{colors.brand-pink}` or `{colors.accent-link}`.
- Don't round cards; `tier-card`, `card-feature` and `spotlight-card` are all square.
- Don't add drop shadows to ordinary cards; shadows belong to `form-card`, `spotlight-card` and menus.
- Don't set headlines below weight 580 or with positive tracking.
- Don't use GitLab Mono for body paragraphs or button labels.
- Don't place `{colors.ink-subtle}` text on canvas; it is the secondary text color for graphite only.
- Don't introduce a colored featured tier fill; `tier-card-featured` differs only by its gradient border.
