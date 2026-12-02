---
version: "DESIGN.md Pro"
name: CircleCI Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with CircleCI. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of CircleCI's design language — a cool-grey developer-platform system that alternates pale #f4f6f9 bands with deep navy panels, sets light-weight Inter headlines against oversized Space Grotesk wordmarks, and reserves its signature mint-green pill for every call to action."

colors:
  primary: "#00db75"
  on-primary: "#005700"
  primary-edge: "#48a35a"
  primary-glow: "#00f583"
  arrow-green: "#00b35f"
  accent-blue: "#0055ff"
  canvas: "#f4f6f9"
  surface: "#ffffff"
  hairline: "#d7dbe3"
  navy: "#1c273a"
  slate: "#2e3c52"
  slate-light: "#3d4f6c"
  slate-edge: "#4b6286"
  code-field: "#273244"
  ink: "#161616"
  ink-muted: "#343434"
  on-dark: "#fafafa"
  on-dark-muted: "#b7bbc0"
  arrow-disabled: "#6b7284"
  badge-green: "#85d69c"
  badge-green-ink: "#003d00"
  badge-blue: "#75cdff"
  badge-blue-ink: "#00337a"
  badge-coral: "#f5b9b2"
  badge-coral-ink: "#7a0000"
  badge-cream: "#fff9e6"
  badge-cream-ink: "#4d2500"

typography:
  wordmark:
    fontFamily: Space Grotesk
    fontSize: 170px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: 0
  stat:
    fontFamily: Space Grotesk
    fontSize: 57px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  display:
    fontFamily: Inter
    fontSize: 71px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0
  heading-xl:
    fontFamily: Inter
    fontSize: 57px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  quote:
    fontFamily: Inter
    fontSize: 47px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  heading-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  heading-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  menu-label:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-strong:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: 0
  button:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0
  button-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  nav-link:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  eyebrow:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 1.75px
  code:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0
  micro:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  badge:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0

rounded:
  none: 0px
  xs: 6px
  sm: 8px
  lg: 16px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 64px
  section: 112px

components:
  button-header-signup:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 8px 16px
    height: 38px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 47px
  button-primary-on-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 47px
  button-slate:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 47px
  button-slate-on-dark:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 47px
  button-slate-light:
    backgroundColor: "{colors.slate-light}"
    textColor: "{colors.surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 47px
  button-carousel-arrow:
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    size: 48px
  button-carousel-arrow-disabled:
    textColor: "{colors.arrow-disabled}"
    rounded: "{rounded.full}"
    size: 48px
  link-arrow:
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
  link-arrow-on-dark:
    textColor: "{colors.on-dark}"
    typography: "{typography.button}"
  segmented-toggle:
    backgroundColor: "{colors.slate}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 63px
  segmented-toggle-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 24px
    height: 47px
  hero-gradient-card:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.surface}"
    typography: "{typography.display}"
    rounded: "{rounded.lg}"
    padding: 40px 0 0 40px
  chip-tech:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 8px 16px
    height: 52px
  media-frame:
    rounded: "{rounded.lg}"
    width: 624px
  testimonial-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 24px 32px
    width: 520px
  resource-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.lg}"
    width: 304px
  role-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.lg}"
    padding: 32px
    width: 416px
  pricing-tier-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.lg}"
    padding: 48px 64px
    width: 416px
  bracket-stat-card:
    textColor: "{colors.ink}"
    typography: "{typography.stat}"
    rounded: "{rounded.lg}"
    padding: 56px 32px 36px
  row-compare:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 24px
    height: 77px
  row-faq:
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"
    height: 46px
  badge-green:
    backgroundColor: "{colors.badge-green}"
    textColor: "{colors.badge-green-ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 0 8px
    height: 20px
  badge-blue:
    backgroundColor: "{colors.badge-blue}"
    textColor: "{colors.badge-blue-ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 0 8px
    height: 20px
  badge-coral:
    backgroundColor: "{colors.badge-coral}"
    textColor: "{colors.badge-coral-ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 0 8px
    height: 20px
  badge-cream:
    backgroundColor: "{colors.badge-cream}"
    textColor: "{colors.badge-cream-ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: 0 8px
    height: 20px
  code-field-cli:
    backgroundColor: "{colors.code-field}"
    textColor: "{colors.surface}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: 8px 6px 8px 12px
    height: 47px
  select-cli-platform:
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.micro}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
    height: 24px
  nav-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.nav-link}"
    height: 73px
  announcement-bar:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    height: 42px
  announcement-bar-dark:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.surface}"
    typography: "{typography.caption}"
    height: 42px
  footer:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body}"
  footer-heading:
    textColor: "{colors.on-dark}"
    typography: "{typography.eyebrow}"
  band-wordmark-cta:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-dark}"
    typography: "{typography.wordmark}"
    height: 399px
  band-dark-learn:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.surface}"
    typography: "{typography.heading-xl}"
    padding: 112px 0
  band-pricing-hero:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.surface}"
    typography: "{typography.display}"
  strip-glass-cta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.navy}"
    typography: "{typography.wordmark}"
    rounded: "{rounded.lg}"
    height: 175px
  stat-headline:
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
  quote-feature:
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
  quote-feature-on-slate:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.surface}"
    typography: "{typography.quote}"
    padding: 112px 0
  logo-frame:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 32px
    width: 192px
    height: 96px
  pixel-block-decor:
    backgroundColor: "{colors.accent-blue}"
    rounded: "{rounded.lg}"
---

## Overview

CircleCI's marketing site reads like a calm engineering console. Pages sit on a cool off-white `{colors.canvas}` (#f4f6f9) with white 16px-cornered cards, and their weight comes from deep navy (`{colors.navy}`, #1c273a) and slate (`{colors.slate}`, #2e3c52) panels: the hero card, the resource band, the closing CTA and the footer. The only saturated chrome is the mint-green pill (`{colors.primary}`, #00db75) with its dark-green label, so every "Try for free" and "Sign up" reads instantly.

Type is almost entirely Inter, and most headlines run at weight 400 ("Any app, deployed anywhere, at any scale" at 57px), so the hierarchy feels light and technical. Two moments break that restraint: Space Grotesk at 170px bold spells lowercase prompts such as ">build the future" edge to edge, and Space Mono sets the CLI snippet "brew install circleci".

Density is moderate. Sections breathe on 112px vertical padding inside a 1312px content column with 64px gutters, while comparison tables and FAQ lists on pricing pack rows tightly. Colour blocks run light → dark → light on every page: a pale hero or a navy hero card, canvas feature rows, a dark resource band, a slate wordmark CTA, then the navy footer that ends in a field of pixel bars.

**Key Characteristics:**
- Mint-green `{colors.primary}` pill with a `{colors.on-primary}` label is the only filled brand CTA.
- Pale `{colors.canvas}` bands alternate with `{colors.navy}` and `{colors.slate}` panels.
- Inter at weight 400–500 for nearly all text; headlines stay light.
- Space Grotesk 170px lowercase wordmarks (">build the future", ">enable excellence") close every page.
- 16px `{rounded.lg}` corners on cards, rows, panels and media; pills everywhere else.
- Electric `{colors.accent-blue}` lives in pixel-block decorations, check badges and the hero card glow.
- Colour-coded 10px badges (Report, Tutorial, Guide, Case study) label resource cards.

## Colors

### Brand & Accent
- **Mint Green** (`{colors.primary}` — #00db75): fill of every primary pill: "Sign up", "Try for free", "Start now", "Start building for free"; also the green pixel blocks beside "CircleCI runs on credits".
- **Forest Label** (`{colors.on-primary}` — #005700): label colour on every mint button.
- **Button Edge** (`{colors.primary-edge}` — #48a35a): 1px border on mint buttons sitting on light bands.
- **Glow Edge** (`{colors.primary-glow}` — #00f583): 1px border on mint buttons sitting on navy or slate panels.
- **Arrow Green** (`{colors.arrow-green}` — #00b35f): the small arrows after "See full pricing list", "Learn more" and role-card links.
- **Electric Blue** (`{colors.accent-blue}` — #0055ff): pixel-block decorations, circular check badges in the pricing comparison, the hero-card glow.

### Surface
- **Canvas** (`{colors.canvas}` — #f4f6f9): page background of most bands and the header's bottom rule.
- **Surface White** (`{colors.surface}` — #ffffff): cards, table rows, the header, FAQ and white CTA sections.
- **Hairline Grey** (`{colors.hairline}` — #d7dbe3): the light announcement bar and thin dividers.
- **Navy** (`{colors.navy}` — #1c273a): hero card, pricing hero, "Learn more" band, footer.
- **Slate** (`{colors.slate}` — #2e3c52): wordmark CTA band, quote band, toggle track, dark secondary buttons, dark announcement bar.
- **Slate Light** (`{colors.slate-light}` — #3d4f6c): secondary button fill inside the slate wordmark band.
- **Slate Edge** (`{colors.slate-edge}` — #4b6286): 1px borders on slate buttons and the CLI field over navy.
- **Code Field** (`{colors.code-field}` — #273244): the CLI command box inside the hero card.

### Text
- **Ink** (`{colors.ink}` — #161616): headlines, card titles, prices, FAQ questions.
- **Body Ink** (`{colors.ink-muted}` — #343434): paragraph copy, nav links, table cells, the FAQ rules.
- **On Dark** (`{colors.on-dark}` — #fafafa): paragraph copy and links on navy and slate.
- **On Dark Muted** (`{colors.on-dark-muted}` — #b7bbc0): the "macOS — Homebrew" selector label and "Or try it now with our CLI".
- **Arrow Disabled** (`{colors.arrow-disabled}` — #6b7284): the inactive carousel arrow.

### Semantic
- **Badge Green** (`{colors.badge-green}` — #85d69c): "New", "Report" and "Tutorial" badge fill.
- **Badge Green Ink** (`{colors.badge-green-ink}` — #003d00): label on green badges.
- **Badge Blue** (`{colors.badge-blue}` — #75cdff): "Blog post" badge fill.
- **Badge Blue Ink** (`{colors.badge-blue-ink}` — #00337a): label on blue badges.
- **Badge Coral** (`{colors.badge-coral}` — #f5b9b2): "Guide" badge fill.
- **Badge Coral Ink** (`{colors.badge-coral-ink}` — #7a0000): label on coral badges.
- **Badge Cream** (`{colors.badge-cream}` — #fff9e6): "Case study" badge fill.
- **Badge Cream Ink** (`{colors.badge-cream-ink}` — #4d2500): label on cream badges.

### Brand Gradient
- **Hero Glow** (`{colors.accent-blue}` — #0055ff): radial gradient from the top-right corner of the hero card into `{colors.navy}` at 50%. The pricing toggle carries a 1px left-to-right ring from `{colors.primary}` to `{colors.accent-blue}`.

## Typography

### Font Family
Inter carries headlines, body, buttons and navigation. Space Grotesk is reserved for the 170px wordmarks and the 57px stat figures. Space Mono sets the CLI command. All three are free Google Fonts.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.wordmark}` | 170px | 700 | 1.12 | 0 | ">build the future", "Join 2mil+ devs" |
| `{typography.stat}` | 57px | 500 | 1.3 | 0 | "70%", "2 mil+", "Buy / Build / Repeat" |
| `{typography.display}` | 71px | 500 | 1.2 | 0 | Page H1s |
| `{typography.heading-xl}` | 57px | 400 | 1.3 | 0 | Section titles, prices |
| `{typography.quote}` | 47px | 400 | 1.3 | 0 | Featured customer quotes |
| `{typography.heading-lg}` | 32px | 400 | 1.3 | 0 | Tier names, dark feature titles |
| `{typography.heading-md}` | 24px | 400 | 1.3 | 0 | Card titles, "Trusted by" |
| `{typography.menu-label}` | 20px | 500 | 1.5 | 0 | Mega-menu labels |
| `{typography.body-lg}` | 18px | 400 | 1.6 | 0 | Lead copy, table cells |
| `{typography.body-strong}` | 18px | 600 | 1.6 | 0 | FAQ questions, quote names |
| `{typography.button}` | 18px | 500 | 1.6 | 0 | Pill buttons, arrow links |
| `{typography.button-sm}` | 16px | 500 | 20px | 0 | Header "Sign up" |
| `{typography.body}` | 16px | 400 | 1.5 | 0 | Default text, footer links |
| `{typography.nav-link}` | 15px | 400 | 1.5 | 0 | Header links |
| `{typography.caption}` | 14px | 400 | 1.6 | 0 | Announcement bar, fine print |
| `{typography.eyebrow}` | 14px | 700 | 1.6 | 1.75px | Uppercase footer headings |
| `{typography.code}` | 13px | 400 | 1.625 | 0 | CLI command |
| `{typography.micro}` | 12px | 400 | 1.5 | 0 | CLI platform selector |
| `{typography.badge}` | 10px | 700 | 1.2 | 0 | Resource badges |

### Principles
Headlines stay at weight 400 even at 57px, so size alone builds hierarchy and the pages feel calm. Weight 500 marks action: H1s, buttons and arrow links. The Space Grotesk wordmark is lowercase, set flush to the viewport edge and allowed to crop, which makes the closing band feel like a terminal prompt. Body copy runs at 18px on a 1.6 line height for comfortable reading on wide columns.

## Layout

### Spacing System
An 8px base: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 24px, `{spacing.xl}` 32px, `{spacing.xxl}` 48px. Bands use `{spacing.section}` 112px top and bottom; the page gutter is `{spacing.gutter}` 64px.

### Grid & Container
Content sits in a 1312px column inside a 1440px container with 64px side padding. Pricing tiers, role cards and resource cards run three across at 416px or 304px; testimonials run in two staggered 520px columns, and feature rows split text and media.

### Whitespace Philosophy
White space is spent vertically: each feature gets its own row with a lone icon, a 24px title and a short paragraph beside one media frame, so the long home page feels unhurried.

### Responsive Strategy

#### Breakpoints

| Name | Width | Change |
|---|---|---|
| Base | < 1024px | 32px gutter, stacked columns |
| lg | 1024px | Gutter grows to 64px, three-up grids |
| 2xl | 1536px | Container capped at 1440px |

#### Touch Targets
Pill buttons are 47px tall and carousel arrows 48px; the header "Sign up" is 38px.

#### Collapsing Strategy
Three-up card rows and split feature rows stack to one column below lg; the 170px wordmark already crops at the viewport edge and scales down with it.

#### Image Behavior
Product illustrations sit in 16px-cornered media frames that keep their aspect ratio; logos in "Trusted by" stay monochrome.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no shadow | Cards, rows, chips, bands |
| 1 | 1px border | Slate buttons, CLI field, logo frame |
| 2 | rgba(0,0,0,0.1) 0 4px 6px -1px + 0 2px 4px -2px | Glass CTA strip, mega menu |

### Decorative Depth
Depth comes from colour, not shadow: white cards on canvas, navy panels with a blue radial glow, and stepped pixel blocks in `{colors.accent-blue}`, `{colors.primary}` or `{colors.canvas}` that bite into band edges.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Bands, FAQ rows |
| `{rounded.xs}` | 6px | CLI platform selector |
| `{rounded.sm}` | 8px | CLI command field, menu items |
| `{rounded.lg}` | 16px | Cards, rows, media frames, hero card |
| `{rounded.full}` | 9999px | Buttons, badges, toggle |

### Photography Geometry
There is little photography: small circular avatars in testimonials and 16px-cornered illustration frames. Resource cards carry flat patterned artwork across their top third.

## Components

### Buttons

**`button-header-signup`** — "Sign up" at the right of the header after "Log in", the only filled header control.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-sm}`, `{rounded.full}`, padding 8px 16px, 38px tall, 1px `{colors.primary-edge}` border. Search and globe icons sit to its left.

**`button-primary`** — "Explore the product", "Start now", "Build your plan", "Start building now" on light bands.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}` followed by an arrow, `{rounded.full}`, padding 8px 24px, 47px tall, 1px `{colors.primary-edge}` border.

**`button-primary-on-dark`** — "Try for free" in the hero card, "Watch the video", "Start building for free" in the wordmark band.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}` with arrow, `{rounded.full}`, padding 8px 24px, 47px tall. The border switches to a brighter 1px `{colors.primary-glow}` against navy.

**`button-slate`** — "Watch a demo" on the product hero and "Learn more about CircleCI" in the white CTA section.
- `{colors.slate}` fill, `{colors.surface}` label in `{typography.body-lg}`, `{rounded.full}`, padding 8px 24px, 47px tall, 1px near-black `{colors.ink}` border; sits beside `button-primary`.

**`button-slate-on-dark`** — "Watch a demo" beside "Try for free" inside the navy hero card.
- `{colors.slate}` fill, `{colors.surface}` label in `{typography.body-lg}`, `{rounded.full}`, padding 8px 24px, 47px tall, 1px `{colors.slate-edge}` border that separates it from the navy.

**`button-slate-light`** — "Watch a demo", "Build your plan" in the slate wordmark band.
- `{colors.slate-light}` fill, `{colors.surface}` label in `{typography.body-lg}`, `{rounded.full}`, padding 8px 24px, 47px tall, 1px `{colors.slate-edge}` border; always right of the mint button.

**`button-carousel-arrow`** — the "Next" circle beside the "Learn more" heading on the demo page.
- Transparent, 1px `{colors.surface}` border, `{colors.surface}` arrow icon, `{rounded.full}`, 48px square, paired with the Previous arrow at the right of the band.

**`button-carousel-arrow-disabled`** — the "Previous" circle before the carousel has moved.
- Otherwise identical to `button-carousel-arrow`, with border and arrow in `{colors.arrow-disabled}`, 48px, `{rounded.full}`.

**`link-arrow`** — "Get started", "Learn about test orchestration", "See full pricing list", "Compare features".
- No fill, `{colors.ink-muted}` label in `{typography.button}`, then an arrow in `{colors.arrow-green}` (a down arrow for "Compare features"); used under feature paragraphs.

**`link-arrow-on-dark`** — "Learn about Smarter Testing", "Learn about Chunk", "Read more" on navy and slate.
- Otherwise identical to `link-arrow`: `{colors.on-dark}` label in `{typography.button}`, with the arrow in `{colors.primary}` for contrast on dark.

**`segmented-toggle`** — "Cloud / Server" switch under the pricing headline.
- `{colors.slate}` track, `{rounded.full}`, padding 8px, 63px tall, 288px wide, wrapped in a 1px ring that runs from `{colors.primary}` to `{colors.accent-blue}`; the inactive label "Server" is white.

**`segmented-toggle-active`** — the selected "Cloud" segment inside the toggle.
- `{colors.surface}` fill, `{colors.ink}` label in `{typography.button}`, `{rounded.full}`, padding 8px 24px, 47px tall, 128px wide, 1px `{colors.ink}` border.

### Cards & Containers

**`hero-gradient-card`** — the home hero card holding "Validate everything. Assume nothing." and the Chunk task mockup.
- `{colors.navy}` fill with a `{colors.accent-blue}` radial glow at top right, H1 in `{typography.display}` `{colors.surface}`, `{rounded.lg}`, padding 40px 0 0 40px, 1312 × 542px.

**`chip-tech`** — "Jupyter Notebook", "Claude Code", "Cursor", "GPU" in three scrolling rows under "Any app, deployed anywhere".
- `{colors.surface}` fill, `{colors.ink-muted}` label in `{typography.body}` after a line icon, `{rounded.lg}`, padding 8px 16px, 52px tall; rows drift sideways.

**`media-frame`** — illustration panels beside "Confidence meets AI speed", "5x fewer tokens", "Knowledge is power".
- An image frame with `{rounded.lg}` corners, 624px wide on the home page and 683px on product; the artwork paints navy panels and blue gradients, with no border or shadow.

**`testimonial-card`** — Nick Wilson, Sojin Park and other quotes under "Join 2mil+ devs".
- `{colors.surface}` fill, quote in `{typography.body-lg}` `{colors.ink-muted}`, `{rounded.lg}`, padding 24px 32px, 520px wide. A small round avatar, the name in weight 600 and the role in weight 300 close it.

**`resource-card`** — "2026 State of Software Delivery", "CircleCI onboarding toolkit", "Explore case studies" in the dark band.
- `{colors.surface}` fill, `{rounded.lg}`, 304px wide; patterned artwork on top, then a badge, a title in `{typography.heading-md}` `{colors.ink}` and a bottom arrow.

**`role-card`** — "Developers", "Platform engineers", "Security engineers", "AI agents" on the product page.
- `{colors.surface}` fill, `{rounded.lg}`, padding 32px, 416 × 196px. A line icon, the label in `{typography.heading-md}` `{colors.ink}`, then a `{colors.arrow-green}` arrow; three per row.

**`pricing-tier-card`** — Free, Performance and Scale on the navy pricing hero.
- `{colors.surface}` fill, `{rounded.lg}`, padding 48px 64px, 416 × 650px. Tier name in `{typography.heading-lg}` `{colors.ink}`, tagline, caption, price "$0" or "$15" in `{typography.heading-xl}`, a `button-primary`, then a checked list.

**`bracket-stat-card`** — "Buy / Build / Repeat" on pricing and "70% / 2 mil+ / 100s" on the demo page.
- No fill; only `{rounded.lg}` corner brackets in 1px `{colors.ink-muted}` at top and bottom. Figure in `{typography.stat}` `{colors.ink}`, padding 56px 32px 36px, 299px wide.

**`row-compare`** — "Credits", "Users", "(x86) Docker", "Windows VM" in the pricing comparison.
- `{colors.surface}` fill, `{typography.body-lg}` `{colors.ink-muted}` cells, `{rounded.lg}`, padding 24px, 77px tall, stacked with small gaps; values are text, an em dash or a `{colors.accent-blue}` check circle. Expandable rows add a chevron.

**`row-faq`** — "What are credits?", "Do credits expire?" under "Frequently asked questions".
- No fill, question in `{typography.body-strong}` `{colors.ink}`, a down arrow at the far right, `{rounded.none}`, 46px tall, 1px `{colors.ink-muted}` bottom rule; 656px wide in the right column.

**`badge-green`** — "New" in the announcement bar, "Report" and "Tutorial" on resource cards.
- `{colors.badge-green}` fill, `{colors.badge-green-ink}` label in `{typography.badge}`, `{rounded.full}`, padding 0 8px, 20px tall. Sits above the card title or before the announcement text.

**`badge-blue`** — "Blog post" on the "CircleCI delivers 664% ROI" card.
- `{colors.badge-blue}` fill, `{colors.badge-blue-ink}` label in `{typography.badge}`, `{rounded.full}`, padding 0 8px, 20px tall; otherwise identical to `badge-green`.

**`badge-coral`** — "Guide" on the "CircleCI Overview" resource card.
- `{colors.badge-coral}` fill, `{colors.badge-coral-ink}` label in `{typography.badge}`, `{rounded.full}`, padding 0 8px, 20px tall; otherwise identical to `badge-green`.

**`badge-cream`** — "Case study" on the "Explore case studies" resource card.
- `{colors.badge-cream}` fill, `{colors.badge-cream-ink}` label in `{typography.badge}`, `{rounded.full}`, padding 0 8px, 20px tall; otherwise identical to `badge-green`.

### Inputs & Forms

**`code-field-cli`** — the "$ brew install circleci" box under "Or try it now with our CLI".
- `{colors.code-field}` fill, `{colors.surface}` command in `{typography.code}` after a faded "$", `{rounded.sm}`, padding 8px 6px 8px 12px, 47px tall, 576px wide, 1px `{colors.slate-edge}` border, a copy icon at the right.

**`select-cli-platform`** — the "macOS — Homebrew" dropdown beside the CLI prompt.
- Transparent over navy, `{colors.on-dark-muted}` label in `{typography.micro}` with a chevron, `{rounded.xs}`, padding 2px 8px, 24px tall, faint 1px white border at 15%.

### Navigation

**`nav-header`** — logo, Product, Solutions, Resources, Why CircleCI, Pricing, search, globe, "Log in", "Sign up".
- `{colors.surface}` bar, `{colors.ink-muted}` links in `{typography.nav-link}` with small chevrons, 73px tall, 1px `{colors.canvas}` bottom border; links padded 24px 12px.

**`announcement-bar`** — "Smarter Testing is GA: Run fewer tests. Get faster feedback." with "Get started" on light pages.
- `{colors.hairline}` strip, `{colors.ink-muted}` copy in `{typography.caption}`, 42px tall, full width, led by `badge-green` and ending in an underlined `{colors.ink}` link with arrow.

**`announcement-bar-dark`** — the same strip above the navy pricing hero.
- Otherwise identical to `announcement-bar`: `{colors.slate}` fill, `{colors.surface}` copy in `{typography.caption}`, 42px tall, so it merges into the dark hero.

**`footer`** — logo plus Product, Hosting options, Solutions, Resources, Pricing, Company columns, then legal links and social icons.
- `{colors.navy}` fill, `{colors.on-dark}` links in `{typography.body}`, six columns 224px apart, ending in a field of `{colors.slate}` pixel bars.

**`footer-heading`** — "PRODUCT", "HOSTING OPTIONS", "SOLUTIONS", "COMPANY".
- `{colors.on-dark}` text in `{typography.eyebrow}`, uppercase with 1.75px tracking, heading each footer column; "HOSTING OPTIONS" starts a second group under Product.

### Signature Components

**`band-wordmark-cta`** — ">build the future", ">build faster today", ">enable excellence" before every footer.
- `{colors.slate}` band, 399px tall, lowercase wordmark in `{typography.wordmark}` `{colors.on-dark}` cropped at the left edge, with `button-primary-on-dark` and `button-slate-light` bottom right.

**`band-dark-learn`** — the "Learn more" band holding resource cards.
- `{colors.navy}` fill, padding 112px 0, title in `{typography.heading-xl}` `{colors.surface}`, three `resource-card` tiles in a row; the demo page adds carousel arrows.

**`band-pricing-hero`** — "The most flexible usage-based CI/CD anywhere" with the tier cards.
- `{colors.navy}` fill, H1 in `{typography.display}` `{colors.surface}`, the `segmented-toggle`, three `pricing-tier-card`, a fine-print line, and fully rounded bottom corners; blue pixel blocks cut in at right.

**`strip-glass-cta`** — ">build now" on the demo page.
- `{colors.surface}` at 70% opacity over the canvas/slate seam, `{colors.navy}` wordmark in `{typography.wordmark}` tightened to -4.25px, `{rounded.lg}`, 175px tall, level 2 shadow, buttons at right.

**`stat-headline`** — "Join 2mil+ devs" with "And get that green build feeling".
- `{colors.ink}` text in `{typography.wordmark}` on canvas, 190px line, full column width, followed by a 24px subline and the testimonial grid.

**`quote-feature`** — the Klara quote "CircleCI brings visibility into our coding environment" on product.
- `{colors.ink}` text in `{typography.quote}` on canvas, 984px wide, after a `logo-frame`; author row with a round avatar, bold name, role and a "Read more" link.

**`quote-feature-on-slate`** — the LINE quote on the demo page.
- `{colors.slate}` band, padding 112px 0, quote in `{typography.quote}` `{colors.surface}`, a white-bordered `logo-frame` above, author row and `link-arrow-on-dark` "Read more" at right.

**`logo-frame`** — the boxed "klara" and "LINE" logos above featured quotes.
- Transparent, 1px `{colors.ink}` border (white on slate), logo in `{colors.ink}`, `{rounded.lg}`, padding 32px, 192 × 96px.

**`pixel-block-decor`** — stepped blocks at band edges: blue on the pricing hero, green beside "Buy", canvas above white sections.
- `{colors.accent-blue}` fill (or `{colors.primary}`, `{colors.canvas}`), `{rounded.lg}` outer corners, joined into L and stair shapes that bite into the band edge.

## Do's and Don'ts

### Do
- Use `{colors.primary}` with a `{colors.on-primary}` label for every primary CTA, always as a `{rounded.full}` pill with an arrow.
- Swap the button border to `{colors.primary-glow}` when the mint button sits on `{colors.navy}` or `{colors.slate}`.
- Pair the mint button with a slate secondary: `button-slate` on light, `button-slate-on-dark` in the hero card, `button-slate-light` in the wordmark band.
- Keep headlines in Inter weight 400 and let size carry hierarchy; reserve weight 500 for `{typography.display}` and buttons.
- Close each page with `band-wordmark-cta`: lowercase `{typography.wordmark}` cropped at the edge.
- Put white cards (`resource-card`, `role-card`, `row-compare`) on `{colors.canvas}` or navy with `{rounded.lg}` and no shadow.
- Label resource cards with one colour-coded badge (`badge-green`, `badge-blue`, `badge-coral`, `badge-cream`).

### Don't
- Don't use `{colors.accent-blue}` for buttons or links; it belongs to pixel blocks, check badges and the hero glow.
- Don't add shadows to cards; only `strip-glass-cta` and the menu use level 2.
- Don't set body text in pure black; paragraphs use `{colors.ink-muted}` and headings `{colors.ink}`.
- Don't use square corners on cards or panels; `{rounded.none}` is for bands and `row-faq` only.
- Don't bold large Inter headlines; the only heavy display face is Space Grotesk.
- Don't place the mint pill on a mint or green-tinted band; it needs canvas, white or navy behind it.
- Don't mix more than one badge colour on a single card.
