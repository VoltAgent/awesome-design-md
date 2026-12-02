---
version: "DESIGN.md Pro"
name: Jenkins Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Jenkins. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Jenkins's design language — a plain, document-first open-source site on white, framed by a charcoal top bar and a saturated cerulean footer, where a Georgia serif wordmark and the butler mascot carry the personality and every action is a soft tinted pill of blue or slate instead of a solid fill."

colors:
  primary: "#006cf6"
  primary-tint: "#e5f0fe"
  secondary-tint: "#eceff3"
  nav-active: "#0070eb"
  on-primary: "#ffffff"
  feature-blue: "#168bb9"
  footer-blue: "#1077ad"
  canvas: "#ffffff"
  surface-subtle: "#f9f9fa"
  surface-soft: "#f9fafb"
  sponsor-surface: "#f2f3f3"
  thanks-surface: "#f4f1ee"
  nav-surface: "#212529"
  search-surface: "#ebedf0"
  hairline: "#e5e6e8"
  code-border: "#edeeef"
  ink: "#000c1a"
  ink-muted: "#476485"
  nav-text: "#9a9c9e"
  search-text: "#969faf"
  code-red: "#fd003c"
  callout-ink: "#333d48"

typography:
  display:
    fontFamily: Georgia
    fontSize: 64px
    fontWeight: 700
    lineHeight: 73px
    letterSpacing: 0
  blog-title:
    fontFamily: Georgia
    fontSize: 28.8px
    fontWeight: 800
    lineHeight: 34.56px
    letterSpacing: 0
  heading-1:
    fontFamily: system-ui
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38.4px
    letterSpacing: 0
  heading-2:
    fontFamily: system-ui
    fontSize: 28px
    fontWeight: 700
    lineHeight: 33.6px
    letterSpacing: 0
  heading-3:
    fontFamily: system-ui
    fontSize: 24px
    fontWeight: 600
    lineHeight: 28.8px
    letterSpacing: 0
  card-title:
    fontFamily: system-ui
    fontSize: 20.8px
    fontWeight: 650
    lineHeight: 31.2px
    letterSpacing: 0
  heading-4:
    fontFamily: system-ui
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0
  sidebar-title:
    fontFamily: system-ui
    fontSize: 20px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  feature-title:
    fontFamily: system-ui
    fontSize: 17.6px
    fontWeight: 500
    lineHeight: 22.88px
    letterSpacing: 0
  lead:
    fontFamily: system-ui
    fontSize: 17.6px
    fontWeight: 450
    lineHeight: 29.22px
    letterSpacing: 0
  body:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26.56px
    letterSpacing: 0
  teaser:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 450
    lineHeight: 26.56px
    letterSpacing: 0
  footer-heading:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 800
    lineHeight: 19.2px
    letterSpacing: 0.8px
  listing-title:
    fontFamily: Noto Serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26.56px
    letterSpacing: 0
  button:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 450
    lineHeight: 23.24px
    letterSpacing: 0
  nav-link:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  code:
    fontFamily: SFMono-Regular
    fontSize: 14px
    fontWeight: 400
    lineHeight: 23.24px
    letterSpacing: 0
  footer-link:
    fontFamily: system-ui
    fontSize: 13.6px
    fontWeight: 400
    lineHeight: 22.58px
    letterSpacing: 0
  feature-body:
    fontFamily: system-ui
    fontSize: 12.8px
    fontWeight: 400
    lineHeight: 19.2px
    letterSpacing: 0
  caption:
    fontFamily: system-ui
    fontSize: 11.2px
    fontWeight: 450
    lineHeight: 18.59px
    letterSpacing: 0

rounded:
  none: 0px
  sm: 4px
  xs: 5px
  toc: 10px
  md: 10.56px
  lg: 16px
  pill: 40px
  full: 9999px

spacing:
  xxs: 5.28px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  xxl: 64px
  section: 64px

components:
  button-primary:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 18px
    height: 39px
  button-secondary:
    backgroundColor: "{colors.secondary-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 18px
    height: 39px
  button-on-photo:
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 18px
    height: 39px
  button-tertiary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 18px
    height: 36px
  button-copy:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 8px
    size: 30px
  search-pill:
    backgroundColor: "{colors.search-surface}"
    textColor: "{colors.search-text}"
    rounded: "{rounded.pill}"
    padding: 0 8px
    height: 36px
  top-bar:
    backgroundColor: "{colors.nav-surface}"
    textColor: "{colors.nav-text}"
    typography: "{typography.nav-link}"
    padding: 8px 16px
    height: 59px
  nav-item-active:
    backgroundColor: "{colors.nav-active}"
    textColor: "{colors.on-primary}"
    typography: "{typography.nav-link}"
    rounded: "{rounded.none}"
    padding: 7px 8px
    height: 35px
  nav-toggler:
    backgroundColor: "{colors.nav-surface}"
    textColor: "{colors.nav-text}"
    rounded: "{rounded.sm}"
    padding: 1px 6px
    height: 43px
  pagination-current:
    backgroundColor: "{colors.secondary-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 0 13.6px
    size: 45px
  pagination-item:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    size: 45px
  doc-sidebar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  doc-pager:
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  footer:
    backgroundColor: "{colors.footer-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.footer-link}"
    padding: 32px
  hero-band:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  carousel-band:
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-2}"
    height: 432px
  feature-item:
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.xs}"
    padding: 10.72px 12px 0 64px
  feature-icon:
    backgroundColor: "{colors.feature-blue}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: 8px
    size: 52px
  post-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.none}"
  post-card-preview:
    rounded: "{rounded.md}"
    height: 218px
  author-chip:
    textColor: "{colors.primary}"
    typography: "{typography.teaser}"
    rounded: "{rounded.full}"
    size: 22px
  download-row-lead:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.teaser}"
    rounded: "{rounded.md}"
    padding: 12px 18px
    height: 88px
  download-row:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.teaser}"
    rounded: "{rounded.sm}"
    padding: 12px 18px
    height: 51px
  cloud-vendor-card:
    backgroundColor: "{colors.sponsor-surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 20px 22.4px
  sponsor-band:
    backgroundColor: "{colors.sponsor-surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  thanks-card:
    backgroundColor: "{colors.thanks-surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 24px
  doc-toc:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    rounded: "{rounded.toc}"
    padding: 10px 15px
  code-listing:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: 9.6px 16px
  callout-number:
    backgroundColor: "{colors.callout-ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 18px
  inline-code:
    textColor: "{colors.code-red}"
    typography: "{typography.code}"
---

## Overview

Jenkins presents itself the way an open-source project documents itself: a white page of plain system type, held between a charcoal `{colors.nav-surface}` top bar and a saturated cerulean `{colors.footer-blue}` footer. Personality comes from the Georgia serif "Jenkins" wordmark and the butler mascot in its red disc; everything else is restrained and functional.

The home page runs light grey hero, photographic orange-red carousel band, a white six-item feature grid, a full-width video embed, a three-column grid of recent posts, a pale grey sponsor band, a beige contributor card, then the blue footer. Inner pages go straight to content on white, so the dark bar and blue footer are the only constant color blocks.

Actions are never solid. Buttons are soft tinted pills: a 10% blue wash with a blue label for the main action, a 10% slate wash with ink text for the rest. The only saturated control is the active item in the top bar, a square `{colors.nav-active}` block marking the current section. Density is high on documentation pages, with a three-column layout of link sidebar, prose and a grey table of contents, and relaxed on the home page.

**Key Characteristics:**
- Georgia serif reserved for the wordmark, the hero display and the blog title; every other line is system-ui.
- Charcoal bar on top, cerulean footer below, white in between on every page.
- Tinted pill buttons at `{rounded.md}` instead of solid fills; blue for primary, slate for secondary.
- Fractional weights (450, 650) give body and card titles a slightly heavier system-ui voice.
- Muted slate `{colors.ink-muted}` for leads, teasers and metadata, near-black `{colors.ink}` for headings.
- Product content (mascot art, vendor logos, post thumbnails) carries the color; chrome stays neutral.

## Colors

### Brand & Accent
- **Link Blue** (`{colors.primary}` — #006cf6): every text link, author names, sidebar and TOC links, and the label of `button-primary`.
- **Blue Tint** (`{colors.primary-tint}` — #e5f0fe): fill of "Download" and "Changelog" buttons.
- **Slate Tint** (`{colors.secondary-tint}` — #eceff3): fill of "Documentation", "Upgrade Guide", "Past Releases" and the current page number.
- **Active Section Blue** (`{colors.nav-active}` — #0070eb): fill behind the current top-bar item ("Download" on the download page, "Blog" on the blog).
- **Feature Blue** (`{colors.feature-blue}` — #168bb9): the 52px icon discs of the home feature grid.
- **Footer Cerulean** (`{colors.footer-blue}` — #1077ad): the full-width footer band.
- **On Primary** (`{colors.on-primary}` — #ffffff): text on the footer, the active nav item, feature icons and the carousel.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page background of every page.
- **Subtle Grey** (`{colors.surface-subtle}` — #f9f9fa): home hero band and the documentation table of contents.
- **Row Grey** (`{colors.surface-soft}` — #f9fafb): rows of the download package lists.
- **Sponsor Grey** (`{colors.sponsor-surface}` — #f2f3f3): sponsor band and the neutral cloud vendor cards.
- **Thanks Beige** (`{colors.thanks-surface}` — #f4f1ee): the contributor "Thank you" card.
- **Charcoal Bar** (`{colors.nav-surface}` — #212529): the top bar on every page.
- **Search Grey** (`{colors.search-surface}` — #ebedf0): the search pill in the top bar.
- **Hairline** (`{colors.hairline}` — #e5e6e8): vertical rule between the documentation sidebar and the article.
- **Listing Border** (`{colors.code-border}` — #edeeef): 2px outline around code listings.

### Text
- **Ink** (`{colors.ink}` — #000c1a): headings, body copy and secondary button labels.
- **Ink Muted** (`{colors.ink-muted}` — #476485): lead paragraphs, post teasers, "Third party" tags and checksums.
- **Bar Text** (`{colors.nav-text}` — #9a9c9e): top-bar links and the menu toggler glyph.
- **Search Placeholder** (`{colors.search-text}` — #969faf): "Search" label and key hints in the search pill.
- **Code Red** (`{colors.code-red}` — #fd003c): inline code such as `Jenkinsfile`.
- **Callout Ink** (`{colors.callout-ink}` — #333d48): numbered discs in code listings.

## Typography

### Font Family
System-ui carries the interface (San Francisco on macOS, Segoe UI on Windows). Georgia is the display serif for the wordmark, the hero "Jenkins" and "The Jenkins Blog". Code uses SFMono-Regular; listing captions use Noto Serif.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 64px | 700 | 73px | 0 | Hero "Jenkins" (Georgia) |
| `{typography.blog-title}` | 28.8px | 800 | 34.56px | 0 | "The Jenkins Blog" (Georgia) |
| `{typography.heading-1}` | 32px | 700 | 38.4px | 0 | Page titles ("Download and deploy", "Pipeline") |
| `{typography.heading-2}` | 28px | 700 | 33.6px | 0 | Doc sections, carousel headline |
| `{typography.heading-3}` | 24px | 600 | 28.8px | 0 | "Recent posts", doc subsections |
| `{typography.card-title}` | 20.8px | 650 | 31.2px | 0 | Post card titles |
| `{typography.heading-4}` | 20px | 700 | 24px | 0 | "Stable (LTS)", "Weekly releases" |
| `{typography.sidebar-title}` | 20px | 500 | 24px | 0 | "User Handbook", "Tutorials" |
| `{typography.feature-title}` | 17.6px | 500 | 22.88px | 0 | Feature grid titles |
| `{typography.lead}` | 17.6px | 450 | 29.22px | 0 | Download page intros |
| `{typography.body}` | 16px | 400 | 26.56px | 0 | Body copy, doc prose |
| `{typography.teaser}` | 16px | 450 | 26.56px | 0 | Post teasers, download rows |
| `{typography.footer-heading}` | 16px | 800 | 19.2px | 0.8px | Footer column heads |
| `{typography.listing-title}` | 16px | 400 | 26.56px | 0 | Code listing captions (Noto Serif) |
| `{typography.button}` | 14px | 450 | 23.24px | 0 | Button labels |
| `{typography.nav-link}` | 14px | 400 | 21px | 0 | Top-bar links |
| `{typography.code}` | 14px | 400 | 23.24px | 0 | Code listings and inline code |
| `{typography.footer-link}` | 13.6px | 400 | 22.58px | 0 | Footer links |
| `{typography.feature-body}` | 12.8px | 400 | 19.2px | 0 | Feature grid descriptions |
| `{typography.caption}` | 11.2px | 450 | 18.59px | 0 | SHA-256 checksums |

### Principles
The serif is a signature, not a system: it appears three times and always as a name. System-ui does the work with a generous 1.66 line height on body and lead copy, which keeps long documentation pages readable. Fractional weights (450 for body-level text and buttons, 650 for card titles) sit between regular and semibold. Hierarchy comes from size and weight only: nothing is uppercase, and letter spacing stays at zero except on the footer column heads.

### Note on Font Substitutes
Georgia, system-ui and SFMono-Regular are system fonts. Where SFMono is missing, Menlo or Consolas match its metrics; Noto Serif is available from Google Fonts.

## Layout

### Spacing System
An 8px base with Bootstrap fractions: `{spacing.xxs}` 5.28px, `{spacing.xs}` 8px, `{spacing.sm}` 16px, `{spacing.md}` 24px, `{spacing.lg}` 32px, `{spacing.xl}` 48px, `{spacing.xxl}` 64px. Feature items pad 10.72px on top; the footer pads 32px.

### Grid & Container
Bootstrap container and 12-column grid. The home feature grid and the post grid run three columns; the download page splits LTS and weekly into two 564px columns; documentation uses a 314px link sidebar, a 965px article and a 320px TOC floated inside the article.

### Whitespace Philosophy
Bands are separated by color changes rather than large gaps; inside them the rhythm is tight, with 16px between card elements and about 48px between post rows.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| xxl | 1400px | Top-bar links shown inline from here up |
| xl | 1200px | Container steps down |
| lg | 992px | Docs sidebar and three-column grids hold |
| md | 768px | Grids drop to two columns or one |
| sm | 576px | Single column, full-width buttons rows wrap |

#### Touch Targets
Buttons are 39px tall, pagination squares 45px, the menu toggler 34 by 43px and the search pill 36px.

#### Collapsing Strategy
Below 1400px the top-bar links fold into the `nav-toggler` menu, leaving the wordmark, search pill and toggler. Card grids reduce columns at the Bootstrap breakpoints.

#### Image Behavior
Post previews crop to a fixed 218px frame with `{rounded.md}` corners; the mascot and vendor logos keep their aspect ratio.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no shadow | Buttons, bands, cards, rows |
| 1 | `0 2px 4px -3px` black at 25% | Top-bar dropdown triggers |
| 2 | 2px white ring | Overlapping author avatars |
| 3 | `0 30px 70px -50px` navy at 30% | Post card preview images |

### Decorative Depth
The hero band ends in a white diagonal wedge cutting up from the bottom right, and the carousel sits on a photographic orange-to-red mesh. Depth otherwise comes only from the long, faint shadow under post previews.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Active nav item, bands, post card body |
| `{rounded.sm}` | 4px | Download rows, menu toggler |
| `{rounded.xs}` | 5px | Feature items |
| `{rounded.toc}` | 10px | Documentation table of contents |
| `{rounded.md}` | 10.56px | Buttons, post previews, vendor and thanks cards |
| `{rounded.lg}` | 16px | Code listings |
| `{rounded.pill}` | 40px | Search pill |
| `{rounded.full}` | 9999px | Avatars, feature icons, callout numbers |

### Photography Geometry
Post thumbnails are wide crops in rounded frames; avatars are circles (22px in bylines, 95px in the thanks card).

## Components

### Buttons

**`button-primary`** — "Download" in the home hero and "Changelog" under each release line on the download page; always the first button of a row.
- `{colors.primary-tint}` fill, `{colors.primary}` label in `{typography.button}`, `{rounded.md}`, padding 8px 18px, 39px tall. No border or shadow; over the grey hero the 10% blue wash reads slightly darker.

**`button-secondary`** — "Documentation" beside Download, "Upgrade Guide" and "Past Releases" on the download page, placed 12px to the right of the primary.
- `{colors.secondary-tint}` fill, `{colors.ink}` label in `{typography.button}`, `{rounded.md}`, padding 8px 18px, 39px tall.

**`button-on-photo`** — "Read here" and "Read more about the awards and winners in our blog." on carousel slides, under the slide copy.
- A 10% white wash over the band photo, `{colors.on-primary}` label in `{typography.button}`, `{rounded.md}`, padding 8px 18px, 39px tall; long labels wrap inside a wider block.

**`button-tertiary`** — the tag, RSS and X icon buttons at the right of "The Jenkins Blog" heading.
- `{colors.canvas}` fill (no visible tint), `{colors.ink}` icon in `{typography.button}`, `{rounded.md}`, padding 8px 18px, 36px tall. Three stand in a row, icons about 18px.

**`button-copy`** — the copy-checksum icon at the right end of the "Generic Java package (.war)" row.
- Sits on the `{colors.surface-soft}` row, `{colors.ink}` copy glyph, `{rounded.md}`, padding 8px, 30px square, no border.

### Cards & Containers

**`post-card`** — each item of "Recent posts" on the home page and of the blog index, three per row.
- `{colors.canvas}` ground, `{colors.ink}` title in `{typography.card-title}`, `{rounded.none}`. Top to bottom: `post-card-preview`, title, three-line teaser in `{typography.teaser}` `{colors.ink-muted}` fading out, then `author-chip` and the date.

**`post-card-preview`** — the thumbnail frame at the top of every post card.
- Image cropped to 218px tall (200px on the blog index) at `{rounded.md}`, carrying the level 3 shadow, `0 30px 70px -50px` navy at 30%.

**`author-chip`** — "Stefan Spieker", "Mark Waite" bylines under each teaser.
- A 22px circular avatar at `{rounded.full}` followed by the name in `{colors.primary}` `{typography.teaser}` at weight 500, then the date in muted ink. Group posts stack avatars with a 2px white ring.

**`download-row-lead`** — the "Generic Java package (.war)" row heading each package list, with its SHA-256 line beneath.
- `{colors.surface-soft}` fill, `{colors.ink}` label in `{typography.teaser}`, `{rounded.md}` top corners and 4px bottom, padding 12px 18px, 88px tall; checksum in `{typography.caption}` `{colors.ink-muted}`, `button-copy` at right.

**`download-row`** — "Docker", "Ubuntu/Debian", "Windows" and the other package rows, stacked with 2px gaps.
- `{colors.surface-soft}` fill, `{colors.ink}` label in `{typography.teaser}`, `{rounded.sm}`, padding 12px 18px, 51px tall. A 16px OS logo leads; "Third party" sits right-aligned in `{colors.ink-muted}`.

**`cloud-vendor-card`** — the "Deploying Jenkins in public cloud" tiles (AWS, Azure, Google Cloud, Civo, Cloudzy, Pethost, Hostim), three per row.
- Neutral tiles use `{colors.sponsor-surface}` fill, `{colors.ink}` text in `{typography.body}`, `{rounded.md}`, padding 20px 22.4px, a faint 2px outline. Vendor tiles swap in a 5% wash of that vendor's own color.

**`thanks-card`** — the "Thank you cblomqvist for making 1 pull request" card above the footer on every page.
- `{colors.thanks-surface}` fill, `{colors.ink}` text in `{typography.body}`, `{rounded.md}`, padding 24px, 380px wide; a 95px round avatar left, user and repository names as `{colors.primary}` links.

**`doc-toc`** — "Chapter Sub-Sections" and "Table of Contents" boxes floated right inside documentation articles.
- `{colors.surface-subtle}` fill, `{colors.primary}` links in 14.4px under a `{typography.body}` heading, `{rounded.toc}`, padding 10px 15px, 320px wide; nested entries indent 12px.

**`code-listing`** — "Jenkinsfile (Declarative Pipeline)" and other code blocks in the docs.
- `{colors.canvas}` fill, `{colors.ink}` code in `{typography.code}`, `{rounded.lg}`, padding 9.6px 16px, 2px `{colors.code-border}` outline. Caption in `{typography.listing-title}` italic; strings in red.

**`callout-number`** — the numbered markers inside code listings and the explanation list below.
- 18px disc in `{colors.callout-ink}` with a `{colors.on-primary}` bold 10.5px numeral, `{rounded.full}`.

**`inline-code`** — `Jenkinsfile`, `Pipeline`, `node` inside documentation prose.
- `{colors.code-red}` text in `{typography.code}`, no fill, no padding and no radius; the red monospace word sits flush in the sentence.

### Inputs & Forms

**`search-pill`** — "Search" with ⌘ K key hints at the right end of the top bar.
- `{colors.search-surface}` fill, `{colors.search-text}` label and magnifier, `{rounded.pill}`, padding 0 8px, 36px tall, 155px wide; two small key caps with an inset shadow sit inside the right end.

### Navigation

**`top-bar`** — the charcoal bar across every page with the Georgia "Jenkins" wordmark and CD Foundation logo at left.
- `{colors.nav-surface}` fill, `{colors.nav-text}` links ("Blog", "Success Stories", "Documentation", "Plugins", "Download") in `{typography.nav-link}`, padding 8px 16px, 59px tall; dropdown items carry a caret, `search-pill` ends the row.

**`nav-item-active`** — the current section in the top bar, such as "Download" on the download page.
- `{colors.nav-active}` fill, `{colors.on-primary}` label in `{typography.nav-link}`, square corners (`{rounded.none}`), padding 7px 8px, 35px tall.

**`nav-toggler`** — the menu button replacing top-bar links below 1400px.
- `{colors.nav-surface}` fill, `{colors.nav-text}` three-line glyph, `{rounded.sm}`, padding 1px 6px, 43px tall, 34px wide, with a 1px white-at-10% outline.

**`pagination-current`** — the "1" square under the blog grid.
- `{colors.secondary-tint}` fill, `{colors.ink}` numeral in `{typography.body}`, `{rounded.md}`, padding 0 13.6px, 45px square.

**`pagination-item`** — "2", "3", "117" and the ellipsis beside the current page, with an arrow at the far right.
- `{colors.canvas}` fill, `{colors.ink}` numeral in `{typography.body}`, `{rounded.md}`, 45px square, no border; the row is centered under the grid.

**`doc-sidebar`** — the left column of documentation pages: "> User Documentation Home", "User Handbook", "Tutorials".
- `{colors.canvas}` fill, `{colors.primary}` links in `{typography.body}`, nested chapters at 14px, group headings in `{typography.sidebar-title}` ink; a 1px `{colors.hairline}` rule separates it from the article.

**`doc-pager`** — "⇐ Using Jenkins", "Index", "Getting started with Pipeline ⇒" across the top of a documentation chapter.
- `{colors.primary}` links in `{typography.body}`, three equal columns left, center and right aligned, with no fill, border or underline.

**`footer`** — the cerulean band closing every page.
- `{colors.footer-blue}` fill, `{colors.on-primary}` text in `{typography.footer-link}`, padding 32px. "Improve this page" links and a CC license at left; Resources, Project, Community, Other columns topped by 2px white rules and `{typography.footer-heading}`.

### Signature Components

**`hero-band`** — the home opener: mascot in a red disc at left, "Jenkins" and "Build great things at any scale" at right.
- `{colors.surface-subtle}` fill, `{colors.ink}` headline in `{typography.display}` Georgia, bold 16px tagline, `{typography.body}` description, then `button-primary` and `button-secondary`. A white wedge cuts the lower right corner.

**`carousel-band`** — the rotating announcement band under the hero ("Redesigned Jenkins header and UI", "Jenkins 2026 Community Awards").
- Orange-red mesh photo, `{colors.on-primary}` headline in `{typography.heading-2}`, 432px tall. Copy and `button-on-photo` left, slide image right, white chevrons and five 30px bar indicators.

**`feature-item`** — the six home features ("Continuous Integration and Continuous Delivery", "Plugins", "Distributed"), three per row.
- No fill, `{colors.ink}` title in `{typography.feature-title}`, `{rounded.xs}`, padding 10.72px 12px 0 64px; `feature-icon` in the left padding, description in `{typography.feature-body}`.

**`feature-icon`** — the round line-icon badge leading each feature item.
- `{colors.feature-blue}` disc, `{colors.on-primary}` Ionicons glyph at 28px, `{rounded.full}`, padding 8px, 52px square.

**`sponsor-band`** — "We thank the following organizations…" with CloudBees, OSL, CD Foundation, AWS, GitHub and JFrog logos.
- `{colors.sponsor-surface}` full-width fill, `{colors.ink}` centered intro in `{typography.body}` at weight 500, a logo row, then a wrapped row of `{colors.primary}` partner links.

## Do's and Don'ts

### Do
- Use tinted pills for actions: `button-primary` on `{colors.primary-tint}` with a blue label, `button-secondary` on `{colors.secondary-tint}` with ink.
- Keep `top-bar` charcoal and `footer` cerulean on every page; they are the brand frame.
- Reserve Georgia for names: the wordmark, `{typography.display}` in `hero-band`, and `{typography.blog-title}`.
- Set body and lead copy at a 1.66 line height and weight 400–450 in system-ui.
- Mark the current section only with `nav-item-active` in `{colors.nav-active}` and square corners.
- Put muted copy (teasers, leads, "Third party") in `{colors.ink-muted}`, headings in `{colors.ink}`.
- Give code blocks the `code-listing` frame at `{rounded.lg}` with numbered `callout-number` markers.
- Let content carry color: vendor tints on `cloud-vendor-card`, mascot art in the hero.

### Don't
- Don't fill buttons with solid `{colors.primary}`; the system never does.
- Don't use `{colors.feature-blue}` outside `feature-icon` or `{colors.footer-blue}` outside the footer.
- Don't round the `nav-item-active` block or tint the top-bar links blue.
- Don't set headings in Georgia beyond the three named uses.
- Don't add shadows to buttons or cards; only `post-card-preview` floats.
- Don't put inline code on a grey chip; `inline-code` is red text with no fill.
- Don't add borders to `download-row` items; the 2px gap between grey rows does the separating.
- Don't promote vendor or thumbnail colors into the palette.
