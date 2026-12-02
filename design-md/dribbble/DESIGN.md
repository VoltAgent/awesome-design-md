---
version: "DESIGN.md Pro"
name: Dribbble Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/dribbble"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Dribbble. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: "An analysis of Dribbble's design language — a white, gallery-first marketplace set in Mona Sans, where near-black ink pills carry every action, a single pink marks search and highlighted words, lilac-tinted greys run the filters and badges, and an expanded Mona Sans with soft-shadow cards takes over the company story pages."

colors:
  primary: "#0d0c22"
  on-primary: "#ffffff"
  accent: "#ea4c89"
  canvas: "#ffffff"
  surface-soft: "#f3f3f6"
  surface-tab: "#faf9fb"
  surface-muted: "#ecebf0"
  surface-plum: "#3a3546"
  promo-tint: "#fcf3fb"
  pink-tint: "#fdedf3"
  pink-soft: "#f9ccdd"
  hairline: "#e7e7e9"
  hairline-strong: "#d8d6d5"
  field-border: "#dbdade"
  toggle-track: "#9e9ea7"
  ink: "#0d0c22"
  ink-deep: "#060318"
  ink-black: "#000000"
  ink-soft: "#524b63"
  ink-muted: "#6e6d7a"
  ink-tab: "#7b7194"
  ink-toggle: "#766d8f"
  ink-caption: "#98959f"
  ink-faint: "#beb9ca"

typography:
  display:
    fontFamily: Mona Sans
    fontSize: 52px
    fontWeight: 600
    lineHeight: 62.4px
    letterSpacing: 0
  display-story:
    fontFamily: Mona Sans
    fontSize: 62px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: 0.62px
  stat:
    fontFamily: Mona Sans
    fontSize: 64px
    fontWeight: 600
    lineHeight: 113px
    letterSpacing: 0
  heading-story:
    fontFamily: Mona Sans
    fontSize: 48px
    fontWeight: 600
    lineHeight: 57.6px
    letterSpacing: 0
  heading:
    fontFamily: Mona Sans
    fontSize: 24px
    fontWeight: 700
    lineHeight: 29px
    letterSpacing: 0
  lede:
    fontFamily: Mona Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.2px
  card-title-story:
    fontFamily: Mona Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0
  stat-label:
    fontFamily: Mona Sans
    fontSize: 18px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 2px
  name-story:
    fontFamily: Mona Sans
    fontSize: 18px
    fontWeight: 700
    lineHeight: 25.2px
    letterSpacing: 0
  body:
    fontFamily: Mona Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  body-story:
    fontFamily: Mona Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  title:
    fontFamily: Mona Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 17px
    letterSpacing: 0
  button-story:
    fontFamily: Mona Sans
    fontSize: 15px
    fontWeight: 700
    lineHeight: 17px
    letterSpacing: 0
  nav:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0
  button:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0
  button-nav:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0
  body-sm:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 17px
    letterSpacing: 0
  banner:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 19.6px
    letterSpacing: 0
  field:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  footer-link:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  legal:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  tab:
    fontFamily: Mona Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 13px
    letterSpacing: 0
  chip:
    fontFamily: Mona Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 12px
    letterSpacing: 0
  chip-outline:
    fontFamily: Mona Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: 0
  label-sm:
    fontFamily: Mona Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 12px
    letterSpacing: 0
  select:
    fontFamily: Mona Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 12px
    letterSpacing: 0
  toggle-label:
    fontFamily: Mona Sans
    fontSize: 11px
    fontWeight: 700
    lineHeight: 11px
    letterSpacing: 0.5px
  badge:
    fontFamily: Mona Sans
    fontSize: 9px
    fontWeight: 800
    lineHeight: 20px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  section: 80px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0px 24px
    height: 49px
  button-nav-login:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-nav}"
    rounded: "{rounded.full}"
    padding: 0px 24px
    height: 48px
  button-continue:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 0px 20px
    height: 40px
  button-outline-sm:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 0px 16px
    height: 32px
  button-search:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 40px
  button-filter-icon:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 35px
  button-careers:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-story}"
    rounded: "{rounded.full}"
    padding: 16px 50px
    height: 56px
  chip-keyword:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.full}"
    padding: 0px 16px
    height: 31px
  chip-keyword-outline:
    textColor: "{colors.ink-deep}"
    typography: "{typography.chip-outline}"
    rounded: "{rounded.full}"
    padding: 0px 12px
    height: 33px
  toggle-tabs:
    backgroundColor: "{colors.surface-tab}"
    rounded: "{rounded.full}"
    padding: 3px
    height: 44px
  toggle-tab-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.surface-plum}"
    typography: "{typography.toggle-label}"
    rounded: "{rounded.full}"
    padding: 0px 14px
    height: 38px
  toggle-tab-inactive:
    textColor: "{colors.ink-toggle}"
    typography: "{typography.toggle-label}"
    rounded: "{rounded.full}"
    padding: 0px 14px
    height: 38px
  search-tab-active:
    backgroundColor: "{colors.surface-tab}"
    textColor: "{colors.surface-plum}"
    typography: "{typography.tab}"
    rounded: "{rounded.full}"
    padding: 0px 19px
    height: 40px
  search-tab-inactive:
    textColor: "{colors.ink-tab}"
    typography: "{typography.tab}"
    height: 40px
  badge-pro:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: 0px 5px
    height: 20px
  badge-pro-plus:
    backgroundColor: "{colors.surface-plum}"
    textColor: "{colors.on-primary}"
    typography: "{typography.badge}"
    rounded: "{rounded.xs}"
    padding: 0px 5px
    height: 20px
  promo-banner:
    backgroundColor: "{colors.promo-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.banner}"
    rounded: "{rounded.full}"
    padding: 0px 16px
    height: 62px
  check-bullet:
    backgroundColor: "{colors.pink-tint}"
    textColor: "{colors.accent}"
    rounded: "{rounded.full}"
    width: 23px
    height: 21px
  search-input-hero:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.field}"
    rounded: "{rounded.full}"
    padding: 0px 0px 0px 24px
    height: 56px
  search-input-header:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.field}"
    rounded: "{rounded.full}"
    padding: 0px 0px 0px 24px
    height: 56px
    width: 520px
  select-dropdown:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.select}"
    rounded: "{rounded.sm}"
    padding: 0px 34px 0px 14px
    height: 35px
  toggle-switch:
    backgroundColor: "{colors.toggle-track}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.chip-outline}"
    rounded: "{rounded.full}"
    height: 18px
    width: 32px
  hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  hero-media-frame:
    backgroundColor: "{colors.surface-soft}"
    rounded: "{rounded.xl}"
  shot-card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
  service-card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
  footer-category-card:
    backgroundColor: "{colors.toggle-track}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
  stat-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.accent}"
    typography: "{typography.stat}"
    rounded: "{rounded.lg}"
    padding: 42px 26px
  value-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.card-title-story}"
    rounded: "{rounded.lg}"
    padding: 8px 26px 26px 26px
  testimonial-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-black}"
    typography: "{typography.body-story}"
    rounded: "{rounded.lg}"
    padding: 32px
  perk-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.card-title-story}"
    rounded: "{rounded.lg}"
    padding: 26px
  pet-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.name-story}"
    rounded: "{rounded.lg}"
    padding: 18px 32px
  story-photo-frame:
    rounded: "{rounded.xxl}"
  cta-band-pink:
    backgroundColor: "{colors.pink-tint}"
    textColor: "{colors.ink-black}"
    typography: "{typography.heading-story}"
    rounded: "{rounded.xxl}"
    padding: 80px 0px 56px 0px
  icon-disc-hero:
    backgroundColor: "{colors.pink-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.full}"
    size: 80px
  avatar-disc:
    backgroundColor: "{colors.pink-tint}"
    rounded: "{rounded.full}"
    size: 59px
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.nav}"
  nav-link:
    textColor: "{colors.ink-deep}"
    typography: "{typography.nav}"
    padding: 0px 16px
  nav-signup-link:
    textColor: "{colors.ink-deep}"
    typography: "{typography.body-sm}"
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.footer-link}"
  footer-legal:
    textColor: "{colors.ink-muted}"
    typography: "{typography.legal}"
---

## Overview

Dribbble is a gallery first and an interface second. The chrome is a white `{colors.canvas}` page, Mona Sans in near-black `{colors.ink}` (#0d0c22) and a few lilac-tinted greys; every strong color belongs to members' work in the shot grid, service previews and footer marquee. The homepage hero holds a two-way toggle, a 52px headline with one rotating word in `{colors.accent}` pink, three pink-ticked bullets and one ink pill, then a full-width search, keyword chips and a four-column shot grid.

Density is high and type is small: most labels sit between 9px and 14px, and actions are fully rounded pills. The everyday action color is ink, not pink. Pink is kept for the round search submit, the highlighted hero word and soft promo tints.

The About page is a story layout in the expanded width of the same family, with 48 to 64px headings, pink stat numbers in white soft-shadow cards and one pale pink band. Homepage and Services never leave white; About adds that single `{colors.pink-tint}` band, and every page closes on the same category marquee and footer.

**Key Characteristics:**
- Mona Sans everywhere, with an expanded-width cut reserved for story pages
- Near-black ink pills (#0d0c22) as the primary action, never pink
- One pink (#ea4c89) for search submit, highlighted words and the careers action
- Lilac-grey supporting palette: #faf9fb tabs, #ecebf0 placeholders, #3a3546 PRO+ badges
- Dense four-column shot grid with 12px thumbnail corners and one-line metadata
- Small 9px uppercase PRO and PRO+ badges with 4px corners
- White soft-shadow cards and a 32px-radius pink band on the About story page

## Colors

### Brand & Accent
- **Ink** (`{colors.primary}`): every primary pill: nav "Log in", hero "Start Your Project Brief", "Sign up to continue".
- **On Ink** (`{colors.on-primary}`): labels on ink and pink pills, PRO+ badge text.
- **Dribbble Pink** (`{colors.accent}`): hero word, search submit, check marks, About stats, icons and "Explore Careers".

### Surface
- **White Canvas** (`{colors.canvas}`): page, header, footer, all story cards and outline buttons.
- **Mist** (`{colors.surface-soft}`): search wells and the hero media frame.
- **Lilac White** (`{colors.surface-tab}`): toggle-tab track and the active "Shots" search tab.
- **Placeholder Lilac** (`{colors.surface-muted}`): empty thumbnail fill behind shots and services, and the PRO badge.
- **Plum** (`{colors.surface-plum}`): PRO+ badge fill; also the active tab label color.
- **Promo Tint** (`{colors.promo-tint}`): the rounded "Get 20% off" announcement bar.
- **Pink Tint** (`{colors.pink-tint}`): About careers band, testimonial avatar discs, check-bullet circles.
- **Pink Soft** (`{colors.pink-soft}`): the 80px disc behind the About hero Dribbble mark.
- **Hairline** (`{colors.hairline}`): 1px border of white keyword chips and the banner "Get Started" button.
- **Hairline Strong** (`{colors.hairline-strong}`): border of Services keyword chips and the active toggle tab.
- **Field Border** (`{colors.field-border}`): 1px border of the "Popular" and "Categories" selects and the round filter button.
- **Toggle Track** (`{colors.toggle-track}`): off state of the Quick Hire switch; placeholder fill of footer marquee media.

### Text
- **Ink** (`{colors.ink}`): headlines, body, shot authors, service titles and prices.
- **Deep Ink** (`{colors.ink-deep}`): header links, "Sign up", search text, About card titles.
- **Black** (`{colors.ink-black}`): About page headings and body copy.
- **Plum Grey** (`{colors.ink-soft}`): PRO badge text and small secondary copy.
- **Grey** (`{colors.ink-muted}`): footer legal row ("© 2026 Dribbble", Terms, Privacy).
- **Lilac Grey** (`{colors.ink-tab}`): inactive "Designers" and "Services" search tabs.
- **Toggle Grey** (`{colors.ink-toggle}`): inactive "GET HIRED" toggle label.
- **Caption Grey** (`{colors.ink-caption}`): "Promoted" on service cards, testimonial roles.
- **Faint Lilac** (`{colors.ink-faint}`): "Hide ads • Advertise" under sponsored shots.

## Typography

### Font Family
Mona Sans, a variable sans with a width axis, at weights 400 to 800. Product pages use the normal width; About uses the expanded width at 600 and 700 for headings, stats and labels.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 52px | 600 | 62.4px | 0 | Homepage hero headline |
| `{typography.display-story}` | 62px | 600 | 62px | 0.62px | About hero (expanded) |
| `{typography.stat}` | 64px | 600 | 113px | 0 | About stat numbers (expanded) |
| `{typography.heading-story}` | 48px | 600 | 57.6px | 0 | "Our Story", "Our Values" (expanded) |
| `{typography.heading}` | 24px | 700 | 29px | 0 | "Explore Services" page title |
| `{typography.lede}` | 20px | 400 | 24px | 0.2px | About hero subtitle |
| `{typography.card-title-story}` | 20px | 600 | 14px | 0 | "#Own It", perk titles |
| `{typography.stat-label}` | 18px | 700 | 14px | 2px | "Founded", "Remote" (expanded) |
| `{typography.name-story}` | 18px | 700 | 25.2px | 0 | Pet card names |
| `{typography.body}` | 16px | 400 | 21px | 0 | Hero bullet list |
| `{typography.body-story}` | 16px | 400 | 20px | 0 | About card and testimonial copy |
| `{typography.title}` | 16px | 700 | 17px | 0 | Service card titles |
| `{typography.button-story}` | 15px | 700 | 17px | 0 | "Explore Careers" |
| `{typography.nav}` | 14px | 600 | 30px | 0 | Header menu links |
| `{typography.button}` | 14px | 700 | 14px | 0 | Hero ink pill |
| `{typography.button-nav}` | 14px | 600 | 14px | 0 | "Log in" pill |
| `{typography.body-sm}` | 14px | 500 | 17px | 0 | Shot author names |
| `{typography.banner}` | 14px | 500 | 19.6px | 0 | Promo banner text |
| `{typography.field}` | 14px | 400 | 28px | 0 | Search placeholder |
| `{typography.footer-link}` | 14px | 600 | 20px | 0 | Footer link row |
| `{typography.legal}` | 14px | 400 | 20px | 0 | Footer legal row |
| `{typography.tab}` | 13px | 600 | 13px | 0 | Search tabs, "Sign up to continue" |
| `{typography.chip}` | 12px | 400 | 12px | 0 | Homepage keyword chips |
| `{typography.chip-outline}` | 12px | 400 | 15px | 0 | Services keyword chips, Quick Hire |
| `{typography.label-sm}` | 12px | 700 | 12px | 0 | Banner "Get Started" |
| `{typography.select}` | 12px | 500 | 12px | 0 | "Popular", "Categories" selects |
| `{typography.toggle-label}` | 11px | 700 | 11px | 0.5px | "HIRE TALENT" / "GET HIRED", uppercase |
| `{typography.badge}` | 9px | 800 | 20px | 0 | PRO and PRO+ badges, uppercase |

### Principles
Weight, not size, separates roles: 12px chips at 400, 12px buttons at 700, 9px badges at 800. One display headline per page; uppercase only on toggle labels and badges.

### Note on Font Substitutes
Mona Sans is open source and available on Google Fonts with its width axis, so it can be used directly. Set `font-stretch: 125%` (or the expanded width instance) for the story roles.

## Layout

### Spacing System
- **Tokens**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 40px · `{spacing.section}` 80px.
- Pills pad 12 to 24px, story cards 26 to 42px; chips sit 8px apart.

### Grid & Container
Homepage content sits inside 72px side margins with a four-column grid of 297px shots. Services uses 40px page padding and three 437px cards per row. About centers a 1,152 to 1,380px column: values two-up, testimonials three-up, perks four-up.

### Whitespace Philosophy
Dense grids, generous margins around them. Each shot carries one meta line; About loosens to 80px section padding.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | > 845px | Full header, four-column shots, three-column services |
| Tablet | 768–845px | Menu collapses, grids step down a column |
| Large phone | 576–767px | Two-column grids, search drops to full width |
| Phone | 425–575px | Single column, hero media stacks below text |
| Small phone | ≤ 352px | Compact header and tightened chips |

#### Touch Targets
Primary pills are 48 to 56px; search submit 40px; selects and filter button 35px; chips 31 to 33px.

#### Collapsing Strategy
Below 845px the header menu folds into a toggle beside the wordmark and "Log in"; grids lose a column at each step.

#### Image Behavior
Shots (297 × 223), services (437 × 328) and marquee frames (200 × 150) all keep 4:3 over a lilac placeholder.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no shadow | Page, shots, service cards, chips |
| 1 | `rgba(6, 3, 24, 0.01) 0px 4px 4px` | "Popular" / "Categories" selects, filter button |
| 2 | `rgba(18, 22, 25, 0.02) 0px 1px 10px` | Pet cards on About |
| 3 | `rgba(0, 0, 0, 0.04) 0px 4px 32px` | Stat, value, testimonial and perk cards on About |
| 4 | `rgba(0, 0, 0, 0.14) 0px 3px 6px` | Author credit capsule over the hero media |

### Decorative Depth
Depth comes from tints: a `{colors.surface-soft}` search well, a `{colors.surface-tab}` toggle tray with a white tab, and 2px white borders on the marquee prints. No gradients.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Square ad tiles |
| `{rounded.xs}` | 4px | PRO and PRO+ badges |
| `{rounded.sm}` | 8px | Selects, service thumbnails, footer marquee frames |
| `{rounded.md}` | 12px | Shot thumbnails |
| `{rounded.lg}` | 16px | About story cards |
| `{rounded.xl}` | 24px | Homepage hero media frame |
| `{rounded.xxl}` | 32px | About story photo and pink careers band |
| `{rounded.full}` | 9999px | Every pill, chip, tab, search bar, round icon button |

### Photography Geometry
Members' work fills borderless 4:3 frames (12px corners on shots, 8px on services). About uses team photos at 32px corners and round pet portraits.

## Components

### Buttons

**`button-primary`**: the ink pill that leads every page's main action.
- `{colors.primary}` fill with a 1px matching border, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 0 24px, 49px tall. Label "Start Your Project Brief".

**`button-nav-login`**: the header "Log in" pill at the far right.
- `{colors.primary}`, `{colors.on-primary}` text in `{typography.button-nav}`, `{rounded.full}`, padding 0 24px, 48px tall.

**`button-continue`**: the compact ink pill under the shot grid.
- `{colors.primary}`, `{colors.on-primary}` in `{typography.tab}`, `{rounded.full}`, padding 0 20px, 40px tall. Label "Sign up to continue".

**`button-outline-sm`**: the small white pill inside the promo banner.
- `{colors.canvas}` with a 1px `{colors.hairline}` border, `{colors.ink}` text in `{typography.label-sm}`, `{rounded.full}`, padding 0 16px, 32px tall. Label "Get Started".

**`button-search`**: the round pink search submit.
- `{colors.accent}` circle with a white magnifier, `{rounded.full}`, 40px.

**`button-filter-icon`**: the round "Open filter options" control at the start of the Services filter row.
- `{colors.canvas}` with a 1px `{colors.field-border}` border, a level-1 shadow, `{colors.ink}` sliders icon, `{rounded.full}`, 35px.

**`button-careers`**: the pink story-page pill.
- `{colors.accent}`, `{colors.on-primary}` in `{typography.button-story}`, `{rounded.full}`, padding 16px 50px, 56px tall. Label "Explore Careers"

**`chip-keyword`**: white keyword pills after "Popular:" on the homepage.
- `{colors.canvas}` with a 1px `{colors.hairline}` border, `{colors.ink}` in `{typography.chip}`, `{rounded.full}`, padding 0 16px, 31px tall: "dashboard", "landing page", "mobile app".

**`chip-keyword-outline`**: transparent keyword pills on Services.
- No fill, 1px `{colors.hairline-strong}` border, `{colors.ink-deep}` in `{typography.chip-outline}`, `{rounded.full}`, padding 0 12px, 33px tall: "landing page", "logo design", "web design".

### Cards & Containers

**`hero`**: the homepage opening block.
- `{colors.canvas}`, `{colors.ink}` headline in `{typography.display}` reading "Work with the world's best in", followed by a rotating discipline ("brand design", "motion design") in `{colors.accent}`.

**`hero-media-frame`**: the 614 × 430 frame on the right of the hero.
- `{colors.surface-soft}` behind the rotating work, `{rounded.xl}`; a white author capsule (level-4 shadow) sits lower right.

**`shot-card`**: the four-across gallery tile.
- Thumbnail at 4:3 on a `{colors.surface-muted}` placeholder, `{rounded.md}`. Below: avatar, author in `{typography.body-sm}`, badge and 12px counts; sponsored tiles show "Hide ads • Advertise" in `{colors.ink-faint}`.

**`service-card`**: the three-across Services result.
- 437 × 328 thumbnail on `{colors.surface-muted}`, `{rounded.sm}`; title in `{typography.title}`, maker row, price ("$136", "From $8,000") at 13px 600, and "Promoted" in `{colors.ink-caption}` when sponsored.

**`footer-category-card`**: the marquee of category prints above the footer.
- 200 × 150 media on a `{colors.toggle-track}` placeholder with a 2px white border and `{rounded.sm}`, label ("Branding") below.

**`stat-card`**: the three About figures.
- `{colors.canvas}`, `{rounded.lg}`, padding 42px 26px, level-3 shadow; number in `{typography.stat}` `{colors.accent}` ("2009", "100%", "23") over a label in `{typography.stat-label}` ("Founded").

**`value-card`**: the two-up "Our Values" cards.
- `{colors.canvas}`, `{rounded.lg}`, padding 8px 26px 26px 26px, level-3 shadow; pink line icon, title "#Own It" in `{typography.card-title-story}`, body in `{typography.body-story}`.

**`testimonial-card`**: the three-up quote cards.
- `{colors.canvas}`, `{rounded.lg}`, padding 32px, level-3 shadow; pink quote marks, `{colors.ink-black}` copy, avatar disc, name and role in `{colors.ink-caption}`.

**`perk-card`**: the four-up "The Good Stuff" grid.
- `{colors.canvas}`, `{rounded.lg}`, padding 26px, level-3 shadow; pink icon and title such as "Stay Well".

**`pet-card`**: the "Our Four-Legged Crew" carousel tile.
- `{colors.canvas}`, `{rounded.lg}`, padding 18px 32px, level-2 shadow; round portrait, name in `{typography.name-story}`, title "Purrduct Manager".

**`story-photo-frame`**: the team photo beside "Our Story".
- A 630 × 366 photo clipped to `{rounded.xxl}` with no border or shadow.

**`cta-band-pink`**: the "A Team We're Proud to Build" band.
- `{colors.pink-tint}`, `{rounded.xxl}`, padding 80px 0 56px; centered heading, paragraph and `button-careers`.

**`icon-disc-hero`**: the circle above the About headline.
- An 80px `{colors.pink-soft}` disc, `{rounded.full}`.

**`avatar-disc`**: the circle behind testimonial portraits.
- A 59px `{colors.pink-tint}` disc, `{rounded.full}`.

### Inputs & Forms

**`search-input-hero`**: the full-width search under the homepage tabs.
- `{colors.surface-soft}` well, `{rounded.full}`, 56px tall, no border. `{typography.field}` `{colors.ink-deep}` inset 24px, placeholder "What type of design are you interested in?", pink submit at the right.

**`search-input-header`**: the 520px search inside the header on About and Services.
- Same `{colors.surface-soft}` well, `{rounded.full}`, 56px tall, `{typography.field}`. Placeholder "What are you looking for?" A scope menu ("Shots" / "Services", 14px 600 `{colors.surface-plum}`) precedes the submit.

**`select-dropdown`**: the sort and filter selects.
- `{colors.canvas}` with a 1px `{colors.field-border}` border and level-1 shadow, `{colors.ink}` in `{typography.select}`, `{rounded.sm}`, padding 0 34px 0 14px for the chevron, 35px: "Popular", "Categories", "Price".

**`toggle-switch`**: the "Quick Hire" switch at the end of the Services filter row.
- A 32 × 18 `{rounded.full}` track in `{colors.toggle-track}` with a white knob, then a bolt and "Quick Hire".

### Navigation

**`nav-bar`**: the white header on every page.
- `{colors.canvas}`: script wordmark, "Explore", "Hire Talent", "Get Hired", "Community", then "Sign up" and `button-nav-login`. About and Services insert `search-input-header` after the wordmark.

**`nav-link`**: the header menu item.
- `{colors.ink-deep}` in `{typography.nav}`, padding 0 16px, trailing chevron.

**`nav-signup-link`**: the plain "Sign up" text action.
- `{colors.ink-deep}` at 14px 700, no fill.

**`footer`**: the closing block after the category marquee.
- `{colors.canvas}`: wordmark, a link row ("For designers", "Hire talent", "Blog", "Support") in `{typography.footer-link}`, social icons right.

**`footer-legal`**: the bottom row.
- `{colors.ink-muted}` in `{typography.legal}`: "© 2026 Dribbble", "Terms", "Privacy"; "Jobs", "Tags" right.

### Signature Components

**`toggle-tabs`**: the audience switch above the hero headline.
- `{colors.surface-tab}` tray, `{rounded.full}`, 3px padding, 44px tall.

**`toggle-tab-active`**: the selected side of the switch.
- `{colors.canvas}` with a thin `{colors.hairline-strong}` edge, `{colors.surface-plum}` label in uppercase `{typography.toggle-label}`, `{rounded.full}`, padding 0 14px, 38px tall: "HIRE TALENT".

**`toggle-tab-inactive`**: the unselected side.
- No fill, `{colors.ink-toggle}` uppercase `{typography.toggle-label}`, padding 0 14px, 38px: "GET HIRED".

**`search-tab-active`**: the selected search scope above the search bar.
- `{colors.surface-tab}` pill, `{colors.surface-plum}` label in `{typography.tab}` with an icon, `{rounded.full}`, padding 0 19px, 40px: "Shots".

**`search-tab-inactive`**: the other scopes.
- No fill, `{colors.ink-tab}` in `{typography.tab}` with a line icon, 40px: "Designers", "Services".

**`badge-pro`**: the light PRO badge after an author name.
- `{colors.surface-muted}`, `{colors.ink-soft}` uppercase `{typography.badge}`, `{rounded.xs}`, padding 0 5px, 20px tall.

**`badge-pro-plus`**: the dark PRO+ badge.
- `{colors.surface-plum}`, `{colors.on-primary}` uppercase `{typography.badge}`, `{rounded.xs}`, padding 0 5px, 20px tall.

**`promo-banner`**: the announcement bar under the header on the homepage and Services.
- `{colors.promo-tint}` with a faint pink edge, `{rounded.full}`, padding 0 16px, 62px tall; centered `{typography.banner}` text, `button-outline-sm` and a close icon.

**`check-bullet`**: the tick before each hero bullet.
- A 23 × 21px `{colors.pink-tint}` circle with a `{colors.accent}` check, `{rounded.full}`.

## Do's and Don'ts

### Do
- Use `{colors.primary}` ink pills for the main action on every page.
- Keep `{colors.accent}` pink for search submit, one highlighted word and the careers pill.
- Let thumbnails carry the color; keep chrome in white, ink and lilac greys.
- Show a `{colors.surface-muted}` placeholder in every thumbnail frame before the image loads.
- Keep metadata on one line under a shot: avatar, name, badge, counts.
- Use `{rounded.full}` for every pill, chip, tab and search bar; `{rounded.sm}` for selects.
- Use expanded Mona Sans and white soft-shadow cards only on story pages like About.
- Mark sponsored items quietly in `{colors.ink-faint}` or `{colors.ink-caption}`.

### Don't
- Don't make the primary button pink; Dribbble's main action is ink.
- Don't add borders or shadows to shot and service thumbnails.
- Don't enlarge shot metadata past 14px or wrap it to two lines.
- Don't use the expanded width in product pages, search or filters.
- Don't fill keyword chips with color; they are white or transparent with a hairline.
- Don't put more than one display headline on a page.
- Don't introduce gradients into the chrome.
