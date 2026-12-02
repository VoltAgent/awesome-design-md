---
version: "DESIGN.md Pro"
name: Retool Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/retool"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Retool. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Retool's design language — a warm charcoal-and-bone site with light Saans headlines, Px Grotesk labels, bone pill buttons, hairline grids, a bone prompt box in the hero, and iridescent glass artwork; library pages flip to bone with a sky-blue header."

colors:
  primary: "#e9ebdf"
  on-primary: "#151515"
  send-blue: "#518dd2"
  canvas: "#151515"
  canvas-light: "#e9ebdf"
  ink: "#e9ebdf"
  ink-muted: "#cbccc4"
  ink-faint: "#b6b8af"
  ink-off: "#666a68"
  ink-placeholder: "#989991"
  on-badge: "#f7f8f4"
  hairline: "#2e2f2d"
  hairline-strong: "#3f3f3d"
  hairline-warm: "#433e38"
  outline: "#8b867f"
  surface-raised: "#242424"
  surface-inset: "#0e0e0e"
  surface-field: "#232322"
  surface-chip: "#ced0c6"
  surface-search: "#f7f8f4"
  surface-sky: "#d8e6f3"
  badge-green: "#0e352c"
  tag-black: "#000000"
  line-tan: "#c8bfb5"

typography:
  display:
    fontFamily: Saans
    fontSize: 68.92px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -1.52px
  display-md:
    fontFamily: Saans
    fontSize: 56.92px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -1.14px
  heading:
    fontFamily: Saans
    fontSize: 44.92px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.45px
  heading-light:
    fontFamily: Saans
    fontSize: 44.92px
    fontWeight: 380
    lineHeight: 1.05
    letterSpacing: -0.51px
  heading-form:
    fontFamily: Saans
    fontSize: 32.92px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.33px
  heading-sm:
    fontFamily: Saans
    fontSize: 28.92px
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: -0.29px
  title:
    fontFamily: Saans
    fontSize: 22.46px
    fontWeight: 380
    lineHeight: 1.2
    letterSpacing: -0.22px
  lead:
    fontFamily: Saans
    fontSize: 18px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0.18px
  item-title:
    fontFamily: Saans
    fontSize: 18px
    fontWeight: 380
    lineHeight: 1.5
    letterSpacing: 0.23px
  prompt:
    fontFamily: Saans
    fontSize: 16px
    fontWeight: 380
    lineHeight: 1.5
    letterSpacing: 0.2px
  body:
    fontFamily: Saans
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0.16px
  button-lg:
    fontFamily: Saans
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1
    letterSpacing: 0.16px
  faq-tag:
    fontFamily: Saans
    fontSize: 14px
    fontWeight: 570
    lineHeight: 1.2
    letterSpacing: 0.28px
  body-sm:
    fontFamily: Saans
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0.14px
  button:
    fontFamily: Px Grotesk
    fontSize: 13.23px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0
  nav-link:
    fontFamily: Px Grotesk
    fontSize: 13.23px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0
  chip:
    fontFamily: Px Grotesk
    fontSize: 13.23px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.13px
  label:
    fontFamily: Px Grotesk
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.12px
  micro:
    fontFamily: Px Grotesk
    fontSize: 11.38px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.11px

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  prompt: 20px
  badge: 36px
  load: 72px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 40px
  section: 120px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 20px
    height: 40px
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 20px
    height: 40px
  button-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 20px
    height: 40px
  button-outline-light:
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 20px
    height: 40px
  button-footer:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 20px
    height: 40px
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 0px 36px
    height: 64px
  button-outline-lg:
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 0px 36px
    height: 64px
  button-send:
    backgroundColor: "{colors.send-blue}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  button-film:
    backgroundColor: "{colors.tag-black}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    height: 40px
    width: 255px
  button-pause:
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: 2px
  button-load-more:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.on-primary}"
    typography: "{typography.item-title}"
    rounded: "{rounded.load}"
    padding: 12px 0px
    height: 53px
  button-text:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 12px
    height: 40px
  link-underline:
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
  gallery-thumb:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.xs}"
    height: 161px
    width: 256px
  scroll-media:
    backgroundColor: "{colors.canvas-light}"
    rounded: "{rounded.xl}"
    height: 675px
    width: 675px
  story-cell:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: 40px 40px 32px
    height: 242px
    width: 403px
  photo-cell-label:
    backgroundColor: "{colors.on-badge}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
  article-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    height: 332px
    width: 588px
  pricing-panel:
    backgroundColor: "{colors.surface-inset}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    height: 675px
    width: 280px
  pricing-panel-enterprise:
    backgroundColor: "{colors.surface-inset}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    height: 723px
    width: 376px
  proof-cell:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: 40px
    height: 240px
    width: 320px
  template-card:
    textColor: "{colors.on-primary}"
    typography: "{typography.item-title}"
    rounded: "{rounded.sm}"
    height: 364px
    width: 300px
  text-input:
    backgroundColor: "{colors.surface-field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 7px 12px
    height: 40px
  select-input:
    backgroundColor: "{colors.surface-field}"
    textColor: "{colors.ink-placeholder}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 7px 12px
    height: 40px
  search-input:
    backgroundColor: "{colors.surface-search}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title}"
    rounded: "{rounded.xs}"
    height: 64px
  compare-search:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    height: 44px
  billing-switch:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: 10px
    width: 32px
  announcement-bar:
    textColor: "{colors.on-primary}"
    typography: "{typography.micro}"
    rounded: "{rounded.none}"
    height: 40px
  announcement-tag:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.micro}"
    rounded: "{rounded.badge}"
    padding: 2px 6px
    height: 19px
  announcement-tag-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.on-badge}"
    typography: "{typography.micro}"
    rounded: "{rounded.badge}"
    padding: 2px 6px
    height: 19px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.none}"
    height: 80px
  top-nav-light:
    backgroundColor: "{colors.surface-sky}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.none}"
    height: 80px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    height: 898px
  footer-label:
    textColor: "{colors.ink-faint}"
    typography: "{typography.label}"
  hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
  hero-light:
    backgroundColor: "{colors.surface-sky}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-light}"
    rounded: "{rounded.none}"
  prompt-box:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.prompt}"
    rounded: "{rounded.prompt}"
    height: 184px
    width: 640px
  prompt-chip:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.on-primary}"
    typography: "{typography.chip}"
    rounded: "{rounded.md}"
    padding: 4px 4px 4px 8px
    height: 26px
  source-pill:
    typography: "{typography.chip}"
    rounded: "{rounded.lg}"
    padding: 8px 12px
    height: 38px
  badge-new:
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: 4px 8px
    height: 22px
  scroll-item:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  feature-column:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  logo-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-faint}"
    rounded: "{rounded.none}"
  info-dot:
    backgroundColor: "{colors.surface-inset}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.xs}"
  compare-group:
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    padding: 40px 35.56px 16px
    height: 83px
  compare-cell:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 16px 24px
  faq-tag:
    backgroundColor: "{colors.tag-black}"
    textColor: "{colors.ink-faint}"
    typography: "{typography.faq-tag}"
    rounded: "{rounded.sm}"
    padding: 4px 6px
    height: 25px
  faq-row:
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.none}"
    padding: 24px 0px
    height: 75px
  cta-band:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading}"
    rounded: "{rounded.none}"
  category-link:
    textColor: "{colors.on-primary}"
    typography: "{typography.chip}"
  agent-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    height: 40px
    width: 326px
---

## Overview

Retool builds internal software, and the site treats that as a precise craft done at night. Pages are warm charcoal (`{colors.canvas}`), and everything laid on them is bone (`{colors.primary}`), a greenish off-white that does the work of white: text, pills, the prompt box, the wordmark that fills the footer. Pure white never appears and pure black is used only for small tags. With so little contrast in hue, a single blue circle (`{colors.send-blue}`) at the corner of the prompt is enough to say where to press.

Structure is drawn, not filled. Hairlines at three strengths rule the comparison, the questions, the story grid and the footer columns, and crosses mark the corners of the logo rows. Cells are square; only controls and media are round. Headlines are Saans at weight 300, up to 69px and tightly tracked, set left far more often than centered. Small labels are Px Grotesk, a monolinear face with a slight terminal flavor, in capitals at 12px.

Color arrives as light. The hero plays a close-up of a dashboard tinted from navy to brick, the closing section shows iridescent glass slabs and a coral hand reaching for a bubble, large media sit on pale blue, peach or lilac washes, and the plan columns glow navy at their base and olive for Enterprise. Library pages invert the system: bone background, charcoal text, sky header, with the same pills in reverse.

**Key Characteristics:**
- Charcoal and bone in place of black and white.
- Light 300-weight Saans headlines with negative tracking.
- Px Grotesk for buttons, navigation and capital labels.
- Bone prompt box with a double outline as the main call to action.
- Hairline grids with square cells and 40px padding.
- Large rounded media that brighten as their list entry becomes active.
- Page rhythm: gradient strip → header → filmed hero with prompt → logos → app wall → list with scrolling media → feature columns → story grid → prompt again → articles → ruled footer with giant wordmark.

## Colors

### Brand & Accent
- **Bone** (`{colors.primary}` — #e9ebdf): filled pills, prompt box, switch knob, wordmark.
- **On Primary** (`{colors.on-primary}` — #151515): text on bone and on sky.
- **Send Blue** (`{colors.send-blue}` — #518dd2): the arrow circle in the prompt.

### Surface
- **Charcoal** (`{colors.canvas}` — #151515): main pages, footer, dark pills on light pages.
- **Bone Page** (`{colors.canvas-light}` — #e9ebdf): library pages.
- **Raised** (`{colors.surface-raised}` — #242424): story cells, demo side panel, footer pill.
- **Inset** (`{colors.surface-inset}` — #0e0e0e): plan columns, info dots.
- **Field** (`{colors.surface-field}` — #232322): demo form fields.
- **Chip** (`{colors.surface-chip}` — #ced0c6): "Starter prompts".
- **Search** (`{colors.surface-search}` — #f7f8f4): template search, photo labels.
- **Sky** (`{colors.surface-sky}` — #d8e6f3): header of library pages.
- **Hairline** (`{colors.hairline}` — #2e2f2d): comparison lines, switch track.
- **Strong Hairline** (`{colors.hairline-strong}` — #3f3f3d): footer top rule, story grid, plan dividers.
- **Warm Hairline** (`{colors.hairline-warm}` — #433e38): questions, article cells.
- **Outline** (`{colors.outline}` — #8b867f): outlined pills.
- **Tan Line** (`{colors.line-tan}` — #c8bfb5): "Load more" on bone.

### Text
- **Ink** (`{colors.ink}` — #e9ebdf): headings, values, footer links.
- **Muted** (`{colors.ink-muted}` — #cbccc4): copy, plan features, legal links.
- **Faint** (`{colors.ink-faint}` — #b6b8af): footer heads, logos, "FAQ".
- **Off** (`{colors.ink-off}` — #666a68): features a plan lacks.
- **Placeholder** (`{colors.ink-placeholder}` — #989991): field prompts.
- **On Badge** (`{colors.on-badge}` — #f7f8f4): text of the dark announcement tag.

### Semantic
- **Badge Green** (`{colors.badge-green}` — #0e352c): "NEW" inside a menu.
- **Tag Black** (`{colors.tag-black}` — #000000): "FAQ", film pill.

### Brand Gradient
The announcement strip runs from brick through navy to plum on dark pages and from peach to lilac on light ones. "NEW" blends pale blue into cream and peach at 103 degrees. Plans fade from `{colors.surface-inset}` to navy at 183 degrees; Enterprise passes through olive to blue. The closing band has an oval of navy at its base.

## Typography

### Font Family
**Saans**, a low-contrast grotesque, sets headings, copy and links at 300 and 380. **Px Grotesk** sets buttons, navigation, chips and capital labels at 400.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 68.92px | 300 | 1.05 | -1.52px | "Secure your vibe-coded apps" |
| `{typography.display-md}` | 56.92px | 300 | 1.05 | -1.14px | "Start today", "Find the plan that works for you" |
| `{typography.heading}` | 44.92px | 300 | 1.05 | -0.45px | "Apps that mean business" |
| `{typography.heading-light}` | 44.92px | 380 | 1.05 | -0.51px | "Build apps with ready-made templates" |
| `{typography.heading-form}` | 32.92px | 300 | 1.05 | -0.33px | "Book a Retool demo" |
| `{typography.heading-sm}` | 28.92px | 300 | 1.05 | -0.29px | "Get the latest from Retool" |
| `{typography.title}` | 22.46px | 380 | 1.2 | -0.22px | List entries, plan names, footer links |
| `{typography.lead}` | 18px | 300 | 1.5 | 0.18px | "Trusted by 10,000+ teams…", questions |
| `{typography.item-title}` | 18px | 380 | 1.5 | 0.23px | "S3 Dashboard", "Load more" |
| `{typography.prompt}` | 16px | 380 | 1.5 | 0.2px | Text in the prompt box, template copy |
| `{typography.body}` | 16px | 300 | 1.5 | 0.16px | Section copy, table values |
| `{typography.button-lg}` | 16px | 300 | 1 | 0.16px | "Try Retool for free" |
| `{typography.faq-tag}` | 14px | 570 | 1.2 | 0.28px | "FAQ" |
| `{typography.body-sm}` | 14px | 300 | 1.5 | 0.14px | Plan features |
| `{typography.button}` | 13.23px | 400 | 1 | 0 | "Start for free" |
| `{typography.nav-link}` | 13.23px | 400 | 1.2 | 0 | "Solution", "Pricing" |
| `{typography.chip}` | 13.23px | 400 | 1.2 | 0.13px | "Starter prompts", "Ask AI" |
| `{typography.label}` | 12px | 400 | 1.2 | 0.12px | "PLATFORM", "WORK EMAIL", "NEW" |
| `{typography.micro}` | 11.38px | 400 | 1.2 | 0.11px | Announcement, "Show 11 more" |

### Principles
Sizes follow the window: values such as 44.92 and 22.46px are steps of a fluid scale measured at 1280px. Headings share a 1.05 line height, so two lines lock into one shape.

Weight is inverted compared with most sites. The largest text is the lightest at 300; entries of 22 and 18px go up to 380 so they hold against charcoal. Only the "FAQ" tag reaches 570.

Tracking turns from negative to slightly positive as size falls: -2.2% at 69px, -1% at 45 and 22px, +1% at 18px and below in both faces.

### Note on Font Substitutes
**Saans** is commercial; **Figtree** or **Geist** 300 at -2% come near. **Px Grotesk** can be replaced by **Space Grotesk** 400 at 13px.

## Layout

### Spacing System
- `{spacing.xxs}` (4px): chip padding, pause ring.
- `{spacing.xs}` (8px): between pills, source pill padding.
- `{spacing.sm}` (12px): text button sides, field sides.
- `{spacing.md}` (16px): prompt padding, comparison cells.
- `{spacing.lg}` (20px): pill sides.
- `{spacing.xl}` (24px): question padding, media gap.
- `{spacing.xxl}` (40px): story and proof cell padding.
- `{spacing.section}` (120px): foot of sections.

### Grid & Container
Content is 1209px inside 35.5px gutters. Story cells are three of 403px with no gap; plans are three of 280px with a wider Enterprise at 376px. The list section gives 400px to text that stays in view and 675px to media that scrolls by. Templates use a 225px filter column and three cards of 300px. The comparison has a 391px label column and four value columns.

### Whitespace Philosophy
Copy columns are short and lie at the left edge, so charcoal fills the rest. Cells that hold two lines and a logo are 242px tall. The footer spends 900px on five lists and the name.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Wide | 1441px | Type scales up with the window |
| Desktop | 1280px | Full navigation and grids |
| Laptop | 1024px | Menus fold, plans wrap |
| Tablet | 768px | Two-column cells |
| Phone | 544–640px | Single column, scenes under text |

#### Touch Targets
Pills are 40px, closing pills 64px, questions 75px, source pills 38px. Info dots are 12px and need a larger hit area.

#### Collapsing Strategy
Each list entry takes its media below it, the story grid falls to two columns then one, and the comparison keeps its label column pinned while plans scroll.

#### Image Behavior
Films and glass scenes crop from the center. Media squares keep 16px corners and their wash at every width.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Charcoal, no line | Sections, scroll list |
| 1 | 1px hairline | Comparison, stories, articles, questions |
| 2 | Raised or inset fill | Story cells, plans, fields |
| 3 | Second outline 5px outside, `0 68px 116px` at 35% black | Prompt box in the hero |

### Decorative Depth
The prompt floats over a moving picture with a thin outer ring of its own. Media in the scrolling list are dimmed to a grey ghost until their entry is active. Glass slabs, a bubble and a hand form a still life behind the closing prompt.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Story, proof, article and comparison cells |
| `{rounded.xs}` | 4px | App thumbnails, search, info dots, photo labels |
| `{rounded.sm}` | 6px | Fields, "FAQ", template pictures |
| `{rounded.md}` | 8px | Starter prompts |
| `{rounded.lg}` | 12px | Source pills, plan group, comparison search |
| `{rounded.xl}` | 16px | Scroll media |
| `{rounded.prompt}` | 20px | Prompt box |
| `{rounded.badge}` | 36px | "NEW", announcement tags |
| `{rounded.load}` | 72px | "Load more" |
| `{rounded.full}` | 9999px | Pills, circles, switches |

### Photography Geometry
Portraits fill whole story cells, edge to edge, warm light against dark walls. The hero film has 36px corners below. Product pictures rest on pastel washes inside square, 16px-cornered frames.

## Components

### Buttons

**`button-primary`** — "Start for free", "Get pricing", "Start free trial".
- 40px `{colors.primary}` pill, 20px sides, `{typography.button}` in charcoal, `{colors.on-primary}` label, `{rounded.full}`; stretched to the column's width in plans.

**`button-outline`** — "Book a demo" in the header, "View app gallery".
- 40px, 1px `{colors.outline}`, text in `{colors.ink}`, no fill, label in `{typography.button}`, `{rounded.full}`, padding 0 20px; it always sits to the left of the bone pill or stands alone.

**`button-dark`** — "Start for free" on library pages.
- `{colors.ink}` label in `{typography.button}`, `{rounded.full}`, padding 0 20px, 40px tall. The filled pill turned `{colors.canvas}` with bone text, and "See a live demo" in their footers.

**`button-outline-light`** — "Book a demo" on sky.
- `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 0 20px, 40px tall. The outlined pill with `{colors.outline}` line and charcoal text, beside the dark one.

**`button-footer`** — "Book a demo" under the bone pill in the last footer column, 118×40px in `{colors.surface-raised}` without a line, the quietest of the pills, `{colors.ink}` label in `{typography.button}`, `{rounded.full}`, padding 0 20px.

**`button-primary-lg`** — "Try Retool for free".
- 198×64px bone pill with 36px sides, whose label switches to Saans in `{typography.button-lg}`, `{colors.primary}` fill, `{colors.on-primary}` label, `{rounded.full}`. It is followed by its outlined twin in closing sections.

**`button-outline-lg`** — "Book a demo" next to it at 169×64px, 1px `{colors.outline}`, the same light label in bone, 8px to its right, `{colors.ink}` label in `{typography.button-lg}`, `{rounded.full}`, padding 0 36px.

**`button-send`** — 40px `{colors.send-blue}` circle with a thin bone arrow, 16px from the prompt's lower right, `{colors.ink}` icon, `{rounded.full}`. The only saturated control. It is the only blue in the hero and appears again in the closing prompt.

**`button-film`** — "See what's new. Watch the film".
- 255×40px pill, black at 80% with a faint bone line, ending in a bone disc with a play mark, `{colors.tag-black}` fill, `{colors.ink}` label in `{typography.chip}`, `{rounded.full}`. Floats at the hero's base.

**`button-pause`** — 30px circle with a 1px bone line at 12% and two bars, at the lower left of every moving scene.
- `{colors.ink}` icon, `{rounded.full}`, padding 2px.

**`button-load-more`** — 948×53px pill below the template grid, `{rounded.load}`, 1px `{colors.line-tan}` on bone, `{typography.item-title}` label, `{colors.canvas-light}` fill, `{colors.on-primary}` label, padding 12px 0. The grid above it keeps the same width. The label is "Load more".

**`button-text`** — "Sign in".
- 40px tall, 12px sides, no fill or line, `{typography.button}` in `{colors.ink}`, first of the header's right group, with the space of a pill but none of its shape, `{rounded.full}`.

**`link-underline`** — "See the full list of integrations", "See docs", "Get pricing": text with a thin line a few pixels below; short ones add an arrow pointing up and right.
- `{colors.ink}` text in `{typography.chip}`.

### Cards & Containers

**`gallery-thumb`** — 256×161px app picture with `{rounded.xs}` and a bone line at 12%, 16px apart in a band that runs past both window edges and drifts, `{colors.surface-raised}` fill.

**`scroll-media`** — 675px square with `{rounded.xl}`: product fragments on a pale wash of blue, peach, lilac or mint, `{colors.canvas-light}` fill. Stacked 24px apart and darkened until active.

**`story-cell`** — 403×242px `{colors.surface-raised}` cell, padding 40px 40px 32px: `{typography.title}` result, customer logo at the base, `{colors.ink}` text, square corners. An active cell tints navy or brown and shows "Read story".

**`photo-cell-label`** — pale bar along the bottom of a portrait cell, `{rounded.xs}`, with "FOR SUPPLY CHAIN SOLUTIONS" in `{typography.label}` and an arrow at the right end, `{colors.on-badge}` fill, `{colors.on-primary}` text.

**`article-cell`** — ruled by `{colors.hairline-warm}`: picture, `{typography.title}` headline and "BY OLIVER CLYDE" in capitals, `{colors.canvas}` fill, `{colors.ink}` text, square corners, 332px tall, 588px wide. One large cell at left faces two small ones at right.

**`pricing-panel`** — 280×675px column in `{colors.surface-inset}` fading to navy; three share one 12px-cornered frame divided by lines, `{colors.ink-muted}` text in `{typography.body-sm}`, `{rounded.lg}`. `{typography.title}` name, switch, two price lines, pill and a ticked list, missing items in `{colors.ink-off}`.

**`pricing-panel-enterprise`** — 376×723px, ringed by a 2px bone line, with "For organizations running Retool as a platform" on a colored cap above. Olive and blue glow through the column.
- `{colors.surface-inset}` fill, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.lg}`.

**`proof-cell`** — 320×240px square-cornered outline at bone 12% on the raised side panel; three are staggered left, right, left so they touch at corners.
- `{colors.surface-raised}` fill, `{colors.ink}` text in `{typography.title}`, padding 40px.

**`template-card`** — 300px: a pastel picture with `{rounded.sm}`, 12px, `{typography.item-title}` in charcoal and three clipped lines of copy, `{colors.on-primary}` text, 364px tall. No box around it.

### Inputs & Forms

**`text-input`** — "you@company.com".
- 40px `{colors.surface-field}` with a faint bone line and `{rounded.sm}`, 7px 12px padding, `{colors.ink}` text in `{typography.body}`. Label above in capital `{typography.label}` with a small asterisk.

**`select-input`** — "Select reason" in `{colors.ink-placeholder}`, same box, thin chevron at the right, `{colors.surface-field}` fill, text in `{typography.body}`, `{rounded.sm}`, padding 7px 12px, 40px tall. The submit pill sits below at the right edge.

**`search-input`** — 64px `{colors.surface-search}` field with `{rounded.xs}` in the sky header, "Search" in `{typography.title}` and a magnifier at the right, `{colors.on-primary}` text. It spans the header's lower edge, above the filter column and the grid.

**`compare-search`** — "Search features" at the head of the comparison.
- 44px outline in bone 12%, `{rounded.lg}`, `{typography.body-sm}`, magnifier right, `{colors.ink-muted}` text; it filters the rows below as you type.

**`billing-switch`** — 32×10px track in `{colors.hairline}` with a bone knob larger than the track, followed by dotted-underlined "Billed annually", `{rounded.full}`. It stands under the names of the two middle plans and again in the comparison head.

### Navigation

**`announcement-bar`** — 40px gradient strip above the header, brick to plum; holds two small tags at the left margin and nothing else.
- `{colors.on-primary}` text in `{typography.micro}`.

**`announcement-tag`** — "A unified harness to run and govern AI Agents".
- 19px bone pill, `{rounded.badge}`, charcoal `{typography.micro}`, flush with the page's left margin, `{colors.primary}` fill, `{colors.on-primary}` text, padding 2px 6px.

**`announcement-tag-dark`** — "Get early access" with an arrow, charcoal pill and `{colors.on-badge}` text, 8px after the first; together they read as a message and its link, `{colors.canvas}` fill, text in `{typography.micro}`, `{rounded.badge}`, padding 2px 6px, 19px tall.

**`top-nav`** — 80px, transparent over charcoal: stepped mark and "Retool", five links with tiny chevrons, "Ask AI" with a magnifier, then "Sign in" and two pills.
- `{colors.ink}` text in `{typography.nav-link}`, square corners.

**`top-nav-light`** — the same bar on `{colors.surface-sky}` with charcoal text, an outlined pill and a dark pill; menus and spacing are unchanged, `{colors.on-primary}` text in `{typography.nav-link}`, square corners, 80px tall.

**`footer`** — `{colors.canvas}` under a `{colors.hairline-strong}` rule: five lists in `{typography.title}`, each beside a vertical line, then the mark and wordmark 830px wide, `{colors.ink}` text, square corners, 898px tall. Legal links in capitals run down the last column.

**`footer-label`** — "PLATFORM", "AUDIENCE".
- `{typography.label}` in `{colors.ink-faint}`, flush with the vertical line, 18px above the first link, which is nearly twice its size. Five columns follow the same build, and the last one ends with two pills.

**`agent-pill`** — "Are you an AI agent? See pricing markdown →" between the plans and the comparison.
- `{colors.canvas}` fill with a 1px outline of bone at 12%, `{colors.ink}` text in `{typography.chip}`, `{rounded.full}`, 326×40px, centered. The question is dimmed, the link is full bone and ends in a thin arrow.

### Signature Components

**`hero`** — centered `{typography.display}` line over a film with rounded lower corners, then a "NEW" row, the prompt box, source pills and the film pill at the base, `{colors.canvas}` fill, `{colors.ink}` text, square corners.

**`hero-light`** — `{colors.surface-sky}` block on library pages: small "Templates", three lines of `{typography.heading-light}` at left and the search field at right, with no picture, `{colors.on-primary}` text, square corners.

**`prompt-box`** — 640×184px `{colors.primary}` box, `{rounded.prompt}`, with a second fine outline 5px outside, `{colors.on-primary}` text. A sample sentence types itself in `{typography.prompt}`, naming a data source with its icon.

**`prompt-chip`** — "Starter prompts" with a chevron.
- 26px, `{colors.surface-chip}` with a thin darker line, `{rounded.md}`, in the prompt's lower-left corner, `{colors.on-primary}` text in `{typography.chip}`, padding 4px 4px 4px 8px.

**`source-pill`** — "Import code", "Build with AI agents" beneath the box.
- 38px translucent pastel, `{rounded.lg}`, overlapping tool icons at left, grey label and chevron, text in `{typography.chip}`, padding 8px 12px.

**`badge-new`** — "NEW" in capital `{typography.label}`, 43×22px, blue-to-peach wash, before "Explore the new Retool app builder for free", `{colors.on-primary}` text, `{rounded.badge}`, padding 4px 8px. It is repeated above the closing prompt.

**`scroll-item`** — entry in the left list, `{typography.title}`, `{colors.ink}` text. The active one is marked by an underscore and opens a short paragraph; the rest dim to about a third.

**`feature-column`** — thin line icon of 24px, `{typography.title}` and grey `{typography.body}`, three abreast with no boxes: "Built for developers", "Room to grow", `{colors.ink}` text. Nothing separates them but the gap.

**`logo-cell`** — pale logo centered in a ruled cell of a moving strip above the stories, or between small crosses under the hero. A second row may hold compliance seals.
- `{colors.canvas}` fill, square corners.

**`info-dot`** — 12px `{colors.surface-inset}` square with `{rounded.xs}` and a tiny "i", following every dotted-underlined term in plans and comparison. It is smaller than the letters beside it.

**`compare-group`** — "Web apps" with a chevron in `{typography.lead}`, 40px of space above and a line below; opens and closes its rows, `{colors.ink}` text, padding 40px 36px 16px, 83px tall. Groups run the full width of the window.

**`compare-cell`** — value, thin tick or dash in `{colors.ink-muted}`; columns are parted by `{colors.hairline}` verticals, rows only by space, text in `{typography.body}`, padding 16px 24px. Absent features show a dash rather than an empty cell.

**`faq-tag`** — "FAQ" in `{typography.faq-tag}`, 40×25px `{colors.tag-black}` with `{rounded.sm}`, 24px above each left-hand question heading, `{colors.ink-faint}` text, padding 4px 6px. Black on near-black, it is a label rather than a chip to press.

**`faq-row`** — 75px between `{colors.hairline-warm}` rules, `{typography.lead}` with a thin plus, or a minus when open; answers fill little more than half the width, `{colors.ink}` text, padding 24px 0.

**`cta-band`** — centered `{typography.heading}` and two 64px pills above a wide navy glow, the last thing before the footer rule on inner pages; home repeats the prompt instead, `{colors.canvas}` fill, `{colors.ink}` text, square corners.

**`category-link`** — "Mobile", "Workflows" in the filter column.
- `{typography.chip}` in charcoal, 28px apart under capital heads, ending in "Show 11 more", `{colors.on-primary}` text.

## Do's and Don'ts

### Do
- Use `{colors.primary}` wherever another site would use white.
- Set headlines in Saans 300 with a 1.05 line height.
- Put labels and buttons in Px Grotesk, labels in capitals.
- Rule cells with `{colors.hairline}` and keep their corners square.
- Pair one bone pill with one outlined pill.
- Let large media sit on pale washes with `{rounded.xl}`.
- Invert to bone and `{colors.surface-sky}` for library pages.
- Mark a missing feature in `{colors.ink-off}` and a dash, never in red.
- Give the preferred plan a 1px bone outline and a warm glow (`pricing-panel-enterprise`), not a fill.
- Pin copy at the left while `scroll-media` passes at the right, dimmed until it is reached.

### Don't
- Don't use pure white text or backgrounds.
- Don't add a second saturated control beside `{colors.send-blue}`.
- Don't set headlines at 500 or bolder.
- Don't round story or comparison cells.
- Don't put shadows on anything but the hero prompt.
- Don't fill sections with the announcement gradient.
- Don't center long copy.
- Don't place `{colors.send-blue}` outside the prompt.
- Don't put `{colors.surface-field}` fields on bone pages; those use `{colors.surface-search}`.
