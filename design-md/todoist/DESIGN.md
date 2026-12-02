---
version: "DESIGN.md Pro"
name: Todoist Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/todoist"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Todoist. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Todoist's design language — a calm, warm productivity brand on an off-white page, with Graphik semibold headlines, Inter copy, a single tactile red action with a peach lip, pastel tinted tiles and tabs, serif italic testimonials and peach closing bands."

colors:
  primary: "#e34432"
  on-primary: "#ffffff"
  primary-lip: "#ffb399"
  link-blue: "#0f66ae"
  accent-coral: "#ee6449"
  accent-sage: "#78a271"
  accent-teal: "#6b9fa0"
  accent-orange: "#e87600"
  tag-orange: "#fdf0e4"
  tag-sage: "#f0f6df"
  tag-sage-ink: "#4c7a45"
  canvas: "#fefdfc"
  canvas-peach: "#fff6f0"
  surface: "#ffffff"
  tint-mint: "#ebf5f0"
  tint-peach: "#ffefe5"
  tint-butter: "#fff5db"
  surface-idle: "#f9f7f6"
  fill-subtle: "#f0efef"
  surface-play: "#4a4743"
  surface-black: "#000000"
  hairline: "#d8d7d6"
  hairline-soft: "#e4e4e4"
  ink: "#25221e"
  ink-muted: "#6f6c69"

typography:
  display:
    fontFamily: Graphik
    fontSize: 55px
    fontWeight: 600
    lineHeight: 63.25px
    letterSpacing: -0.55px
  heading-lg:
    fontFamily: Graphik
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50.6px
    letterSpacing: -0.44px
  heading-md:
    fontFamily: Graphik
    fontSize: 38px
    fontWeight: 600
    lineHeight: 48.64px
    letterSpacing: -0.19px
  heading-sm:
    fontFamily: Graphik
    fontSize: 31px
    fontWeight: 600
    lineHeight: 39.68px
    letterSpacing: -0.62px
  subbrand:
    fontFamily: Graphik
    fontSize: 25px
    fontWeight: 500
    lineHeight: 33px
    letterSpacing: -0.06px
  stat:
    fontFamily: Graphik
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28.16px
    letterSpacing: 0
  lead:
    fontFamily: Inter
    fontSize: 20.5px
    fontWeight: 475
    lineHeight: 32.8px
    letterSpacing: 0
  quote:
    fontFamily: Caecilia
    fontSize: 20px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  quote-lg:
    fontFamily: Caecilia
    fontSize: 22px
    fontWeight: 400
    lineHeight: 39.6px
    letterSpacing: 0
  note:
    fontFamily: Shantell Sans
    fontSize: 19px
    fontWeight: 400
    lineHeight: 30.4px
    letterSpacing: 0.19px
  button:
    fontFamily: Inter
    fontSize: 18.5px
    fontWeight: 600
    lineHeight: 25.9px
    letterSpacing: 0.19px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 31.5px
    letterSpacing: 0.09px
  feature-title:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 31.5px
    letterSpacing: 0.09px
  kicker:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 700
    lineHeight: 23.8px
    letterSpacing: 0.17px
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 25.6px
    letterSpacing: 0.16px
  link:
    fontFamily: Inter
    fontSize: 15.5px
    fontWeight: 500
    lineHeight: 20.93px
    letterSpacing: 0.16px
  button-sm:
    fontFamily: Inter
    fontSize: 15.5px
    fontWeight: 600
    lineHeight: 20.93px
    letterSpacing: 0.16px
  button-plan:
    fontFamily: Inter
    fontSize: 14.5px
    fontWeight: 600
    lineHeight: 19.58px
    letterSpacing: 0.15px
  caption:
    fontFamily: Inter
    fontSize: 14.5px
    fontWeight: 500
    lineHeight: 21.75px
    letterSpacing: 0.18px
  select:
    fontFamily: Inter
    fontSize: 14.5px
    fontWeight: 500
    lineHeight: 19.58px
    letterSpacing: 0.14px
  badge:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.3px
  tag:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 1.2px

rounded:
  none: 0px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 15px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 128px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: 12px 16px
    height: 64px
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 9px 14px
    height: 39px
  button-secondary-sm:
    backgroundColor: "{colors.fill-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 9px 14px
    height: 39px
  button-table-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-plan}"
    rounded: "{rounded.sm}"
    padding: 8px 13px
    height: 44px
  button-table-secondary:
    backgroundColor: "{colors.fill-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.button-plan}"
    rounded: "{rounded.sm}"
    padding: 8px 13px
    height: 44px
  button-play:
    backgroundColor: "{colors.surface-play}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.lg}"
    padding: 0px 27px
    height: 64px
  button-carousel:
    backgroundColor: "{colors.fill-subtle}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 10px
    size: 40px
  button-login:
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    rounded: "{rounded.sm}"
    padding: 9px 14px
    height: 39px
  button-text-link:
    textColor: "{colors.link-blue}"
    typography: "{typography.link}"
    rounded: "{rounded.sm}"
    padding: 9px 14px
    height: 39px
  tab-pill-mint:
    backgroundColor: "{colors.tint-mint}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.lg}"
    padding: 20px 24px
    height: 64px
  tab-pill-butter:
    backgroundColor: "{colors.tint-butter}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.lg}"
    padding: 20px 24px
    height: 64px
  tab-pill-idle:
    backgroundColor: "{colors.surface-idle}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.lg}"
    padding: 20px 24px
    height: 64px
  billing-toggle:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: 4px
    width: 36px
    height: 24px
  badge-sage:
    backgroundColor: "{colors.tag-sage}"
    textColor: "{colors.tag-sage-ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: 4px 8px
    height: 26px
  badge-beta:
    backgroundColor: "{colors.tag-orange}"
    textColor: "{colors.accent-orange}"
    typography: "{typography.tag}"
    rounded: "{rounded.xs}"
    padding: 2.2px 5.2px 2.2px 6.8px
    height: 22px
  reviews-pill:
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 0px 4px
    height: 34px
  kicker-label:
    textColor: "{colors.accent-coral}"
    typography: "{typography.kicker}"
  media-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  template-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
  plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.md}"
    padding: 24px 32px
  comparison-table:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
  security-note:
    backgroundColor: "{colors.canvas-peach}"
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    rounded: "{rounded.md}"
    padding: 16px
  feature-tile-peach:
    backgroundColor: "{colors.tint-peach}"
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.lg}"
    padding: 16px 24px
  feature-tile-butter:
    backgroundColor: "{colors.tint-butter}"
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.lg}"
    padding: 16px 24px
  feature-tile-lime:
    backgroundColor: "{colors.tag-sage}"
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.lg}"
    padding: 16px 24px
  feature-tile-idle:
    backgroundColor: "{colors.surface-idle}"
    textColor: "{colors.ink}"
    typography: "{typography.feature-title}"
    rounded: "{rounded.lg}"
    padding: 16px 24px
  review-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 20px 24px
  explore-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    padding: 32px 24px
  value-row:
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    padding: 32px 0px
  team-wall:
    backgroundColor: "{colors.surface-black}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lg}"
    padding: 4px
  photo-carousel:
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
  stat-block:
    textColor: "{colors.ink}"
    typography: "{typography.stat}"
  testimonial-quote:
    textColor: "{colors.ink}"
    typography: "{typography.quote-lg}"
  press-strip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
  closing-band:
    backgroundColor: "{colors.canvas-peach}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
  select-currency:
    backgroundColor: "{colors.fill-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.select}"
    rounded: "{rounded.sm}"
    padding: 7px 32px 7px 8px
    height: 34px
  select-language:
    backgroundColor: "{colors.fill-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.select}"
    rounded: "{rounded.sm}"
    padding: 7px 32px 7px 35px
    height: 34px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    height: 88px
  nav-bar-subbrand:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.subbrand}"
  footer:
    backgroundColor: "{colors.canvas-peach}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.link}"
---

## Overview

Todoist looks like a quiet room. Every page sits on a warm off-white `{colors.canvas}` (#fefdfc) rather than pure white, headlines are short Graphik SemiBold statements in near-black brown `{colors.ink}`, and long Inter paragraphs are set in a softened `{colors.ink-muted}` so the page never shouts. Against that calm, one thing is loud: the red `{colors.primary}` "Start for free" button, repeated in the header, the hero and the closing band of every page.

Density is low. Home alternates text columns with framed product screenshots; features repeats the pattern with accordion tiles; pricing is densest, with three plan cards and a long comparison table. Warmth comes from tints: peach `{colors.canvas-peach}` closes every page, and selected tabs and tiles take pale mint, butter or peach fills.

Details stay human: Caecilia italic testimonials, a handwritten Shantell Sans note, painterly illustrations, and a peach `{colors.primary-lip}` ledge under the hero CTA that makes it look pressable.

**Key Characteristics:**
- Warm off-white page, peach footer band on every page
- Graphik SemiBold headlines with slight negative tracking, Inter body at unusual weights (475, 500)
- One red action, drawn as a 64px tactile button with a peach lip
- Pastel selection states: mint, butter and peach tabs and tiles instead of outlines
- Serif italic quotes and a handwritten note for a human voice
- Hairline-bordered white cards with 10px corners; pills and tiles at 15px
- Rhythm per page: canvas hero, alternating feature rows, peach gradient fade, peach footer

## Colors

### Brand & Accent
- **Todoist Red** (`{colors.primary}`): every primary action and the billing switch; the only saturated fill.
- **White on Red** (`{colors.on-primary}`): labels on red and dark buttons, team-wall captions.
- **Peach Lip** (`{colors.primary-lip}`): the ledge under the large hero CTA that gives it its pressed-key depth.
- **Link Blue** (`{colors.link-blue}`): text links such as "See more templates".
- **Coral Kicker** (`{colors.accent-coral}`): the "Clear your mind" and "Plan with confidence" section kickers.
- **Sage Kicker** (`{colors.accent-sage}`): the "Organize your teamwork, too" kicker.
- **Teal Kicker** (`{colors.accent-teal}`): the "Focus on what's important" kicker.
- **Beta Orange** (`{colors.accent-orange}`): text of the uppercase BETA tag beside beta features on pricing.
- **Beta Wash** (`{colors.tag-orange}`): the fill behind the BETA tag.
- **Sage Wash** (`{colors.tag-sage}`): the "Save 20%" and "We're hiring!" badge fill, also the lime feature tile.
- **Sage Ink** (`{colors.tag-sage-ink}`): text on the sage badges.

### Surface
- **Warm Canvas** (`{colors.canvas}`): the page background on all four pages, including the sticky header.
- **Peach Band** (`{colors.canvas-peach}`): footer, closing CTA bands, the pricing backdrop and the security note.
- **Card White** (`{colors.surface}`): plan, template, review and explore cards, and the comparison table.
- **Mint Tint** (`{colors.tint-mint}`): the selected template-category tab and the selected view tab on features.
- **Peach Tint** (`{colors.tint-peach}`): the open feature accordion tile in coral-themed sections.
- **Butter Tint** (`{colors.tint-butter}`): the selected platform tab and the open tile in the productivity section.
- **Idle Tile** (`{colors.surface-idle}`): unselected tabs and closed accordion tiles.
- **Subtle Fill** (`{colors.fill-subtle}`): the 7% ink wash behind secondary buttons, arrows and selects.
- **Play Smoke** (`{colors.surface-play}`): the translucent dark "Play" buttons over video posters.
- **Team Wall Black** (`{colors.surface-black}`): the backing of the about page's photo wall.
- **Hairline** (`{colors.hairline}`): borders of template and explore cards and the rules between core-value rows.
- **Soft Hairline** (`{colors.hairline-soft}`): plan-card borders, comparison-table row dividers and review-card borders.

### Text
- **Ink** (`{colors.ink}`): headlines, nav links, labels on light fills.
- **Muted Ink** (`{colors.ink-muted}`): lead paragraphs, card descriptions, footer links and captions.

### Semantic
Todoist's marketing pages carry no error or success chrome; the sage badge is the only positive signal and is listed above.

## Typography

### Font Family
**Graphik** (500, 600) sets headlines, stats and the "about us" sub-brand. **Inter** (variable: 400, 475, 500, 600, 700) sets body, links, buttons and badges. **Caecilia** italic 400 is reserved for quotations. **Shantell Sans** appears once, as the handwritten "Take a peek!" note.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `display` | 55px | 600 | 63.25px | -0.55px | Page hero headline ("Clarity, finally.", "Plans and pricing") |
| `heading-lg` | 44px | 600 | 50.6px | -0.44px | Closing band headline, about hero |
| `heading-md` | 38px | 600 | 48.64px | -0.19px | Feature row titles, section heads |
| `heading-sm` | 31px | 600 | 39.68px | -0.62px | Plan names, core-value names, photo captions |
| `subbrand` | 25px | 500 | 33px | -0.06px | "about us" next to the logo |
| `stat` | 22px | 600 | 28.16px | 0 | "2+ billion", "108", template titles |
| `lead` | 20.5px | 475 | 32.8px | 0 | Hero and feature paragraphs |
| `quote` | 20px | 400 | 36px | 0 | Press quotes (italic) |
| `quote-lg` | 22px | 400 | 39.6px | 0 | Customer testimonials (italic) |
| `note` | 19px | 400 | 30.4px | 0.19px | Handwritten video note |
| `button` | 18.5px | 600 | 25.9px | 0.19px | Large CTA label |
| `body-lg` | 18px | 400 | 31.5px | 0.09px | Footer tagline, team names |
| `feature-title` | 18px | 600 | 31.5px | 0.09px | Accordion tile titles |
| `kicker` | 17px | 700 | 23.8px | 0.17px | Colored section kickers |
| `body` | 16px | 500 | 25.6px | 0.16px | Plan features, review text |
| `link` | 15.5px | 500 | 20.93px | 0.16px | Nav and footer links |
| `button-sm` | 15.5px | 600 | 20.93px | 0.16px | Header CTA, tabs |
| `button-plan` | 14.5px | 600 | 19.58px | 0.15px | Comparison table buttons |
| `caption` | 14.5px | 500 | 21.75px | 0.18px | Card descriptions, review counter |
| `select` | 14.5px | 500 | 19.58px | 0.14px | Currency and language selects |
| `badge` | 12px | 500 | 18px | 0.3px | "Save 20%", "We're hiring!" |
| `tag` | 12px | 700 | 18px | 1.2px | Uppercase BETA tag |

### Principles
Headlines tighten while small Inter text opens up slightly. Weight carries hierarchy: body is muted, anything clickable or titled steps up to 600. Lead copy runs at a generous 1.6 line height.

### Note on Font Substitutes
Graphik and Caecilia are licensed faces. Use Inter Tight or Figtree at 600 for Graphik headlines, and Zilla Slab Italic for Caecilia quotes. Inter and Shantell Sans are available on Google Fonts as-is.

## Layout

### Spacing System
A 4px base with steps at `{spacing.xxs}` 4, `{spacing.xs}` 8, `{spacing.sm}` 12, `{spacing.md}` 16, `{spacing.lg}` 24, `{spacing.xl}` 32 and `{spacing.xxl}` 48. Gaps inside components are small (4–16px); the space between feature rows and before the footer jumps to `{spacing.section}` 128px or more.

### Grid & Container
Content sits in a 1088px column on home and features, widening to 1312px for the pricing grid and comparison table. Feature rows split roughly 500px text against a 728px media frame. The about page narrows to an 802px reading column, except for the full-bleed team wall. Footer links run in five columns.

### Whitespace Philosophy
Space is the main ornament: each feature row gets about a screen of its own, one idea at a time.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Wide | 1300px | Full desktop gutters |
| Desktop | 1200px / 1120px | Container narrows, pricing grid stays three-up |
| Tablet | 960px / 800px | Feature rows stack, header links collapse |
| Small tablet | 768px | Footer columns reflow |
| Phone | 480px / 376px | Single column, full-width CTAs |

#### Touch Targets
Primary actions are 64px tall, tabs 64px, and even the compact header CTA is 39px; the carousel arrows are 40px squares.

#### Collapsing Strategy
Two-column feature rows stack text above media below 960px, and the header link row collapses into a menu while the red CTA stays.

#### Image Behavior
Product screenshots live in rounded frames that scale with the column; the team wall keeps a four-up grid of 16:9 tiles.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, tint fill | Tabs, accordion tiles, security note |
| Hairline | 1px border plus `0 1px 0 rgba(37,34,30,0.04)` | Template and explore cards |
| Ledge | Peach `{colors.primary-lip}` band under the button | Large hero and closing CTAs |
| Float | `0 14px 19px -9px` and `0 10px 48px` soft ink shadows | Play buttons over video posters |
| Glow | Peach 48px glow with a faint 19px ink shadow | About page photo carousel |

### Decorative Depth
Depth comes from color: sage waves behind the press strip, peach gradient fades into every footer, sparkle doodles around the hero media.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Value rows, team wall tiles |
| `{rounded.xs}` | 6px | Badges and tags |
| `{rounded.sm}` | 8px | Compact buttons, selects, links, review counter |
| `{rounded.md}` | 10px | Cards, comparison table, carousel arrows |
| `{rounded.lg}` | 15px | Large CTA, tabs, accordion tiles, media frames |
| `{rounded.full}` | 9999px | Billing toggle, avatars |

### Photography Geometry
Product screenshots and posters sit in 15px frames with a soft hairline; template-card headers round only the top corners (10px 10px 0 0). Avatars are circles.

## Components

### Buttons

**`button-primary`**: the signature "Start for free" in the hero and closing bands, plus "See open roles" on about. Red fill, white 18.5px label, 15px corners, 64px tall, on a peach lip like a physical key.

**`button-primary-sm`**: the same red action at header scale: 39px tall, 8px corners, 9px 14px padding. It also carries "Create a free account" on the Pro and Business plan cards.

**`button-secondary-sm`**: "Get started" on the free Beginner plan card. A subtle ink wash with ink label, same geometry as the small primary, so the two sit level.

**`button-table-primary`**: "Create a free account" in the comparison table header, 44px tall with 14.5px text and 8px 13px padding; a compact 36px copy of it also appears in the table.

**`button-table-secondary`**: the table's "Get started" for Beginner, the subtle-fill twin of the button above.

**`button-play`**: "Play" and "Play video" over video posters. Translucent dark smoke with white label, 15px corners, 64px tall and a soft float shadow.

**`button-carousel`**: the Previous and Next arrows under the about page photo carousel, 40px squares with 10px corners on the subtle fill.

**`button-login`**: the header "Log in", a fill-less ghost with ink text at CTA height.

**`button-text-link`**: blue text actions with a trailing chevron, such as "See more templates" and "Learn more about teams". Transparent, 8px radius for the focus shape.

**`tab-pill-mint`**: the selected template category ("Work") on home and the selected view tab on features. Mint fill, 15px corners, 64px tall.

**`tab-pill-butter`**: the selected platform tab ("Desktop") on features, same shape in butter.

**`tab-pill-idle`**: every unselected tab ("Personal", "Android"), a warm grey tile.

**`billing-toggle`**: the Monthly / Yearly switch on pricing, a 36px by 24px red pill with a white knob.

### Cards & Containers

**`badge-sage`**: "Save 20%" beside the billing switch and "We're hiring!" next to Careers in the footer. Sage wash, dark sage text, 6px corners.

**`badge-beta`**: the uppercase BETA tag beside Todoist Comms and Automations, orange on a cream wash with wide 1.2px tracking.

**`reviews-pill`**: the "347K+ ★★★★★ reviews" counter under each hero, with app-store glyphs in a 34px hairline-bordered capsule and muted text.

**`kicker-label`**: the bold 17px line above each feature title. Its color rotates by section: coral, teal, sage, and red for the long-haul promise.

**`media-frame`**: the white 15px frame that holds the home hero app screenshot and the features video, edged by a soft hairline.

**`template-card`**: the five template cards on home. White, 10px, hairline border, tinted illustration header and a "List" meta row.

**`plan-card`**: the three pricing cards (Beginner, Pro, Business). White, 10px, soft hairline, 24px 32px padding, plan name in 31px Graphik, price and checklist below.

**`comparison-table`**: "Compare plans" on pricing, one white 10px panel holding grouped tables. Rows are 47px, divided by soft hairlines.

**`security-note`**: the SOC2 notice on home and pricing, a peach 10px panel with a round badge image and two lines of text.

**`feature-tile-peach`**: the open accordion tile on features ("Quick Add"), peach with a bold title running into muted description.

**`feature-tile-butter`**: the open tile in the productivity section ("Productivity visualizations").

**`feature-tile-lime`**: the open tile in the projects section, on the sage wash.

**`feature-tile-idle`**: each closed tile ("Recurring due dates", "Reminders"), 64px tall with an icon and title only.

**`review-card`**: the masonry of social and store reviews on features. White, 10px, soft hairline, 20px 24px padding, avatar and handle on top.

**`explore-card`**: the four "There's so much more to Todoist" cards, 192px wide with a centered illustration over a short label.

### Inputs & Forms

**`select-currency`**: the "Prices in EUR" select on pricing, an 8px subtle-fill control, 34px tall, with a stacked chevron on the right.

**`select-language`**: the footer language picker, the same control with a globe icon, hence the 35px left padding.

### Navigation

**`nav-bar`**: the sticky 88px header on canvas: logo, a hairline divider, five Inter links (two with dropdown chevrons), then "Log in" and the red CTA on the right.

**`nav-bar-subbrand`**: the about page variant. The logo carries a muted "about us" in 25px Graphik, and the links shift to the right beside the actions.

**`footer`**: a peach band with a hairline top rule, five link columns, a logo and tagline row, social icons and a legal line with the language select.

### Signature Components

**`value-row`**: the about page core values. Round illustration, 31px name and muted paragraph, divided by hairlines, 32px vertical padding.

**`team-wall`**: a full-bleed black grid of team photos, four per row with 4px gutters, each captioned in white "Name – Role".

**`photo-carousel`**: the about page offsite photo, a 15px frame with a peach glow, its caption in 31px Graphik and the arrow buttons at right.

**`stat-block`**: big Graphik numbers over muted captions ("2+ billion", "108 team members").

**`testimonial-quote`**: a single centered Caecilia italic quote with a round avatar, name and role below.

**`press-strip`**: three short italic press quotes over The Verge, PC Mag and TechRadar logos, divided by vertical hairlines on a soft sage wave.

**`closing-band`**: the final peach block on every page, with a 44px headline, review counter, the large red CTA and a "Download apps" link.

## Do's and Don'ts

### Do
- Keep the page on `{colors.canvas}` and close it with the `{colors.canvas-peach}` band.
- Use `{colors.primary}` for the one main action per view, and give the large version its peach lip.
- Show selection with a pastel fill (`{colors.tint-mint}`, `{colors.tint-butter}`, `{colors.tint-peach}`), never an outline.
- Set headlines in Graphik 600 with negative tracking and paragraphs in muted Inter.
- Use Caecilia italic for anything a person said.
- Rotate the kicker color per feature section.
- Keep cards white with a hairline border and 10px corners.

### Don't
- Don't add a second saturated color for buttons; blue is for text links only.
- Don't use pure white as the page background.
- Don't put heavy shadows on cards; depth is color and hairlines.
- Don't square off tabs or tiles; they are 15px.
- Don't set body copy in full-strength ink; it stays muted.
