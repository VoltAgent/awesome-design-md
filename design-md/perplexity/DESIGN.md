---
version: "DESIGN.md Pro"
name: Perplexity Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Perplexity. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Perplexity's design language — a near-white answer engine run from a quiet left rail, where a deep teal-navy ink replaces black, translucent ink tints draw every hairline and tonal fill, a single graphite fill marks the committed action, a teal accent is spent only on badges and plan highlights, and a bookish pplxSerif turns news headlines and marketing statements into editorial pages."

colors:
  primary: "#252525"
  on-primary: "#fbfbfb"
  canvas: "#fbfbfb"
  surface: "#ffffff"
  surface-subtle: "#f3f3f3"
  surface-tonal: "#ebebeb"
  toggle-track: "#eef1f1"
  ink: "#0b2833"
  ink-muted: "#475d65"
  ink-subtle: "#839297"
  ink-deep: "#15171b"
  hairline: "#d7dbdd"
  hairline-soft: "#eaeced"
  accent: "#016a71"
  accent-bright: "#32b8c6"
  accent-tint: "#dbeaea"
  disabled: "#929292"
  positive: "#016b1d"
  negative: "#a23544"

typography:
  display-hero:
    fontFamily: pplxSerif
    fontSize: 48px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 0
  heading-section:
    fontFamily: pplxSerif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0
  heading-faq:
    fontFamily: pplxSerif
    fontSize: 36px
    fontWeight: 300
    lineHeight: 43.2px
    letterSpacing: 0
  heading-feature:
    fontFamily: pplxSerif
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  headline-story:
    fontFamily: pplxSerif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 35px
    letterSpacing: 0
  story-body:
    fontFamily: pplxSerif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  prompt-title:
    fontFamily: pplxSans
    fontSize: 26px
    fontWeight: 400
    lineHeight: 39px
    letterSpacing: -0.13px
  price:
    fontFamily: pplxSans
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  button-lg:
    fontFamily: pplxSans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  body:
    fontFamily: pplxSans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-strong:
    fontFamily: pplxSans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  button-md:
    fontFamily: pplxSans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0
  ui:
    fontFamily: pplxSans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  ui-strong:
    fontFamily: pplxSans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  button-sm:
    fontFamily: pplxSans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0
  body-sm:
    fontFamily: pplxSans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19.5px
    letterSpacing: 0
  caption:
    fontFamily: pplxSans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  caption-strong:
    fontFamily: pplxSans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  caption-bold:
    fontFamily: pplxSans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0
  micro:
    fontFamily: pplxSans
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16.5px
    letterSpacing: 0
  mono:
    fontFamily: pplxCodeMono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  composer: 20px
  frame: 24px
  panel: 32px
  band: 48px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section: 128px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.lg}"
    padding: 0 24px
    height: 56px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.lg}"
    padding: 0 24px
    height: 56px
  button-plan:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 37px
  button-auth:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 0 16px
    height: 40px
  button-auth-tonal:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 0 16px
    height: 40px
  button-tonal-sm:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 32px
  button-outline-sm:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 32px
  button-disabled:
    backgroundColor: "{colors.disabled}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 32px
  button-header-pill:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 40px
  button-plans-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.full}"
    padding: 0 8px
    height: 24px
  button-voice:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 32px
  mode-toggle:
    backgroundColor: "{colors.toggle-track}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    padding: 2px
    height: 36px
  mode-toggle-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    padding: 0 12px 0 8px
    height: 32px
  domain-tab:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 10px 20px
    height: 40px
  domain-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 10px 20px
    height: 40px
  filter-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  filter-pill-active:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  topic-chip:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: 0 12px 0 8px
    height: 32px
  query-chip:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 16px 24px
    height: 56px
  badge-new:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    padding: 3px 6px
  badge-popular:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
  starter-card:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.lg}"
    padding: 16px
    height: 90px
  teammate-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.md}"
    padding: 10px
  signin-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: 32px 16px
    width: 300px
  pricing-tier:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.lg}"
    padding: 24px
  pricing-tier-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.lg}"
    padding: 24px
  plan-band:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-feature}"
    rounded: "{rounded.band}"
    padding: 128px 16px
  media-panel:
    backgroundColor: "{colors.ink-deep}"
    rounded: "{rounded.panel}"
    height: 553px
  demo-frame:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.frame}"
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"
    padding: 20px 0
    height: 64px
  plugin-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.lg}"
    padding: 12px
  news-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.story-body}"
    rounded: "{rounded.lg}"
    width: 229px
  lead-story:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-story}"
    rounded: "{rounded.none}"
    padding: 32px 0 0
  widget-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: 16px
  market-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.positive}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.lg}"
    padding: 4px 0
  market-tile-down:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.negative}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.lg}"
    padding: 4px 0
  company-list:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.lg}"
    padding: 8px 0
  composer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.body}"
    rounded: "{rounded.composer}"
    padding: 12px 0 0
    height: 120px
  input-email:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 38px
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 40px
  category-select:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  sidebar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    width: 280px
  sidebar-item:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: 0 8px
    height: 32px
  sidebar-item-active:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: 0 8px
    height: 32px
  top-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-strong}"
    height: 64px
  feed-header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    height: 57px
  feed-tab-active:
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    padding: 14px 0
    height: 56px
  legal-links:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption-strong}"
---

## Overview

Perplexity's main site is an application first. The signed-out home is an app shell: a 280px left rail on `{colors.canvas}` (#fbfbfb) and, centred, one question, "What do you want to know?", above a white composer and two starter cards. No hero, no photography, no colored band. The brand is carried by restraint: near-white surfaces, a teal-navy ink (`{colors.ink}`, #0b2833) instead of black, and translucent tints of that ink for every border, muted label and tonal fill.

Color is close to absent. The committed action is graphite `{colors.primary}` (#252525), never a brand hue. Teal `{colors.accent}` appears only in small doses: the "NEW" and "Popular" badges, trend labels on plugin cards, and the bold perks in a pricing tier. A brighter teal outlines the featured Pro tier. Green and red appear only as market gains and losses on Discover.

Typography does the expressive work. pplxSans, a neutral grotesk at 400 and 500, runs the whole interface at 12 to 16px. pplxSerif, a bookish text serif, takes over wherever the page wants to feel editorial: news headlines on Discover, the Pro hero ("The most accurate answers from all the top AI models") and every Pro section heading. The Pro page alternates `{colors.canvas}` sections with large rounded `{colors.surface-subtle}` bands and dark imagery panels.

**Key Characteristics:**
- Teal-navy `{colors.ink}` replaces black for all text; muted and subtle text are the same ink at 75% and 50%.
- Graphite `{colors.primary}` is the only filled action color; secondary actions are tonal grey or hairline outlines.
- Hairlines are faint ink tints (`{colors.hairline}`, `{colors.hairline-soft}`), never neutral grey.
- pplxSerif for editorial headlines, pplxSans for every control.
- Pills for modes, tabs and chips; 8px or 12px corners for buttons and cards.
- Teal accent rationed to badges, trend labels and the featured plan.
- Shadows are rare and soft; depth comes from white cards on an off-white page.

## Colors

### Brand & Accent
- **Graphite** (`{colors.primary}` — #252525): the primary fill on "Login or sign up for free", "Get Pro", "Continue with Google", the voice button, the active domain tab and the Discover tab underline.
- **On Graphite** (`{colors.on-primary}` — #fbfbfb): labels and icons on graphite fills.
- **Perplexity Teal** (`{colors.accent}` — #016a71): "NEW" and "Popular" badge text, plugin-card trend labels, bold perks inside pricing tiers.
- **Bright Teal** (`{colors.accent-bright}` — #32b8c6): the 1px outline of the featured Pro tier.
- **Teal Tint** (`{colors.accent-tint}` — #dbeaea): the fill behind "NEW" and "Popular" badges.

### Surface
- **Canvas** (`{colors.canvas}` — #fbfbfb): page background, the left rail, the Discover feed and the Pro page.
- **Surface White** (`{colors.surface}` — #ffffff): the composer, pricing tiers, plugin cards, news cards, Discover widgets and the sign-in card.
- **Subtle Surface** (`{colors.surface-subtle}` — #f3f3f3): starter cards, the active rail item, the Pro plan band, topic chips and query chips.
- **Tonal Grey** (`{colors.surface-tonal}` — #ebebeb): tonal buttons such as "Create new teammate", "Continue with Apple" and the Pro header pill.
- **Toggle Track** (`{colors.toggle-track}` — #eef1f1): the Search / Computer mode switch track inside the composer.
- **Disabled Grey** (`{colors.disabled}` — #929292): the dimmed "Save Interests" button before any topic is picked.

### Text
- **Ink** (`{colors.ink}` — #0b2833): headings, body text, rail labels and button labels on light fills.
- **Ink Muted** (`{colors.ink-muted}` — #475d65): descriptions, Pro header links, "Published" meta, inactive toggles and tabs.
- **Ink Subtle** (`{colors.ink-subtle}` — #839297): composer placeholder, empty rail states ("No projects") and footer legal links.
- **Ink Deep** (`{colors.ink-deep}` — #15171b): the dark base behind the Pro media panels.

### Semantic
- **Hairline** (`{colors.hairline}` — #d7dbdd): the rail divider, input borders, outline buttons and the composer ring.
- **Hairline Soft** (`{colors.hairline-soft}` — #eaeced): card outlines on plugins, news and widgets, feed dividers and header rules.
- **Gain Green** (`{colors.positive}` — #016b1d): positive percentages on market tiles and the trending-companies list.
- **Loss Red** (`{colors.negative}` — #a23544): negative percentages on the same tiles.

### Brand Gradient
Starter cards and the featured Pro tier carry a faint teal radial glow (rgba(61,149,149,0.1)) from one corner. It reads as a tint, never a visible gradient.

## Typography

### Font Family
**pplxSans** is the interface face: a neutral grotesk set at 400 and 500, with 600 and 700 only for small pricing labels. **pplxSerif** is the editorial serif for Discover headlines and Pro headings, at 300 to 500. **pplxCodeMono** sets stock tickers.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-hero}` | 48px | 400 | 48px | 0 | Pro hero, "Trusted by professionals across every domain" |
| `{typography.heading-section}` | 36px | 400 | 40px | 0 | "Everything you need to research, create, and decide" |
| `{typography.heading-faq}` | 36px | 300 | 43.2px | 0 | "FAQ" |
| `{typography.heading-feature}` | 30px | 400 | 36px | 0 | "Choose your plan", feature titles |
| `{typography.headline-story}` | 28px | 400 | 35px | 0 | Discover lead headlines |
| `{typography.story-body}` | 16px | 400 | 24px | 0 | News card titles, story summaries |
| `{typography.prompt-title}` | 26px | 400 | 39px | -0.13px | "What do you want to know?" |
| `{typography.price}` | 30px | 500 | 36px | 0 | "$17", "$167" |
| `{typography.button-lg}` | 18px | 500 | 36px | 0 | 56px hero buttons |
| `{typography.body}` | 16px | 400 | 24px | 0 | Lead copy, composer text, query chips |
| `{typography.body-strong}` | 16px | 500 | 24px | 0 | FAQ questions, Pro header links, plan button labels |
| `{typography.button-md}` | 16px | 500 | 32px | 0 | Sign-in buttons, header pill |
| `{typography.ui}` | 14px | 400 | 20px | 0 | Rail items, mode toggle, inputs, topic chips |
| `{typography.ui-strong}` | 14px | 500 | 20px | 0 | Card titles, tabs, pills |
| `{typography.button-sm}` | 14px | 500 | 28px | 0 | 32px buttons ("Share", "Create new teammate") |
| `{typography.body-sm}` | 13px | 400 | 19.5px | 0 | Plugin descriptions |
| `{typography.caption}` | 12px | 400 | 16px | 0 | Card descriptions, plan perks |
| `{typography.caption-strong}` | 12px | 500 | 16px | 0 | "Published" meta, legal links, "View plans" |
| `{typography.caption-bold}` | 12px | 700 | 16px | 0 | Teal perks ("Expanded Computer access") |
| `{typography.micro}` | 11px | 500 | 16.5px | 0 | "NEW" badge |
| `{typography.mono}` | 12px | 400 | 16px | 0 | Tickers ("NVDA · NASDAQ") |

### Principles
Two voices split by job. The serif speaks whenever the page is being read: headlines, story titles, Pro statements. The sans speaks whenever something is operated: every label, chip, input and button. Weight stays at 400 and 500 almost everywhere, so hierarchy comes from size and from switching family, not from bold. Tracking is left at zero apart from the home question.

### Note on Font Substitutes
pplxSans, pplxSerif and pplxCodeMono are proprietary. Inter or Hanken Grotesk stand in for the sans, Newsreader for the serif, and JetBrains Mono for the mono.

## Layout

### Spacing System
An 8px rhythm with 2px and 4px steps for tight controls: `{spacing.xxs}` 2px inside the mode toggle, `{spacing.sm}` 8px between rail items, `{spacing.md}` 12px card padding, `{spacing.lg}` 16px widget padding, `{spacing.xl}` 24px pricing padding, `{spacing.xxl}` 32px between Discover stories and `{spacing.section}` 128px inside the Pro plan band.

### Grid & Container
App pages use a fixed 280px rail and a fluid content column. The home composer is 640px wide and centred. Discover uses a 720px story column beside a 336px widget column; Plugins uses a three-column card grid across 1080px. Pro is centred at about 1200px with two-up hero and feature rows.

### Whitespace Philosophy
The home page is mostly empty canvas around one question. Discover separates stories with hairlines and 32px gaps rather than boxes; Pro sections sit 128px or more apart.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behavior |
|---|---|---|
| 2xl | 1536px | Widest container |
| xl | 1280px | Desktop default |
| lg | 1024px | Widget column and three-up grids narrow |
| md | 768px | Rail collapses; two-up rows stack |
| sm | 640px | Single column, full-width composer |

#### Touch Targets
Rail items, chips and small buttons are 32px tall, the composer controls 32px, and the hero buttons 56px. The 24px "View plans" pill and close icons are the smallest targets.

#### Collapsing Strategy
The rail can already be collapsed by its own toggle and is the first thing to go on narrow screens. Discover's widget column drops below the feed, the plugin grid falls to one column, and Pro two-up rows stack text above imagery.

#### Image Behavior
News images are cropped to fixed card heights (153px in small cards). Pro imagery sits inside rounded dark panels at 680 by 553px; source favicons are 14px circles.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on `{colors.canvas}` | Rail, feed stories, FAQ rows |
| 1 | 1px `{colors.hairline-soft}` outline, rgba(0,0,0,0.05) 0 1px 2px | Plugin cards, widget cards |
| 2 | 1px ink ring at 8% plus soft drop shadow | Sign-in card |
| 3 | rgba(0,0,0,0.1) 0 10px 15px -3px | Pro demo frame, frosted mockup cards |

### Decorative Depth
The Pro hero and feature rows use dark grained imagery panels with soft light streaks, framed by a 1px white line at 10% opacity.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | FAQ rows, feed stories |
| `{rounded.xs}` | 4px | Inline links, small images |
| `{rounded.sm}` | 6px | Rail items, topic chips, "Popular" badge |
| `{rounded.md}` | 8px | Buttons, inputs, teammate card |
| `{rounded.lg}` | 12px | Cards, pricing tiers, 56px hero buttons |
| `{rounded.xl}` | 16px | Frosted mockup cards, demo input |
| `{rounded.composer}` | 20px | The home composer |
| `{rounded.frame}` | 24px | Pro demo frame |
| `{rounded.panel}` | 32px | Pro media panels |
| `{rounded.band}` | 48px | Pro plan band and the "Trusted by professionals" band |
| `{rounded.full}` | 9999px | Mode toggle, tabs, pills, voice button |

### Photography Geometry
News photos fill the top of each card edge to edge, square at the seam with the card body. Lead-story images sit to the right of the headline at about 344 by 229px. Pro imagery is always abstract, inside rounded dark panels.

## Components

### Buttons

**`button-primary`** — "Login or sign up for free" in the Pro hero, the strongest call to action on the site.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.lg}`, padding 0 24px, 56px tall, no shadow. `button-outline` sits 12px to its right.

**`button-outline`** — "Compare plans" beside the Pro hero CTA.
- `{colors.canvas}` fill with a 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.button-lg}`, `{rounded.lg}`, padding 0 24px, 56px tall; same size as `button-primary` so the pair reads as one unit.

**`button-plan`** — "Get Pro" and "Get Max" at the foot of each pricing tier.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body-strong}`, `{rounded.md}`, padding 0 12px, 37px tall, stretched to the full 276px inner width of the tier.

**`button-auth`** — "Continue with Google" in the sign-in card that opens over the home page.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-md}`, `{rounded.md}`, padding 0 16px, 40px tall, full card width, with a white Google glyph before the label.

**`button-auth-tonal`** — "Continue with Apple" directly below the Google button.
- `{colors.surface-tonal}` fill, `{colors.ink}` label in `{typography.button-md}`, `{rounded.md}`, padding 0 16px, 40px tall, with a dark Apple glyph; 8px gap to the button above.

**`button-tonal-sm`** — "Create new teammate" at the foot of the rail teammate card.
- `{colors.surface-tonal}` fill, `{colors.ink}` label in `{typography.button-sm}`, `{rounded.md}`, padding 0 12px, 32px tall, full width of its card, label centred.

**`button-outline-sm`** — "Share" and the menu icon button in the Discover header.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.button-sm}`, `{rounded.md}`, padding 0 12px, 32px tall; the icon-only twin is 36px wide.

**`button-disabled`** — "Save Interests" in the "Make it yours" widget before topics are chosen.
- `{colors.disabled}` fill (graphite at half opacity), `{colors.on-primary}` label in `{typography.button-sm}`, `{rounded.md}`, padding 0 12px, 32px tall, spanning the 302px widget width.

**`button-header-pill`** — "Login or sign up for free" at the right of the Pro header.
- `{colors.surface-tonal}` fill, `{colors.ink}` label in `{typography.button-md}`, `{rounded.full}`, padding 0 16px, 40px tall; the header's only filled control, after three text links.

**`button-plans-pill`** — "View plans" at the bottom of the rail, beside "Sign In".
- `{colors.canvas}` fill with a 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.caption-strong}`, `{rounded.full}`, padding 0 8px, 24px tall: the smallest button on the site.

**`button-voice`** — the round voice-mode button at the right end of the composer.
- A 32px `{colors.primary}` circle at `{rounded.full}` with a `{colors.on-primary}` waveform icon, no label. A plain microphone icon and the "Model" dropdown sit to its left.

### Cards & Containers

**`starter-card`** — "Search anything" and "Get work done with Computer" under the composer, two side by side.
- `{colors.surface-subtle}` fill under a faint teal radial glow, 1px `{colors.hairline}` outline, `{rounded.lg}`, padding 16px, 90px tall. Icon and `{typography.ui-strong}` title in `{colors.ink}`, then a `{typography.caption}` description in `{colors.ink-muted}`.

**`badge-new`** — "NEW" after "Get work done with Computer".
- `{colors.accent-tint}` fill, `{colors.accent}` text in `{typography.micro}`, `{rounded.full}`, padding 3px 6px, 17px tall, inline with the card title.

**`badge-popular`** — "Popular" at the top right of the Pro tier.
- `{colors.accent-tint}` fill, `{colors.accent}` text in `{typography.caption-strong}`, `{rounded.sm}`, padding 2px 6px, aligned with the "perplexity pro" wordmark on the left.

**`teammate-card`** — "Hire your first teammate" in the rail under "Teammates".
- `{colors.canvas}` fill with a 1px grey outline, `{rounded.md}`, padding 10px. Title in `{typography.caption-strong}` `{colors.ink}`, "Persistent agents that work for you." in `{colors.ink-muted}`, three colored blobs at right, then `button-tonal-sm`.

**`signin-card`** — the "Login or sign up for free" panel that opens at the right of the home page.
- `{colors.surface}` fill, `{rounded.lg}`, padding 32px 16px, 300px wide, ink ring plus soft shadow. Mark, `{typography.body-strong}` title in `{colors.ink}`, subtitle, `button-auth`, `button-auth-tonal`, a hairline, `input-email`, "Single sign-on (SSO)", legal note.

**`pricing-tier`** — the Max plan column in "Choose your plan".
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{rounded.lg}`, padding 24px, 322px wide. Wordmark, `{colors.ink-muted}` tagline, price in `{typography.price}` `{colors.ink}`, a check-mark perk list in `{typography.caption}`, then `button-plan` pinned to the bottom.

**`pricing-tier-featured`** — the Pro plan column, left of Max.
- `{colors.canvas}` fill with the teal radial glow, 1px `{colors.accent-bright}` border, `{rounded.lg}`, padding 24px; `{typography.price}` "$17" in `{colors.ink}` and `badge-popular`. The first perks are `{colors.accent}` in `{typography.caption-bold}`.

**`plan-band`** — the rounded section holding "Choose your plan" on Pro.
- `{colors.surface-subtle}` fill, `{rounded.band}`, padding 128px 16px, 1205px wide, inset from the page edges. Heading in `{typography.heading-feature}` `{colors.ink}`, two tiers centred, a `{colors.ink-muted}` billing note below.

**`media-panel`** — the dark imagery panels in the Pro hero and feature rows.
- `{colors.ink-deep}` base under abstract grained light streaks, `{rounded.panel}`, 553px tall in the hero, 1px white line at 10%. Frosted white cards with product UI float inside; text sits beside, never on it.

**`demo-frame`** — the app window under "Trusted by professionals across every domain".
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{rounded.frame}`, level 3 shadow, 1104px wide. A narrow icon rail at left; centred wordmark above a white prompt box whose text is `{typography.body}` `{colors.ink}`, with a "Sources" pill.

**`query-chip`** — the scrolling rows of sample questions under "Ask anything, get the full picture".
- `{colors.surface-subtle}` fill, `{colors.ink}` text in `{typography.body}`, `{rounded.full}`, padding 16px 24px, 56px tall. Three offset rows fade out at both edges.

**`faq-row`** — each question in the Pro FAQ, to the right of the "FAQ" heading.
- `{colors.canvas}`, square corners, padding 20px 0, 64px tall. Question in `{typography.body-strong}` `{colors.ink}`, a thin plus icon at right, 1px `{colors.hairline-soft}` rule below.

**`plugin-card`** — "Gmail with Calendar", "GitHub", "Notion" on Plugins, three per row.
- `{colors.surface}` fill, 1px `{colors.hairline-soft}` border, level 1 shadow, `{rounded.lg}`, padding 12px. Logo, `{typography.ui-strong}` `{colors.ink}` name with a verified check, a `{typography.body-sm}` description, then "Popular ↗" in `{colors.accent}`.

**`news-card`** — the three-up story cards in the Discover feed.
- `{colors.surface}` fill, 1px `{colors.hairline-soft}` border, `{rounded.lg}`, 229px wide. A 153px photo, then the title in `{typography.story-body}` `{colors.ink}`, then a row of source favicons, "31 sources", heart and more icons.

**`lead-story`** — the large headline rows that alternate with card rows on Discover.
- `{colors.canvas}`, square corners, padding 32px 0 0 above a 1px `{colors.hairline-soft}` divider. Headline in `{typography.headline-story}` `{colors.ink}`, a clock with "Published 5 hours ago", a `{typography.story-body}` summary, sources row; photo beside.

**`widget-card`** — "How Discover works", "Make it yours" and the weather card in Discover's right column.
- `{colors.surface}` fill, 1px `{colors.hairline-soft}` border, `{rounded.lg}`, padding 16px, 336px wide. Title in `{typography.body-strong}` `{colors.ink}`, `{colors.ink-muted}` description, then chips, forecast or `button-disabled`.

**`market-tile`** — the "Market Outlook" tiles (S&P Futures, NASDAQ, Bitcoin), two per row.
- `{colors.surface}` fill, 1px `{colors.hairline-soft}` border, `{rounded.lg}`, padding 4px 0, 164px wide. Name in `{colors.ink}`, gain in `{typography.ui-strong}` `{colors.positive}` with an arrow, `{colors.ink-muted}` prices, a green sparkline.

**`market-tile-down`** — the same tile for falling markets (Bitcoin, VIX).
- Identical to `market-tile` (`{colors.surface}`, `{rounded.lg}`, padding 4px 0, `{typography.ui-strong}`) with the change and sparkline in `{colors.negative}`.

**`company-list`** — "Trending Companies" under the market tiles.
- `{colors.surface}` fill, 1px `{colors.hairline-soft}` border, `{rounded.lg}`, padding 8px 0. Five rows at 8px 16px: logo, `{typography.ui-strong}` `{colors.ink}` name, ticker in `{typography.mono}` `{colors.ink-muted}`, price and colored change on the right.

### Inputs & Forms

**`composer`** — the "Ask anything…" box at the centre of the home page.
- `{colors.surface}` fill, 1px `{colors.hairline}` ring, `{rounded.composer}`, padding 12px 0 0, 120px tall, 640px wide. Placeholder in `{typography.body}` `{colors.ink-subtle}`; below, a plus icon, `mode-toggle`, "Model" dropdown, microphone and `button-voice`.

**`mode-toggle`** — the Search / Computer switch inside the composer.
- `{colors.toggle-track}` track, `{rounded.full}`, padding 2px, 36px tall. Inactive "Computer" in `{typography.ui}` `{colors.ink-muted}` with a laptop icon.

**`mode-toggle-active`** — the selected "Search" segment.
- `{colors.surface}` pill inside the track, `{colors.ink}` label in `{typography.ui}` with a magnifier icon, `{rounded.full}`, padding 0 12px 0 8px, 32px tall, with a thin ink ring.

**`input-email`** — "Enter your email" in the sign-in card.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{colors.ink}` text in `{typography.ui}`, `{rounded.md}`, padding 8px 16px, 38px tall; below it a tonal "Continue with email" button stays dimmed until filled.

**`search-field`** — "Search plugins, skills, and connectors" at the top of Plugins.
- `{colors.surface}` fill, 1px `{colors.hairline}` border, `{rounded.md}`, padding 0 12px, 40px tall, 1080px wide. Magnifier icon then placeholder in `{typography.ui}` `{colors.ink-muted}`.

**`filter-pill`** — "Skills" beside the active "Plugins" pill.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.ui-strong}`, `{rounded.full}`, padding 0 12px, 32px tall, 8px gap between pills.

**`filter-pill-active`** — the selected "Plugins" pill.
- `{colors.surface-tonal}` fill with no visible border, `{colors.ink}` label in `{typography.ui-strong}`, `{rounded.full}`, padding 0 12px, 32px tall.

**`category-select`** — "All categories" at the far right of the Plugins filter row.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{colors.ink}` label in `{typography.button-sm}` with a chevron, `{rounded.full}`, padding 0 12px, 32px tall.

**`topic-chip`** — "Tech & Science", "Business", "Sports" in the "Make it yours" widget.
- `{colors.surface-subtle}` fill, 1px `{colors.hairline-soft}` border, `{colors.ink}` label in `{typography.ui}` after a small icon, `{rounded.sm}`, padding 0 12px 0 8px, 32px tall, wrapping in rows.

**`domain-tab`** — "Health", "Education", "Legal" above the demo frame on Pro.
- `{colors.surface-subtle}` fill, `{colors.ink-muted}` label in `{typography.ui-strong}`, `{rounded.full}`, padding 10px 20px, 40px tall, six in a centred row.

**`domain-tab-active`** — the selected "Finance" tab, first in the row.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.ui-strong}`, `{rounded.full}`, padding 10px 20px, 40px tall; it switches the demo frame below to that domain.

### Navigation

**`sidebar`** — the left rail on every app page.
- `{colors.canvas}`, 280px wide, full height, 1px `{colors.hairline}` divider on the right. Wordmark with search and collapse icons, primary items, "Teammates", "Projects", "Sessions" groups in `{typography.ui}` `{colors.ink}`, and "Sign In" with `button-plans-pill` at the bottom.

**`sidebar-item`** — "New", "Automations", "Artifacts", "Plugins", "More".
- Transparent on `{colors.canvas}`, `{colors.ink}` label in `{typography.ui}` after a 16px line icon, `{rounded.sm}`, padding 0 8px, 32px tall, 255px wide, stacked with 1px gaps.

**`sidebar-item-active`** — the current page in the rail (for example "Plugins").
- `{colors.surface-subtle}` fill, otherwise identical to `sidebar-item`: `{colors.ink}` in `{typography.ui}`, `{rounded.sm}`, padding 0 8px, 32px tall.

**`top-bar`** — the sticky header on Pro.
- `{colors.canvas}` at 70% with a backdrop blur, 64px tall, 1px `{colors.hairline-soft}` rule below. "perplexity pro" wordmark left; "Pricing", "Features", "Plans" in `{typography.body-strong}` `{colors.ink-muted}`, then `button-header-pill`.

**`feed-header`** — the bar above the Discover feed.
- `{colors.canvas}`, 57px tall, 1px `{colors.hairline-soft}` rule below. "Discover" title left in `{typography.ui-strong}` `{colors.ink}`, "Top" and "Topics" tabs centred, `button-outline-sm` "Share" and a menu button right.

**`feed-tab-active`** — "Top" in the Discover header.
- `{colors.ink}` label in `{typography.ui-strong}`, padding 14px 0, 56px tall, marked by a 2px `{colors.primary}` underline on the header rule. "Topics" beside it is `{colors.ink-muted}` with a chevron.

**`legal-links`** — "Terms of Service · Privacy Notice" at the foot of the home page.
- `{colors.ink-subtle}` text in `{typography.caption-strong}`, underlined, separated by a middle dot, centred under the content column; the only footer the app pages carry.

## Do's and Don'ts

### Do
- Set all text in `{colors.ink}` and derive muted levels from it (`{colors.ink-muted}`, `{colors.ink-subtle}`), never from neutral grey.
- Reserve `{colors.primary}` for the one committed action in a view: `button-primary`, `button-plan`, `button-auth`, `domain-tab-active`.
- Use tonal fills (`button-tonal-sm`, `button-auth-tonal`, `filter-pill-active`) for secondary actions instead of a second color.
- Draw every boundary with `{colors.hairline}` or `{colors.hairline-soft}` at 1px; let white cards on `{colors.canvas}` supply the depth.
- Keep `{colors.accent}` small: `badge-new`, `badge-popular`, trend labels and highlighted perks only.
- Switch to pplxSerif for editorial content (`lead-story`, `news-card`, Pro headings) and keep controls in pplxSans.
- Use `{rounded.full}` for modes, tabs and chips, and `{rounded.md}` or `{rounded.lg}` for buttons and cards.
- Show market movement only with `{colors.positive}` and `{colors.negative}` on `market-tile` and `company-list`.

### Don't
- Don't fill a primary button with teal; the brand's action color is graphite.
- Don't use pure black text or neutral grey borders; both break the teal-navy cast.
- Don't add heavy shadows to cards; level 1 is a 2px whisper and only `signin-card` and `demo-frame` lift further.
- Don't set interface labels in the serif or headlines in bold sans.
- Don't put text directly on a `media-panel`; copy sits beside the imagery.
- Don't box Discover stories; `lead-story` rows are separated by hairlines and whitespace.
- Don't introduce colored section bands; Pro alternates `{colors.canvas}` with `plan-band` in `{colors.surface-subtle}` only.
- Don't enlarge the composer controls past 32px; the composer stays calm and compact.
