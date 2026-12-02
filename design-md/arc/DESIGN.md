---
version: "DESIGN.md Pro"
name: Arc Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/arc"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Arc. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Arc's design language — a single-page farewell letter that opens on a near-black band of handwritten signatures, tears along a scalloped edge into a white page, and sets soft Exposure serif headlines over feather-light ABC Oracle copy, frosted pill switchers, outlined actions and a sticky download bar."

colors:
  primary: "#0b0b0b"
  on-primary: "#ffffff"
  on-primary-muted: "#919191"
  button-smoke: "#282828"
  canvas: "#ffffff"
  surface-track: "#f7f7f7"
  surface-toggle: "#f4f4f4"
  hairline: "#e3e3e3"
  hairline-bar: "#e7e7e7"
  timeline-rail: "#e2e2e2"
  key-border: "#d2d2d2"
  ink: "#000000"
  ink-soft: "#262626"
  ink-muted: "#7f7f7f"
  ink-inactive: "#6f6f6f"
  ink-subtle: "#999999"
  ink-eyebrow: "#9f9f9f"

typography:
  display:
    fontFamily: Exposure VAR
    fontSize: 76px
    fontWeight: 600
    lineHeight: 86.64px
    letterSpacing: -4.33px
  heading-lg:
    fontFamily: Exposure VAR
    fontSize: 64px
    fontWeight: 600
    lineHeight: 72.96px
    letterSpacing: -3.65px
  heading-md:
    fontFamily: Exposure VAR
    fontSize: 48px
    fontWeight: 600
    lineHeight: 55.2px
    letterSpacing: -1.92px
  letter-title:
    fontFamily: ABC Oracle
    fontSize: 38px
    fontWeight: 350
    lineHeight: 49.02px
    letterSpacing: -1.14px
  lead:
    fontFamily: ABC Oracle
    fontSize: 28px
    fontWeight: 350
    lineHeight: 36.12px
    letterSpacing: -1.12px
  title:
    fontFamily: ABC Oracle
    fontSize: 22px
    fontWeight: 350
    lineHeight: 26.4px
    letterSpacing: -0.44px
  body-lg:
    fontFamily: ABC Oracle
    fontSize: 22px
    fontWeight: 350
    lineHeight: 31.02px
    letterSpacing: -0.88px
  body:
    fontFamily: ABC Oracle
    fontSize: 20px
    fontWeight: 350
    lineHeight: 29px
    letterSpacing: -0.4px
  letter-body:
    fontFamily: ABC Oracle
    fontSize: 20px
    fontWeight: 350
    lineHeight: 28.4px
    letterSpacing: -0.6px
  subtitle:
    fontFamily: ABC Oracle
    fontSize: 20px
    fontWeight: 350
    lineHeight: 28.4px
    letterSpacing: -0.4px
  body-sm:
    fontFamily: ABC Oracle
    fontSize: 17px
    fontWeight: 350
    lineHeight: 23.97px
    letterSpacing: -0.51px
  body-relaxed:
    fontFamily: ABC Oracle
    fontSize: 17px
    fontWeight: 350
    lineHeight: 26.18px
    letterSpacing: -0.25px
  button:
    fontFamily: ABC Oracle
    fontSize: 18px
    fontWeight: 350
    lineHeight: 18px
    letterSpacing: -0.36px
  button-link:
    fontFamily: ABC Oracle
    fontSize: 17px
    fontWeight: 350
    lineHeight: 17px
    letterSpacing: -0.25px
  button-pill:
    fontFamily: ABC Oracle
    fontSize: 16px
    fontWeight: 400
    lineHeight: 20.48px
    letterSpacing: 0
  tab:
    fontFamily: ABC Oracle
    fontSize: 15px
    fontWeight: 350
    lineHeight: 20px
    letterSpacing: -0.22px
  mono:
    fontFamily: ABC Favorit Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18.59px
    letterSpacing: 1.82px
  key:
    fontFamily: SF Pro Text
    fontSize: 11px
    fontWeight: 500
    lineHeight: 11px
    letterSpacing: -0.44px

rounded:
  none: 0px
  xs: 5px
  sm: 8px
  md: 12px
  xl: 32px
  pill: 60px
  full: 9999px

spacing:
  xxs: 4px
  xs: 9px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 72px
  xxl: 100px
  section: 116px
  section-lg: 150px

components:
  button-pill-dark:
    backgroundColor: "{colors.button-smoke}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-pill}"
    rounded: "{rounded.pill}"
    padding: 14px 24px 16px 24px
    height: 50px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0px 24px
    height: 60px
  button-ghost:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.button-link}"
    rounded: "{rounded.md}"
    padding: 0px 24px
    height: 60px
  button-segment:
    textColor: "{colors.ink-inactive}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 9px 16px
    height: 38px
  button-segment-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 9px 16px
    height: 38px
  button-toggle:
    backgroundColor: "{colors.surface-toggle}"
    textColor: "{colors.ink-inactive}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 9px 16px
    height: 38px
  button-toggle-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 9px 16px
    height: 38px
  toggle-track:
    backgroundColor: "{colors.surface-toggle}"
    rounded: "{rounded.full}"
    padding: 4px
    height: 46px
  media-frame:
    rounded: "{rounded.xl}"
    width: 498px
    height: 378px
  feature-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.heading-md}"
    width: 498px
  section-header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.heading-lg}"
    width: 660px
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: 24px 0px
    height: 75px
  faq-answer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: 37px 0px 36px 0px
    width: 590px
  eyebrow-mono:
    textColor: "{colors.ink-eyebrow}"
    typography: "{typography.mono}"
  key-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    rounded: "{rounded.xs}"
    padding: 0px 6px 2px 6px
    height: 24px
  key-chip-lg:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    rounded: "{rounded.sm}"
    padding: 0px 9px 3px 9px
    height: 31px
  feature-nav-track:
    backgroundColor: "{colors.surface-track}"
    rounded: "{rounded.full}"
    padding: 4px
    height: 46px
  download-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.subtitle}"
    padding: 0px 32px
    height: 112px
  site-footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: 100px 10px 270px 10px
    height: 435px
  hero-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display}"
    height: 567px
  hero-copy:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary-muted}"
    typography: "{typography.letter-body}"
  announcement-letter:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.letter-body}"
    width: 615px
  timeline-entry:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.subtitle}"
    padding: 0px 0px 47px 68px
  timeline-copy:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-relaxed}"
    width: 470px
  timeline-dot:
    backgroundColor: "{colors.timeline-rail}"
    rounded: "{rounded.full}"
    size: 11px
  timeline-dot-active:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 11px
---

## Overview

Arc's site is now a farewell letter from The Browser Company: one long page that announces Arc is shutting down and walks members across to Dia. It opens on a `{colors.primary}` band covered in faint white staff signatures, with one centered Exposure headline, a countdown line and a smoky pill that unfolds the full letter in place. The band ends in a scalloped, perforated edge; everything below is white.

The white part is quiet and editorial. Exposure, a soft high-contrast serif, sets every heading at 600 with very tight tracking, while ABC Oracle at a light 350 carries the copy, mostly in `{colors.ink-muted}`. There is no header. The only fixed chrome is a sticky in-page tab switcher and a white download bar pinned to the bottom of the viewport.

Features sit in a two-column grid: a `{rounded.xl}` painted frame with a cropped browser window, then a serif title and three lines of grey copy. Color-block rhythm: black hero, white timeline, white feature grid under a frosted tab track, white question list on hairline rules, bare footer with a serif wordmark.

**Key Characteristics:**
- Near-black hero with scattered signatures and a scalloped tear into white
- Exposure serif at 600 with roughly -0.05em tracking at every heading size
- ABC Oracle copy at 350, never bolder than 400
- Strictly monochrome chrome: black, white and greys
- Outlined 60px actions with a `{rounded.md}` corner and a small Dia glyph
- Pill switchers whose active state is a sliding `{colors.primary}` capsule
- Sticky bottom download bar with a soft upward shadow

## Colors

### Brand & Accent
- **Farewell Black** (`{colors.primary}`): hero band, expanded letter, and the active capsule in both pill switchers
- **On Black** (`{colors.on-primary}`): hero headline, countdown line and letter text
- **On Black Muted** (`{colors.on-primary-muted}`): the hero paragraph, white at 55% over black
- **Smoke** (`{colors.button-smoke}`): the "Read announcement" pill, white at 12% over black

### Surface
- **Canvas** (`{colors.canvas}`): every section below the torn edge, the download bar and the footer
- **Track** (`{colors.surface-track}`): the frosted feature tab track
- **Toggle Track** (`{colors.surface-toggle}`): the "Personal / Work" switch
- **Hairline** (`{colors.hairline}`): the rule under every question row
- **Bar Hairline** (`{colors.hairline-bar}`): the download bar's top border
- **Timeline Rail** (`{colors.timeline-rail}`): the vertical timeline line and past-date dots
- **Key Border** (`{colors.key-border}`): border and bottom ledge of key chips

### Text
- **Ink** (`{colors.ink}`): question rows, timeline dates, answers, outlined button labels
- **Ink Soft** (`{colors.ink-soft}`): every Exposure heading, black at 85%
- **Ink Muted** (`{colors.ink-muted}`): feature copy, section intros, timeline notes
- **Ink Inactive** (`{colors.ink-inactive}`): unselected switcher labels, black at 55%
- **Ink Subtle** (`{colors.ink-subtle}`): download bar subline and "Learn more about Dia", black at 40%
- **Ink Eyebrow** (`{colors.ink-eyebrow}`): uppercase mono labels such as "ON MACOS"

### Semantic
No success, warning or error colors. State is carried by fill alone: black for the selected tab, toggle option and current date, light grey for past dates.

## Typography

### Font Family
Exposure VAR sets all headlines. ABC Oracle sets copy, buttons and tabs. ABC Favorit Mono appears only in tracked uppercase labels ("FOR EVERYONE AT", platform labels in answers). Key chips use the system UI face, SF Pro Text on macOS.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 76px | 600 | 86.64px | -4.33px | "A farewell to Arc" |
| `{typography.heading-lg}` | 64px | 600 | 72.96px | -3.65px | "Timeline", "Questions" |
| `{typography.heading-md}` | 48px | 600 | 55.2px | -1.92px | Feature titles |
| `{typography.letter-title}` | 38px | 350 | 49.02px | -1.14px | Letter headline |
| `{typography.lead}` | 28px | 350 | 36.12px | -1.12px | Countdown line |
| `{typography.title}` | 22px | 350 | 26.4px | -0.44px | Question rows |
| `{typography.body-lg}` | 22px | 350 | 31.02px | -0.88px | Section intros |
| `{typography.body}` | 20px | 350 | 29px | -0.4px | Feature copy |
| `{typography.letter-body}` | 20px | 350 | 28.4px | -0.6px | Hero paragraph, letter |
| `{typography.subtitle}` | 20px | 350 | 28.4px | -0.4px | Timeline dates, bar title |
| `{typography.body-sm}` | 17px | 350 | 23.97px | -0.51px | Answers |
| `{typography.body-relaxed}` | 17px | 350 | 26.18px | -0.25px | Timeline notes |
| `{typography.button}` | 18px | 350 | 18px | -0.36px | Outlined buttons |
| `{typography.button-link}` | 17px | 350 | 17px | -0.25px | Ghost button |
| `{typography.button-pill}` | 16px | 400 | 20.48px | 0 | Hero pill |
| `{typography.tab}` | 15px | 350 | 20px | -0.22px | Tabs and toggles |
| `{typography.mono}` | 13px | 400 | 18.59px | 1.82px | Uppercase eyebrows |
| `{typography.key}` | 11px | 500 | 11px | -0.44px | Key chips |

### Principles
Serif for feeling, grotesque for instruction: Exposure carries every emotional statement, ABC Oracle carries dates, steps and labels. Tracking is extreme at display size and relaxes with each step down. Emphasis inside answers ("Arc > Settings") moves only from 350 to 400.

### Note on Font Substitutes
Exposure, ABC Oracle and ABC Favorit Mono are licensed. Newsreader or Source Serif 4 at 600 with tight tracking stand in for Exposure, Inter at 300–400 for ABC Oracle, DM Mono for ABC Favorit Mono.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 9px · `{spacing.sm}` 16px · `{spacing.md}` 24px · `{spacing.lg}` 32px · `{spacing.xl}` 72px · `{spacing.xxl}` 100px · `{spacing.section}` 116px · `{spacing.section-lg}` 150px.
- Small steps live inside controls (4px track padding, 9 by 16px tabs, 24px button sides); large steps open sections (116px above timeline and features, 150px above questions, 100px above the footer mark).

### Grid & Container
A 1069px column inside 185px margins at 1440px. The timeline splits title left, dated list right with a 68px rail indent. Features use two 498px cells with a 72px gutter. Intros cap at 660px and center; answers stop at 590px.

### Whitespace Philosophy
Every section opens on more than 100px of white, and each cell holds one picture and one thought, so the long page reads slowly.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1100px | Two-column grid, 185px margins |
| Laptop | 1000–1099px | Narrower margins |
| Tablet | 800–999px | Smaller headings, timeline title stacks |
| Mobile | 641–799px | Single column, frame above copy |
| Small | ≤ 640px | Tab track scrolls sideways, bar actions stack |

#### Touch Targets
Outlined and ghost buttons are 60px tall, the hero pill 50px, question rows 75px, tab and toggle options 38px inside a 46px track.

#### Collapsing Strategy
The grid becomes one column with the frame first. The timeline keeps its rail with the heading above. The sticky tab track stays pinned 16px from the top and scrolls horizontally rather than wrapping.

#### Image Behavior
Painted skies cover-crop inside their frames; browser windows bleed off the right and bottom edges instead of shrinking.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat fill | Bands, question rows, footer |
| 1 | `rgba(0,0,0,0.06)` 0.5px ring | Tab and toggle tracks at rest |
| 2 | Inset white highlight plus 2px `{colors.key-border}` ledge | Key chips |
| 3 | `rgba(0,0,0,0.1) 0 8px 24px`, 20px backdrop blur | Tab track while stuck |
| 4 | `rgba(0,0,0,0.06) 0 -8px 28px` upward shadow | Download bar |

### Decorative Depth
Depth lives in the artwork: painted clouds, sunset fields and blurred streets fill the frames, and the browser windows inside carry their own deep drop. The hero's only ornament is the signature field and the scalloped edge.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Bands, question rows, download bar |
| `{rounded.xs}` | 5px | Inline key chips |
| `{rounded.sm}` | 8px | Large Shift key chip |
| `{rounded.md}` | 12px | Outlined and ghost buttons |
| `{rounded.xl}` | 32px | Media frames |
| `{rounded.pill}` | 60px | Hero pill |
| `{rounded.full}` | 9999px | Tracks, switcher options, timeline dots |

### Photography Geometry
Frames are near 4:3 (498 by 378px). Artwork is painterly rather than photographic, with a browser window cropped at the frame's right and bottom edges.

## Components

### Buttons

**`button-pill-dark`**: the hero "Read announcement" pill with a chevron; it unfolds the letter.
- Background `{colors.button-smoke}`, text `{colors.on-primary}`, type `{typography.button-pill}`, rounded `{rounded.pill}`, padding 14px 24px 16px 24px, height 50px.

**`button-outline`**: "Download Dia" in the download bar and "Move your Arc setup to Dia" below the grid, each led by the Dia glyph.
- Background `{colors.canvas}`, text `{colors.ink}`, 1px `{colors.ink}` ring, type `{typography.button}`, rounded `{rounded.md}`, padding 0px 24px, height 60px.

**`button-ghost`**: "Learn more about Dia" beside it: same box, no ring, grey label.
- Background `{colors.canvas}`, text `{colors.ink-subtle}`, type `{typography.button-link}`, rounded `{rounded.md}`, padding 0px 24px, height 60px.

**`button-segment`**: an unselected feature tab ("Themes", "Folders", "Peek").
- Transparent on the track, text `{colors.ink-inactive}`, type `{typography.tab}`, rounded `{rounded.full}`, padding 9px 16px, height 38px.

**`button-segment-active`**: the selected tab ("Spaces" at load).
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.tab}`, rounded `{rounded.full}`, padding 9px 16px, height 38px.

**`button-toggle`**: the unselected "Work" option of the profile switch.
- Background `{colors.surface-toggle}`, text `{colors.ink-inactive}`, type `{typography.tab}`, rounded `{rounded.full}`, padding 9px 16px, height 38px.

**`button-toggle-active`**: the selected "Personal" option.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.tab}`, rounded `{rounded.full}`, padding 9px 16px, height 38px.

### Cards & Containers

**`toggle-track`**: the 166px capsule holding the profile switch under the first feature.
- Background `{colors.surface-toggle}`, rounded `{rounded.full}`, padding 4px, height 46px.

**`media-frame`**: the painted frame atop each feature cell.
- Rounded `{rounded.xl}`, width 498px, height 378px.

**`feature-row`**: a cell's Exposure title over `{typography.body}` copy in `{colors.ink-muted}`.
- Background `{colors.canvas}`, text `{colors.ink-soft}`, type `{typography.heading-md}`, width 498px.

**`section-header`**: a centered opener ("Bring your Arc setup to Dia") with a `{typography.body-lg}` intro.
- Background `{colors.canvas}`, text `{colors.ink-soft}`, type `{typography.heading-lg}`, width 660px.

### Inputs & Forms

The page has no text inputs or selects; interaction is buttons, switchers and the question accordion.

**`faq-row`**: a full-width question button with a chevron at the right.
- Background `{colors.canvas}`, text `{colors.ink}`, 1px `{colors.hairline}` bottom rule, type `{typography.title}`, padding 24px 0px, height 75px.

**`faq-answer`**: the open answer: paragraphs, numbered steps, eyebrows and key chips.
- Background `{colors.canvas}`, text `{colors.ink}`, type `{typography.body-sm}`, padding 37px 0px 36px 0px, width 590px.

**`eyebrow-mono`**: platform labels inside answers ("ON MACOS", "ON WINDOWS").
- Text `{colors.ink-eyebrow}`, type `{typography.mono}`.

**`key-chip`**: inline keys ("Ctrl", "S", ",") set into copy.
- Background `{colors.canvas}`, text `{colors.ink}`, 1px `{colors.key-border}` border with a 2px ledge, type `{typography.key}`, rounded `{rounded.xs}`, padding 0px 6px 2px 6px, height 24px.

**`key-chip-lg`**: the larger Shift key in the Peek copy.
- Background `{colors.canvas}`, text `{colors.ink}`, 1px `{colors.key-border}` border with a 3px ledge, type `{typography.key}`, rounded `{rounded.sm}`, padding 0px 9px 3px 9px, height 31px.

### Navigation

**`feature-nav-track`**: the sticky in-page tab bar; it pins 16px from the top and lifts while stuck.
- Background `{colors.surface-track}`, rounded `{rounded.full}`, padding 4px, height 46px.

**`download-bar`**: the bottom-pinned bar: "Import your Arc setup to Dia" and a subline left, `button-ghost` and `button-outline` right.
- Background `{colors.canvas}`, text `{colors.ink}`, 1px `{colors.hairline-bar}` top border, type `{typography.subtitle}`, padding 0px 32px, height 112px.

**`site-footer`**: a bare white footer with only the centered "The Browser Company of New York" wordmark.
- Background `{colors.canvas}`, text `{colors.ink}`, padding 100px 10px 270px 10px, height 435px.

### Signature Components

**`hero-band`**: the 567px black opening band with scattered signatures and a scalloped bottom edge.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.display}`, height 567px.

**`hero-copy`**: the paragraph under the countdown.
- Background `{colors.primary}`, text `{colors.on-primary-muted}`, type `{typography.letter-body}`.

**`announcement-letter`**: the letter under the pill: headline, paragraphs, bullets, a handwritten signature, a mono "FOR EVERYONE AT" eyebrow and the wordmark.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.letter-body}`, width 615px.

**`timeline-entry`**: a dated step on the rail ("October 22", "November 23", "December 22").
- Background `{colors.canvas}`, text `{colors.ink}`, type `{typography.subtitle}`, padding 0px 0px 47px 68px.

**`timeline-copy`**: the note under each date.
- Text `{colors.ink-muted}`, type `{typography.body-relaxed}`, width 470px.

**`timeline-dot`**: the 11px marker of a past date.
- Background `{colors.timeline-rail}`, rounded `{rounded.full}`, size 11px.

**`timeline-dot-active`**: the marker of the current date.
- Background `{colors.ink}`, rounded `{rounded.full}`, size 11px.

## Do's and Don'ts

### Do
- Set headings in Exposure at 600 with tight tracking, in `{colors.ink-soft}`.
- Keep copy in ABC Oracle at 350; use 400 only for inline emphasis.
- Put supporting text in `{colors.ink-muted}` and quieter labels in `{colors.ink-subtle}`.
- Mark selection with the `{colors.primary}` capsule inside a pale `{rounded.full}` track.
- Use `button-outline` with the Dia glyph for download and import, paired with `button-ghost`.
- Frame imagery in `{rounded.xl}` painted frames with the browser cropped at the edge.
- Open each section with at least `{spacing.section}` of white.

### Don't
- Don't introduce a brand hue: chrome is black, white and grey.
- Don't fill the main action; it is white with a 1px black ring.
- Don't bold copy or set sentences in the mono face.
- Don't box feature cells; only questions get rules.
- Don't add a header above the hero band.
- Don't round question rows or the download bar.
