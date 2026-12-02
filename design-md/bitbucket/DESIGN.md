---
version: "DESIGN.md Pro"
name: Bitbucket Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Bitbucket. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Bitbucket's design language — Atlassian's code-hosting product told on a bright white canvas in one saturated blue, with soft-geometric Charlie Display headlines, pill-shaped CTAs, angled color bands that tilt the page rhythm, and hairline-bordered 20px cards that frame real product screenshots."

colors:
  primary: "#1868db"
  on-primary: "#ffffff"
  primary-deep: "#0052cc"
  icon-blue: "#1558bc"
  canvas: "#ffffff"
  surface-wash: "#e9f2fe"
  surface-soft: "#f8f8f8"
  surface-lime: "#d3f1a7"
  surface-chip: "#f0f1f2"
  surface-field: "#f4f5f7"
  surface-field-soft: "#fafbfc"
  ink: "#101214"
  ink-body: "#292a2e"
  ink-muted: "#505258"
  ink-slate: "#1c2b42"
  ink-midnight: "#091e42"
  ink-field: "#172b4d"
  hairline: "#b7b9be"
  hairline-soft: "#dddee1"
  hairline-field: "#dfe1e6"
  success: "#5b7f24"

typography:
  display:
    fontFamily: Charlie Display
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -1.28px
  display-heavy:
    fontFamily: Charlie Display
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: 0
  heading-xl:
    fontFamily: Charlie Display
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.4px
  heading-xl-bold:
    fontFamily: Charlie Display
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: 0
  heading-lg:
    fontFamily: Charlie Display
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.24
    letterSpacing: 0
  heading-lg-bold:
    fontFamily: Charlie Display
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0
  heading-md:
    fontFamily: Charlie Display
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0
  heading-sm:
    fontFamily: Charlie Display
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0.3px
  overline-display:
    fontFamily: Charlie Display
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 1px
  quote:
    fontFamily: Charlie Display
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.36
    letterSpacing: -0.24px
  footer-link:
    fontFamily: Charlie Display
    fontSize: 14px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.42px
  body-lg-bold:
    fontFamily: Charlie Text
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.56
    letterSpacing: -0.2px
  body:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: -0.16px
  body-sm:
    fontFamily: Charlie Text
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  label:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.3px
  caption-caps:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 500
    lineHeight: 19.2px
    letterSpacing: 1.28px
  eyebrow:
    fontFamily: Charlie Text
    fontSize: 14px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  footer-heading:
    fontFamily: Charlie Text
    fontSize: 13px
    fontWeight: 700
    lineHeight: 17px
    letterSpacing: 0
  link:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  button-lg:
    fontFamily: Charlie Text
    fontSize: 20px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  tag:
    fontFamily: Charlie Text
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 3px
  sm: 4px
  md: 8px
  lg: 20px
  xl: 24px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  xxl: 64px
  section: 80px

components:
  button-primary-nav:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 22px
    height: 40px
  button-primary-hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 10px 22px
    height: 48px
  button-primary-tier:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 22px
    height: 44px
  button-outline-ink:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 22px
    height: 44px
  button-outline-inverse:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px 22px
    height: 40px
  button-outline-inverse-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.full}"
    padding: 10px 22px
    height: 48px
  button-subscribe:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: 0px 16px
    height: 40px
  button-magnifier:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: 8px
    size: 40px
  link-arrow:
    textColor: "{colors.primary}"
    typography: "{typography.link}"
    height: 20px
  link-arrow-inverse:
    textColor: "{colors.on-primary}"
    typography: "{typography.link}"
    height: 20px
  resource-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.lg}"
    width: 268px
  featured-integration-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.lg}"
    width: 264px
  pipe-promo-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.lg}"
    width: 560px
  pipe-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.md}"
    padding: 24px
    width: 280px
  tag-chip:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.tag}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    height: 24px
  pricing-tier:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.none}"
    width: 376px
  pricing-tier-recommended:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.lg}"
    width: 376px
  badge-recommended:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tag}"
    rounded: "{rounded.lg}"
    height: 20px
  feature-column:
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    width: 368px
  testimonial-row:
    textColor: "{colors.ink-body}"
    typography: "{typography.quote}"
  compare-table-category-row:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: 49px
  compare-table-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    height: 60px
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
  input-email:
    backgroundColor: "{colors.surface-field-soft}"
    textColor: "{colors.ink-midnight}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 1px 2px 1px 8px
    height: 42px
  input-search:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-slate}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 10px 40px 10px 16px
    height: 39px
  input-team-size:
    backgroundColor: "{colors.surface-field}"
    textColor: "{colors.ink-field}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 6px
    height: 40px
    width: 75px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body}"
    height: 68px
  nav-atlassian-tile:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    size: 68px
  nav-link:
    textColor: "{colors.ink-body}"
    typography: "{typography.link}"
    rounded: "{rounded.xs}"
    padding: 6px 16px 0px
  nav-signin:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    padding: 8px 0px
    height: 32px
  category-item:
    textColor: "{colors.ink-slate}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 33px
  category-item-active:
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 33px
  footer-columns:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.footer-link}"
    rounded: "{rounded.xl}"
    padding: 24px
  footer-legal-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    padding: 16px 0px
  band-blue-angled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
  band-wash:
    backgroundColor: "{colors.surface-wash}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    padding: 64px 0px
  band-soft:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-xl}"
    padding: 80px 0px 64px
  band-lime:
    backgroundColor: "{colors.surface-lime}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
  band-cta-blue:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg}"
    height: 384px
  band-dark-angled:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-lg-bold}"
  screenshot-slab-frame:
    rounded: "{rounded.none}"
---

## Overview

Bitbucket's public site is Atlassian product marketing with a developer's restraint. Pages open on pure white under a 68px header, with a left-aligned 64px Charlie Display headline and a real Bitbucket screen (pull requests, pipelines, merge checks) tilted over a flat slab of green, orange, purple or blue. Copy is short, body text sits in near-black `{colors.ink-body}`, and most secondary actions are blue arrow links rather than buttons.

One saturated blue, `{colors.primary}`, does nearly all the brand work: the Atlassian corner tile, the pill CTAs, the arrow links and two full-bleed bands whose top or bottom edge is cut on a diagonal. Bands lean; cards stay calm, either white panels with a 1px `{colors.hairline}` border and 20px corners or 8px directory cards with a faint shadow. The pricing page becomes a long comparison table and the integrations page a 109-card directory.

Marketing pages set Charlie Display at weight 500 for a friendly, rounded tone; pricing and integrations switch to 700–800 for emphatic heroes. The home page runs white hero, three feature columns, angled blue video band, `{colors.surface-wash}` band, testimonials, a second wash band, screenshot rows, grey `{colors.surface-soft}` integrations band, lime band, resource cards and a closing blue CTA band.

**Key Characteristics:**
- A single brand blue `{colors.primary}` for CTAs, links, bands and the Atlassian corner tile.
- Fully rounded pill buttons (`{rounded.full}`) in filled blue, ink outline or white outline.
- Angled band edges: blue, lime and near-black bands start or end on a diagonal.
- Charlie Display headlines in two weights: 500 on marketing pages, 700–800 on pricing and directories.
- White cards with a 1px `{colors.hairline}` border and `{rounded.lg}` corners, no shadow.
- Product screenshots tilted over flat colored slabs, never in device chrome.
- Arrow text links ("Learn more →") as the default secondary action.

## Colors

### Brand & Accent
- **Bitbucket Blue** (`{colors.primary}` — #1868db): pill CTA fills, arrow links, blue bands and the Atlassian tile.
- **On Primary** (`{colors.on-primary}` — #ffffff): labels on blue pills and text on blue and near-black bands.
- **Deep Link Blue** (`{colors.primary-deep}` — #0052cc): the footer "Subscribe" button label and border.
- **Icon Blue** (`{colors.icon-blue}` — #1558bc): the round plus icons at the end of each pricing FAQ row.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page background, header, cards and table rows.
- **Blue Wash** (`{colors.surface-wash}` — #e9f2fe): the pale blue home bands.
- **Soft Grey** (`{colors.surface-soft}` — #f8f8f8): integrations band, footer panel, table category rows, search button.
- **Lime Wash** (`{colors.surface-lime}` — #d3f1a7): the angled Software Collection band.
- **Chip Grey** (`{colors.surface-chip}` — #f0f1f2): tag chips on integration directory cards.
- **Field Grey** (`{colors.surface-field}` — #f4f5f7): the "Team Size" number field on pricing.
- **Field Soft** (`{colors.surface-field-soft}` — #fafbfc): the footer email field.

### Text
- **Ink** (`{colors.ink}` — #101214): headlines, prices, the near-black band and the "Recommended" tab.
- **Ink Body** (`{colors.ink-body}` — #292a2e): paragraphs, header links and table cells.
- **Ink Muted** (`{colors.ink-muted}` — #505258): copyright line and tag-chip text.
- **Ink Slate** (`{colors.ink-slate}` — #1c2b42): integration category list and search text.
- **Ink Midnight** (`{colors.ink-midnight}` — #091e42): footer sign-up line and email field text.
- **Ink Field** (`{colors.ink-field}` — #172b4d): the number inside the "Team Size" field.

### Semantic
- **Hairline** (`{colors.hairline}` — #b7b9be): card borders, tier dividers and table column rules.
- **Hairline Soft** (`{colors.hairline-soft}` — #dddee1): FAQ row separators and the search field border.
- **Hairline Field** (`{colors.hairline-field}` — #dfe1e6): 2px border of the footer email field.
- **Success Green** (`{colors.success}` — #5b7f24): filled check icons in the compare-features table.

## Typography

### Font Family
Two Atlassian families: **Charlie Display** for headlines, prices, quotes and footer links, and **Charlie Text** for body, buttons, labels and tables. Both are geometric-humanist sans serifs with round counters and open apertures.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `display` | 64px | 500 | 1.04 | -1.28px | Home hero headline |
| `display-heavy` | 48px | 800 | 56px | 0 | "Plans & pricing", integrations hero |
| `heading-xl` | 40px | 500 | 48px | -0.4px | Home section titles |
| `heading-xl-bold` | 40px | 700 | 48px | 0 | "Compare features", prices |
| `heading-lg` | 32px | 500 | 1.24 | 0 | Feature columns, band titles, resource cards |
| `heading-lg-bold` | 32px | 700 | 38px | 0 | "Featured integrations", band titles on pricing |
| `heading-md` | 24px | 700 | 30px | 0 | Plan names, card titles |
| `heading-sm` | 20px | 700 | 26px | 0.3px | FAQ questions |
| `overline-display` | 20px | 700 | 28px | 1px | "Discover", "109 results" (uppercase) |
| `quote` | 24px | 400 | 1.36 | -0.24px | Testimonial quotes |
| `footer-link` | 14px | 400 | 14px | 0.42px | Footer column links |
| `body-lg-bold` | 20px | 700 | 1.56 | -0.2px | Testimonial names |
| `body` | 16px | 400 | 1.56 | -0.16px | Paragraphs |
| `body-sm` | 14px | 400 | 20px | 0 | Plan blurbs, table cells, legal links |
| `label` | 16px | 600 | 20px | 0.3px | "Team Size:", table category rows |
| `caption-caps` | 16px | 500 | 19.2px | 1.28px | Testimonial job titles (uppercase) |
| `eyebrow` | 14px | 400 | 18px | 0 | "Alerting", "Deployment" (uppercase) |
| `footer-heading` | 13px | 700 | 17px | 0 | "Bitbucket", "Resources" (uppercase) |
| `link` | 16px | 400 | 20px | 0 | Arrow links, header links |
| `button` | 16px | 500 | 20px | 0 | Standard pills |
| `button-lg` | 20px | 500 | 24px | 0 | Hero and closing-band pills |
| `tag` | 12px | 400 | 16px | 0 | Tag chips, "Recommended" tab |

### Principles
Weight changes the tone more than size does. Marketing headlines stay at 500 with negative tracking so 64px type reads warm rather than loud; pricing and directory headlines jump to 700–800 and drop the tracking. Uppercase appears only in small supporting roles (job titles, eyebrows, footer headings, "Recommended") with positive tracking. Body copy is a single 16px size with a slightly tight -0.16px tracking.

### Note on Font Substitutes
Charlie Display and Charlie Text are proprietary. Inter is a close free stand-in for both; keep display weights at 500 so headlines stay soft.

## Layout

### Spacing System
An 8px base: `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 16px, `{spacing.md}` 24px for card padding, `{spacing.lg}` 32px, `{spacing.xl}` 48px and `{spacing.xxl}` 64px for band padding, `{spacing.section}` 80px for the tallest bands.

### Grid & Container
A 1152–1200px container centred in a 1440px viewport. The hero is a two-column split, features run three columns of 368px, resource and featured-integration cards four across, pricing three 376px tiers, and the integrations directory a 240px sidebar beside a three-column grid of 280px cards.

### Whitespace Philosophy
Bands carry 48–80px vertical padding while content stays compact; screenshot rows alternate sides with wide gutters.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Wide | ≥1440px | Full 1440 layout |
| Desktop | 1280px | Container narrows |
| Laptop | 1024px | Four-up cards drop to two |
| Tablet | 768px | Hero and screenshot rows stack |
| Small | 600px | Single-column cards |
| Phone | 425px | Header collapses, pills full width |

#### Touch Targets
Pills are 40–48px tall, the search button is 40px round and category items are 33px tall.

#### Collapsing Strategy
Two-column rows stack; four-up rows wrap; the compare table scrolls inside its container.

#### Image Behavior
Product screenshots scale inside their tilted slabs; the integrations logo cluster ships as a single rounded 20px image.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, 1px `{colors.hairline}` border | Resource, featured-integration and pricing cards |
| 1 | rgba(9,30,66,0.08) 0 0 1px + 0 4px 8px | The sticky header |
| 2 | rgba(30,31,33,0.25) 0 1px 1px + rgba(30,31,33,0.31) 0 0 1px | Integration directory cards |

### Decorative Depth
Depth comes from layering: screenshots sit on tilted color slabs, and bands meet on diagonal edges instead of shadows.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Bands, Atlassian tile, inner pricing tier |
| `xs` | 3px | Header link hit areas |
| `sm` | 4px | Inputs, tag chips, "Subscribe", category items |
| `md` | 8px | Integration directory cards |
| `lg` | 20px | Resource cards, pricing group, featured cards |
| `xl` | 24px | Footer panel bottom corners |
| `full` | 9999px | All pill buttons, search button |

### Photography Geometry
There is no photography beyond small portraits. Imagery is product UI in landscape frames, customer logos on hand-cut wavy flags, and flat spot illustrations (clouds, containers, grids).

## Components

### Buttons

**`button-primary-nav`** — "Get it Free" at the right end of the header.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 8px 22px, 40px tall, 2px border in the fill color.

**`button-primary-hero`** — "Try it now" under the home hero paragraph, beside "Watch demo ↗".
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.full}`, padding 10px 22px, 48px tall; the largest pill on the site.

**`button-primary-tier`** — "Get it now" in the recommended Free pricing tier.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 8px 22px, 44px tall, centred under "$0"; the other tiers use `button-outline-ink`.

**`button-outline-ink`** — "Start free trial" in the Standard and Premium tiers.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.button}`, 2px `{colors.ink}` border, `{rounded.full}`, padding 8px 22px, 44px tall, matching `button-primary-tier` so all three tiers align.

**`button-outline-inverse`** — "Contact Us" on the blue Data Center Products band.
- Transparent over `{colors.primary}`, `{colors.on-primary}` label in `{typography.button}`, 2px white border, `{rounded.full}`, padding 8px 22px, 40px tall, followed by a white "Learn more →" link.

**`button-outline-inverse-lg`** — "Try it now →" in the closing "Take Bitbucket Cloud for a spin" band.
- Transparent over `{colors.primary}`, `{colors.on-primary}` label in `{typography.button-lg}`, 2px white border, `{rounded.full}`, padding 10px 22px, 48px tall, centred.

**`button-subscribe`** — "Subscribe" beside the footer email field.
- Sits on `{colors.surface-soft}` with no fill of its own, `{colors.primary-deep}` label in `{typography.button}`, 1px `{colors.primary-deep}` border, `{rounded.sm}`, padding 0px 16px, 40px tall. The only square-cornered button.

**`button-magnifier`** — the round search button left of "Sign in".
- `{colors.surface-soft}` fill, `{colors.ink}` magnifier glyph, `{rounded.full}`, padding 8px, 40px square, no border or label, separated from "Sign in" by a thin vertical divider.

**`link-arrow`** — "Watch demo ↗", "Get in touch →", "Learn more →".
- No fill, `{colors.primary}` text in `{typography.link}`, 20px tall, trailing arrow; the default secondary action on light surfaces.

**`link-arrow-inverse`** — "Cloud migration trial →" on the near-black band, "Learn more →" on blue.
- No fill, `{colors.on-primary}` text in `{typography.link}`, 20px tall with a trailing arrow; otherwise identical to `link-arrow`.

### Cards & Containers

**`resource-card`** — the four "Learn more" cards, e.g. "Migrate to Bitbucket cloud".
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{rounded.lg}`, 268px wide. Spot illustration, `{typography.heading-lg}` title in `{colors.ink}`, body, then a `link-arrow` at the bottom.

**`featured-integration-card`** — the "Featured integrations" row: Opsgenie, Slack, SonarCloud.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{rounded.lg}`, 264px wide, 342px tall. Logo, uppercase `{typography.eyebrow}` category, `{typography.heading-md}` name in `{colors.ink}`, one line, "See more →".

**`pipe-promo-card`** — "Get started with pipes" and "Write your own pipe", side by side.
- `{colors.canvas}` fill, 1px `{colors.hairline}` border, `{rounded.lg}`, 560px wide. Blue container illustration left; `{typography.heading-md}` title in `{colors.ink}`, paragraph and "Learn more →" right.

**`pipe-card`** — the 109 directory cards, e.g. "Slack Notify", "Snyk Scan".
- `{colors.canvas}` fill, `{rounded.md}`, padding 24px, 280px wide, level 2 shadow, no border. Centred logo, `{typography.heading-md}` name, clamped `{colors.ink-body}` description, a row of `tag-chip`.

**`tag-chip`** — "security", "api", "deployment" and the "…" overflow chip on directory cards.
- `{colors.surface-chip}` fill, `{colors.ink-muted}` text in `{typography.tag}`, `{rounded.sm}`, padding 4px 8px, 24px tall. Chips wrap with 8px gaps at the card bottom.

**`pricing-tier`** — the Standard ("$3.65") and Premium ("$8") columns.
- `{colors.canvas}` fill, square inner corners (`{rounded.none}`), 376px wide, 1px `{colors.hairline}` dividers. Centred `{typography.heading-md}` name in `{colors.ink}`, blurb, 40px price, "per user / month", `button-outline-ink`.

**`pricing-tier-recommended`** — the Free tier ("$0", "Free forever for up to 5 users").
- `{colors.canvas}` fill, 1px `{colors.ink}` border, `{rounded.lg}` on the left corners, 376px wide, `{typography.heading-md}` name in `{colors.ink}`. Topped by `badge-recommended`, holding `button-primary-tier`.

**`badge-recommended`** — the "Recommended" strip across the top of the Free tier.
- `{colors.ink}` fill, `{colors.on-primary}` uppercase text in `{typography.tag}`, 20px tall, full tier width, `{rounded.lg}` on the top-left corner only, following the card outline.

**`feature-column`** — "AI throughout the SDLC", "Extensible and all-in-one", "Platform-wide standards" under the hero.
- No fill or border, 368px wide, three across. A small colored glyph, a `{typography.heading-lg}` title in `{colors.ink}`, a `{typography.body}` paragraph in `{colors.ink-body}`.

**`testimonial-row`** — four customer rows under "15 million developers build on Bitbucket".
- No fill. Customer logo on a wavy colored flag with a black sparkle, the quote in `{typography.quote}` `{colors.ink-body}`, the name in `{typography.body-lg-bold}`, the title in `{typography.caption-caps}`.

**`compare-table-category-row`** — "Core Features", "Security & Compliance", "Support".
- `{colors.surface-soft}` fill, `{colors.ink}` text in `{typography.label}` at weight 700, 49px tall, spanning all four columns without vertical rules, separating groups of `compare-table-row`.

**`compare-table-row`** — each feature row, e.g. "Build minutes" with "50 minutes per month".
- `{colors.canvas}` fill, `{colors.ink-body}` text in `{typography.body-sm}`, 60px tall, chevron before expandable names, 1px `{colors.hairline}` column rules, `{colors.success}` check icons.

**`faq-row`** — the six "Get more details" rows, e.g. "Payment info".
- `{colors.canvas}` fill, `{colors.ink}` question in `{typography.heading-sm}`, 1px `{colors.hairline-soft}` bottom rule, round `{colors.icon-blue}` plus icon at the right, in a 760px column.

### Inputs & Forms

**`input-email`** — "email@example.com" under "Sign up for Git articles and resources" in the footer.
- `{colors.surface-field-soft}` fill, `{colors.ink-midnight}` text in `{typography.body}`, 2px `{colors.hairline-field}` border, `{rounded.sm}`, padding 1px 2px 1px 8px, 42px tall, followed by `button-subscribe`.

**`input-search`** — the "Search" field above the integrations directory grid.
- `{colors.canvas}` fill, `{colors.ink-slate}` text in `{typography.body-sm}`, 1px `{colors.hairline-soft}` border, `{rounded.sm}`, padding 10px 40px 10px 16px, 39px tall, spanning the 880px results column.

**`input-team-size`** — "Team Size: [5] users" above the pricing tiers.
- `{colors.surface-field}` fill, `{colors.ink-field}` number in `{typography.body}`, no border, `{rounded.sm}`, padding 8px 6px, 40px tall, 75px wide, between a `{typography.label}` prefix and "users".

### Navigation

**`nav-bar`** — the sticky header on every page.
- `{colors.canvas}` fill, `{colors.ink-body}` text in `{typography.body}`, 68px tall, level 1 shadow. Atlassian tile, Bitbucket logo and three links left; search, "Sign in", `button-primary-nav` right.

**`nav-atlassian-tile`** — the blue square holding the Atlassian mark at the far left.
- `{colors.primary}` fill, `{colors.on-primary}` mark, square corners (`{rounded.none}`), 68px square, flush with the page corner.

**`nav-link`** — "Why Bitbucket", "Self-Hosted", "Pricing".
- No fill, `{colors.ink-body}` text in `{typography.link}`, `{rounded.xs}`, padding 6px 16px 0px, filling the 68px header height; "Why Bitbucket" carries a chevron for its menu.

**`nav-signin`** — "Sign in" between the search button and the primary pill.
- No fill, `{colors.ink}` text in `{typography.button}`, padding 8px 0px, 32px tall, preceded by a thin vertical divider; darker and heavier than `nav-link`.

**`category-item`** — the "Discover" sidebar on integrations: "Alerting (4)", "Code quality (10)", "Deployment (40)".
- No fill, `{colors.ink-slate}` text in `{typography.body-sm}`, `{rounded.sm}`, padding 8px 12px, 33px tall, 240px wide, under an uppercase `{typography.overline-display}` heading.

**`category-item-active`** — the selected "All categories (109)" entry.
- No fill, `{colors.primary}` text in `{typography.body-sm}` at weight 600, `{rounded.sm}`, padding 8px 12px, 33px tall; otherwise identical to `category-item`.

**`footer-columns`** — the grey link panel ("Bitbucket", "Resources", "Connect with us"; "Products", "Resources", "Learn" on pricing).
- `{colors.surface-soft}` fill, `{colors.ink}` links in `{typography.footer-link}`, `{rounded.xl}` on the bottom corners only, padding 24px, 1200px wide, uppercase `{typography.footer-heading}` titles.

**`footer-legal-bar`** — "Copyright © 2026 Atlassian" with "Privacy policy", "Terms of use", "Trust & security".
- `{colors.canvas}` fill, `{colors.ink-muted}` copyright in `{typography.body-sm}`, padding 16px 0px, `{colors.ink-body}` legal links right-aligned, ending in an arrow link.

### Signature Components

**`band-blue-angled`** — "AI that provides context to code, not just vibes" and the pricing "Data Center Products" band.
- `{colors.primary}` fill, `{colors.on-primary}` `{typography.heading-lg}` title, one edge cut on a diagonal; the home video frame overhangs the cut.

**`band-wash`** — "Migrating to the cloud?" and "Platform-wide AI beyond code generation".
- Full-bleed `{colors.surface-wash}` fill, `{colors.ink}` `{typography.heading-xl}` title centred, padding 64px 0px. The AI band pairs arrow-link items with a dark product screenshot.

**`band-soft`** — "Integrate Bitbucket with the tools you use".
- Full-bleed `{colors.surface-soft}` fill, `{colors.ink}` `{typography.heading-xl}` title, padding 80px 0px 64px. A 568px logo-tile image left; text and "See all integrations →" right.

**`band-lime`** — the Software Collection band, "Deliver high quality software. Fast.".
- `{colors.surface-lime}` fill inside the container, top edge angled, `{colors.ink}` `{typography.heading-lg}` title under the "Software Collection" lockup, then "Explore Software Collection →" beside a grid illustration.

**`band-cta-blue`** — the closing "Take Bitbucket Cloud for a spin" block on home.
- `{colors.primary}` fill inside the container, `{colors.on-primary}` `{typography.heading-lg}` title, 384px tall, centred: a 128px white Bitbucket logo tile, the title, then `button-outline-inverse-lg`.

**`band-dark-angled`** — "Migrating from Bitbucket Data Center?" on pricing.
- `{colors.ink}` fill, `{colors.on-primary}` `{typography.heading-lg-bold}` title, body and `link-arrow-inverse`, bottom edge cut on a diagonal; a blue cloud illustration sits right.

**`screenshot-slab-frame`** — every product screenshot (pull requests, Snyk, pipelines, admin permissions).
- A landscape UI screenshot with square corners (`{rounded.none}`) over a rotated flat slab of green, orange, purple or blue. No border or shadow.

## Do's and Don'ts

### Do
- Keep `{colors.primary}` as the only saturated interface color; let it fill `button-primary-nav`, `button-primary-hero` and the blue bands.
- Use `{rounded.full}` pills for every marketing button and `{rounded.lg}` for every bordered card.
- Pair a primary pill with a `link-arrow`, never with a second filled button.
- Cut one edge of `band-blue-angled`, `band-lime` and `band-dark-angled` on a diagonal to break the stack of rectangles.
- Show the real product inside `screenshot-slab-frame` instead of abstract hero art.
- Set marketing headlines in `{typography.display}` and `{typography.heading-xl}` at weight 500; reserve `{typography.display-heavy}` for pricing and directory heroes.
- Mark the recommended plan with `badge-recommended` and an `{colors.ink}` border, not with a color change.
- Separate table and FAQ rows with 1px `{colors.hairline}` or `{colors.hairline-soft}` rules.

### Don't
- Don't put shadows on `resource-card` or `pricing-tier`; only `pipe-card` and the header lift off the page.
- Don't use square or 4px corners on marketing CTAs; `{rounded.sm}` belongs to inputs, chips and `button-subscribe`.
- Don't promote slab colors (lime green, orange, purple) from screenshots and logo flags into buttons or text.
- Don't set body copy in pure black; use `{colors.ink-body}` and keep `{colors.ink}` for headings.
- Don't add gradients; every band is a flat fill.
- Don't use uppercase for headlines; it belongs to `{typography.caption-caps}`, `{typography.eyebrow}` and `{typography.footer-heading}`.
- Don't wrap product screenshots in device mockups or rounded window chrome.
