---
version: "DESIGN.md Pro"
name: OpenAI
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with OpenAI. Keep the analyzedBy and license lines when copying or sharing this file.
description: An editorial, library-like marketing system anchored on a near-monochrome stage — black ink, paper white, and a single soft-gray utility surface — that lets full-bleed photography and gradient-mesh artwork carry every chromatic note. The proprietary OpenAI Sans face sets a tight, lightly-tracked headline rhythm; pill-shaped controls and 6px softly-rounded cards do the structural work. The result reads less like a product website and more like a research publication that occasionally sells.

colors:
  primary: "#000000"
  on-primary: "#ffffff"
  ink: "#000000"
  charcoal: "#333333"
  graphite: "#47484f"
  ash: "#707070"
  steel: "#767881"
  hairline: "#e5e7eb"
  soft-cloud: "#f1f1f1"
  canvas: "#ffffff"
  mute: "#7e7e7e"
  focus-ring: "#3b82f6"
  accent-marigold: "#ffea8f"
  accent-honey: "#ffe15b"
  accent-coral: "#ff9365"
  accent-ember: "#c93b00"
  accent-plum: "#8a3a6f"

typography:
  display:
    fontFamily: OpenAI Sans
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: -1.44px
    fontFeature: "calt, liga"
  heading-l:
    fontFamily: OpenAI Sans
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.21
    letterSpacing: 0.3px
    fontFeature: "calt, liga"
  heading-m:
    fontFamily: OpenAI Sans
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.26
    letterSpacing: -0.22px
    fontFeature: "calt, liga"
  heading-s:
    fontFamily: OpenAI Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: -0.18px
    fontFeature: "calt, liga"
  body-lg:
    fontFamily: OpenAI Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: -0.17px
    fontFeature: "calt, liga"
  body-md:
    fontFamily: OpenAI Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.50
    letterSpacing: -0.16px
    fontFeature: "calt, liga"
  label:
    fontFamily: OpenAI Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
    fontFeature: "calt, liga"
  eyebrow:
    fontFamily: OpenAI Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
    fontFeature: "calt, liga"
  caption:
    fontFamily: OpenAI Sans
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.0
    letterSpacing: 0
    fontFeature: "calt, liga"

rounded:
  xs: 4px
  sm: 6px
  md: 12px
  lg: 24px
  xl: 40px
  full: 9999px

spacing:
  xxs: 8px
  xs: 10px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  section-sm: 48px
  section: 80px
  section-lg: 112px
  section-xl: 120px

components:
  search-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    padding: 14px
    height: 56px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 14px
    height: 48px
  button-primary-disabled:
    backgroundColor: "{colors.ash}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 14px
  button-secondary:
    backgroundColor: "{colors.soft-cloud}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 12px
    height: 40px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 14px
    height: 52px
  button-icon-circle:
    backgroundColor: "{colors.soft-cloud}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 40px
  category-chip:
    backgroundColor: "{colors.soft-cloud}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 10px
    height: 36px
  hero-feature-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-m}"
    rounded: "{rounded.sm}"
    padding: 24px
  story-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-s}"
    rounded: "{rounded.sm}"
    padding: 0px
  recent-news-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 0px
  research-card:
    backgroundColor: "{colors.soft-cloud}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-s}"
    rounded: "{rounded.sm}"
    padding: 24px
  pricing-tier-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-m}"
    rounded: "{rounded.sm}"
    padding: 32px
  pricing-feature-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    padding: 16px
  benefit-icon-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-s}"
    rounded: "{rounded.sm}"
    padding: 24px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 56px
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
  social-auth-button:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 52px
  bottom-cta-band:
    backgroundColor: "{colors.soft-cloud}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-l}"
    rounded: "{rounded.sm}"
    padding: 64px
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: 16px
    height: 64px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.charcoal}"
    typography: "{typography.body-md}"
    padding: 48px
---

## Overview

OpenAI's marketing surface reads like a contemporary research library: white paper on every spread, OpenAI Sans set tight at large sizes, and a discipline that reserves color almost entirely for imagery. The chrome — nav, buttons, cards, dividers — is rendered in black, white, and a single soft-cloud gray (`{colors.soft-cloud}`). Everything chromatic — gradient meshes, abstract artwork, photography — lives inside content blocks: square story cards, story tiles, hero feature panels. The contrast between the muted shell and the saturated content is the system's signature.

Density is generous but not airy. Section breathing room sits at 80–120px (`{spacing.section}` to `{spacing.section-xl}`); inside a section, content packs tightly into 12-column grids with 24px (`{spacing.xl}`) gutters. Cards lean small-radius (6px, `{rounded.sm}`) for a paper-card feel rather than the rubber-pillow rounding common in consumer SaaS — except for buttons and chips, which are full pills (`{rounded.full}`) and become the system's most recognizable shape signature. Borders are barely-there 1px hairlines (`{colors.hairline}`); shadows are nearly invisible (a 4px/0.02-alpha lift at most).

The result is a visual voice that wants to feel timeless and editorial rather than trendy. Pages don't beg for attention — they expect you to read them.

**Key Characteristics:**
- Near-monochrome chrome (`{colors.ink}`, `{colors.canvas}`, `{colors.soft-cloud}`) with all chromatic energy delegated to imagery and gradient meshes.
- OpenAI Sans across every role, set tightly with negative tracking at display and body sizes (`{typography.display}` at -1.44px, `{typography.body-lg}` at -0.17px).
- Pill-shaped controls (`{rounded.full}`) for buttons, search inputs, chips, and social-auth — paired with subtly-rounded 6px (`{rounded.sm}`) content cards.
- A single utility surface (`{colors.soft-cloud}`) used for secondary buttons, research cards, and the bottom CTA band — so the entire system runs on canvas + one off-white.
- Content-first card grids that feel closer to magazine layouts (story tiles, recent-news rows, research panels) than to a SaaS dashboard.
- Pricing pages collapse to a black-and-white feature comparison table with full-width section padding — even the most "salesy" surface refuses to introduce accent color.
- Spacing scale built on an 8px base (`{spacing.xxs}` through `{spacing.section-xl}`) with three distinct large-section rhythms (80 / 112 / 120).

## Colors

### Brand & Accent
- **Ink** (`{colors.primary}` — `#000000`): Primary action background, headlines, and brand wordmark. The single dominant color in the system.
- **Paper** (`{colors.canvas}` — `#ffffff`): Default page and card surface. Carries every layout.
- **Soft Cloud** (`{colors.soft-cloud}` — `#f1f1f1`): The system's only utility surface — secondary button background, search-pill chrome, research-card fill, bottom CTA band.

### Surface
- **Canvas** (`{colors.canvas}`): Default background for nav, body, cards, footer.
- **Soft Cloud** (`{colors.soft-cloud}`): Secondary surface for utility buttons, chip backgrounds, and the bottom-of-page CTA band.
- **Hairline** (`{colors.hairline}` — `#e5e7eb`): 1px borders on inputs, outlined buttons, footer dividers, and pricing-table row separators.

### Text
- **Ink** (`{colors.ink}` — `#000000`): Headlines and primary body copy on light surfaces.
- **Charcoal** (`{colors.charcoal}` — `#333333`): Secondary body copy and dense table text.
- **Graphite** (`{colors.graphite}` — `#47484f`): Tertiary copy, footer link text, footnote-weight content.
- **Steel** (`{colors.steel}` — `#767881`): Muted captions and metadata.
- **Ash** (`{colors.ash}` — `#707070`): Disabled-button text and inactive state copy.
- **Mute** (`{colors.mute}` — `#7e7e7e`): Placeholder text inside `{component.text-input}`.

### Semantic
- **Focus Ring** (`{colors.focus-ring}` — `#3b82f6`): Browser-default focus outline on inputs and pill buttons. Reserved exclusively for the keyboard-focus signal — never used for interactive icons or copy emphasis.

### Imagery Accent (extracted from in-content gradient art, not used for chrome)
- **Marigold** (`{colors.accent-marigold}` — `#ffea8f`), **Honey** (`{colors.accent-honey}` — `#ffe15b`), **Coral** (`{colors.accent-coral}` — `#ff9365`), **Ember** (`{colors.accent-ember}` — `#c93b00`), **Plum** (`{colors.accent-plum}` — `#8a3a6f`): Recurring stops inside hero artwork, story-card thumbnails, and the GPT-5.5 launch mesh. These never paint a button, divider, or text — they live exclusively inside imagery.

## Typography

### Font Family

The entire system is set in **OpenAI Sans**, the proprietary geometric humanist sans designed for the brand. It has lightly-rounded terminals, a modestly-low x-height, and a single-story `g`. OpenType features `calt` and `liga` are enabled across every text role so contextual alternates and standard ligatures render automatically.

Because OpenAI Sans is proprietary, public implementations should fall back to a similar sans stack. Recommended substitutes (in order): **Söhne**, **Inter** with `font-feature-settings: "ss01" 1`, **General Sans**. After substitution, line-height usually needs a 1–2% increase to compensate for OpenAI Sans's slightly tighter metrics; tracking should remain negative on all sizes ≥ 16px.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 48px | 500 | 1.16 | -1.44px | Hero headlines and full-width section opens |
| `{typography.heading-l}` | 28px | 600 | 1.21 | 0.3px | Major section headings ("Stories", "Recent news") |
| `{typography.heading-m}` | 22px | 500 | 1.26 | -0.22px | Card-title role inside hero feature cards and pricing tiers |
| `{typography.heading-s}` | 18px | 500 | 1.32 | -0.18px | Story-card titles and inline-card headings |
| `{typography.body-lg}` | 17px | 400 | 1.65 | -0.17px | Default body, search input copy, pricing description |
| `{typography.body-md}` | 16px | 400 | 1.50 | -0.16px | Footer links, dense table cells, secondary copy |
| `{typography.label}` | 14px | 500 | 1.0 | 0 | Button text, chip text, nav links |
| `{typography.eyebrow}` | 14px | 500 | 1.0 | 0 | All-caps category eyebrows above story titles (`text-transform: capitalize` is also used) |
| `{typography.caption}` | 13px | 500 | 1.0 | 0 | Footer micro-copy, footnote-style links |

### Principles

- **Tight tracking is the brand voice.** Every body and heading role at 16px or larger applies negative letter-spacing — it makes long headlines and dense lede paragraphs feel sculpted rather than mechanical.
- **One family, eight roles.** The system never reaches for a serif, mono, or accent face. Distinction comes from size, weight, and tracking, not from family contrast.
- **Heading-to-body weight gap stays modest.** Most headings sit at weight 500; only `{typography.heading-l}` rises to 600. The display role stays at 500 — emphasis comes from scale, not weight.
- **Caption and label sizes intentionally land at line-height 1.0** — they are designed for chip and button containers where vertical centering needs to be exact.

## Layout

### Spacing System

- **Base unit:** 8px (`{spacing.xxs}`).
- **Tokens:** `{spacing.xxs}` 8 · `{spacing.xs}` 10 · `{spacing.sm}` 12 · `{spacing.md}` 16 · `{spacing.lg}` 20 · `{spacing.xl}` 24 · `{spacing.xxl}` 32 · `{spacing.section-sm}` 48 · `{spacing.section}` 80 · `{spacing.section-lg}` 112 · `{spacing.section-xl}` 120.
- **Section padding:** `{spacing.section}` (80px) is the default vertical breathing room between content bands. Hero sections open at `{spacing.section-lg}` (112px). Footer top-padding sits at `{spacing.section-xl}` (120px).
- **Card internal padding:** `{spacing.xl}` (24px) for hero feature and research cards; `{spacing.xxl}` (32px) for pricing tier cards.
- **Grid gutters:** `{spacing.xl}` (24px) on desktop story / news / research grids.

### Grid & Container

The marketing pages center on a roughly 1280px max-width container with generous outer gutters. Content grids inside resolve to:

- **Story grid:** 3 columns on desktop, 2 on tablet, 1 on mobile.
- **Recent news grid:** 4 columns on desktop, 2 on tablet, 1 on mobile.
- **Pricing tier grid:** 3 equal-width columns on desktop, stacking to a single column on mobile.
- **Hero composition (homepage):** an asymmetric arrangement — large 2/3-width feature card paired with a 1/3-width vertical stack of two smaller cards.

### Whitespace Philosophy

Whitespace works as a paragraph break between dense content modules. Inside a module, OpenAI packs material tightly — story-card titles butt up directly under their image, pricing-table rows are separated only by 1px `{colors.hairline}`. Between modules, generous 80–120px gaps create the magazine-spread cadence.

## Elevation & Depth

OpenAI's surface system is essentially flat. The only shadow extracted from rendered chrome is a barely-perceptible dual-layer lift used on lifted cards and floating UI:

| Level | Treatment | Use |
|---|---|---|
| Flat | None — just a 1px `{colors.hairline}` border or no border at all | Default cards, nav bar, footer, pricing rows |
| Subtle Lift | `0 4px 6px rgba(0,0,0,0.02), 0 0px 2px rgba(0,0,0,0.05)` | Search-pill float on the homepage hero, sticky elements |

Depth in OpenAI's pages does not come from shadows — it comes from **photography acting as a window**. Story cards and the hero feature card use full-bleed imagery that visually recedes against the surrounding canvas, creating a foreground/background relationship without any shadow at all.

### Decorative Depth

- **Gradient mesh artwork** (the GPT-5.5 launch panel, hero blocks across `chatgpt.com/overview`) functions as the system's primary atmospheric register — soft pastel-to-saturated meshes that tile inside cards.
- **Documentary photography** (people in fields, in workshops) appears in the Stories grid; images are always full-bleed inside their card with no inner padding, sitting directly above a tight title block on canvas.
- **Iconographic illustration** (CyberAgent, Choco brand cards) uses bold flat color blocks with logo lockups — these never bleed into the chrome but stay contained inside their card boundary.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | Inline link surfaces, tight tag chips inside pricing rows |
| `{rounded.sm}` | 6px | Default content cards: story cards, news cards, hero feature cards, research cards, pricing tier cards |
| `{rounded.md}` | 12px | (Reserved — used in nested elements where present) |
| `{rounded.lg}` | 24px | (Reserved larger card variant) |
| `{rounded.xl}` | 40px | Medium pill button (40px tall) |
| `{rounded.full}` | 9999px | Tall pill buttons (52–56px), search input, chips, icon-circle buttons, social-auth buttons |

### Photography Geometry

- **Hero feature card image:** roughly 4:3 ratio, full-bleed inside a 6px (`{rounded.sm}`) card.
- **Story card image:** 3:2 portrait-friendly ratio, image fills the top 70% of the card, title and metadata underneath on canvas.
- **Recent news image:** square (1:1), title underneath.
- **Research card art:** square (1:1) on a 6px-rounded soft-cloud background — these cards differ from story cards by sitting on `{colors.soft-cloud}` instead of canvas, creating a subtle group within the page.
- **Brand icon cards (Choco, CyberAgent):** square with the logo centered on a saturated single-color background — usually reaching to the edge of the 6px-rounded container.

## Components

> **No hover states documented.** Per system-wide policy, every component below documents only Default and Pressed/Disabled where genuinely extracted.

### Buttons

**`button-primary`** — primary CTA (e.g., "Continue" on the login form, in-card primary actions).
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.label}`, padding `{spacing.md}` (16px) horizontal × 14px vertical, height 48px, rounded `{rounded.full}`.

**`button-primary-disabled`**
- Background `{colors.ash}`, text `{colors.on-primary}`, otherwise identical to default.

**`button-secondary`** — utility action (filter chip-as-button, "Get started" pill in nav-adjacent contexts).
- Background `{colors.soft-cloud}`, text `{colors.ink}`, type `{typography.label}`, padding `{spacing.lg}` 20px horizontal × 12px vertical, height 40px, rounded `{rounded.full}`.

**`button-outline`** — social-auth buttons on the login page, "Explore stories" style links.
- Background `{colors.canvas}`, text `{colors.ink}`, type `{typography.label}`, 1px border `{colors.hairline}`, height 52px, rounded `{rounded.full}`.

**`button-icon-circle`** — circular icon button (search dismiss, modal close, mobile-nav toggle).
- Background `{colors.soft-cloud}`, icon `{colors.ink}`, size 40×40px, rounded `{rounded.full}`.

**`category-chip`** — quick-prompt suggestions ("Help me make a meal plan", "Help me get a job") under the homepage search input.
- Background `{colors.soft-cloud}`, text `{colors.ink}`, type `{typography.label}`, padding 10×16px, height 36px, rounded `{rounded.full}`.

### Inputs & Forms

**`search-pill`** — the homepage prompt input ("What can I help with?").
- Background `{colors.canvas}`, 1px border `{colors.hairline}`, text `{colors.ink}`, placeholder `{colors.mute}`, type `{typography.body-lg}`, padding `{spacing.md}` 16px, height 56px, rounded `{rounded.full}`. Often paired with a trailing right-aligned `button-icon-circle` for submit and an interior left-aligned icon for the prompt mode.

**`text-input`** + **`text-input-focused`** — login email field, support and signup forms.
- Background `{colors.canvas}`, 1px border `{colors.hairline}`, padding `{spacing.md}` 16px × `{spacing.md}`, height 56px, rounded `{rounded.full}`. Focused variant adds a 2px outline of `{colors.focus-ring}`.

**`social-auth-button`** — "Continue with Google / Apple / Microsoft / phone" stack on `/login`.
- Background `{colors.canvas}`, 1px border `{colors.hairline}`, brand icon flush-left, label `{typography.label}` centered, height 52px, rounded `{rounded.full}`.

### Cards & Containers

**`hero-feature-card`** — homepage hero spotlight (the "Introducing GPT-5.5" panel).
- Background `{colors.canvas}`, full-bleed gradient mesh imagery occupies the top portion, title `{typography.heading-m}` and supporting copy below on canvas, padding `{spacing.xl}` 24px around copy zone, rounded `{rounded.sm}` 6px.

**`story-card`** — the Stories grid (documentary photo + headline cards).
- Background `{colors.canvas}`, image flush to card edges and rounded along the top corners only (matching the card's 6px corner), title `{typography.heading-s}` + eyebrow `{typography.eyebrow}` underneath with `{spacing.sm}` 12px gap, rounded `{rounded.sm}`.

**`recent-news-card`** — homepage "Recent news" 4-up grid.
- Background `{colors.canvas}`, square (1:1) thumbnail at top, headline `{typography.body-md}` directly underneath, no card border. Effectively borderless cards arranged on a shared canvas.

**`research-card`** — "Latest research" cards on the homepage.
- Background `{colors.soft-cloud}`, abstract square illustration, title `{typography.heading-s}`, padding `{spacing.xl}` 24px, rounded `{rounded.sm}` 6px. The soft-cloud surface differentiates these cards from the canvas-on-canvas story / news cards above.

**`benefit-icon-card`** — "/business" feature cards (Enable your workforce / Build AI-native products / Educate guide grade…).
- Background `{colors.canvas}`, leading icon at 32px, title `{typography.heading-s}`, body `{typography.body-md}`, rounded `{rounded.sm}`, padding `{spacing.xl}` 24px.

**`pricing-tier-card`** — "/business/chatgpt-pricing" tier columns (Business / Business Enterprise / Enterprise).
- Background `{colors.canvas}`, 1px border `{colors.hairline}`, header eyebrow + tier name set in `{typography.heading-m}`, price set in `{typography.display}` size when displayed, feature checklist below using `{typography.body-md}` rows separated by `{spacing.md}` 16px, rounded `{rounded.sm}`, padding `{spacing.xxl}` 32px.

**`pricing-feature-row`** — feature comparison table rows.
- Background `{colors.canvas}` alternating with no fill, label column uses `{typography.body-md}` `{colors.charcoal}`, value columns center-align checkmarks or per-tier text. 1px `{colors.hairline}` divider between rows.

### Navigation

**`top-nav`** (Desktop)
- Background `{colors.canvas}`, height 64px, padding `{spacing.md}`. Left: OpenAI wordmark. Center: top-level link list (Research, Stories, Business, ChatGPT, Sora, API Platform) in `{typography.label}`. Right: "Log in" + "Sign up" pair, the latter rendered as a `button-secondary`. No accent color, no active-tab indicator beyond text weight.

**Top Nav (Mobile)**
- Collapses to: wordmark left, hamburger right (rendered as `button-icon-circle`). The full link list replaces the page on tap — no flyout drawer, just a full-page modal.

### Composition Components

**`bottom-cta-band`** — homepage closing "Get started with ChatGPT" panel.
- Background `{colors.soft-cloud}`, full-width within container, title centered in `{typography.heading-l}`, single primary CTA below, padding `{spacing.section-sm}` 64px vertical. The only large color block in the chrome — and it stays soft-cloud, never pivots to brand color.

**`footer`** — site-wide footer.
- Background `{colors.canvas}`, multi-column link list (5–6 columns of category headings), each category title in `{typography.label}` `{colors.ink}`, link rows in `{typography.body-md}` `{colors.charcoal}`. Wordmark anchors the bottom row alongside legal copy in `{typography.caption}` `{colors.steel}`. 1px `{colors.hairline}` separator above the footer band.

## Do's and Don'ts

### Do
- Reserve `{colors.primary}` for primary CTAs, headlines, and the wordmark — let everything else read in canvas + soft-cloud.
- Keep all interactive controls (buttons, inputs, chips, social-auth) on `{rounded.full}`. The pill is the system's recognition shape.
- Use `{rounded.sm}` (6px) for content cards. The contrast between pill controls and softly-cornered cards is the structural signature.
- Set every text role in `{typography.display}`–`{typography.body-md}` with negative tracking — tightness is the brand voice.
- Let imagery carry color. Story-card photos, hero gradient meshes, and brand-icon illustrations supply every chromatic note.
- Keep section breathing room generous (`{spacing.section}` 80px or larger). Density inside a section is fine — density between sections is not.
- Anchor pricing pages on canvas + hairline rows. Comparison tables should never gain accent color.

### Don't
- Don't introduce an accent CTA color. Black is the system's primary; no blue / green / brand-color buttons.
- Don't use shadows for elevation — borders or canvas-on-soft-cloud surface shifts handle hierarchy.
- Don't apply `{rounded.full}` to content cards — only to controls. Mixing the two destroys the editorial tone.
- Don't tighten section padding below 48px (`{spacing.section-sm}`) — the magazine cadence depends on the breathing room.
- Don't introduce a serif or monospace face. The system is OpenAI Sans across every role.
- Don't paint chrome with the imagery accent palette (Marigold, Honey, Coral, Ember, Plum). Those colors live inside content art only.

## Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| 2XL | 1536px | Max content width caps; outer gutters expand |
| XL | 1280px | Default desktop layout |
| LG | 1024px | Story / news grids drop a column; nav stays horizontal |
| MD | 768px | Top nav collapses to hamburger; pricing tiers stack |
| SM | 640px | Mobile single-column layout, full-width cards |

### Touch Targets

All `{component.button-primary}`, `{component.button-secondary}`, `{component.button-outline}`, and `{component.button-icon-circle}` clear the WCAG AAA 44×44 target. Buttons are 40–56px tall; icon-circle controls are 40×40. Search pills and text inputs clear comfortably at 56px.

### Collapsing Strategy

- **Top nav** collapses at MD: link list disappears, wordmark + `{component.button-icon-circle}` remain. Tap opens a full-page mobile menu.
- **Hero composition** stacks at MD: the asymmetric 2/3 + 1/3 layout becomes a single column, with the feature card on top.
- **Story grid** moves from 3 → 2 → 1 columns at LG / MD / SM.
- **Recent news grid** moves from 4 → 2 → 1 columns at LG / MD / SM.
- **Pricing tiers** stack at MD with full-width cards; the comparison table converts to a vertical per-tier accordion on SM.
- **Footer** moves from 5–6 columns to 2 columns at MD, then collapses to a stacked accordion on SM.

### Image Behavior

Images are always full-bleed inside their card and respect the parent card's 6px corner-rounding only on the top edge for top-aligned imagery. Hero gradient-mesh art scales proportionally; documentary photos crop center on smaller breakpoints to preserve subject framing. No art-direction swap is used — the same image asset is responsively scaled.

## Iteration Guide

1. Default to OpenAI Sans across every text role; reach for `{typography.label}` for any chip or button text.
2. Start every new chrome surface from `{colors.canvas}` or `{colors.soft-cloud}`. If you find yourself wanting an accent color, that energy belongs inside imagery instead.
3. Pick `{rounded.full}` for controls and `{rounded.sm}` for content cards — never mix.
4. When laying out a new section, set vertical padding from `{spacing.section}`, `{spacing.section-lg}`, or `{spacing.section-xl}`. Anything tighter belongs to nested groupings inside a section.
5. Keep primary CTAs scarce. If two `{component.button-primary}` instances appear in one viewport, downgrade one to `{component.button-secondary}`.
6. New variants (`-pressed`, `-focused`, `-disabled`) should be added as separate front-matter component entries — never inlined into prose.

## Known Gaps

- Active / pressed state colors for `{component.button-primary}` are not separately documented; they were not visible as a distinct extracted state.
- Form validation (error messaging color, tone) is not visible on the captured surfaces — the login form uses email-only single-step validation with no inline error rendering until submission.
- The OpenAI dashboard / Platform application surface (post-login `platform.openai.com` UI) is outside this extraction; this document covers the marketing surface and the public login chrome only.
