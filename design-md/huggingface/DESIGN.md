---
version: "DESIGN.md Pro"
name: Hugging Face Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Hugging Face. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Hugging Face's design language — a white, developer-dense hub built from Tailwind grays, where black pill and rounded-rectangle buttons carry every action, repository names are set in IBM Plex Mono, one deep-night hero card and one gradient enterprise panel give the marketing pages weight, and the only loud color is the pink-mint-yellow PRO gradient."

colors:
  primary: "#000000"
  on-primary: "#ffffff"
  ink-deep: "#101828"
  hero-night: "#0b0f19"
  slate: "#1e2939"
  night-chip: "#232730"
  pro-pink: "#fda5d5"
  pro-mint: "#5ee9b5"
  pro-yellow: "#ffd230"
  link-blue: "#155dfc"
  blue-deep: "#1447e6"
  canvas: "#ffffff"
  surface-soft: "#f9fafb"
  hairline-soft: "#f3f4f6"
  hairline: "#e5e7eb"
  hairline-grid: "#edeef1"
  ink: "#000000"
  ink-body: "#364153"
  ink-secondary: "#4a5565"
  ink-muted: "#6a7282"
  ink-subtle: "#99a1af"
  ink-on-dark: "#e5e7eb"
  ink-on-dark-muted: "#a9adb5"
  blue-wash: "#e9f2ff"
  blue-tint: "#dbeafe"
  blue-mist: "#eff6ff"
  amber-wash: "#fff8e6"
  amber: "#e17100"
  violet-wash: "#f6f2ff"
  violet: "#7f22fe"
  success-wash: "#d0fae5"
  success: "#007a55"

typography:
  display:
    fontFamily: Source Sans Pro
    fontSize: 48px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: 0
  display-tight:
    fontFamily: Source Sans Pro
    fontSize: 48px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -1.2px
  price:
    fontFamily: Source Sans Pro
    fontSize: 36px
    fontWeight: 900
    lineHeight: 40px
    letterSpacing: 0
  heading-lg:
    fontFamily: Source Sans Pro
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: 0
  heading-md:
    fontFamily: Source Sans Pro
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0
  heading-card:
    fontFamily: Source Sans Pro
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0
  heading-sm:
    fontFamily: Source Sans Pro
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0
  tier-name:
    fontFamily: Source Sans Pro
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0
  lead:
    fontFamily: Source Sans Pro
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  section-label:
    fontFamily: Source Sans Pro
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0
  body-lg:
    fontFamily: Source Sans Pro
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0
  body:
    fontFamily: Source Sans Pro
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  button-strong:
    fontFamily: Source Sans Pro
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  pill-label:
    fontFamily: Source Sans Pro
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22.5px
    letterSpacing: 0
  body-sm:
    fontFamily: Source Sans Pro
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  label:
    fontFamily: Source Sans Pro
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  caption:
    fontFamily: Source Sans Pro
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0
  caption-plain:
    fontFamily: Source Sans Pro
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  repo-title:
    fontFamily: IBM Plex Mono
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0
  repo-name:
    fontFamily: IBM Plex Mono
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  mono-table:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  mono-kbd:
    fontFamily: IBM Plex Mono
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
  hero: 25px
  xl: 25.6px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section: 64px

components:
  button-signup:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 4px 12px
    height: 30px
  button-hero-outline:
    backgroundColor: "{colors.hero-night}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 0px 21.6px
    height: 42px
  button-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 14px
    height: 34px
  button-light-on-dark:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 14px
    height: 34px
  button-pricing-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-strong}"
    rounded: "{rounded.lg}"
    padding: 10px 20px
    height: 48px
  button-pro-gradient:
    backgroundColor: "{colors.pro-mint}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.button-strong}"
    rounded: "{rounded.lg}"
    padding: 10px 20px
    height: 48px
  button-arrow-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 6px 12px
    height: 32px
  button-use-model:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 4px 12px
    height: 30px
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.slate}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 4px 12px
    height: 30px
  button-secondary-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.slate}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
    height: 30px
  button-secondary-xs:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.slate}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
    height: 26px
  button-send:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 20px
    height: 40px
  button-feature-chip:
    backgroundColor: "{colors.night-chip}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 38px
  button-more-tags:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 0px 8px
    height: 28px
  button-meta-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 0px 8px
    height: 24px
  button-like:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 4px 6px
    height: 24px
  button-theme-toggle:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px 10px 4px 8px
    height: 30px
  hero-card:
    backgroundColor: "{colors.hero-night}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display}"
    rounded: "{rounded.hero}"
    padding: 80px
    height: 620px
  trending-panel:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: 12px
  repo-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.repo-name}"
    rounded: "{rounded.md}"
    padding: 8px
    height: 62px
  feature-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
    padding: 32px
  enterprise-panel:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.heading-card}"
    rounded: "{rounded.lg}"
    height: 450px
  org-card:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 56px
  library-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.xl}"
    padding: 24px
  pricing-tier-column:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.tier-name}"
    rounded: "{rounded.none}"
    padding: 24px 32px
  storage-price-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 20px
  hub-feature-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
    padding: 20px
  hardware-table:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.mono-table}"
    rounded: "{rounded.none}"
    padding: 12px 16px
  pro-feature-grid:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  repo-header:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.repo-title}"
    rounded: "{rounded.none}"
  repo-sidebar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 32px 0px 96px 24px
  badge-popular:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.link-blue}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 10px
    height: 20px
  badge-pro:
    backgroundColor: "{colors.pro-mint}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 0px 6px
    height: 18px
  badge-enterprise:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
    height: 18px
  badge-discount-green:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.success}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
    height: 20px
  badge-discount-blue:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.blue-deep}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
    height: 20px
  badge-new:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.blue-deep}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
    height: 16px
  badge-count:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: 0px 4px
    height: 16px
  chip-leaderboard:
    backgroundColor: "{colors.blue-mist}"
    textColor: "{colors.blue-deep}"
    typography: "{typography.caption-plain}"
    rounded: "{rounded.xs}"
    padding: 0px 4px
    height: 19px
  section-pill-storage:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.link-blue}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.full}"
    padding: 4px 16px
    height: 31px
  section-pill-hub:
    backgroundColor: "{colors.amber-wash}"
    textColor: "{colors.amber}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.full}"
    padding: 4px 16px
    height: 31px
  section-pill-hardware:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.full}"
    padding: 4px 16px
    height: 31px
  tag-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 0px 8px
    height: 28px
  tag-chip-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 0px 8px
    height: 28px
  search-trigger:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 0px 12px
    height: 36px
    width: 360px
  kbd-hint:
    backgroundColor: "{colors.hairline-soft}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.mono-kbd}"
    rounded: "{rounded.xs}"
    padding: 0px 6px
    height: 16px
  input-filter:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 8px 12px 8px 28px
    height: 28px
    width: 224px
  input-prompt:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 8px 12px
    height: 40px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: 65px
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: 2px 8px
    height: 28px
  filter-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 0px 8px
    height: 20px
  filter-tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 0px 8px
    height: 20px
  repo-tab-active:
    textColor: "{colors.slate}"
    typography: "{typography.button-strong}"
    padding: 0px 14px
    height: 48px
  repo-tab:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body}"
    padding: 0px 14px
    height: 48px
  pagination-active:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-body}"
    typography: "{typography.button-strong}"
    rounded: "{rounded.md}"
    padding: 4px 10px
    height: 28px
  pagination-link:
    textColor: "{colors.ink-body}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 4px 10px
    height: 32px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body}"
    height: 405px
  footer-compact:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
    height: 56px
---

## Overview

Hugging Face looks like a tool before it looks like a brand. The pages sit on pure white `{colors.canvas}`, every gray comes from one cool Tailwind ramp, and the density is closer to a code host than a marketing site: the /models listing is a 65px nav, a filter sidebar of small bordered chips and a single column of 62px repository cards. Repository names such as "thinkingmachines/Inkling-2-Mini" are always set in IBM Plex Mono, which is the most recognisable typographic signal on every page.

Weight comes from two dark objects only. The home hero is a 620px card in `{colors.hero-night}` with a 25px radius and a live mock of the models browser on its right half; further down, "Team & Enterprise" is a gradient panel from `{colors.ink-deep}` into the same night color, scattered with translucent feature chips and grey 3D shapes. Everything else is white cards with hairline borders and the faintest shadows.

Actions are black. The nav "Sign Up" pill, "View pricing", "Get Team (via credit card)" and "Use this model" all use near-black fills, so color is free to mean something else: the pricing page labels its sections with tinted pills (blue "Storage", amber "Hub", violet "Spaces and Jobs Hardware") and reserves the pink-mint-yellow gradient for PRO only.

**Key Characteristics:**
- White canvas, a cool gray ramp from `{colors.surface-soft}` to `{colors.ink-body}`, black for every primary action.
- IBM Plex Mono for repository names, hardware tables and the keyboard hint; Source Sans Pro for everything else.
- Two radius families: 8px rounded rectangles for tool buttons and chips, full pills for nav and marketing actions.
- One dark hero card and one dark gradient panel per marketing page; the rest is bordered white.
- PRO is the only multicolor element: `{colors.pro-pink}` to `{colors.pro-mint}` to `{colors.pro-yellow}`.
- Tinted wash pills label pricing sections and discounts; content (Space thumbnails, avatars, model logos) brings its own color.
- Rhythm on the home page: dark hero, white trending columns, white feature grid, dark enterprise panel, white open-source grid, emoji-pile footer edge.

## Colors

### Brand & Accent
- **Action Black** (`{colors.primary}` — #000000): "View pricing", "Explore Models", pricing tier buttons, arrow pills, the active filter tab and the community count badge.
- **On Action** (`{colors.on-primary}` — #ffffff): labels on every dark button and badge.
- **Deep Ink** (`{colors.ink-deep}` — #101828): the nav "Sign Up" pill, pricing headlines and the top stop of the enterprise panel gradient.
- **Hero Night** (`{colors.hero-night}` — #0b0f19): the home hero card and the bottom stop of the enterprise gradient.
- **Slate** (`{colors.slate}` — #1e2939): labels of white secondary buttons, the active repo tab and the Enterprise badge.
- **Night Chip** (`{colors.night-chip}` — #232730): the 10% white feature chips ("Single Sign-On", "Regions") on the enterprise panel.
- **PRO Pink** (`{colors.pro-pink}` — #fda5d5): first stop of the "Get Pro" gradient and the PRO badge.
- **PRO Mint** (`{colors.pro-mint}` — #5ee9b5): middle stop of the PRO gradient.
- **PRO Yellow** (`{colors.pro-yellow}` — #ffd230): last stop of the PRO gradient.
- **Link Blue** (`{colors.link-blue}` — #155dfc): "Contact sales", the "Most popular" label and the Storage pill text.
- **Deep Blue** (`{colors.blue-deep}` — #1447e6): "NEW" badge text, the -33% discount and leaderboard chips.

### Surface
- **Canvas** (`{colors.canvas}` — #ffffff): page background, cards, inputs and secondary buttons.
- **Surface Soft** (`{colors.surface-soft}` — #f9fafb): the repo header fade, the models sidebar fade, the active page number and org-card gradients.
- **Hairline Soft** (`{colors.hairline-soft}` — #f3f4f6): repo-card and library-card borders, the nav and footer rules, the keyboard hint fill.
- **Hairline** (`{colors.hairline}` — #e5e7eb): input, search and secondary-button borders, feature-card borders and the light button on the enterprise panel.
- **Grid Line** (`{colors.hairline-grid}` — #edeef1): the pricing page's blueprint grid, storage cards and tag-chip outlines.
- **Blue Wash** (`{colors.blue-wash}` — #e9f2ff): "Most popular", "NEW" and the Storage pill.
- **Blue Tint** (`{colors.blue-tint}` — #dbeafe): the -33% discount badge.
- **Blue Mist** (`{colors.blue-mist}` — #eff6ff): leaderboard chips in the evaluation list.
- **Amber Wash** (`{colors.amber-wash}` — #fff8e6): the "Hub" section pill.
- **Violet Wash** (`{colors.violet-wash}` — #f6f2ff): the "Spaces and Jobs Hardware" pill.
- **Success Wash** (`{colors.success-wash}` — #d0fae5): the -20% and -25% discount badges.

### Text
- **Ink** (`{colors.ink}` — #000000): body text, nav links, repository names.
- **Ink Body** (`{colors.ink-body}` — #364153): tag-chip labels, pagination, model-card headings.
- **Ink Secondary** (`{colors.ink-secondary}` — #4a5565): footer links, pricing lead, inactive repo tabs.
- **Ink Muted** (`{colors.ink-muted}` — #6a7282): card subtitles, "/month", the Like counter.
- **Ink Subtle** (`{colors.ink-subtle}` — #99a1af): search placeholder, keyboard hint, "Starting at $20/user/month".
- **Ink On Dark** (`{colors.ink-on-dark}` — #e5e7eb): "Browse 2M+ models" and the enterprise panel heading.
- **Ink On Dark Muted** (`{colors.ink-on-dark-muted}` — #a9adb5): the hero paragraph on the night card.

### Semantic
- **Amber** (`{colors.amber}` — #e17100): the "Hub" pill label.
- **Violet** (`{colors.violet}` — #7f22fe): the hardware pill label.
- **Success** (`{colors.success}` — #007a55): discount labels on green washes.

### Brand Gradient
- **PRO Gradient** (`{colors.pro-mint}` — #5ee9b5): drawn to the lower right from pink through mint to yellow on "Get Pro" and the PRO badge, with a soft halo of the same colors behind the button.

## Typography

### Font Family
Source Sans Pro carries all UI and marketing copy at weights 400, 600, 700 and 900. IBM Plex Mono is the second voice: repository names, hardware and endpoint tables, the "Ctrl K" hint and code samples.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 48px | 700 | 48px | 0 | Home hero "The AI community building the future." |
| `{typography.display-tight}` | 48px | 700 | 48px | -1.2px | Pricing headline |
| `{typography.price}` | 36px | 900 | 40px | 0 | "$9", "$20", "$500" |
| `{typography.heading-lg}` | 36px | 700 | 40px | 0 | Pricing section titles |
| `{typography.heading-md}` | 30px | 700 | 36px | 0 | "The Home of Machine Learning" |
| `{typography.heading-card}` | 24px | 600 | 32px | 0 | "Team & Enterprise", "Inference Providers" |
| `{typography.heading-sm}` | 20px | 600 | 28px | 0 | Feature-card titles |
| `{typography.tier-name}` | 20px | 700 | 28px | 0 | "PRO Account", "Team" |
| `{typography.lead}` | 20px | 400 | 28px | 0 | Pricing subtitle |
| `{typography.section-label}` | 18px | 600 | 28px | 0 | Trending column labels |
| `{typography.body-lg}` | 18px | 400 | 28px | 0 | Hero paragraph |
| `{typography.body}` | 16px | 400 | 24px | 0 | Body, nav, footer |
| `{typography.button-strong}` | 16px | 600 | 24px | 0 | Pricing buttons, active tab |
| `{typography.pill-label}` | 15px | 600 | 22.5px | 0 | Section pills |
| `{typography.body-sm}` | 14px | 400 | 20px | 0 | Chips, secondary buttons |
| `{typography.label}` | 14px | 600 | 20px | 0 | Feature chips, PRO grid titles |
| `{typography.caption}` | 12px | 600 | 16px | 0 | Badges |
| `{typography.caption-plain}` | 12px | 400 | 16px | 0 | Table headers, leaderboard chips |
| `{typography.repo-title}` | 20px | 600 | 28px | 0 | Repo name on a model page |
| `{typography.repo-name}` | 15px | 400 | 24px | 0 | Repo names in cards |
| `{typography.mono-table}` | 14px | 400 | 20px | 0 | Hardware rows |
| `{typography.mono-kbd}` | 12px | 400 | 16px | 0 | "Ctrl K" hint |

### Principles
Headlines are short and heavy at 700, with tight 1.0 leading only at display size. Prices jump to 900 so the number outweighs its tier name. The monospace face marks anything a developer could copy (a repo id, a GPU name, an hourly rate), while prose and controls stay in the sans. Muted grays, not smaller sizes, do most of the hierarchy work.

### Note on Font Substitutes
Both families are free on Google Fonts; Source Sans 3 is the maintained successor of Source Sans Pro if the original is unavailable.

## Layout

### Spacing System
A 4px base: `{spacing.xxs}` 2px and `{spacing.xs}` 4px inside chips, `{spacing.sm}` 8px and `{spacing.md}` 12px for control padding, `{spacing.lg}` 16px gutters, `{spacing.xl}` 24px and `{spacing.xxl}` 32px card padding, `{spacing.section}` 64px between pricing sections.

### Grid & Container
Content sits in a 1280px container with 16px side padding. The home trending row is three equal columns of about 400px; feature cards pair a 672px card with a narrow one, then swap sides. The pricing page frames everything in a visible blueprint grid of `{colors.hairline-grid}` lines with three 412px tier columns. /models is a 375px filter sidebar beside an 824px list; model pages split into a wide card column and a 506px sidebar.

### Whitespace Philosophy
Marketing sections breathe (80px hero padding, generous gaps between sections) while the hub pages are compact, with 8px gaps between list cards and 28px chips. Whitespace separates topics; inside a topic, density is a feature.

### Responsive Strategy

#### Breakpoints
| Name | Width | Behavior |
|---|---|---|
| Desktop | ≥1280px | Full 1280px container, sidebars visible |
| Laptop | 1024–1279px | Container fluid, sidebar columns narrow |
| Tablet | 768–1023px | Trending columns and feature grid stack, nav collapses to search and menu |
| Mobile | <768px | Single column, hero mock hidden behind copy |

#### Touch Targets
Desktop controls are small: 28–30px chips and secondary buttons, 34px marketing buttons, 48px pricing buttons. Mobile layouts should raise chips to at least 40px.

#### Collapsing Strategy
The /models sidebar and the model-page sidebar drop below the main column; the pricing tier columns stack in order PRO, Team, Enterprise.

#### Image Behavior
Product mocks in feature cards are cropped by the card edge rather than scaled. Avatars and model logos are small fixed squares.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, 1px hairline border | Feature cards, tier columns, tables |
| 1 | `0 1px 2px rgba(0,0,0,0.05)` | Repo cards, storage cards |
| 2 | `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)` | Library cards, count badge |
| 3 | `0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)` | Hero outline button |
| Inset | `inset 0 2px 4px rgba(0,0,0,0.05)` | Search trigger, filter input |

### Decorative Depth
Depth is mostly faked with gradients: white secondary buttons fade into `{colors.hairline-soft}`, org cards fade from `{colors.surface-soft}`, the repo header fades into gray, and the enterprise panel floats grey 3D cubes and cylinders over its gradient. The PRO button adds a blurred gradient halo.

## Shapes

### Border Radius Scale
| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Tier columns, tables, prompt input |
| `{rounded.xs}` | 4px | Count badge, keyboard hint, NEW badge |
| `{rounded.sm}` | 6px | PRO and Enterprise badges, Like button |
| `{rounded.md}` | 8px | Repo cards, tool buttons, tag chips |
| `{rounded.lg}` | 12px | Feature cards, pricing buttons, storage cards |
| `{rounded.hero}` | 25px | Home hero card |
| `{rounded.xl}` | 25.6px | Open-source library cards |
| `{rounded.full}` | 9999px | Sign Up, arrow pills, section pills, filter input |

### Photography Geometry
There is no photography in the chrome. Org logos sit in small rounded squares, avatars are circles, and Space thumbnails are rounded tiles carrying their authors' gradients.

## Components

### Buttons

**`button-signup`** — "Sign Up" at the right end of the nav, the only filled control in the header.
- `{colors.ink-deep}` fill, `{colors.on-primary}` label in `{typography.body}`, `{rounded.full}`, padding 4px 12px, 30px tall, no shadow.

**`button-hero-outline`** — "Explore AI Apps" on the night hero, before the underlined "Browse 2M+ models" link.
- `{colors.hero-night}` fill with a faint sheen, `{colors.on-primary}` label in `{typography.body}`, `{rounded.full}`, padding 0 21.6px, 42px tall, 1px `{colors.ink-secondary}` border and level 3 shadow.

**`button-dark`** — "Explore Models" and "View pricing" under the Inference Providers and Compute cards.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body}`, `{rounded.md}`, padding 4px 14px, 34px tall, no shadow.

**`button-light-on-dark`** — "Getting started" on the Team & Enterprise panel, the panel's only action, beside "Starting at $20/user/month".
- `{colors.hairline}` fill, `{colors.ink-deep}` label in `{typography.body}`, `{rounded.md}`, padding 4px 14px, 34px tall; the light inverse of `button-dark`.

**`button-pricing-dark`** — "Get Team (via credit card)" and "Talk to sales", full width in the Team and Enterprise columns.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button-strong}`, `{rounded.lg}`, padding 10px 20px, 48px tall, 343px wide, 2px white border.

**`button-pro-gradient`** — "Get Pro" in the PRO column and the closing PRO section.
- Gradient fill from `{colors.pro-pink}` through `{colors.pro-mint}` to `{colors.pro-yellow}`, `{colors.ink-deep}` label in `{typography.button-strong}`, `{rounded.lg}`, padding 10px 20px, 48px tall, 2px white border and a blurred gradient halo.

**`button-arrow-pill`** — "→ Sign Up", "→ Get started with Spaces" and "→ Learn more" under pricing section intros.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body-sm}`, `{rounded.full}`, padding 6px 12px, 32px tall, a right arrow before the label.

**`button-use-model`** — "Use this model" at the right end of a model page's tab row.
- `{colors.primary}` fill (a `{colors.slate}`-to-black gradient), `{colors.on-primary}` label in `{typography.body-sm}`, `{rounded.md}`, padding 4px 12px, 30px tall, 1px `{colors.slate}` border.

**`button-secondary`** — "Deploy", "Copy to bucket" and "Sort: Trending", the everyday tool button.
- `{colors.canvas}` fill fading into `{colors.hairline-soft}` at the bottom, `{colors.slate}` label in `{typography.body-sm}`, `{rounded.md}`, padding 4px 12px, 30px tall, 1px `{colors.hairline}` border, leading icon.

**`button-secondary-pill`** — "Inference Available", the toggle chip in the /models list header.
- Otherwise identical to `button-secondary`: `{colors.canvas}` gradient fill, `{colors.slate}` label in `{typography.body-sm}`, but `{rounded.full}`, padding 4px 12px, 30px tall, 1px `{colors.hairline}` border.

**`button-secondary-xs`** — "Getting started" in the inference widget's tab strip, preceded by provider logos.
- `{colors.canvas}` gradient fill, `{colors.slate}` label in `{typography.body-sm}`, `{rounded.sm}`, padding 2px 8px, 26px tall, 1px `{colors.hairline}` border; the compact cousin of `button-secondary`.

**`button-send`** — "Send" at the right of the chat prompt in the inference widget.
- `{colors.surface-soft}` fading into `{colors.hairline}`, `{colors.ink}` label in `{typography.body}`, `{rounded.md}` on the bottom-right corner only, padding 4px 20px, 40px tall, 1px `{colors.hairline}` border.

**`button-feature-chip`** — "Single Sign-On", "Regions", "Audit Logs", "Priority Support" floating on the enterprise panel.
- `{colors.night-chip}` fill (white at 10%), `{colors.on-primary}` label in `{typography.label}`, `{rounded.md}`, padding 8px 16px, 38px tall, 1px white-at-10% border; scattered, never aligned.

**`button-more-tags`** — "+ 44", "+ 49", "+ 12" closing each chip group in the /models sidebar.
- `{colors.canvas}` fill, `{colors.ink-body}` label in `{typography.body-sm}`, `{rounded.md}`, padding 0 8px, 28px tall, 1px `{colors.hairline-grid}` border.

**`button-meta-chip`** — "Chat template" and "Files info" under the Safetensors block of a model sidebar.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.body-sm}`, `{rounded.md}`, padding 0 8px, 24px tall, 1px `{colors.hairline}` border, small leading icon.

**`button-like`** — "Like 7.17k" beside the repo name, a split control with the counter on its right.
- `{colors.canvas}` fill, `{colors.ink-muted}` label in `{typography.body-sm}`, `{rounded.sm}`, padding 4px 6px per segment, 24px tall, 1px `{colors.hairline}` border, faint red wash on the heart.

**`button-theme-toggle`** — "System theme" at the top-left of the footer.
- `{colors.canvas}` fill, `{colors.ink-muted}` label in `{typography.body-sm}`, `{rounded.full}`, padding 4px 10px 4px 8px, 30px tall, 1px `{colors.hairline-soft}` border and a small monitor icon.

### Cards & Containers

**`hero-card`** — the home hero: mascot, "The AI community building the future.", paragraph and outline button, with a models-browser mock on the right.
- `{colors.hero-night}` fill, `{colors.on-primary}` headline in `{typography.display}`, `{rounded.hero}`, padding 80px, 620px tall; paragraph in `{typography.body-lg}` `{colors.ink-on-dark-muted}`.

**`trending-panel`** — the three "Trending on this week" columns (Models, Spaces, Datasets), each closed by a "Browse 2M+ models"-style link.
- `{colors.canvas}` at 40% over a soft glow, `{rounded.lg}`, padding 12px, five stacked cards with 8px gaps.

**`repo-card`** — one model or dataset row: mono name over a muted line of task, size, downloads and likes.
- `{colors.canvas}` fill, `{colors.ink}` name in `{typography.repo-name}`, `{rounded.md}`, padding 8px, 62px tall, 1px `{colors.hairline-soft}` border, level 1 shadow.

**`feature-card`** — "The collaboration platform", "Move faster", "Explore all modalities", "Build your portfolio" on the home page.
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.heading-sm}`, `{rounded.lg}`, header padding 32px, 1px `{colors.hairline}` border; a cropped product mock below.

**`enterprise-panel`** — the "Team & Enterprise" block under "Accelerate your ML", with floating chips and grey 3D shapes.
- Gradient from `{colors.ink-deep}` to `{colors.hero-night}`, `{colors.ink-on-dark}` heading in `{typography.heading-card}`, `{rounded.lg}`, 450px tall, 1024px wide.

**`org-card`** — logo tiles under "More than 400,000 organizations are using Hugging Face" (Ai2, Google, Intel).
- Gradient from `{colors.surface-soft}` to white, `{colors.ink}` name in `{typography.body}` weight 600, `{rounded.md}`, 56px tall, 1px `{colors.hairline-soft}` border, four per row.

**`library-card`** — "Our Open Source" tiles (Transformers, Diffusers, TRL) in four staggered columns.
- `{colors.canvas}` at 80%, `{colors.ink}` title in `{typography.heading-sm}` at 700, `{rounded.xl}`, padding 24px, 224px tall, 1px `{colors.hairline-soft}` border, level 2 shadow.

**`pricing-tier-column`** — the three /pricing columns "PRO Account", "Team" and "Enterprise".
- `{colors.canvas}` at 40%, `{colors.ink-deep}` name in `{typography.tier-name}`, price in `{typography.price}`, square corners, footer padding 24px 32px, 690px tall, separated by `{colors.hairline-grid}` grid lines.

**`storage-price-card`** — four tiles "Base", "50TB+", "200TB+", "500TB+".
- `{colors.canvas}` fill, `{colors.ink-deep}` text in `{typography.body}` with large bold prices, `{rounded.lg}`, padding 20px, 192px tall, 1px `{colors.hairline-grid}` border, level 1 shadow.

**`hub-feature-card`** — "Create with ML", "Collaborate", "Play and learn", "Build your ML portfolio" on the amber Hub band.
- `{colors.canvas}` fill, `{colors.ink}` title in `{typography.heading-sm}`, `{rounded.lg}` top corners only, padding 20px, 288px tall, 1px `{colors.hairline-grid}` border, level 1 shadow.

**`hardware-table`** — the Spaces hardware and Inference Endpoints price tables ("CPU Basic", "Nvidia T4 - small").
- `{colors.canvas}` fill, `{colors.ink-deep}` rows in `{typography.mono-table}`, square corners, cell padding 12px 16px, `{typography.caption-plain}` headers, dashed row rules.

**`pro-feature-grid`** — the "Do more with Hugging Face PRO" grid (Private storage, ZeroGPU, Blog).
- `{colors.canvas}` cells, `{colors.ink-deep}` titles in `{typography.label}`, square corners, `{colors.hairline-grid}` dividers, an icon atop each cell.

**`repo-header`** — the model page header: org, mono repo name, Like, Follow, tag chips and tabs.
- Fades from white to `{colors.surface-soft}`, `{colors.ink}` repo name in `{typography.repo-title}`, square edges, a 1px `{colors.hairline-soft}` rule under the tab row.

**`repo-sidebar`** — the right column of a model page: downloads, Safetensors, Inference Providers, Model tree and evaluations.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, square corners, padding 32px 0 96px 24px, 1px `{colors.hairline-soft}` left border.

### Inputs & Forms

**`search-trigger`** — "Search models, datasets, users..." in the nav, a button that opens search.
- `{colors.canvas}` fill, `{colors.ink-subtle}` placeholder in `{typography.body}`, `{rounded.md}`, padding 0 12px, 36px tall, 360px wide, 1px `{colors.hairline}` border, inset shadow.

**`kbd-hint`** — "Ctrl K" (or "⌘K") inside the search trigger.
- `{colors.hairline-soft}` fill, `{colors.ink-subtle}` text in `{typography.mono-kbd}`, `{rounded.xs}`, padding 0 6px, 16px tall; no border, sits flush right in the field.

**`input-filter`** — "Filter by name" in the /models list header.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body-sm}`, `{rounded.full}`, padding 8px 12px 8px 28px for the leading icon, 28px tall, 224px wide, 1px `{colors.hairline}` border, inset shadow.

**`input-prompt`** — "Your prompt here..." in the inference widget.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, square corners, padding 8px 12px, 40px tall, 1px `{colors.hairline}` border shared with `button-send`.

### Navigation

**`top-nav`** — logo, search trigger, icon links Models, Datasets, Spaces, Docs, Pricing, then "Log In" and "Sign Up".
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.body}`, 65px tall, 1px `{colors.hairline-soft}` bottom rule.

**`nav-link`** — each header link ("Models", "Datasets", "Spaces") with a grey glyph, plus "Log In".
- No fill, `{colors.ink}` label in `{typography.body}`, padding 2px 8px, 28px tall; the active page is not highlighted.

**`filter-tab-active`** — "Main" in the /models sidebar tab row (Main, Tasks, Libraries, Languages, Licenses, Other).
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body-sm}`, `{rounded.md}`, padding 0 8px, 20px tall; a small black lozenge.

**`filter-tab`** — the inactive sidebar tabs beside it.
- No fill, `{colors.ink-muted}` label in `{typography.body-sm}`, `{rounded.md}`, padding 0 8px, 20px tall; same box as `filter-tab-active` so nothing shifts.

**`repo-tab-active`** — "Model card" on a model page, with a cube icon.
- No fill, `{colors.slate}` label in `{typography.button-strong}`, padding 0 14px, 48px tall, 2px `{colors.ink-body}` underline.

**`repo-tab`** — "Files and versions" and "Community", the latter carrying a `badge-count`.
- No fill, `{colors.ink-secondary}` label in `{typography.body}` at weight 500, padding 0 14px, 48px tall, transparent 2px underline.

**`pagination-active`** — the current page "1" under the /models list.
- `{colors.surface-soft}` fill, `{colors.ink-body}` number in `{typography.button-strong}`, `{rounded.md}`, padding 4px 10px, 28px tall, 1px inset `{colors.hairline}` ring.

**`pagination-link`** — "2", "3", "100", "Next" and the greyed "Previous".
- No fill, `{colors.ink-body}` text in `{typography.body}`, `{rounded.md}`, padding 4px 10px, 32px tall; "Previous" drops to `{colors.ink-subtle}` when disabled.

**`footer`** — the marketing footer with Website, Company, Resources and Social columns.
- `{colors.canvas}` fill, `{colors.ink-secondary}` links in `{typography.body}`, bold black column headings, 405px tall, 1px `{colors.hairline-soft}` top rule.

**`footer-compact`** — the single-row footer of /models: System theme, TOS, Privacy, About, Careers, logo, Models, Datasets, Spaces, Pricing, Docs.
- `{colors.canvas}` fill, `{colors.ink-muted}` links in `{typography.body-sm}`, 56px tall, 1px `{colors.hairline-soft}` top rule, links spread evenly.

### Signature Components

**`badge-popular`** — "Most popular" beside the Team tier name.
- `{colors.blue-wash}` fill, `{colors.link-blue}` text in `{typography.caption}`, `{rounded.full}`, padding 2px 10px, 20px tall; the only marker of the recommended tier.

**`badge-pro`** — the italic "PRO" tag before "PRO Account" and in the closing PRO section.
- Pastel `{colors.pro-pink}` to `{colors.pro-mint}` to `{colors.pro-yellow}` gradient, `{colors.ink}` text in `{typography.caption}` at 700, `{rounded.sm}`, padding 0 6px, 18px tall, 1px `{colors.hairline}` border.

**`badge-enterprise`** — the italic "Enterprise" and "Team" tags on org cards.
- Gradient from `{colors.slate}` to `{colors.ink-deep}`, `{colors.on-primary}` text in `{typography.caption}`, `{rounded.sm}`, padding 2px 6px, 18px tall, 1px `{colors.hairline}` border.

**`badge-discount-green`** — "-20%" and "-25%" beside storage tiers.
- `{colors.success-wash}` fill, `{colors.success}` text in `{typography.caption}`, `{rounded.full}`, padding 2px 8px, 20px tall; sits inline after the tier label.

**`badge-discount-blue`** — "-33%" beside the 500TB+ tier, the deepest discount.
- `{colors.blue-tint}` fill, `{colors.blue-deep}` text in `{typography.caption}`, `{rounded.full}`, padding 2px 8px, 20px tall; otherwise identical to `badge-discount-green`.

**`badge-new`** — "NEW" after the "Inference Providers" heading in the model sidebar.
- `{colors.blue-wash}` fill, `{colors.blue-deep}` text in `{typography.caption}` reduced to 9.6px, `{rounded.xs}`, padding 2px 6px, 16px tall, uppercase.

**`badge-count`** — "81" on the Community tab.
- `{colors.primary}` fill, `{colors.on-primary}` number in `{typography.caption}` at weight 500, `{rounded.xs}`, padding 0 4px, 16px tall, level 2 shadow.

**`chip-leaderboard`** — "leaderboard ↗" links in the Evaluation results list, one per benchmark row.
- `{colors.blue-mist}` fill, `{colors.blue-deep}` text in `{typography.caption-plain}`, `{rounded.xs}`, padding 0 4px, 19px tall; the score sits right-aligned after it.

**`section-pill-storage`** — "Storage" above "Transparent, volume-based pricing".
- `{colors.blue-wash}` fill, `{colors.link-blue}` text in `{typography.pill-label}`, `{rounded.full}`, padding 4px 16px, 31px tall; eyebrow pills replace uppercase kickers across /pricing.

**`section-pill-hub`** — "Hub" above "Explore, experiment, collaborate and build technology with Machine Learning".
- `{colors.amber-wash}` fill, `{colors.amber}` text in `{typography.pill-label}`, `{rounded.full}`, padding 4px 16px, 31px tall; the band below it carries a matching pale amber glow.

**`section-pill-hardware`** — "Spaces and Jobs Hardware" above "On-demand GPU hardware. Starting at $0."
- `{colors.violet-wash}` fill, `{colors.violet}` text in `{typography.pill-label}`, `{rounded.full}`, padding 4px 16px, 31px tall; the Inference Endpoints pill uses the same shape.

**`tag-chip`** — task, library and app chips ("Text Generation", "PyTorch") in the /models sidebar and repo header.
- `{colors.canvas}` fill, `{colors.ink-body}` label in `{typography.body-sm}`, `{rounded.md}`, padding 0 8px, 28px tall, 1px `{colors.hairline-grid}` border, tinted icon tile on the left.

**`tag-chip-pill`** — "Add your hardware" in the sidebar and "License: apache-2.0" in the repo header.
- Otherwise identical to `tag-chip`: `{colors.canvas}` fill, `{colors.ink-body}` label in `{typography.body-sm}`, but `{rounded.full}`, padding 0 8px, 28px tall, 1px `{colors.hairline-grid}` border.

## Do's and Don'ts

### Do
- Use black for every primary action: `button-dark`, `button-pricing-dark`, `button-arrow-pill` and `button-use-model` all sit on `{colors.primary}`.
- Set every repository, dataset or Space id in IBM Plex Mono via `{typography.repo-name}` or `{typography.repo-title}`.
- Keep tool controls at 8px (`{rounded.md}`) and marketing actions as full pills (`{rounded.full}`).
- Build secondary buttons as white-to-`{colors.hairline-soft}` gradients with a 1px `{colors.hairline}` border, like `button-secondary`.
- Label pricing sections with wash pills such as `section-pill-storage` and `section-pill-hub` instead of uppercase kickers.
- Limit dark surfaces to one `hero-card` and one `enterprise-panel` per page.
- Separate cards with hairlines and level 1 shadows, never heavy drop shadows.

### Don't
- Don't use the PRO gradient (`{colors.pro-pink}`, `{colors.pro-mint}`, `{colors.pro-yellow}`) on anything but `button-pro-gradient` and `badge-pro`.
- Don't add a brand-colored CTA; blue is for links and badges like `badge-popular`, not buttons.
- Don't put Source Sans Pro on repo ids or GPU names in `hardware-table`.
- Don't round the pricing grid: `pricing-tier-column` and `pro-feature-grid` keep square corners.
- Don't take colors from Space thumbnails, avatars or model logos into the palette.
- Don't enlarge chips: `tag-chip` stays 28px and `filter-tab-active` 20px to keep sidebars dense.
- Don't replace the 1px `{colors.hairline-soft}` rules of `top-nav` and `footer` with heavier dividers.
