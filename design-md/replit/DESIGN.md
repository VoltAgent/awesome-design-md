---
version: "DESIGN.md Pro"
name: Replit Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/replit"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Replit. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Replit's design language — a warm creation-tool brand set in tightly tracked Replit Diatype on cream, with a glowing prompt box, orange 8px actions, peach and coral bento tiles, huge-radius testimonial shapes and a quieter tinted pricing page."

colors:
  primary: "#ff3c00"
  on-primary: "#ffffff"
  primary-deep: "#f03800"
  accent-ember: "#e83600"
  accent-coral: "#ff764d"
  accent-peach: "#ffb199"
  accent-apricot: "#f9aa8b"
  accent-blue: "#1b8dff"
  badge-blush: "#ffe1d6"
  canvas: "#faf6f1"
  surface-soft: "#f6f5f4"
  surface: "#ffffff"
  surface-sand: "#f3f2ee"
  surface-footer: "#faf5f0"
  surface-prompt: "#f5f5f3"
  surface-chip: "#f1f0ee"
  surface-stone: "#dbd4cf"
  surface-mist: "#ededed"
  surface-toggle: "#eae5df"
  surface-segment: "#edece8"
  plan-core: "#f9f1ee"
  plan-pro: "#f2f5f8"
  surface-dark: "#181818"
  graphite: "#313337"
  hairline: "#e0ded9"
  hairline-chip: "#dbdad3"
  hairline-filter: "#d8d5cf"
  hairline-plan: "#e8e7e3"
  hairline-card: "#cbc7c3"
  hairline-cool: "#d8e0e4"
  ink: "#18191b"
  ink-heading: "#312e2e"
  ink-display: "#37383c"
  ink-muted: "#6f6c6a"
  ink-soft: "#4b4d53"
  ink-faint: "#949494"
  ink-filter: "#55524e"
  ink-option: "#55585e"
  ink-chip: "#212225"
  ink-footer: "#4b5563"
  ink-plan-core: "#50241b"
  ink-plan-pro: "#21364c"

typography:
  display-xl:
    fontFamily: Replit Diatype
    fontSize: 68.92px
    fontWeight: 400
    lineHeight: 68.92px
    letterSpacing: -4.13px
  display:
    fontFamily: Replit Diatype
    fontSize: 64px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: -3.84px
  closing:
    fontFamily: Replit Diatype
    fontSize: 56px
    fontWeight: 400
    lineHeight: 56px
    letterSpacing: -2.24px
  heading:
    fontFamily: Replit Diatype
    fontSize: 48px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -2.88px
  price:
    fontFamily: Replit Diatype
    fontSize: 40px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -1.2px
  tile:
    fontFamily: Replit Diatype
    fontSize: 36px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -1.08px
  heading-sm:
    fontFamily: Replit Diatype
    fontSize: 32px
    fontWeight: 460
    lineHeight: 40px
    letterSpacing: 0
  statement:
    fontFamily: Replit Diatype
    fontSize: 32px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -1.28px
  subtitle:
    fontFamily: Replit Diatype
    fontSize: 28px
    fontWeight: 400
    lineHeight: 23.24px
    letterSpacing: -1.12px
  quote:
    fontFamily: Replit Diatype
    fontSize: 26px
    fontWeight: 400
    lineHeight: 31.2px
    letterSpacing: -0.78px
  name:
    fontFamily: Replit Diatype
    fontSize: 20px
    fontWeight: 460
    lineHeight: 28px
    letterSpacing: 0
  label:
    fontFamily: Replit Diatype
    fontSize: 18px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: -0.72px
  lead:
    fontFamily: Replit Diatype
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0
  body:
    fontFamily: Replit Diatype
    fontSize: 16px
    fontWeight: 400
    lineHeight: 17.6px
    letterSpacing: -0.32px
  body-lg:
    fontFamily: Replit Diatype
    fontSize: 16px
    fontWeight: 400
    lineHeight: 27.2px
    letterSpacing: 0
  button-lg:
    fontFamily: Replit Diatype
    fontSize: 15px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: -0.45px
  button:
    fontFamily: Replit Diatype
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: -0.28px
  nav:
    fontFamily: Replit Diatype
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  filter:
    fontFamily: Replit Diatype
    fontSize: 14px
    fontWeight: 450
    lineHeight: 20px
    letterSpacing: 0
  small:
    fontFamily: Replit Diatype
    fontSize: 13px
    fontWeight: 460
    lineHeight: 19.5px
    letterSpacing: 0
  caption:
    fontFamily: Replit Diatype
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  eyebrow:
    fontFamily: Replit Diatype Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.56px

rounded:
  none: 0px
  sm: 6px
  md: 8px
  lg: 16px
  xl: 20px
  xxl: 24px
  card: 40px
  portrait: 56px
  quote: 60px
  control: 70px
  send: 100px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 48px
  section: 120px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 12px
    height: 38px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 0px 24px
    height: 52px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 44px
  button-outline-sand:
    backgroundColor: "{colors.surface-sand}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 10px 20px
    height: 40px
  button-outline-plan:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 46px
  button-login:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    rounded: "{rounded.md}"
    padding: 0px 12px
    height: 38px
  button-ghost:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 0px 11px
    height: 36px
  button-send:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav}"
    rounded: "{rounded.send}"
    padding: 8px
    size: 32px
  button-arrow:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-display}"
    rounded: "{rounded.sm}"
    size: 32px
  button-plan-core:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 32px
  button-plan-pro:
    backgroundColor: "{colors.accent-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 32px
  button-plan-dark:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.surface-soft}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 32px
  button-plan-outline:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.graphite}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 32px
  prompt-chip:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-chip}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 27px
  filter-chip:
    backgroundColor: "{colors.surface-sand}"
    textColor: "{colors.ink-filter}"
    typography: "{typography.filter}"
    rounded: "{rounded.full}"
    padding: 0px 17px
    height: 36px
  filter-chip-active:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.filter}"
    rounded: "{rounded.full}"
    padding: 0px 17px
    height: 36px
  billing-toggle:
    backgroundColor: "{colors.surface-toggle}"
    rounded: "{rounded.md}"
    padding: 4px
    height: 40px
  segment-chip:
    backgroundColor: "{colors.surface-segment}"
    textColor: "{colors.ink-option}"
    typography: "{typography.nav}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 32px
  segment-chip-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 32px
  segment-chip-compact:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
    height: 32px
  badge-save:
    backgroundColor: "{colors.badge-blush}"
    textColor: "{colors.primary}"
    typography: "{typography.small}"
    rounded: "{rounded.md}"
    padding: 4px 10px
  prompt-box:
    backgroundColor: "{colors.surface-prompt}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    width: 650px
    height: 86px
  prompt-textarea:
    backgroundColor: "{colors.surface-prompt}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 6px 6px 0px
  credits-select:
    backgroundColor: "{colors.plan-pro}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: 8px 10px
    height: 32px
  hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-display}"
    typography: "{typography.display}"
  bento-tile:
    backgroundColor: "{colors.accent-apricot}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.tile}"
    rounded: "{rounded.xxl}"
    padding: 40px
  bento-tile-mist:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.tile}"
    rounded: "{rounded.xxl}"
    padding: 40px
  bento-tile-photo:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tile}"
    rounded: "{rounded.xxl}"
    padding: 40px
  bento-tile-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.tile}"
    rounded: "{rounded.xxl}"
    padding: 40px
  platform-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.statement}"
    rounded: "{rounded.xl}"
    padding: 24px
  platform-card-stone:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.statement}"
    rounded: "{rounded.xl}"
    padding: 24px
  platform-card-peach:
    backgroundColor: "{colors.accent-peach}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.statement}"
    rounded: "{rounded.xl}"
    padding: 24px
  platform-card-coral:
    backgroundColor: "{colors.accent-coral}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.statement}"
    rounded: "{rounded.xl}"
    padding: 24px
  template-card:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.lg}"
    width: 325px
    height: 230px
  trusted-card:
    backgroundColor: "{colors.surface-footer}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: 24px
    size: 253px
  quote-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-heading}"
    typography: "{typography.quote}"
    rounded: "{rounded.quote}"
    padding: 48px
  portrait-frame:
    rounded: "{rounded.portrait}"
    size: 253px
  quote-control:
    backgroundColor: "{colors.accent-peach}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: 259px
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xxl}"
    padding: 28px 24px
  plan-card-core:
    backgroundColor: "{colors.plan-core}"
    textColor: "{colors.ink-plan-core}"
    rounded: "{rounded.lg}"
    padding: 20px
  plan-card-pro:
    backgroundColor: "{colors.plan-pro}"
    textColor: "{colors.ink-plan-pro}"
    rounded: "{rounded.lg}"
    padding: 20px
  plan-card-enterprise:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.lg}"
    padding: 20px
  faq-row:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-display}"
    typography: "{typography.name}"
    padding: 16px 24px
  logo-marquee:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
  closing-cta:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.closing}"
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    height: 80px
  nav-bar-pricing:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    height: 80px
  nav-link:
    textColor: "{colors.ink-display}"
    typography: "{typography.nav}"
    padding: 8px 12px
  footer:
    backgroundColor: "{colors.surface-footer}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
---

## Overview

Replit's marketing site feels like a calm design studio. The home page sits on warm cream `{colors.canvas}`, and nearly all text is Replit Diatype 400 with tight negative tracking, so the 64px "What will you build?" reads dense and soft. The hero holds only a headline, one line and a large rounded prompt box with a faint peach glow: the product's core action replaces a hero image.

Below the fold come rounded blocks: a bento of 24px tiles, a sand band of templates with pill filters, four platform cards stepping from white to coral, a testimonial of 40–70px shapes, plan cards and a closing call to action. Orange `{colors.primary}` is rationed to a few buttons and save labels.

The pricing page is quieter and more app-like: a cooler `{colors.surface-soft}` canvas, 32px buttons with 6px corners, and one tint per plan card.

**Key Characteristics:**
- Replit Diatype 400 headings, tracked tighter as they grow (-6% at 64px).
- Uppercase Replit Diatype Mono kickers label every bento tile.
- Orange appears only as a solid 8px-corner button or a 1px outline with orange text.
- Warm tints (apricot, peach, coral, stone) fill cards; there are no dark sections.
- Corners grow with the object, from 6px chips to 70px testimonial shapes.
- Home rhythm: cream, sand band, cream, footer cream, with no hard edges.

## Colors

### Brand & Accent
- **Replit Orange** (`{colors.primary}`): filled and outline buttons, send button, save labels.
- **White on Orange** (`{colors.on-primary}`): labels on filled buttons.
- **Deep Orange** (`{colors.primary-deep}`): the "Try now" button in the Core plan card.
- **Ember** (`{colors.accent-ember}`): the "Core" plan name on pricing.
- **Coral** (`{colors.accent-coral}`): the Enterprise Control platform card.
- **Peach** (`{colors.accent-peach}`): the Integrations card and testimonial controls.
- **Apricot** (`{colors.accent-apricot}`): the Free Mode bento tile.
- **Plan Blue** (`{colors.accent-blue}`): the Pro plan name and "Upgrade to Pro".
- **Blush** (`{colors.badge-blush}`): the "Save $120" badge.

### Surface
- **Cream Canvas** (`{colors.canvas}`): the home page and header.
- **Soft Stone** (`{colors.surface-soft}`): the pricing page, Enterprise card, template wells.
- **White** (`{colors.surface}`): plan cards and the quote card.
- **Sand** (`{colors.surface-sand}`): the templates band.
- **Footer Cream** (`{colors.surface-footer}`): the footer and "Trusted by builders" card.
- **Prompt Fill** (`{colors.surface-prompt}`): the hero prompt box.
- **Chip Fill** (`{colors.surface-chip}`): example-prompt chips.
- **Stone** (`{colors.surface-stone}`): the Full Stack Infrastructure card.
- **Mist** (`{colors.surface-mist}`): the Infinite Canvas tile.
- **Toggle Track** (`{colors.surface-toggle}`): the home Monthly / Yearly track.
- **Segment Fill** (`{colors.surface-segment}`): the unselected billing option.
- **Core Tint** (`{colors.plan-core}`): the Core plan card.
- **Pro Tint** (`{colors.plan-pro}`): the Pro plan card.
- **Near Black** (`{colors.surface-dark}`): the selected "Featured" pill.
- **Graphite** (`{colors.graphite}`): the Enterprise button and card text.
- **Prompt Border** (`{colors.hairline}`): the prompt box border.
- **Chip Border** (`{colors.hairline-chip}`): prompt chips and the selected pricing segment.
- **Filter Border** (`{colors.hairline-filter}`): unselected filter pills.
- **Plan Border** (`{colors.hairline-plan}`): Pro and Enterprise plan cards.
- **Card Border** (`{colors.hairline-card}`): the "Trusted by builders" card.
- **Cool Ring** (`{colors.hairline-cool}`): the Log in button ring.

### Text
- **Ink** (`{colors.ink}`): body text, closing headline, prices.
- **Heading Ink** (`{colors.ink-heading}`): section headings, card titles, the quote.
- **Display Ink** (`{colors.ink-display}`): hero headlines, nav links, FAQ questions.
- **Muted** (`{colors.ink-muted}`): lead paragraphs and plan descriptions.
- **Soft Grey** (`{colors.ink-soft}`): job titles and small subtitles.
- **Faint Grey** (`{colors.ink-faint}`): the "Maximize Making on Replit" subtitle.
- **Filter Ink** (`{colors.ink-filter}`): unselected filter pill labels.
- **Option Ink** (`{colors.ink-option}`): the unselected "Monthly" label.
- **Chip Ink** (`{colors.ink-chip}`): example-prompt chip labels.
- **Footer Ink** (`{colors.ink-footer}`): the footer description.
- **Core Ink** (`{colors.ink-plan-core}`): text inside the Core plan card.
- **Pro Ink** (`{colors.ink-plan-pro}`): text inside the Pro plan card.

## Typography

### Font Family
**Replit Diatype** sets every heading, paragraph, button and nav label. It is a variable font, so the site uses in-between weights: 450 on filter pills, 460 on names, plan titles and FAQ questions, 500 on button labels. **Replit Diatype Mono** appears only in uppercase tile kickers ("FREE MODE", "INFINITE CANVAS").

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-xl}` | 68.92px | 400 | 68.92px | -4.13px | "Meet Replit" |
| `{typography.display}` | 64px | 400 | 64px | -3.84px | Hero, "Start Small. Scale Fast.", Pricing |
| `{typography.closing}` | 56px | 400 | 56px | -2.24px | "What are you waiting for?" |
| `{typography.heading}` | 48px | 400 | 48px | -2.88px | "Powered by the Replit platform" |
| `{typography.price}` | 40px | 400 | 44px | -1.2px | Plan prices on home |
| `{typography.tile}` | 36px | 400 | 36px | -1.08px | Bento tile titles |
| `{typography.heading-sm}` | 32px | 460 | 40px | 0 | Templates heading, FAQ heading, plan names |
| `{typography.statement}` | 32px | 400 | 32px | -1.28px | Platform card titles |
| `{typography.subtitle}` | 28px | 400 | 23.24px | -1.12px | "Maximize Making on Replit" |
| `{typography.quote}` | 26px | 400 | 31.2px | -0.78px | Testimonial quote |
| `{typography.name}` | 20px | 460 | 28px | 0 | Quote author, FAQ questions |
| `{typography.label}` | 18px | 600 | 18px | -0.72px | Platform card labels |
| `{typography.lead}` | 18px | 400 | 27px | 0 | Section lead paragraphs |
| `{typography.body}` | 16px | 400 | 17.6px | -0.32px | Card body copy |
| `{typography.body-lg}` | 16px | 400 | 27.2px | 0 | Closing paragraph |
| `{typography.button-lg}` | 15px | 400 | 15px | -0.45px | Get started, plan outline buttons |
| `{typography.button}` | 14px | 500 | 20px | -0.28px | Sign up, Try Free Mode, Browse all |
| `{typography.nav}` | 14px | 400 | 20px | 0 | Nav links, Log in, pricing buttons |
| `{typography.filter}` | 14px | 450 | 20px | 0 | Template filter pills |
| `{typography.small}` | 13px | 460 | 19.5px | 0 | Save labels |
| `{typography.caption}` | 12px | 400 | 18px | 0 | Struck-through prices, billing notes |
| `{typography.eyebrow}` | 13px | 500 | 16px | 1.56px | Mono uppercase kickers |

### Principles
Headlines stay at weight 400; tracking tightens from about -2% at 16px to -6% at 64px. Weight rises only for small UI, and display sizes use a 1.0 line height. Mono is always small, uppercase and widely tracked.

### Note on Font Substitutes
Replit Diatype is a custom cut of ABC Diatype. Use ABC Diatype, or Inter 400 with the same negative tracking; for kickers, ABC Diatype Mono or JetBrains Mono at 500.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 40px · `{spacing.xxl}` 48px · `{spacing.section}` 120px.
- Bento tiles pad 40px, platform and plan cards 24px, the quote card 48px; the templates band pads 120px above and 112px below.

### Grid & Container
Home content spans about 1340px of a 1440px viewport: a two-column bento, four template cards per row, four platform cards, three plan cards. Pricing centers a 1300px frame with three 423px plan cards.

### Whitespace Philosophy
An almost empty hero gives way to dense tile grids separated by about 120px of open cream.

### Responsive Strategy

#### Breakpoints

| Name | Width | Key changes |
|---|---|---|
| Wide | 1400px | Frame tightens from the full-bleed bento |
| Desktop | 1280px | Four-up rows hold, gutters shrink |
| Laptop | 1024px | Platform cards and plans move to two columns |
| Tablet | 768px | Bento and pricing stack, nav collapses |
| Mobile | 640px | Template grid drops to two columns |
| Small | 480px | Display type scales down, chips scroll |

#### Touch Targets
Main buttons are 38–52px tall; pricing buttons are 32px but full card width. The send button and carousel arrows are 32px squares.

#### Collapsing Strategy
Below 768px nav links move into a menu button and multi-column grids stack in reading order.

#### Image Behavior
Template thumbnails cover-crop inside 16px corners, portraits clip to 56px corners, and the Chat tile is a full-bleed photo.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, color fill only | Bento tiles, platform cards, plan cards, bands |
| Hairline | 1px border in a warm grey | Prompt box, template cards, chips, pricing plan cards |
| Inset ring | 1px inset shadow ring plus a 0 1px 2px rgba(0,0,0,0.02) lift | Log in, selected billing segment, plan outline button, credits select |
| Floating | 0 8px 24px rgba(0,0,0,0.12) | Overlays that open above the page |

### Decorative Depth
The only atmosphere is a soft peach glow behind the hero prompt box. Other depth comes from card artwork, whose colors stay out of the palette.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Bands, nav, footer |
| `{rounded.sm}` | 6px | Prompt chips, carousel arrows, pricing buttons |
| `{rounded.md}` | 8px | Main buttons, billing toggle, save badge |
| `{rounded.lg}` | 16px | Template cards, pricing plan cards |
| `{rounded.xl}` | 20px | Prompt box, platform cards |
| `{rounded.xxl}` | 24px | Bento tiles, home plan cards |
| `{rounded.card}` | 40px | "Trusted by builders" card |
| `{rounded.portrait}` | 56px | Testimonial portraits |
| `{rounded.quote}` | 60px | Quote card |
| `{rounded.control}` | 70px | Next / Previous testimonial controls |
| `{rounded.send}` | 100px | Prompt send button |
| `{rounded.full}` | 9999px | Template filter pills |

### Photography Geometry
No photo has a square corner: portraits use 56px, thumbnails 16px. Customer logos are flat grey wordmarks.

## Components

### Buttons

**`button-primary`** — "Sign up" in the nav: `{colors.primary}` fill, white `{typography.button}` label, `{rounded.md}`, 38px tall. The everyday orange action.

**`button-primary-lg`** — "Get started →" in the closing section: same orange, 52px tall with 24px side padding and the lighter `{typography.button-lg}` label.

**`button-outline`** — "Try Free Mode →" under the bento: transparent on cream, 1px orange border, orange label, 44px tall.

**`button-outline-sand`** — "Browse all" on the sand band: the same outline, smaller at 40px with 10px 20px padding.

**`button-outline-plan`** — "Join Replit Core", "Join Replit Pro", "Contact sales" in the home plan cards: full card width, 46px, orange outline on white.

**`button-login`** — "Log in": transparent with a 1px inset `{colors.hairline-cool}` ring and `{colors.ink-display}` label, 38px.

**`button-ghost`** — "Contact sales" in the nav: text only, 36px, `{rounded.sm}`.

**`button-send`** — the 32px round orange arrow in the prompt box, `{rounded.send}`, faded until a prompt is typed.

**`button-arrow`** — the left and right arrows around the category row: 32px `{colors.surface-soft}` squares, `{rounded.sm}`.

**`button-plan-core`** — "Try now" in the pricing Core card: a full-width 32px `{colors.primary-deep}` bar, `{rounded.sm}`.

**`button-plan-pro`** — "Upgrade to Pro": the same bar in `{colors.accent-blue}`.

**`button-plan-dark`** — "Get started" in the Enterprise card: `{colors.graphite}` with a `{colors.surface-soft}` label.

**`button-plan-outline`** — "Contact sales" above it: transparent with a 1px inset `{colors.hairline-chip}` ring and graphite label.

**`prompt-chip`** — example prompts under the hero ("Student budget tracker"): `{colors.surface-chip}`, 1px `{colors.hairline-chip}` border, `{rounded.sm}`, 27px tall.

**`filter-chip`** — template pills ("Landing Pages", "Mobile"): transparent on sand, 1px `{colors.hairline-filter}` border, `{colors.ink-filter}` label, `{rounded.full}`, 36px.

**`filter-chip-active`** — the active "Featured" pill: same shape filled `{colors.surface-dark}` with a white label.

**`billing-toggle`** — the home Monthly / Yearly switch: a `{colors.surface-toggle}` track, 40px tall, 4px padding, `{rounded.md}`.

**`segment-chip`** — the unselected "Monthly" option: `{colors.surface-segment}`, `{colors.ink-option}` label, 8px 16px padding.

**`segment-chip-active`** — the selected "Yearly" option: a white chip with an inset ring and an orange "Save 10%" in `{typography.small}`.

**`segment-chip-compact`** — the pricing page's selected segment: 32px, `{rounded.sm}`, 1px `{colors.hairline-chip}` border, an orange tag icon before "Up to 10% off".

**`badge-save`** — "Save $120" on the home Pro card: `{colors.badge-blush}`, orange 13px label, `{rounded.md}`.

### Cards & Containers

**`bento-tile`** — the Free Mode tile: 666×320px `{colors.accent-apricot}`, `{rounded.xxl}`, 40px padding, a mono kicker over a 36px title.

**`bento-tile-mist`** — Infinite Canvas: the same layout in `{colors.surface-mist}`.

**`bento-tile-photo`** — Chat: a full-bleed photo under white type and translucent chat bubbles.

**`bento-tile-white`** — Intelligent Model Routing: a white base covered by an orange blur artwork, with dark text.

**`platform-card`** — Replit Chat, first of four 320×604px cards: white, `{rounded.xl}`, 24px padding, an 18px label over a 32px statement and a line diagram.

**`platform-card-stone`** — Full Stack Infrastructure in `{colors.surface-stone}`.

**`platform-card-peach`** — Integrations in `{colors.accent-peach}`.

**`platform-card-coral`** — Enterprise Control in `{colors.accent-coral}`, the deepest step.

**`template-card`** — eight 325×230px `{colors.surface-soft}` wells with `{rounded.lg}` and a translucent grey border; the thumbnails are user content.

**`trusted-card`** — "Trusted by builders": a 253px `{colors.surface-footer}` square, `{rounded.card}`, 1px `{colors.hairline-card}` border.

**`quote-card`** — the white 585×518px quote, `{rounded.quote}`, 48px padding: 26px quote text, name in `{typography.name}`.

**`portrait-frame`** — speaker photos clipped to `{rounded.portrait}`.

**`quote-control`** — "Next Testimonial" and "Previous Testimonial": 259px `{colors.accent-peach}` squares, `{rounded.control}`, each with an orange arrow.

**`plan-card`** — the three home plan cards: white, `{rounded.xxl}`, 28px 24px padding, a 40px price and a check list.

**`plan-card-core`** — the featured pricing card: `{colors.plan-core}`, 1px orange border, `{rounded.lg}`, 20px padding, ember title with a sparkle.

**`plan-card-pro`** — `{colors.plan-pro}` with a `{colors.hairline-plan}` border, a blue title.

**`plan-card-enterprise`** — `{colors.surface-soft}` with the same hairline and two stacked buttons.

**`faq-row`** — pricing questions such as "How do credits work?": full-width rows, 20px questions, 16px 24px padding, a chevron at the right, thin dividers.

**`logo-marquee`** — the customer row under home pricing: grey wordmarks scrolling on cream, no container.

### Inputs & Forms

**`prompt-box`** — the 650×86px hero input: `{colors.surface-prompt}`, 1px `{colors.hairline}` border, `{rounded.xl}`, a plus button at the left and the send button at the right.

**`prompt-textarea`** — the borderless textarea inside it: 14px `{colors.ink}` text, 6px 6px 0 padding.

**`credits-select`** — "$100 credits / Save $10" in the Pro card: full width, 32px, inset ring, `{rounded.sm}`, a blush save tag and a chevron.

### Navigation

**`nav-bar`** — the 80px home header on `{colors.canvas}`: logo, then Product, Solutions, Pricing, Enterprise, Resources, and Contact sales, Log in, Sign up at the right. No border.

**`nav-bar-pricing`** — the same header filled `{colors.surface-soft}` to match the pricing canvas.

**`nav-link`** — 14px `{colors.ink-display}` labels, 8px 12px padding, chevrons on dropdowns.

**`footer`** — `{colors.surface-footer}`: large logo, a `{colors.ink-footer}` description and social icons, then Product, Resources, Company and Legal columns over a ruled copyright line.

### Signature Components

**`hero`** — "What will you build?" in `{typography.display}` on cream, a short line, the prompt box, a category row and example chips.

**`closing-cta`** — "What are you waiting for?" in `{typography.closing}`, a muted line and the large Get started button, centered above the footer.

## Do's and Don'ts

### Do
- Set headlines in Replit Diatype 400 with tight tracking; let size carry hierarchy.
- Keep orange to a solid `{colors.primary}` button or a 1px orange outline.
- Put a mono uppercase kicker above titles in colored tiles.
- Fill feature cards with warm tints and keep text dark on them.
- Scale the radius with the object, from 6px chips to 70px testimonial shapes.
- On pricing, tint each plan card and give each its own button color.

### Don't
- Don't add dark sections; the darkest fills are the Featured pill and the graphite button.
- Don't bold large headings or loosen their tracking.
- Don't use blue outside the Pro plan.
- Don't put drop shadows on cards; use fills or 1px hairlines.
- Don't take colors from thumbnails or card artwork.
- Don't use pill shapes for actions; pills are for filters only.
