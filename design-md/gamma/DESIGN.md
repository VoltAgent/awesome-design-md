---
version: "DESIGN.md Pro"
name: Gamma Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/gamma"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Gamma. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Gamma's design language — a dreamlike presentation-tool brand that travels from a starry navy night through bright sky gradients to a dusk footer, set in rounded ES Build display type over PP Mori text, with royal-blue and white pill buttons, frosted customer cards, deep-navy product showcase panels and a crisp white pricing grid."

colors:
  primary: "#0540ad"
  on-primary: "#ffffff"
  accent-blue: "#0858f7"
  accent-electric: "#0740df"
  accent-sky: "#2c88f7"
  accent-magenta: "#ea4bcd"
  deep-blue: "#0b2e79"
  surface-navy: "#002253"
  canvas: "#ffffff"
  surface-ice: "#ebf3fe"
  surface-pale: "#d0e6fe"
  surface-frost: "#f3f8fe"
  surface-tag: "#e0f4ff"
  surface-tab: "#dee7fc"
  surface-badge: "#ececed"
  hairline: "#dfdfe0"
  ink: "#002253"
  ink-strong: "#252527"
  ink-muted: "#66666b"
  ink-subtle: "#8b8b90"
  ink-tab: "#737883"
  ink-inverse: "#faf9f5"
  on-dark-muted: "#ccd3dd"
  success-surface: "#e2f7e1"
  success: "#1a561c"

typography:
  display:
    fontFamily: ES Build
    fontSize: 72px
    fontWeight: 600
    lineHeight: 72px
    letterSpacing: -1.8px
  display-light:
    fontFamily: ES Build
    fontSize: 72px
    fontWeight: 400
    lineHeight: 72px
    letterSpacing: -1.44px
  heading-xl:
    fontFamily: ES Build
    fontSize: 60px
    fontWeight: 500
    lineHeight: 66px
    letterSpacing: -1.2px
  heading-lg:
    fontFamily: ES Build
    fontSize: 60px
    fontWeight: 400
    lineHeight: 60px
    letterSpacing: -1.2px
  heading:
    fontFamily: ES Build
    fontSize: 48px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.96px
  heading-light:
    fontFamily: ES Build
    fontSize: 48px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.96px
  heading-pricing:
    fontFamily: ES Build
    fontSize: 48px
    fontWeight: 800
    lineHeight: 48px
    letterSpacing: -0.96px
  price:
    fontFamily: ES Build
    fontSize: 44.8px
    fontWeight: 600
    lineHeight: 44.8px
    letterSpacing: 0
  heading-plan:
    fontFamily: ES Build
    fontSize: 36px
    fontWeight: 800
    lineHeight: 39.6px
    letterSpacing: -0.72px
  heading-faq:
    fontFamily: ES Build
    fontSize: 36px
    fontWeight: 400
    lineHeight: 39.6px
    letterSpacing: -0.72px
  title:
    fontFamily: PP Mori
    fontSize: 30px
    fontWeight: 700
    lineHeight: 33px
    letterSpacing: -0.6px
  quote:
    fontFamily: PP Mori
    fontSize: 24px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  quote-strong:
    fontFamily: PP Mori
    fontSize: 24px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0
  name:
    fontFamily: PP Mori
    fontSize: 20px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.4px
  footer-heading:
    fontFamily: PP Mori
    fontSize: 20px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: -0.4px
  lead:
    fontFamily: PP Mori
    fontSize: 18px
    fontWeight: 500
    lineHeight: 27px
    letterSpacing: 0
  question:
    fontFamily: PP Mori
    fontSize: 18px
    fontWeight: 600
    lineHeight: 27px
    letterSpacing: 0
  button:
    fontFamily: PP Mori
    fontSize: 18px
    fontWeight: 600
    lineHeight: 21.6px
    letterSpacing: 0
  body:
    fontFamily: PP Mori
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  link:
    fontFamily: PP Mori
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  faq-compact:
    fontFamily: PP Mori
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0
  nav:
    fontFamily: PP Mori
    fontSize: 16px
    fontWeight: 500
    lineHeight: 19.2px
    letterSpacing: 0
  button-sm:
    fontFamily: PP Mori
    fontSize: 16px
    fontWeight: 600
    lineHeight: 19.2px
    letterSpacing: 0
  kicker:
    fontFamily: PP Mori
    fontSize: 14px
    fontWeight: 700
    lineHeight: 16.8px
    letterSpacing: 0.7px
  toggle:
    fontFamily: PP Mori
    fontSize: 14px
    fontWeight: 600
    lineHeight: 16.8px
    letterSpacing: 0
  caption:
    fontFamily: PP Mori
    fontSize: 14px
    fontWeight: 500
    lineHeight: 21px
    letterSpacing: 0
  role:
    fontFamily: PP Mori
    fontSize: 14px
    fontWeight: 500
    lineHeight: 19.25px
    letterSpacing: 0
  tag:
    fontFamily: PP Mori
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14.4px
    letterSpacing: 0.3px
  badge:
    fontFamily: PP Mori
    fontSize: 12px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0
  badge-sm:
    fontFamily: PP Mori
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14.4px
    letterSpacing: 0
  fine-print:
    fontFamily: PP Mori
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  plan-desc:
    fontFamily: PP Mori
    fontSize: 12px
    fontWeight: 500
    lineHeight: 15.6px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  pill: 24px
  full: 9999px

spacing:
  xxs: 2px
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
    padding: 0px 24px
    height: 48px
  button-nav-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: 0px 32px
    height: 40px
  button-hero-white:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 32px
    height: 48px
  button-closing-white:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0px 48px
    height: 48px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.accent-blue}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: 0px 16px
    height: 40px
  button-gradient:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: 0px 16px
    height: 40px
  button-arrow:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 40px
  button-arrow-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: 40px
  tab-plan-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0px 48px
    height: 48px
  tab-plan-inactive:
    backgroundColor: "{colors.surface-tab}"
    textColor: "{colors.ink-tab}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0px 48px
    height: 48px
  billing-toggle:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 48px
  billing-active-pill:
    backgroundColor: "{colors.surface-ice}"
    textColor: "{colors.ink}"
    typography: "{typography.toggle}"
    rounded: "{rounded.pill}"
    padding: 0px 12px
    height: 32px
  billing-idle-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.toggle}"
    rounded: "{rounded.pill}"
    padding: 0px 12px
    height: 32px
  showcase-panel:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
  format-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: 48px 40px
  portrait-card:
    backgroundColor: "{colors.surface-frost}"
    textColor: "{colors.primary}"
    typography: "{typography.name}"
    rounded: "{rounded.md}"
    padding: 12px 12px 24px 12px
  portrait-frame:
    backgroundColor: "{colors.surface-pale}"
    rounded: "{rounded.sm}"
    size: 212px
  quote-card:
    backgroundColor: "{colors.surface-ice}"
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
    rounded: "{rounded.md}"
    padding: 32px
  avatar-ring:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.full}"
    size: 128px
  pricing-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-plan}"
    rounded: "{rounded.sm}"
  pricing-card-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-plan}"
    rounded: "{rounded.sm}"
  faq-row-button:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.question}"
    rounded: "{rounded.xs}"
    padding: 20px 24px
  faq-row-compact:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.faq-compact}"
  kicker-tag:
    backgroundColor: "{colors.surface-tag}"
    textColor: "{colors.accent-electric}"
    typography: "{typography.kicker}"
    rounded: "{rounded.full}"
    padding: 0px 12px
    height: 32px
  format-tag:
    backgroundColor: "{colors.surface-pale}"
    textColor: "{colors.primary}"
    typography: "{typography.tag}"
    rounded: "{rounded.full}"
    padding: 0px 8px
    height: 20px
  badge-popular:
    backgroundColor: "{colors.accent-magenta}"
    textColor: "{colors.on-primary}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  badge-neutral:
    backgroundColor: "{colors.surface-badge}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  badge-savings:
    backgroundColor: "{colors.success-surface}"
    textColor: "{colors.success}"
    typography: "{typography.badge-sm}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  feature-list-item:
    textColor: "{colors.accent-blue}"
    typography: "{typography.body}"
  nav-bar-hero:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.nav}"
    height: 56px
  nav-bar-frosted:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    padding: 2px 0px
    height: 56px
  footer:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.ink-inverse}"
    typography: "{typography.body}"
    padding: 96px 0px
  hero-band:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display}"
  sky-band:
    backgroundColor: "{colors.surface-ice}"
    textColor: "{colors.ink}"
    typography: "{typography.display-light}"
  customers-band:
    backgroundColor: "{colors.surface-pale}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-light}"
    padding: 96px 0px 0px 0px
  closing-band:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-xl}"
    padding: 64px 0px 0px 0px
  pricing-hero-band:
    backgroundColor: "{colors.surface-pale}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-pricing}"
    padding: 64px 0px
---


## Overview

Gamma's site reads as one journey through a sky. The home page opens on a starry navy night (`{colors.surface-navy}`) that brightens to electric blue behind "Visual storytelling without limits.", drifts through clouds into a long sky gradient carrying four feature sections, rolls over a painted green landscape, settles into pale blue for customers and testimonials, turns plain white for the FAQ, and ends back in the night with an illustrated dreamer and a dusk footer. Pricing keeps the nav and footer but swaps the journey for a short pale gradient over a white grid of four plan cards.

Type carries the brand. ES Build, a rounded geometric display face, sets every large headline in white or navy with tight tracking; PP Mori carries everything else at weight 500. Interactive chrome is almost all pills: royal blue on light bands, white on dark bands, blue outline inside pricing cards. The palette is one blue family from navy to ice; the only outside notes are three pricing badges in magenta, grey and green.

**Key Characteristics:**
- Night-to-day sky gradients as page structure; flat white only for FAQ and pricing.
- Rounded ES Build headlines at 48–72px with about -0.02em tracking.
- PP Mori 500 body text in navy ink, never black.
- Pill CTAs: royal blue on light, white on dark, outline in cards.
- Navy showcase panels framing product UI, alternating sides.
- Frosted customer cards and ice quote cards in sliders.
- Uppercase micro-tags introducing every feature and format.

## Colors

### Brand & Accent
- **Royal Blue** (`{colors.primary}`): filled "Start for free" pills, format-tag text, customer company names.
- **White** (`{colors.on-primary}`): labels on blue, hero headline, badge text.
- **Bright Blue** (`{colors.accent-blue}`): links, feature list lines, outline pricing buttons.
- **Electric Blue** (`{colors.accent-electric}`): kicker text and "Learn more".
- **Sky Blue** (`{colors.accent-sky}`): the featured Pro card's 2px border.
- **Magenta** (`{colors.accent-magenta}`): the "Most popular" badge.
- **Deep Blue** (`{colors.deep-blue}`): second stop of the hero and featured-button gradients.

### Surface
- **Navy** (`{colors.surface-navy}`): hero night, showcase panels, closing band, footer top.
- **White** (`{colors.canvas}`): page base, format and pricing cards, FAQ band, white pills.
- **Ice** (`{colors.surface-ice}`): quote cards and the active billing option.
- **Pale Blue** (`{colors.surface-pale}`): format tags, portrait frames, white-pill border.
- **Frost** (`{colors.surface-frost}`): blurred portrait cards over pale blue.
- **Tag Wash** (`{colors.surface-tag}`): kicker tags over the sky gradient.
- **Tab Wash** (`{colors.surface-tab}`): the inactive "Business" tab.
- **Badge Grey** (`{colors.surface-badge}`): the neutral pricing chip.
- **Hairline** (`{colors.hairline}`): FAQ dividers and pricing card borders.

### Text
- **Navy Ink** (`{colors.ink}`): headlines, body copy, nav on light bars.
- **Strong Grey** (`{colors.ink-strong}`): pricing checklists.
- **Muted Grey** (`{colors.ink-muted}`): supporting copy, job titles, plan descriptions.
- **Subtle Grey** (`{colors.ink-subtle}`): the idle "Pay monthly" option.
- **Tab Grey** (`{colors.ink-tab}`): the inactive tab label.
- **Warm White** (`{colors.ink-inverse}`): footer headings and links.
- **Soft White** (`{colors.on-dark-muted}`): nav links over the night hero.

### Semantic
- **Success** (`{colors.success-surface}` / `{colors.success}`): the "Save up to 28%" chip.

### Brand Gradient
- **Night hero**: `{colors.surface-navy}` → `{colors.deep-blue}` → #0740df → #2c88f7 → #63acf7, top to bottom.
- **Sky band**: cyan #02a3fe fading through ice to light sky behind the features.
- **Customers**: `{colors.surface-pale}` → `{colors.surface-ice}` → white.
- **Featured CTA**: 96deg, navy through `{colors.primary}` to #84c1fa.
- **Footer dusk**: #122547 → #31347a → #405199 → #6caeee with faint stars.

## Typography

### Font Family
**ES Build** sets headlines, plan names and prices. **PP Mori** sets body, nav, buttons, tags and quotes.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 72px | 600 | 72px | -1.8px | Hero |
| `{typography.display-light}` | 72px | 400 | 72px | -1.44px | Statement |
| `{typography.heading-xl}` | 60px | 500 | 66px | -1.2px | Closing |
| `{typography.heading-lg}` | 60px | 400 | 60px | -1.2px | Formats title |
| `{typography.heading}` | 48px | 500 | 48px | -0.96px | Features |
| `{typography.heading-light}` | 48px | 400 | 48px | -0.96px | Customers, FAQ |
| `{typography.heading-pricing}` | 48px | 800 | 48px | -0.96px | Pricing title |
| `{typography.price}` | 44.8px | 600 | 44.8px | 0 | Prices |
| `{typography.heading-plan}` | 36px | 800 | 39.6px | -0.72px | Plan names |
| `{typography.heading-faq}` | 36px | 400 | 39.6px | -0.72px | Pricing FAQ |
| `{typography.title}` | 30px | 700 | 33px | -0.6px | Format cards |
| `{typography.quote}` | 24px | 500 | 36px | 0 | Quotes |
| `{typography.quote-strong}` | 24px | 700 | 36px | 0 | Quote emphasis |
| `{typography.name}` | 20px | 600 | 22px | -0.4px | Companies |
| `{typography.footer-heading}` | 20px | 700 | 22px | -0.4px | Footer heads |
| `{typography.lead}` | 18px | 500 | 27px | 0 | Leads |
| `{typography.question}` | 18px | 600 | 27px | 0 | Home FAQ |
| `{typography.button}` | 18px | 600 | 21.6px | 0 | Large pills, tabs |
| `{typography.body}` | 16px | 500 | 24px | 0 | Copy, lists |
| `{typography.link}` | 16px | 600 | 24px | 0 | Links |
| `{typography.faq-compact}` | 16px | 700 | 24px | 0 | Pricing FAQ rows |
| `{typography.nav}` | 16px | 500 | 19.2px | 0 | Nav, header CTA |
| `{typography.button-sm}` | 16px | 600 | 19.2px | 0 | Card buttons |
| `{typography.kicker}` | 14px | 700 | 16.8px | 0.7px | Uppercase kickers |
| `{typography.toggle}` | 14px | 600 | 16.8px | 0 | Billing options |
| `{typography.caption}` | 14px | 500 | 21px | 0 | Card notes |
| `{typography.role}` | 14px | 500 | 19.25px | 0 | Job titles |
| `{typography.tag}` | 12px | 700 | 14.4px | 0.3px | Format tags |
| `{typography.badge}` | 12px | 700 | 18px | 0 | Badges |
| `{typography.badge-sm}` | 12px | 700 | 14.4px | 0 | Savings chip |
| `{typography.fine-print}` | 12px | 500 | 18px | 0 | Checklists |
| `{typography.plan-desc}` | 12px | 500 | 15.6px | 0 | Plan descriptions |

### Principles
Display sizes always use ES Build near -0.02em tracking; weight sets the voice: 400 for calm statements, 500–600 for hero and features, 800 only on pricing. PP Mori never drops below 500, keeping small grey copy legible over gradients. Uppercase is reserved for 12–14px tags.

### Note on Font Substitutes
Use **Outfit** for ES Build and **Figtree** at weight 500 for PP Mori.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 2px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 48px · `{spacing.section}` 96px.
- Format cards pad 48 × 40px, quote cards 32px, FAQ rows 20 × 24px, badges 2 × 6px; bands open with 96px on home and 64px on pricing.

### Grid & Container
A centered frame of about 1300px. Features split into a 634px navy panel and a text column, swapping sides. Formats are 2 × 3 cards of 628px; pricing is four 312px cards; the home FAQ sets its title left of a 792px list, pricing centers an 864px list.

### Whitespace Philosophy
Sections sit 96px apart plus cloud and landscape art, so each reads as its own scene; inside cards, kicker, title, copy and list tighten to 12–24px.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 992px | Two-column features, full nav, four plans |
| Tablet | 768–991px | Nav collapses, grids start stacking |
| Large phone | 640–767px | Single column |
| Phone | ≤ 639px | Compact type and padding; sliders swipe |

#### Touch Targets
Pills are 40–48px tall, arrows 40px, plan tabs 48px, billing options 32px in a 48px track.

#### Collapsing Strategy
Showcase panels move above their text; format and pricing grids fall to one column; sliders keep horizontal swipe.

#### Image Behavior
Clouds, landscape and night art span full width and crop at the sides; product UI scales with its panel.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat | Bands, FAQ rows, quote cards |
| 1 | `0 1px 2px rgba(0,0,0,0.05)` | Pricing cards |
| 2 | `0 1px 3px rgba(0,0,0,0.1)` | Billing toggle |
| 3 | `0 4px 6px -1px rgba(0,0,0,0.1)` | Format cards |
| 4 | `0 8px 24px rgba(0,34,83,0.08)` + 12px blur | Portrait cards |
| 5 | `0 10px 15px -3px rgba(0,0,0,0.1)` | Featured plan |
| 6 | `0 20px 25px -5px rgba(0,0,0,0.1)` | Showcase panels |

### Decorative Depth
Depth comes from painted scenery more than shadow: stars and glowing jellyfish in the hero, clouds at its lower edge and behind the pricing grid, green hills under the formats, and a giant outlined GAMMA wordmark in the footer sky. White pills carry a faint white glow; slider arrows a navy-tinted `0 2px 8px` shadow.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Bands, dividers |
| `{rounded.xs}` | 6px | Badges, FAQ rows |
| `{rounded.sm}` | 8px | Pricing cards, plan tabs (top only), portrait frames |
| `{rounded.md}` | 12px | Format, portrait, quote cards |
| `{rounded.lg}` | 16px | Showcase panels |
| `{rounded.pill}` | 24px | Blue and outline pills, billing options |
| `{rounded.full}` | 9999px | White hero pill, tags, arrows, avatars |

### Photography Geometry
Customer portraits are square crops on an 8px pale-blue frame; testimonial avatars are 128px circles with a 4px white ring.

## Components

### Buttons

**`button-primary`** — "Start for free" under each feature: `{colors.primary}` fill, `{colors.on-primary}` label, `{typography.button}`, `{rounded.pill}`, 0 24px, 48px tall.

**`button-nav-cta`** — the header "Start for free" on every page: `{colors.primary}`, `{typography.nav}`, `{rounded.pill}`, 0 32px, 40px tall.

**`button-hero-white`** — the hero pill on the night gradient: `{colors.canvas}` fill, `{colors.ink}` label, 1px `{colors.surface-pale}` border, white glow, `{rounded.full}`, 0 32px, 48px.

**`button-closing-white`** — the wider white pill in the closing band: `{colors.canvas}`, `{colors.ink}`, pale-blue border, `{rounded.pill}`, 0 48px, 48px.

**`button-outline`** — full-width "Start for free" / "Get started" on Free, Plus and Ultra: `{colors.canvas}`, `{colors.accent-blue}` label and 1px border, `{typography.button-sm}`, `{rounded.pill}`, 0 16px, 40px.

**`button-gradient`** — "Get started" on Pro: the featured gradient over `{colors.primary}`, `{colors.on-primary}` label, `{rounded.pill}`, 0 16px, 40px.

**`button-arrow`** — round white arrows on the portrait slider: `{colors.canvas}`, `{colors.ink}` icon, navy-tinted shadow, `{rounded.full}`, 40px.

**`button-arrow-outline`** — paired arrows under the testimonials: `{colors.canvas}`, 1px `{colors.surface-pale}` border, `{rounded.pill}`, 40px.

### Cards & Containers

**`showcase-panel`** — 634 × 581px navy frame for product UI beside each feature, shading lighter at the bottom: `{colors.surface-navy}`, `{rounded.lg}`, level 6.

**`format-card`** — six white cards under "One idea, every format" with tag, two-line title, note and a deck preview: `{colors.canvas}`, `{typography.title}`, `{rounded.md}`, 48px 40px, level 3.

**`portrait-card`** — frosted customer cards (portrait, company in royal blue, person, role): `{colors.surface-frost}`, 1px white border, `{colors.primary}` name in `{typography.name}`, `{rounded.md}`, 12px 12px 24px, level 4.

**`portrait-frame`** — the pale-blue square behind each portrait: `{colors.surface-pale}`, `{rounded.sm}`, 212px.

**`quote-card`** — ice testimonial card with avatar, quote and bold phrases: `{colors.surface-ice}`, `{typography.quote}`, `{rounded.md}`, 32px.

**`avatar-ring`** — 128px circular avatar in a 4px `{colors.canvas}` ring, `{rounded.full}`.

**`pricing-card`** — Free, Plus and Ultra: badge slot, name, description, price, outline button, checklist: `{colors.canvas}`, 1px `{colors.hairline}`, `{typography.heading-plan}`, `{rounded.sm}`, level 1.

**`pricing-card-featured`** — Pro with "Most popular" and the gradient button: `{colors.canvas}`, 2px `{colors.accent-sky}` border, `{rounded.sm}`, level 5.

**`faq-row-button`** — home accordion rows with a chevron: `{colors.canvas}`, `{colors.ink}`, `{typography.question}`, 1px `{colors.hairline}` rule, `{rounded.xs}`, 20px 24px.

**`faq-row-compact`** — pricing FAQ rows with a plus icon: `{colors.canvas}`, `{typography.faq-compact}`, hairline rule.

### Inputs & Forms

**`tab-plan-active`** — the selected "Individual" folder tab on the pricing gradient: `{colors.canvas}`, `{colors.ink}`, `{typography.button}`, `{rounded.sm}` top corners, 0 48px, 48px.

**`tab-plan-inactive`** — "Business": `{colors.surface-tab}`, `{colors.ink-tab}`, same shape.

**`billing-toggle`** — white track for the billing options: `{colors.canvas}`, `{rounded.full}`, 8px padding, 48px, level 2.

**`billing-active-pill`** — "Pay annually" with the savings chip: `{colors.surface-ice}`, `{colors.ink}`, `{typography.toggle}`, `{rounded.pill}`, 0 12px, 32px.

**`billing-idle-pill`** — "Pay monthly": `{colors.canvas}`, `{colors.ink-subtle}`, same shape.

### Navigation

**`nav-bar-hero`** — GAMMA wordmark, Products, Solutions, About, Pricing, then English, Login and the blue CTA, floating transparent over `{colors.surface-navy}` with `{colors.on-dark-muted}` links in `{typography.nav}`, 56px.

**`nav-bar-frosted`** — the same bar once scrolled and on pricing: `{colors.canvas}` at 80%, `{colors.ink}` links, 56px.

**`footer`** — giant outlined wordmark, a hairline, app-store badges and Product, Company, Social, Legal columns on the dusk gradient from `{colors.surface-navy}`; `{colors.ink-inverse}` text, `{typography.footer-heading}` heads, `{typography.body}` links, 96px padding.

### Signature Components

**`hero-band`** — starry night with jellyfish, centered headline, lead, white pill and a tilted deck carousel: `{colors.surface-navy}`, `{typography.display}`.

**`sky-band`** — the long sky gradient carrying the statement and four features: `{colors.surface-ice}` base, `{typography.display-light}`.

**`customers-band`** — pale band for the portrait slider: `{colors.surface-pale}` gradient, `{typography.heading-light}`, 96px top.

**`closing-band`** — "How good ideas get into the universe." over an illustrated night: `{colors.surface-navy}`, `{typography.heading-xl}`, 64px top.

**`pricing-hero-band`** — pale gradient behind the pricing title and tabs: `{colors.surface-pale}`, `{typography.heading-pricing}`, 64px.

**`kicker-tag`** — icon plus "BRAINSTORM", "DESIGN", "REFINE" or "CONNECT": `{colors.surface-tag}`, `{colors.accent-electric}`, `{typography.kicker}`, `{rounded.full}`, 0 12px, 32px.

**`format-tag`** — "PRESENTATIONS", "DOCUMENTS", "API": `{colors.surface-pale}`, `{colors.primary}`, `{typography.tag}`, `{rounded.full}`, 0 8px, 20px.

**`badge-popular`** — "Most popular": `{colors.accent-magenta}`, `{colors.on-primary}`, `{typography.badge}`, `{rounded.xs}`, 2px 6px.

**`badge-neutral`** — "No credit card required": `{colors.surface-badge}`, `{colors.ink-muted}`, same shape.

**`badge-savings`** — "Save up to 28%": `{colors.success-surface}`, `{colors.success}`, `{typography.badge-sm}`, same shape.

**`feature-list-item`** — three icon-led lines under each feature ("Starts with a conversation") in `{colors.accent-blue}`, `{typography.body}`.

## Do's and Don'ts

### Do
- Build pages as a sky: navy night at both ends, bright blue gradients between.
- Set headlines in ES Build with negative tracking, weight 400–600 on marketing pages.
- Put `{colors.primary}` pills on light bands and white pills on dark bands.
- Open each feature with a `kicker-tag`, two-line title, paragraph and three list lines.
- Frame product UI in a navy `showcase-panel`, alternating sides.
- Keep body copy PP Mori 500 in `{colors.ink}`.
- Mark the recommended plan with a sky border, magenta badge and gradient button.
- Use flat white for dense areas such as FAQ and pricing.

### Don't
- Don't use pure black text; navy ink is the darkest.
- Don't square off buttons; every CTA is a pill.
- Don't add warm accents beyond the single magenta badge.
- Don't put a blue filled pill on the night hero or closing band.
- Don't use heavy or dark shadows.
- Don't set headlines in PP Mori or body copy in ES Build.
