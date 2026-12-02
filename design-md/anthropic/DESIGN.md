---
version: "DESIGN.md Pro"
name: Anthropic Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Anthropic. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Anthropic's design language — a quiet, editorial research-lab site on warm ivory paper, where a sans-bold lead phrase runs straight into a serif sentence, every control is a small oat-toned pill or tab, collage artwork carries all the color, and near-black bands frame the footer and the Institute pages."

colors:
  primary: "#141413"
  on-primary: "#faf9f5"
  charcoal: "#30302e"
  control-dark: "#262624"
  canvas: "#faf9f5"
  surface-card: "#f5f4ed"
  surface-strong: "#e8e6dc"
  surface-dark: "#141413"
  hairline: "#dedcd1"
  hairline-strong: "#c2c0b6"
  hairline-dark: "#3d3d3a"
  ink: "#141413"
  ink-muted: "#5e5d59"
  ink-subtle: "#87867f"
  ink-faint: "#b0aea5"

typography:
  display-serif:
    fontFamily: Anthropic Serif
    fontSize: 80px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  display-sans:
    fontFamily: Anthropic Sans
    fontSize: 52px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: 0
  statement-sans:
    fontFamily: Anthropic Sans
    fontSize: 41px
    fontWeight: 600
    lineHeight: 51px
    letterSpacing: -0.41px
  statement-serif:
    fontFamily: Anthropic Serif
    fontSize: 41px
    fontWeight: 400
    lineHeight: 51px
    letterSpacing: -0.41px
  heading-xl:
    fontFamily: Anthropic Sans
    fontSize: 42px
    fontWeight: 600
    lineHeight: 47px
    letterSpacing: 0
  heading-lg:
    fontFamily: Anthropic Sans
    fontSize: 33px
    fontWeight: 700
    lineHeight: 37px
    letterSpacing: 0
  heading-md:
    fontFamily: Anthropic Sans
    fontSize: 26px
    fontWeight: 700
    lineHeight: 31px
    letterSpacing: 0
  heading-sm:
    fontFamily: Anthropic Sans
    fontSize: 21px
    fontWeight: 700
    lineHeight: 27px
    letterSpacing: 0
  title-sm:
    fontFamily: Anthropic Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 21px
    letterSpacing: 0
  lead-serif:
    fontFamily: Anthropic Serif
    fontSize: 21px
    fontWeight: 400
    lineHeight: 31px
    letterSpacing: 0
  body-serif:
    fontFamily: Anthropic Serif
    fontSize: 17px
    fontWeight: 400
    lineHeight: 25.5px
    letterSpacing: 0
  body:
    fontFamily: Anthropic Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 25.5px
    letterSpacing: 0
  body-sm:
    fontFamily: Anthropic Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0
  caption:
    fontFamily: Anthropic Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.13px
  caption-strong:
    fontFamily: Anthropic Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.13px
  micro:
    fontFamily: Anthropic Sans
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16.5px
    letterSpacing: 0.2px
  label-mono:
    fontFamily: Anthropic Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.13px
  mono-xs:
    fontFamily: Anthropic Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16.5px
    letterSpacing: 0.2px
  code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 25.5px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 10px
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
  gutter: 80px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 36px
  button-secondary:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 36px
  button-wide:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px 20px 12px 24px
    height: 36px
  button-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 36px
  button-graphite:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 36px
  button-small:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.charcoal}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 12px 8px 16px
    height: 28px
  button-small-dark:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 12px 8px 16px
    height: 28px
  button-icon:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.hairline-dark}"
    rounded: "{rounded.sm}"
    padding: 8px
    size: 28px
  button-media-control:
    backgroundColor: "{colors.control-dark}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    size: 36px
  button-related:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.charcoal}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    width: 36px
    height: 18px
  announcement-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.xl}"
    padding: 32px
  spec-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 12px 2px
    height: 51px
  feature-tile:
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.xs}"
  article-grid-card:
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.xs}"
  release-row:
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.none}"
    padding: 24px 0 32px
  testimonial-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-serif}"
    rounded: "{rounded.lg}"
    padding: 32px
  team-card:
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.none}"
    padding: 24px 0 0
  problem-column:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.none}"
    padding: 16px 0 0
  feature-article:
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.none}"
    padding: 16px 0 0
  badge-new:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.micro}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
    height: 21px
  code-chip:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.charcoal}"
    typography: "{typography.code}"
    rounded: "{rounded.xs}"
    padding: 3px 4px
  faq-row:
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.none}"
    padding: 16px 0
  search-input:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 0 16px 0 36px
    height: 30px
    width: 240px
  search-input-dark:
    backgroundColor: "{colors.control-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 0 16px 0 36px
    height: 30px
    width: 240px
  select-filter:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.hairline-dark}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 12px 8px 16px
    height: 28px
  select-filter-dark:
    backgroundColor: "{colors.control-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px 12px 8px 16px
    height: 28px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    height: 84px
  nav-bar-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-primary}"
    height: 84px
  nav-pill:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.hairline-dark}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 8px 12px 8px 16px
    height: 28px
  nav-pill-active:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.charcoal}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 8px 12px 8px 16px
    height: 28px
  nav-pill-dark:
    backgroundColor: "{colors.control-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 8px 12px 8px 16px
    height: 28px
  nav-pill-dark-active:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 8px 12px 8px 16px
    height: 28px
  footer:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
  footer-accordion-row:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 12px 0
    height: 52px
  hero-statement:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.statement-serif}"
  media-hero:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-serif}"
    rounded: "{rounded.none}"
  section-count-bar:
    textColor: "{colors.ink}"
    typography: "{typography.label-mono}"
    padding: 24px 0
  article-table:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.none}"
    padding: 16px 0
---

## Overview

Anthropic's site reads like a printed research journal. The page is warm ivory paper (`{colors.canvas}`, #faf9f5), text is a soft near-black (`{colors.ink}`), and the chrome has no brand hue: every control is a tone of oat or charcoal. Color arrives only through collage artwork on cards (engravings, grids, scraps of yellow, green and red paper) and the hero video, so the interface steps back and the writing and art speak.

Typography carries the identity. Page leads open with a few words in bold Anthropic Sans and continue, at the same size, in Anthropic Serif: "AI research and products that put safety at the frontier." turns into a serif paragraph. Model-page prose is serif; navigation, cards, buttons and metadata are sans; counters and table headers use uppercase Anthropic Mono.

Density is low and the grid strict: a 1280px column with 80px gutters, cards in rows of three or four separated by 1px hairlines. The rhythm is light, light, dark: ivory bands end in a near-black `{colors.surface-dark}` footer, and the Institute page inverts this, setting one light editorial band between dark ones.

**Key Characteristics:**
- Ivory canvas with oat surfaces (`{colors.surface-card}`, `{colors.surface-strong}`) and no chromatic accent in the interface.
- Sans-bold lead phrase flowing into a serif sentence at 41px.
- Small controls: 28px pill navigation, 28px tabs, 36px buttons at 10px radius.
- Hairline-ruled lists and grids instead of shadows or bordered cards.
- Near-black bands for the footer, the Institute hero and the article table.

## Colors

### Brand & Accent
- **Ink Fill** (`{colors.primary}` — #141413): the model-page "Try Claude" button and the "NEW" badge.
- **Paper on Ink** (`{colors.on-primary}` — #faf9f5): labels on dark buttons and pills, and all text on dark bands.
- **Charcoal** (`{colors.charcoal}` — #30302e): the "Try Claude" button over the hero video, the active dark nav pill, and labels on oat buttons.
- **Control Dark** (`{colors.control-dark}` — #262624): dark nav pills, filter tabs, search field and the video pause button.

### Surface
- **Ivory Canvas** (`{colors.canvas}` — #faf9f5): the page, the light header, and light buttons on dark media.
- **Oat Card** (`{colors.surface-card}` — #f5f4ed): announcement and testimonial cards, nav pills, filter tabs and the search field.
- **Oat Strong** (`{colors.surface-strong}` — #e8e6dc): secondary and small buttons, the active nav pill, code chips, and outlines of light pills.
- **Ink Band** (`{colors.surface-dark}` — #141413): the footer, the Institute hero and table, and the video frame.
- **Hairline** (`{colors.hairline}` — #dedcd1): list and grid rules, spec-row dividers and button outlines on light bands.
- **Strong Hairline** (`{colors.hairline-strong}` — #c2c0b6): the divider between FAQ questions.
- **Dark Hairline** (`{colors.hairline-dark}` — #3d3d3a): rules on dark bands, dark-control outlines, and light nav pill labels.

### Text
- **Ink** (`{colors.ink}` — #141413): headings, statements, long-form serif copy and card titles.
- **Muted** (`{colors.ink-muted}` — #5e5d59): dates, categories, card descriptions and attributions.
- **Subtle** (`{colors.ink-subtle}` — #87867f): footer links, footer accordion labels and Institute problem descriptions.
- **Faint** (`{colors.ink-faint}` — #b0aea5): mono section labels on dark bands, such as "PROBLEMS WE'RE WORKING ON".

## Typography

### Font Family
Three proprietary families: Anthropic Sans for interface and headings, Anthropic Serif (a serif) for statements, model-page body and quotes, and Anthropic Mono for uppercase counters and table headers. Inline code uses JetBrains Mono. Sizes are fluid; the values below are measured at a 1440px viewport.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-serif}` | 80px | 500 | 1 | 0 | Hero video title "Claude Fable 5.2 and Mythos 5.2" |
| `{typography.display-sans}` | 52px | 700 | 56px | 0 | "The Anthropic Institute" |
| `{typography.statement-sans}` | 41px | 600 | 51px | -0.41px | Bold lead phrase of page statements |
| `{typography.statement-serif}` | 41px | 400 | 51px | -0.41px | Serif continuation of statements |
| `{typography.heading-xl}` | 42px | 600 | 47px | 0 | "Explore work from other teams" |
| `{typography.heading-lg}` | 33px | 700 | 37px | 0 | "Scenarios for our economic future" |
| `{typography.heading-md}` | 26px | 700 | 31px | 0 | Model-page sections, "Availability and pricing" |
| `{typography.heading-sm}` | 21px | 700 | 27px | 0 | Card and sub-section titles |
| `{typography.title-sm}` | 16px | 700 | 21px | 0 | Grid card titles, FAQ questions |
| `{typography.lead-serif}` | 21px | 400 | 31px | 0 | Institute intro, model subtitles |
| `{typography.body-serif}` | 17px | 400 | 25.5px | 0 | Model-page prose, testimonial quotes |
| `{typography.body}` | 17px | 400 | 25.5px | 0 | Base text, 36px button labels |
| `{typography.body-sm}` | 15px | 400 | 22px | 0 | Card descriptions |
| `{typography.caption}` | 13px | 400 | 20px | 0.13px | Pills, tabs, dates, footer links |
| `{typography.caption-strong}` | 13px | 600 | 20px | 0.13px | Article-table titles |
| `{typography.micro}` | 11px | 400 | 16.5px | 0.2px | "NEW" badge, copyright |
| `{typography.label-mono}` | 13px | 400 | 20px | 0.13px | "50 ARTICLES", uppercase |
| `{typography.mono-xs}` | 11px | 400 | 16.5px | 0.2px | Table headers, "01 / 21", uppercase |
| `{typography.code}` | 13px | 400 | 25.5px | 0 | Inline model IDs |

### Principles
The sans-to-serif switch inside one sentence is the signature: the bold sans names the subject, the serif explains it, and both share size, line height and the -0.41px tracking so the join is seamless. Serif is reserved for reading (statements, model-page prose, quotes); sans handles anything you scan or click. Text stays at 400, headings at 600–700; small text tracks slightly open. Mono appears only uppercase, as a quiet index voice.

### Note on Font Substitutes
Anthropic Sans, Serif and Mono are not public: substitute Inter, Source Serif 4 and JetBrains Mono.

## Layout

### Spacing System
An 8px base: 4–48px for components, an 80px page gutter (`{spacing.gutter}`) and 96px between sections (`{spacing.section}`). Cards pad 32px.

### Grid & Container
A 1280px content column. The home uses three 416px announcement cards and four 308px feature tiles; research grids run four columns; model pages narrow prose to a centred 632px column; the Institute hero splits into two 632px halves.

### Whitespace Philosophy
Space separates and hairlines group: generous gaps around statements, tight ruled lists, so the eye reads blocks rather than boxes.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behavior |
|---|---|---|
| Wide | 1440px+ | Fixed 1280px column with 80px gutters |
| Desktop | 1024–1439px | Fluid type scales down with the viewport |
| Tablet | 768–1023px | Grids drop from four to two columns |
| Mobile | below 768px | Single column; nav pills give way to the menu button |

#### Touch Targets
Pills, tabs and icon buttons are 28px and buttons 36px; mobile spacing adds hit area.

#### Collapsing Strategy
The footer is an accordion even on desktop; carousels page horizontally.

#### Image Behavior
Card art keeps a 4px radius and fixed aspect; the video fills its band.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on `{colors.canvas}` | Statements, lists, grids |
| 1 | `{colors.surface-card}` fill, no shadow | Announcement and testimonial cards |
| 2 | 1px `{colors.hairline}` outline on an oat fill | Buttons, pills, tabs, inputs |
| 3 | `{colors.surface-dark}` band | Footer, Institute hero, video frame |

### Decorative Depth
No shadows: depth comes from tone steps (ivory, oat, ink) and collage textures.

## Shapes

### Border Radius Scale
| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Rows, bands, the video frame |
| `{rounded.xs}` | 4px | Card art, "NEW" badge, code chips |
| `{rounded.sm}` | 8px | Small buttons, tabs, search field, icon buttons |
| `{rounded.md}` | 10px | 36px buttons, pause control |
| `{rounded.lg}` | 12px | Testimonial cards |
| `{rounded.xl}` | 16px | Announcement cards |
| `{rounded.full}` | 9999px | Nav pills, related-dots button |

### Photography Geometry
Collage art sits in portrait tiles on the home (308px wide) and square tiles in research grids, all at 4px. The featured carousel image is a wide 848px landscape.

## Components

### Buttons

**`button-primary`** — "Try Claude" under the "Claude Opus" title on model pages.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body}`, `{rounded.md}`, padding 12px 24px, 36px tall, 1px border in the fill color; `button-secondary` sits 12px to its right.

**`button-secondary`** — "Get API access" beside "Try Claude".
- `{colors.surface-strong}` fill, `{colors.charcoal}` label in `{typography.body}`, `{rounded.md}`, padding 12px 24px, 36px tall, with a 1px `{colors.hairline}` outline.

**`button-wide`** — "Read announcement →" closing each home announcement card.
- `{colors.surface-strong}` fill, `{colors.charcoal}` label in `{typography.body}`, `{rounded.md}`, padding 12px 20px 12px 24px, 36px tall, full 352px card width, trailing arrow, 1px `{colors.hairline}` outline.

**`button-light`** — "Read more" over the hero video; "Our research agenda" on the Institute hero.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.body}`, `{rounded.md}`, padding 12px 24px, 36px tall, border in the fill color; used only on dark ground.

**`button-graphite`** — "Try Claude" beside "Read more" in the hero video.
- `{colors.charcoal}` fill, `{colors.on-primary}` label in `{typography.body}`, `{rounded.md}`, padding 12px 24px, 36px tall, border in the fill color: the darker partner of `button-light`.

**`button-small`** — "View more →" under releases and "See more ↓" under research grids.
- `{colors.surface-strong}` fill, `{colors.charcoal}` label in `{typography.caption}`, `{rounded.sm}`, padding 8px 12px 8px 16px, 28px tall, 1px `{colors.hairline}` outline, 16px arrow after the label.

**`button-small-dark`** — "See more ↓" under the Institute article table.
- `{colors.charcoal}` fill, `{colors.on-primary}` label in `{typography.caption}`, `{rounded.sm}`, padding 8px 12px 8px 16px, 28px tall, border in the fill color.

**`button-icon`** — carousel arrows around "01 / 21", and the header search and menu buttons.
- `{colors.surface-card}` fill, `{colors.hairline-dark}` glyph, `{rounded.sm}`, padding 8px, a 28px square with a 1px `{colors.surface-strong}` outline.

**`button-media-control`** — the pause button in the hero video's bottom-right corner.
- `{colors.control-dark}` fill, `{colors.on-primary}` pause glyph, `{rounded.md}`, a 36px square with a 1px `{colors.hairline-dark}` outline, 16px in from the edges.

**`button-related`** — the "···" control before every card's category and date.
- `{colors.surface-strong}` fill, `{colors.charcoal}` dots in `{typography.caption}`, `{rounded.full}`, 36px wide, 18px tall, 1px `{colors.hairline}` outline; category and date follow in `{colors.ink-muted}`.

### Cards & Containers

**`announcement-card`** — the three model cards on the home page ("Introducing Claude Opus 5.5").
- `{colors.surface-card}` fill, `{colors.ink}` title in `{typography.heading-sm}`, `{rounded.xl}`, padding 32px, 416px wide: dots row, title, `{typography.body-sm}` description, two `spec-row` lines, `button-wide`.

**`spec-row`** — "Model Details" and "System Card" lines in announcement cards.
- No fill, `{colors.ink}` text in `{typography.body}`, `{rounded.none}`, padding 12px 2px, 51px tall, 1px `{colors.hairline}` top rule; label left, links ("Opus →", "View ↓") right.

**`feature-tile`** — the four "Learn more" tiles on the home page (Institute, Alignment, Policy).
- No fill; dots row, portrait collage art at `{rounded.xs}`, a `{colors.ink}` title in `{typography.heading-sm}`, then a `{typography.caption}` description in `{colors.ink-muted}`.

**`article-grid-card`** — each post in the four-column research grid.
- No fill; dots and date row, square collage art at `{rounded.xs}`, then a two- or three-line title in `{typography.title-sm}` `{colors.ink}`; rows stack about 48px apart.

**`release-row`** — each release in the model-page "Announcements" list.
- No fill, `{colors.ink}` title in `{typography.heading-sm}`, `{rounded.none}`, padding 24px 0 32px, 1px `{colors.hairline}` top rule; date, `{typography.body}` summary, then `button-small`.

**`testimonial-card`** — "Hear from our customers" quotes (GitHub, Clio).
- `{colors.surface-card}` fill, quote in `{typography.body-serif}` `{colors.ink}`, `{rounded.lg}`, padding 32px, 409px wide; logo over a hairline at the top, name and role in `{colors.ink-muted}` below.

**`team-card`** — "Economics", "Engineering", "Frontier Red Team" under "Explore work from other teams".
- No fill, `{colors.ink}` title in `{typography.heading-sm}`, `{rounded.none}`, padding 24px 0 0, 1px `{colors.hairline}` top rule; line-art icon left, "28 posts" and a description below.

**`problem-column`** — the four "Problems we're working on" columns ("AI, jobs, and the economy.").
- `{colors.surface-dark}` ground, `{colors.on-primary}` title in `{typography.title-sm}`, `{rounded.none}`, padding 16px 0 0, 1px `{colors.hairline-dark}` top rule, `{typography.body-sm}` question in `{colors.ink-subtle}`.

**`feature-article`** — the Institute lead story "Scenarios for our economic future".
- No fill, `{colors.ink}` headline in `{typography.heading-lg}`, `{rounded.none}`, padding 16px 0 0, 1px `{colors.hairline}` top rule; a 632px chart image above, `{typography.body}` summary below.

**`badge-new`** — "NEW" before the newest release date.
- `{colors.primary}` fill, `{colors.on-primary}` text in `{typography.micro}`, `{rounded.xs}`, padding 2px 8px, 21px tall, uppercase; the only filled badge on the site.

**`code-chip`** — inline model IDs such as `claude-opus-5-5` in model-page prose.
- `{colors.surface-strong}` fill, `{colors.charcoal}` text in `{typography.code}`, `{rounded.xs}`, padding 3px 4px, 1px `{colors.hairline}` outline, sitting on the serif baseline.

**`faq-row`** — "When should I use Claude Opus 5.5?" under "Frequently asked questions".
- No fill, `{colors.ink}` question in `{typography.title-sm}`, `{rounded.none}`, padding 16px 0, 740px wide, chevron at the right, 1px `{colors.hairline-strong}` rule between questions.

### Inputs & Forms

**`search-input`** — "Enter search..." at the right of the research filter bar.
- `{colors.surface-card}` fill, `{colors.ink}` text in `{typography.caption}`, `{rounded.sm}`, padding 0 16px 0 36px, 30px tall, 240px wide, 1px `{colors.surface-strong}` outline, small magnifier glyph.

**`search-input-dark`** — the same field in the Institute's dark article section.
- `{colors.control-dark}` fill, `{colors.on-primary}` text in `{typography.caption}`, `{rounded.sm}`, padding 0 16px 0 36px, 30px tall, 240px wide, 1px `{colors.hairline-dark}` outline.

**`select-filter`** — "Most recent" and "Grid view" dropdowns left of the search field.
- `{colors.surface-card}` fill, `{colors.hairline-dark}` label in `{typography.caption}`, `{rounded.sm}`, padding 8px 12px 8px 16px, 28px tall, 1px `{colors.surface-strong}` outline, trailing chevron.

**`select-filter-dark`** — "Most recent" and "Table view" in the Institute's dark section.
- `{colors.control-dark}` fill, `{colors.on-primary}` label in `{typography.caption}`, `{rounded.sm}`, padding 8px 12px 8px 16px, 28px tall, 1px `{colors.hairline-dark}` outline.

### Navigation

**`nav-bar`** — the 84px header on light pages.
- `{colors.canvas}` fill, `{colors.ink}` "ANTHROP\C" wordmark centred. `nav-pill` items News, Research, Policy, Commitments at the left; Company, Try Claude and two `button-icon` squares at the right.

**`nav-bar-dark`** — the same 84px header on the Institute page.
- `{colors.surface-dark}` fill, `{colors.on-primary}` wordmark, `nav-pill-dark` items in the same positions and dark icon squares; no rule separates it from the hero.

**`nav-pill`** — "Research", "Policy", "Company", "Try Claude" with chevrons; "News" without.
- `{colors.surface-card}` fill, `{colors.hairline-dark}` label in `{typography.caption}`, `{rounded.full}`, padding 8px 12px 8px 16px, 28px tall, 1px `{colors.surface-strong}` outline.

**`nav-pill-active`** — "Research" while on a research page.
- `{colors.surface-strong}` fill, `{colors.charcoal}` label in `{typography.caption}`, `{rounded.full}`, padding 8px 12px 8px 16px, 28px tall, 1px `{colors.hairline}` outline, one step darker.

**`nav-pill-dark`** — header pills on the Institute page.
- `{colors.control-dark}` fill, `{colors.on-primary}` label in `{typography.caption}`, `{rounded.full}`, padding 8px 12px 8px 16px, 28px tall, 1px `{colors.hairline-dark}` outline.

**`nav-pill-dark-active`** — "Research" in the dark header.
- `{colors.charcoal}` fill, `{colors.on-primary}` label in `{typography.caption}`, `{rounded.full}`, padding 8px 12px 8px 16px, 28px tall, 1px border in the fill color.

**`footer`** — the near-black closing band on every page.
- `{colors.surface-dark}` fill, `{colors.ink-subtle}` text in `{typography.caption}`. Nine accordion rows on the right; below, copyright, three social icons, "Our mission" and "Log in" with `{colors.on-primary}` headings.

**`footer-accordion-row`** — "Research", "Policy" … "Terms and policies".
- `{colors.surface-dark}` fill, `{colors.ink-subtle}` label in `{typography.body}`, `{rounded.none}`, padding 12px 0, 52px tall, 1px `{colors.hairline-dark}` top rule, chevron at the right.

### Signature Components

**`hero-statement`** — "AI research and products that put safety at the frontier." opening the home page.
- `{colors.canvas}` ground, `{colors.ink}` text in `{typography.statement-serif}` led by a `{typography.statement-sans}` phrase, 1280px wide; team pages add an inline dark icon tile.

**`media-hero`** — the full-width video band under the home statement.
- `{colors.surface-dark}` frame, `{colors.on-primary}` title in `{typography.display-serif}` on two staggered lines, `{rounded.none}`; centred subline, `button-light`, `button-graphite`, and `button-media-control` in the corner.

**`section-count-bar`** — "50 ARTICLES" above research listings.
- `{colors.ink}` count and `{colors.ink-subtle}` word in `{typography.label-mono}`, padding 24px 0, 1px `{colors.hairline}` bottom rule; `select-filter` and `search-input` align right below.

**`article-table`** — the Institute's "Table view" list.
- `{colors.surface-dark}` ground, `{colors.on-primary}` titles in `{typography.caption-strong}`, `{rounded.none}`, rows padded 16px 0 between `{colors.hairline-dark}` rules; `{typography.mono-xs}` headers, 24px thumbnails, a dark "···" pill per row.

## Do's and Don'ts

### Do
- Keep the page on `{colors.canvas}` ivory and group content with `{colors.surface-card}` fills or `{colors.hairline}` rules, never shadows.
- Open statements with a short `{typography.statement-sans}` phrase and continue in `{typography.statement-serif}` at the same size.
- Set long reading copy in `{typography.body-serif}` and interface text in the sans.
- Use `button-primary` once per view for the main action; pair it with `button-secondary`.
- Keep navigation as 28px `nav-pill` items with `{rounded.full}` and mark the current section with `nav-pill-active`.
- Lead every card with the `button-related` dots, category and date in `{colors.ink-muted}`.
- End every page in the `footer` on `{colors.surface-dark}`.

### Don't
- Don't introduce a brand hue for buttons or links; color belongs to the collage art.
- Don't use the serif for buttons, pills, tabs or metadata.
- Don't round cards beyond `{rounded.xl}` or images beyond `{rounded.xs}`.
- Don't box list items; `release-row`, `team-card` and `footer-accordion-row` are separated by top rules only.
- Don't enlarge controls: buttons stay 36px and tabs, pills and `button-small` stay 28px.
- Don't set mono text in lowercase; `{typography.label-mono}` is always uppercase.
