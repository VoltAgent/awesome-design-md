---
version: "DESIGN.md Pro"
name: Basecamp Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/basecamp"
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Basecamp. Keep the analyzedBy, source and license lines when copying or sharing this file.
description: An analysis of Basecamp's design language — a plain-spoken, document-like marketing system built on a rotating pastel canvas, a single blue action colour, and a yellow marker-pen highlight that does the work most brands hand to headlines. Type is a fully fluid Graphik scale with no fixed steps, surfaces are white sheets floating on tinted paper, and depth comes from stacked low-opacity shadow rings rather than borders. Two monospace faces handle attribution and controls, and the whole system carries a first-class dark mode in which the yellow marker flips to purple.

colors:
  primary: "#2377d2"
  on-primary: "#ffffff"
  highlight: "#ffdc74"
  highlight-dark: "#5d4186"
  orange: "#ff5229"
  red: "#dd5942"
  green: "#19874d"
  canvas: "#f5faf6"
  canvas-lilac: "#fcf7ff"
  canvas-peach: "#fff9f5"
  canvas-sky: "#f5f9ff"
  canvas-rose: "#fef3f3"
  canvas-grey: "#f6f6f6"
  surface: "#ffffff"
  surface-tint: "#f4f5f5"
  surface-selected: "#eff5fc"
  surface-flag: "#e4eef9"
  off-white: "#e1e5e8"
  hairline: "#eaebec"
  ring: "#f0f0f0"
  ink: "#29353c"
  ink-muted: "#6d767b"
  ink-deep: "#1b2930"
  ink-deeper: "#131f25"
  ink-deepest: "#0b151b"
  black: "#000000"
  error: "#dd5942"

typography:
  display:
    fontFamily: Graphik
    fontSize: 41.9054px
    fontWeight: 600
    lineHeight: 48.1913px
    letterSpacing: -0.942872px
  heading:
    fontFamily: Graphik
    fontSize: 38.0952px
    fontWeight: 600
    lineHeight: 43.8095px
    letterSpacing: -0.857142px
  subheading:
    fontFamily: Graphik
    fontSize: 26.6674px
    fontWeight: 600
    lineHeight: 34.6676px
    letterSpacing: -0.600016px
  title:
    fontFamily: Graphik
    fontSize: 19.0483px
    fontWeight: 600
    lineHeight: 28.5725px
    letterSpacing: -0.357156px
  body-lg:
    fontFamily: Graphik
    fontSize: 19.0483px
    fontWeight: 400
    lineHeight: 28.5725px
    letterSpacing: -0.357156px
  body-md:
    fontFamily: Graphik
    fontSize: 17.1432px
    fontWeight: 400
    lineHeight: 25.7148px
    letterSpacing: -0.321435px
  body:
    fontFamily: Graphik
    fontSize: 15.2381px
    fontWeight: 400
    lineHeight: 22.8571px
    letterSpacing: -0.285714px
  body-strong:
    fontFamily: Graphik
    fontSize: 15.2381px
    fontWeight: 600
    lineHeight: 22.8571px
    letterSpacing: -0.285714px
  button-md:
    fontFamily: Graphik
    fontSize: 17.1432px
    fontWeight: 500
    lineHeight: 25.7148px
    letterSpacing: -0.321435px
  button-sm:
    fontFamily: Graphik
    fontSize: 15.2381px
    fontWeight: 500
    lineHeight: 22.8571px
    letterSpacing: -0.285714px
  label:
    fontFamily: Graphik
    fontSize: 13.333px
    fontWeight: 500
    lineHeight: 19.9994px
    letterSpacing: -0.149996px
  caption:
    fontFamily: Graphik
    fontSize: 13.333px
    fontWeight: 600
    lineHeight: 17.3328px
    letterSpacing: -0.149996px
  micro:
    fontFamily: Graphik
    fontSize: 12.9524px
    fontWeight: 600
    lineHeight: 12.9524px
    letterSpacing: -0.145714px
  numeral:
    fontFamily: Graphik
    fontSize: 27.4285px
    fontWeight: 400
    lineHeight: 27.4285px
    letterSpacing: 0
  mono-caps:
    fontFamily: Monaspace
    fontSize: 13.333px
    fontWeight: 400
    lineHeight: 13.333px
    letterSpacing: 0
  mono-sm:
    fontFamily: Monaspace
    fontSize: 11.4293px
    fontWeight: 400
    lineHeight: 11.4293px
    letterSpacing: 0
  mono-control:
    fontFamily: Berkeley Mono
    fontSize: 19.0483px
    fontWeight: 400
    lineHeight: 19.0483px
    letterSpacing: 0

rounded:
  none: 0px
  xxs: 2.66659px
  xs: 4.95238px
  sm: 5.71428px
  md: 6.4287px
  lg: 7.61904px
  xl: 8.5716px
  xxl: 11.4286px
  xxxl: 12.8574px
  full: 9999px

spacing:
  xs: 9.14px
  sm: 12.19px
  md: 15.24px
  neutral: 22.86px
  lg: 30.48px
  xl: 45.71px
  xxl: 91.43px
  xxxl: 121.9px
  section: 182.86px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    height: 76
    padding: "{spacing.xxl}"

  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 12.1905px 14.4762px
    height: 36

  button-page:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 13.7146px 16.286px

  button-signup:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.xl}"
    padding: 21.429px 21.429px 21.429px 62.1441px
    height: 50

  button-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.sm}"
    padding: 12.1905px 14.4762px
    height: 36

  carousel-control:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-control}"
    rounded: "{rounded.none}"
    padding: 1.9px

  highlight-mark:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"

  link-inline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.title}"

  link-intro:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"

  product-figure:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"

  video-trigger:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.xxl}"
    padding: 0

  cta-panel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.xxxl}"
    padding: 25.71px
    width: 286
    height: 96

  date-badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.lg}"

  date-badge-header:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-primary}"
    typography: "{typography.micro}"
    rounded: "{rounded.none}"
    padding: 5.18095px 0px

  testimonial-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    width: 286

  quote-card:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xxl}"
    padding: 36.5714px

  plan-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 15.2381px 15.2381px 15.2381px 40.7619px

  plan-row-selected:
    backgroundColor: "{colors.surface-selected}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: 15.2381px 15.2381px 15.2381px 40.7619px

  plan-panel:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xxl}"

  plan-badge:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xxs}"
    padding: 0.333324px 5.16652px

  plan-badge-dim:
    backgroundColor: "{colors.surface-flag}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xxs}"
    padding: 0.333324px 5.16652px

  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"

  path-thumb:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-caps}"
    rounded: "{rounded.none}"
    padding: 0px 0px 45.7142px

  path-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xxl}"

  status-dot:
    backgroundColor: "{colors.green}"
    size: 8

  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "{spacing.xxl}"

  # ─── Examples (illustrative) ───
  ex-pricing-tier:
    description: "Default pricing tier card — a white sheet on the page tint, taking quote-card chrome."
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"
  ex-pricing-tier-featured:
    description: "Promoted tier — polarity-flipped to an ink fill with light text, inverting in dark mode."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"
  ex-product-selector:
    description: "What's-included summary card, since the brand sells subscriptions rather than variant goods."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.lg}"
  ex-cart-drawer:
    description: "Subscription summary with hairline-ruled line items, not a literal cart."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.lg}"
    item-divider: "{colors.hairline}"
  ex-app-shell-row:
    description: "Sidebar nav row; the active state is marked by a primary-coloured indicator."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm} {spacing.md}"
  ex-data-table-cell:
    description: "Data-table header and cell chrome — caption-weight headers over default body cells."
    headerBackground: "{colors.surface}"
    headerTypography: "{typography.caption}"
    bodyTypography: "{typography.body}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.hairline}"
  ex-auth-form-card:
    description: "Sign-in card reusing plan-row chrome for its fields and button-page for its action."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"
  ex-modal-card:
    description: "Modal dialog surface on quote-card chrome, lifted to elevation level 3."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame on a white sheet."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"
    captionTypography: "{typography.body-md}"
  ex-toast:
    description: "Toast surface at quote-card shape with the level-3 shadow ramp."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.md} {spacing.neutral}"
    typography: "{typography.body}"

---


## Overview

Basecamp's marketing surface reads like a well-set memo rather than a software landing page. There is no hero gradient, no glassmorphism, no floating dashboard collage bleeding off the edge of the viewport. Instead there is a tinted sheet of paper, a column of plain sentences, and a yellow marker running under the words that matter. The design's whole argument is that the product is unfussy, so the page refuses to be fussy either.

The most distinctive move is the canvas itself. Rather than committing to one background colour, the system defines six near-white tints — mint `{colors.canvas}`, lilac `{colors.canvas-lilac}`, peach `{colors.canvas-peach}`, sky `{colors.canvas-sky}`, rose `{colors.canvas-rose}` and neutral `{colors.canvas-grey}` — and paints the page in one of them. Every tint sits above 0.97 lightness, so the shift reads as paper stock rather than as branding; the same page can feel faintly warm or faintly cool without a single component changing. White `{colors.surface}` sheets then float on top of that tint, and the contrast between the two is the only elevation cue the system needs before shadows are involved.

Colour discipline is severe. Exactly one hue does work: blue `{colors.primary}`, used for every actionable thing — the nav signup pill, in-page trial buttons, inline links, and the solid CTA panel that closes the testimonial grid. Everything else in the palette is either ink, paper, or a single-purpose signal: `{colors.red}` caps a date badge, `{colors.orange}` marks one pricing tier, `{colors.green}` is a status dot and nothing else. That leaves the yellow `{colors.highlight}` marker free to be the loudest thing on the page, which is exactly the point — Basecamp emphasises customer sentences, not its own headlines.

**Key Characteristics:**
- Six interchangeable near-white canvas tints (`{colors.canvas}` through `{colors.canvas-grey}`), all above 0.97 lightness, so the page's mood shifts without any component redesign.
- A yellow marker-pen highlight (`{highlight-mark}`) applied to customer quotes at `{typography.body-strong}` — the system's single loudest gesture, and it is spent on other people's words.
- One action colour only: `{colors.primary}` carries every button, link, and CTA surface; no secondary accent competes with it.
- A fully fluid type scale — every size is `max(rem-floor, vw)`, so there are no typographic breakpoints, only a floor that protects small screens.
- Tight negative tracking that scales with size: display type at -0.0225em, body at -0.01875em, small text loosened to -0.01125em.
- Depth from stacked five-layer shadow ramps plus a 1px inset ring, never from a drawn border.
- Two monospace faces with separate jobs — Monaspace for attribution (`{typography.mono-caps}`), Berkeley Mono for interface controls (`{typography.mono-control}`).
- A first-class dark mode in which the canvas drops to `{colors.ink-deepest}` and the yellow marker flips to purple `{colors.highlight-dark}`.

## Colors

### Brand & Accent
- **Basecamp Blue** (`{colors.primary}` — #2377d2): the only action colour. Nav signup pill, in-page trial buttons, inline and footer links, the video-tour CTA, and the solid closing CTA panel. Nothing decorative is ever painted in it.
- **On Primary** (`{colors.on-primary}`): white text and icons on every blue surface.
- **Marker Yellow** (`{colors.highlight}` — #ffdc74): the highlight span behind key phrases inside customer quotes. Full-bleed rectangle, no radius, ink text at `{typography.body-strong}`.
- **Marker Purple** (`{colors.highlight-dark}` — #5d4186): the dark-mode substitution for marker yellow. In dark contexts the highlight token repoints here, so the emphasis gesture survives without glaring.
- **Signal Orange** (`{colors.orange}` — #ff5229): the recommended-tier badge on the pricing selector. One badge, one page.
- **Signal Red** (`{colors.red}` — #dd5942): the month cap on a class date badge, and the star glyphs in the testimonial grid.
- **Status Green** (`{colors.green}` — #19874d): the operational status dot in the footer. Deliberately never a button or a heading.

### Surface
- **Canvas — Mint** (`{colors.canvas}` — #f5faf6): the default page tint.
- **Canvas — Lilac** (`{colors.canvas-lilac}` — #fcf7ff), **Peach** (`{colors.canvas-peach}` — #fff9f5), **Sky** (`{colors.canvas-sky}` — #f5f9ff), **Rose** (`{colors.canvas-rose}` — #fef3f3), **Neutral** (`{colors.canvas-grey}` — #f6f6f6): the five sibling tints. Any one may carry a page; components are unaffected.
- **Sheet** (`{colors.surface}`): white, used for every card, panel, badge and paper stack that sits above the canvas.
- **Tinted Sheet** (`{colors.surface-tint}` — #f4f5f5): ink at 5% over white. The quiet quote card on the pricing page.
- **Selected Sheet** (`{colors.surface-selected}` — #eff5fc): blue at 7.5% over white. The chosen row in the pricing selector.
- **Flag Wash** (`{colors.surface-flag}` — #e4eef9): blue at 12.5% over white, the fill behind the quieter of the two tier flags.
- **Off White** (`{colors.off-white}` — #e1e5e8): the pricing detail panel's fill, and the primary text colour in dark mode.
- **Hairline** (`{colors.hairline}` — #eaebec): ink at 10% over white, drawn as a 1px rule. The only divider in the system, used between FAQ rows.
- **Ring** (`{colors.ring}` — #f0f0f0): black at ~6% over white, the 1px inset ring that outlines cards instead of a border.

### Text
- **Ink** (`{colors.ink}` — #29353c): every heading and every body sentence. A desaturated blue-black, never pure black.
- **Ink Muted** (`{colors.ink-muted}` — #6d767b): secondary lines, sub-captions, disabled feature rows.
- **Ink Deep** (`{colors.ink-deep}` — #1b2930): the elevated card surface in dark mode.
- **Ink Deeper** (`{colors.ink-deeper}` — #131f25): the intermediate panel surface in dark mode.
- **Ink Deepest** (`{colors.ink-deepest}` — #0b151b): the dark-mode page canvas.
- **Black** (`{colors.black}`): never a text or fill colour. It exists solely as the base of every shadow, always at 4–50% alpha.

### Semantic
- **Error** (`{colors.error}` — #dd5942): shares the signal red used on excluded-feature markers in the pricing panel.
- **Success** (`{colors.green}`): the status indicator.

## Typography

### Font Family

Graphik carries the entire interface — headings, body, buttons, captions — with `sans-serif` as the fallback. There is no serif anywhere. Two monospace faces divide the remaining work: **Monaspace** sets attribution metadata (customer names and companies beneath the journey thumbnails), and **Berkeley Mono** sets interface controls (the `←` and `→` carousel arrows). Keeping controls and attribution in different mono faces is unusual and deliberate — one is content, one is chrome.

The scale is **fully fluid**. Every step is expressed as `max(rem-floor, vw)`: the viewport-relative term drives the size on anything wider than a phone, and the rem floor prevents collapse below it. The practical consequence is that there are no typographic breakpoints at all — text scales continuously from the floor upward, and the px values recorded in the table below are the resolved sizes at a 1440px viewport.

Tracking is negative and proportional. Display and heading roles run at -0.0225em, the standard body and title roles at -0.01875em, and small text opens back up to -0.01125em so captions stay legible.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 41.9054px | 600 | 48.1913px | -0.942872px | Page h1 |
| `{typography.heading}` | 38.0952px | 600 | 43.8095px | -0.857142px | Section h2 |
| `{typography.subheading}` | 26.6674px | 600 | 34.6676px | -0.600016px | Sub-section h2 |
| `{typography.title}` | 19.0483px | 600 | 28.5725px | -0.357156px | Inline links, plan names, footer links |
| `{typography.body-lg}` | 19.0483px | 400 | 28.5725px | -0.357156px | Question-list rows |
| `{typography.body-md}` | 17.1432px | 400 | 25.7148px | -0.321435px | FAQ questions, path narrative |
| `{typography.body}` | 15.2381px | 400 | 22.8571px | -0.285714px | Default prose, quotes |
| `{typography.body-strong}` | 15.2381px | 600 | 22.8571px | -0.285714px | Highlighted phrases, hero link list |
| `{typography.button-md}` | 17.1432px | 500 | 25.7148px | -0.321435px | Page and signup buttons |
| `{typography.button-sm}` | 15.2381px | 500 | 22.8571px | -0.285714px | Nav buttons |
| `{typography.label}` | 13.333px | 500 | 19.9994px | -0.149996px | Tier flags |
| `{typography.caption}` | 13.333px | 600 | 17.3328px | -0.149996px | Quote attribution |
| `{typography.micro}` | 12.9524px | 600 | 12.9524px | -0.145714px | Badge caps, date-badge month |
| `{typography.numeral}` | 27.4285px | 400 | 27.4285px | 0 | Date-badge day number |
| `{typography.mono-caps}` | 13.333px | 400 | 13.333px | 0 | Attribution name, uppercase |
| `{typography.mono-sm}` | 11.4293px | 400 | 11.4293px | 0 | Attribution company |
| `{typography.mono-control}` | 19.0483px | 400 | 19.0483px | 0 | Carousel arrows |

### Principles

Weight does the separating, not size. The gap between `{typography.body}` and `{typography.body-strong}` is 100 units of weight at identical size, and that single contrast carries the hero link list, the highlighted quote phrases, and every emphasised clause in running prose. Headings then jump a long way — from 19px to 38px with nothing in between at weight 600 — which produces the memo-like rhythm: a big statement, then ordinary text, with no intermediate "sub-sub-heading" tier to soften the drop.

Line height is tight where type is large (display sits at roughly 1.15) and opens to 1.5 for body, so long prose columns stay readable while headlines stay compact.

### Note on Font Substitutes

Graphik is a licensed face. **Inter** is the closest widely-available substitute for weights 400–600, though it runs slightly wider — reduce tracking by a further 0.005em to match Graphik's set width. For the two monospace roles, **JetBrains Mono** substitutes well for Berkeley Mono's control glyphs, and **IBM Plex Mono** is a reasonable stand-in for Monaspace at caption sizes. All substitutions should keep the uppercase transform and zero tracking on `{typography.mono-caps}`.

## Layout

### Spacing System

- **Base unit**: the scale is em-relative, anchored to the fluid root size. At a 1440px viewport the resolved steps are:
- **Tokens**: `{spacing.xs}` 9.14px · `{spacing.sm}` 12.19px · `{spacing.md}` 15.24px · `{spacing.neutral}` 22.86px · `{spacing.lg}` 30.48px · `{spacing.xl}` 45.71px · `{spacing.xxl}` 91.43px · `{spacing.xxxl}` 121.9px · `{spacing.section}` 182.86px
- **Universal rhythm constant**: `{spacing.xxl}` (91.43px, exactly 6em) is the page gutter on every page analysed. It sets the horizontal inset of `{nav-bar}`, the top padding of the intro block, and all four sides of `{footer}`. If one number defines the layout, it is this one.
- **Card interiors** run much tighter: `{quote-card}` at 36.5714px, `{cta-panel}` at 25.71px, `{plan-row}` at 15.2381px with a 40.7619px left inset to clear the radio control.

Because spacing is em-based and the root size is fluid, every gap scales with the viewport in lockstep with the type — the page never has to re-tune its rhythm at a breakpoint.

### Grid & Container

Content sits in a centred column inset by `{spacing.xxl}` from each edge. Two grids recur: a four-up testimonial grid of 286px cells, and a two-column prose layout that pins a bold heading in the left column against a body column on the right. The heading column is narrower and its text is set at `{typography.heading}` while the right column runs at `{typography.body}` — a deliberate imbalance that makes the page scan as a series of questions and answers.

The pricing selector inverts the usual tier grid: instead of three side-by-side cards, it is one sheet split into a radio list on the left and a single detail panel on the right, with only the right edge rounded (`{plan-panel}` carries radius on its right corners only, so the two halves read as one object).

### Whitespace Philosophy

Space is used to separate arguments, not to decorate. Section gaps are large — up to `{spacing.section}` — while intra-component spacing is tight, so each block reads as a dense paragraph of thought with a long pause after it. Nothing is centred except the pricing and paths page headers; body prose is left-aligned and ragged right throughout, which is what gives the pages their document feel.

### Responsive Strategy

#### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Small phone | 22.5em (360px) | Baseline single column; nav collapses to logo plus signup pill |
| Phone | 23.4375em (375px) | Hero link list spacing adjusts |
| Large phone | 25em (400px) | Testimonial grid remains 1-up |
| Phablet | 30em (480px) | Testimonial grid moves to 2-up |
| Tablet | 48em (768px) | Two-column prose layout engages; pricing selector splits into list plus panel |
| Desktop | 64em (1024px) | Testimonial grid reaches 4-up; full `{spacing.xxl}` gutters apply |

Breakpoints are declared in `em`, so they respond to the user's own font-size preference rather than to raw device pixels. Note how few there are for type: because the scale is fluid, these breakpoints reorganise *layout* only — no font size is redefined at any of them.

The system additionally branches on capability rather than width: `(pointer: coarse)` and `(hover: none)` adjust touch affordances, `(prefers-reduced-motion: reduce)` disables the scroll and carousel motion, and `(prefers-color-scheme: dark)` switches the entire palette.

#### Touch Targets

`{button-primary}` and `{button-text}` are 36px tall — below the 44px WCAG AAA target — but they sit in the desktop nav where pointer input is assumed. The touch-facing CTAs are correctly sized: `{button-signup}` is 50px tall, and `{cta-panel}` presents a 286×96px tap area. Under `(pointer: coarse)` the nav controls should be padded to at least 44px; the surrounding row has the vertical room for it within the 76px `{nav-bar}` height.

#### Collapsing Strategy

The nav never becomes a hamburger — it holds only a wordmark, `{button-text}`, and `{button-primary}`, so it survives at any width by dropping the gutter. The two-column prose blocks stack heading-above-body below 48em. The four-up testimonial grid steps 4 → 2 → 1. The pricing selector stacks its radio list above the detail panel, at which point `{plan-panel}`'s right-only radius should become a full radius so the stacked panel does not read as a severed half.

#### Image Behavior

Product screenshots sit in `{product-figure}` at `{rounded.sm}` with no border, letting the shadow ring do the framing. The journey thumbnails in `{path-thumb}` are fixed-ratio squares in a horizontally scroll-snapped row with `{carousel-control}` arrows — content overflows deliberately rather than wrapping. Illustrative diagrams inside `{path-sheet}` are inline SVG, so they scale with the sheet rather than resampling.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Canvas tint, no shadow | Page background |
| 1 | 1px inset ring at ~6% black plus a five-stop shadow ramp at 4% | `{product-figure}`, resting cards |
| 2 | 1px inset ring at ~11% black plus the same 4% ramp | `{date-badge}` |
| 3 | Five-stop shadow ramp at 10%, no ring | `{video-trigger}`, `{cta-panel}`, `{button-signup}` |
| 4 | Five-stop ramp at 5%, softened | Intro media frame |
| 5 | Five-stop ramp escalating 10% → 50% | Play control on video surfaces |

Every shadow in the system is built the same way: five stacked offsets at increasing blur and increasing negative spread, all in `{colors.black}` at a single shared alpha. The negative spread is what keeps them from muddying — each layer is pulled in tighter than the last, so the result is a soft ambient pool directly beneath the element rather than a drop shadow with a visible edge. Changing the ramp's alpha is the only thing that distinguishes one elevation from the next.

Borders are almost entirely absent. Where an edge is needed the system uses an *inset* ring inside the shadow stack rather than a `border` property, so the edge never affects layout box size. The single exception is the FAQ list, which draws a real 1px `{colors.hairline}` rule between rows.

### Decorative Depth

The paths page stacks two or three offset white sheets behind the active `{path-sheet}`, producing a physical paper-stack effect with no shadow beyond each sheet's own. It is the only illustrative depth device in the system, and it earns its place by matching the page's subject: a sequence of documents. Elsewhere the dotted meander line connecting tool icons inside the sheet is drawn as a stroke, not an image, so it inherits `{colors.ink}` and adapts to dark mode automatically.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | `{highlight-mark}`, `{faq-row}`, `{path-thumb}`, `{carousel-control}`, `{date-badge-header}` |
| `{rounded.xxs}` | 2.66659px | `{plan-badge}`, `{plan-badge-dim}` |
| `{rounded.xs}` | 4.95238px | Inline images |
| `{rounded.sm}` | 5.71428px | `{button-primary}`, `{button-text}`, `{product-figure}` |
| `{rounded.md}` | 6.4287px | `{button-page}` |
| `{rounded.lg}` | 7.61904px | `{date-badge}`, `{plan-row}`, `{plan-row-selected}` |
| `{rounded.xl}` | 8.5716px | `{button-signup}` |
| `{rounded.xxl}` | 11.4286px | `{video-trigger}`, `{quote-card}`, `{plan-panel}`, `{path-sheet}` |
| `{rounded.xxxl}` | 12.8574px | `{cta-panel}` |
| `{rounded.full}` | 9999px | Circular status and control glyphs |

The radius scale looks irregular in px but is perfectly regular in em: the root value is `0.75em`, and each component resolves it against its own font size. A 15.2381px button lands at 5.71428px, a 17.1432px button at 6.4287px, and a 17.1432px surface using the full `0.75em` lands at 12.8574px. **Radius therefore tracks type size, not a fixed ladder** — larger text always carries a proportionally larger corner. When implementing, prefer expressing radius in `em` and let it fall out, rather than hard-coding these px values.

Radius is never applied to text emphasis. `{highlight-mark}` is a hard-edged rectangle, which is precisely what makes it read as a marker stroke rather than a chip.

### Photography Geometry

There is very little photography. Product imagery is screenshot content in `{product-figure}`, presented at natural aspect ratio and never cropped to a fixed ratio. Author and customer avatars are small circles at `{rounded.full}`. The video CTAs pair a landscape thumbnail with an inline label inside a single blue `{video-trigger}` surface — the image is inset within the button rather than sitting above it, which is why the trigger carries `padding: 0`.

## Components

> Every component below documents its Default state only. Variants that were separately extracted — `{plan-row-selected}` — live as their own entries in the `components:` front matter.

### Buttons

**`button-primary`** — the nav signup pill, and the system's canonical action.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button-sm}`, padding `12.1905px 14.4762px`, rounded `{rounded.sm}`, height 36px.

**`button-page`** — in-page trial and conversion CTAs on the pricing and paths pages.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button-md}`, padding `13.7146px 16.286px`, rounded `{rounded.md}`.

**`button-signup`** — the large signup CTA, carrying a leading icon.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button-md}`, rounded `{rounded.xl}`, height 50px. Padding is deliberately asymmetric at `21.429px 21.429px 21.429px 62.1441px` — the oversized left inset reserves room for the icon. Elevation level 3.

**`button-text`** — the quiet sign-in action beside `{button-primary}`.
- Transparent over `{colors.canvas}`, text `{colors.ink}`, type `{typography.button-sm}`, padding `12.1905px 14.4762px`, rounded `{rounded.sm}`, height 36px. It carries the same shape as `{button-primary}` so the pair reads as one control group with one of them promoted.

**`carousel-control`** — the `←` / `→` arrows stepping the journey thumbnails.
- Transparent, text `{colors.ink}`, type `{typography.mono-control}`, rounded `{rounded.none}`, padding `1.9px` on the leading edge only. Set in Berkeley Mono so the arrow glyphs match the face's own metrics rather than being icon fonts.

### Cards & Containers

**`cta-panel`** — the solid blue block that closes the testimonial grid, occupying one grid cell.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.button-md}`, rounded `{rounded.xxxl}`, padding `25.71px`, 286×96px. Elevation level 3. Unlike the typical "read more" text link, this promotes the overflow action to a full colour block that sits *inside* the grid it summarises.

**`video-trigger`** — the tour CTA pairing a thumbnail with a label.
- Background `{colors.primary}`, text `{colors.on-primary}`, type `{typography.body}`, rounded `{rounded.xxl}`, padding `0`. Elevation level 3. The zero padding is structural: the thumbnail image is flush to the left edge of the surface.

**`product-figure`** — the frame around product screenshots.
- Background `{colors.surface}`, rounded `{rounded.sm}`. No border, no padding — the elevation-1 ring supplies the edge.

**`date-badge`** — the class-schedule date chip.
- Background `{colors.surface}`, text `{colors.ink}`, type `{typography.numeral}` for the day, rounded `{rounded.lg}`. Elevation level 2.

**`date-badge-header`** — the month cap sitting inside `{date-badge}`.
- Background `{colors.red}`, text `{colors.on-primary}`, type `{typography.micro}`, rounded `{rounded.none}`, padding `5.18095px 0px`. Square-cornered against the badge's rounded shell, so it reads as a printed band across the top rather than a nested pill.

**`quote-card`** — the single customer quote on the pricing page.
- Background `{colors.surface-tint}`, text `{colors.ink}`, type `{typography.body}`, rounded `{rounded.xxl}`, padding `36.5714px`. Elevation level 1.

**`testimonial-cell`** — one cell of the homepage testimonial grid.
- Transparent on `{colors.canvas}`, text `{colors.ink}`, type `{typography.body}`, rounded `{rounded.none}`, width 286px. **Unlike the typical testimonial card, this has no surface at all** — no background, no border, no shadow, no radius. The quotes sit directly on the page tint, separated only by grid spacing, with `{highlight-mark}` doing all the visual work. Attribution below uses `{typography.caption}`.

**`path-sheet`** — the large white document on the paths page.
- Background `{colors.surface}`, text `{colors.ink}`, type `{typography.body-md}`, rounded `{rounded.xxl}`. Two or three offset copies stack behind it to suggest a sheaf of paper. This surface stays white in dark mode as a deliberate light island.

**`path-thumb`** — one journey thumbnail in the scroll-snapped selector row.
- Transparent, text `{colors.ink}`, type `{typography.mono-caps}` for the name with `{typography.mono-sm}` beneath for the company, rounded `{rounded.none}`, padding `0px 0px 45.7142px`. The selected item is distinguished by a drawn frame on its inner figure, not by a background change.

### Inputs & Forms

**`plan-row`** — one selectable tier in the pricing selector, implemented as a label wrapping a native radio.
- Background `{colors.surface}`, text `{colors.ink}`, type `{typography.body}`, rounded `{rounded.lg}`, padding `15.2381px 15.2381px 15.2381px 40.7619px`. The large left inset clears the radio control.

**`plan-row-selected`** — the chosen tier.
- Background `{colors.surface-selected}`, text `{colors.ink}`, type `{typography.body}`, rounded `{rounded.lg}`, same padding. Adds a 1px inset ring at ~7% black. The selection is signalled by a 7.5%-opacity wash of `{colors.primary}` rather than a border or a checkmark — the tint is barely there, which suits a form that expects one obvious answer.

**`plan-badge`** — the recommendation flag on a tier name.
- Background `{colors.orange}`, text `{colors.on-primary}`, type `{typography.label}`, rounded `{rounded.xxs}`, padding `0.333324px 5.16652px`. The radius is the smallest in the system — barely a softened corner, so the flag reads as a printed tag rather than a pill.

**`plan-badge-dim`** — the advisory flag on a different tier, styled down from `{plan-badge}`.
- Background `{colors.surface-flag}`, text `{colors.primary}`, type `{typography.label}`, rounded `{rounded.xxs}`, same padding. Where `{plan-badge}` shouts in solid `{colors.orange}`, this one whispers in a 12.5% wash of `{colors.primary}` with matching text — the same shape carrying two very different volumes.

**`plan-panel`** — the detail pane showing the selected tier's price and feature list.
- Background `{colors.off-white}`, text `{colors.ink}`, type `{typography.body}`, rounded `{rounded.xxl}`. Rounding applies to the right corners only so the panel fuses with the radio list to its left into a single sheet.

**`faq-row`** — one expandable pricing question.
- Transparent on `{colors.canvas}`, text `{colors.ink}`, type `{typography.body-md}`, rounded `{rounded.none}`. Rows are separated by a 1px `{colors.hairline}` rule — the only true border in the system.

### Navigation

**`nav-bar`** — Top nav.
- Transparent over `{colors.canvas}`, text `{colors.ink}`, type `{typography.button-sm}`, height 76px, horizontal padding `{spacing.xxl}`. Holds only the wordmark on the left and `{button-text}` plus `{button-primary}` on the right. It is positioned absolutely over the page rather than fixed, so it scrolls away — the design does not assume you need the nav while reading.

**`footer`** — Page footer.
- Transparent over `{colors.canvas}`, text `{colors.ink}`, type `{typography.title}`, padding `{spacing.xxl}` on all sides. Presents a dense mesh of blue links at `{typography.title}` separated by `·` bullets rather than being organised into labelled columns, followed by a legal row. The link density is deliberate: it reads as a site index, not a marketing footer.

### Signature Components

**`highlight-mark`** — the yellow marker stroke. This is the system's defining component.
- Background `{colors.highlight}`, text `{colors.ink}`, type `{typography.body-strong}`, rounded `{rounded.none}`. Applied inline to phrases within customer quotes, and to the short affirmative chips in the question list. Hard-edged and full-bleed against the text, with the weight stepping from 400 to 600 inside the marked span so the emphasis survives if colour is unavailable. In dark contexts the token repoints to `{colors.highlight-dark}`.

**`link-inline`** — body and footer links.
- Text `{colors.primary}`, type `{typography.title}`, underlined with a thickness of `max(1px, 0.07em)` and an offset of `0.08em`. The underline is always present — links are never colour-only.

**`link-intro`** — the hero link list, where each row is a link followed by a dash and a plain-language gloss.
- Text `{colors.ink}`, type `{typography.body-strong}`, underlined. **These links are ink-coloured, not blue** — an inversion of the usual rule, and it works because the entire list is links; colouring them all blue would turn the hero into a wall of blue text.

**`status-dot`** — the operational status indicator in the footer.
- Background `{colors.green}`, 8px circle. The only place green appears.

### Examples (illustrative)

> Kit-mirror demonstration surfaces. These are not brand-native Basecamp components — they are the standard SaaS UI patterns re-skinned with Basecamp's primitives, so any consumer building these screens shapes them against this document rather than a generic default. Every property resolves through a brand token.

**`ex-pricing-tier`** — default pricing tier card: a white sheet on the page tint, taking `{quote-card}` chrome.
- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-pricing-tier-featured`** — promoted tier, polarity-flipped to an `{colors.ink}` fill with light text; it inverts in dark mode.
- Properties: `backgroundColor`, `textColor`, `rounded`, `padding`

**`ex-product-selector`** — a what's-included summary card, since Basecamp sells subscriptions rather than variant goods.
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-cart-drawer`** — subscription summary with `{colors.hairline}` line-item rules, not a literal cart.
- Properties: `backgroundColor`, `rounded`, `padding`, `item-divider`

**`ex-app-shell-row`** — sidebar nav row; the active state is marked by a `{colors.primary}` indicator.
- Properties: `backgroundColor`, `activeIndicator`, `rounded`, `padding`

**`ex-data-table-cell`** — data-table header and cell chrome: `{typography.caption}` headers over `{typography.body}` cells.
- Properties: `headerBackground`, `headerTypography`, `bodyTypography`, `cellPadding`, `rowBorder`

**`ex-auth-form-card`** — sign-in card reusing `{plan-row}` chrome for its fields and `{button-page}` for its action.
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-modal-card`** — modal dialog surface on `{quote-card}` chrome, lifted to elevation level 3.
- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-empty-state-card`** — empty-state illustration frame on a white sheet.
- Properties: `backgroundColor`, `rounded`, `padding`, `captionTypography`

**`ex-toast`** — toast surface at `{quote-card}` shape with the level-3 shadow ramp.
- Properties: `backgroundColor`, `rounded`, `padding`, `typography`


## Do's and Don'ts

### Do
- Reserve `{colors.primary}` for actions. Every button, link, and CTA surface uses it; nothing decorative should.
- Spend `{colors.highlight}` on the customer's words, not your own. The marker exists to emphasise quoted sentiment.
- Express radius in `em` (`0.75em` and its fractions) so corners scale with type, matching `{rounded.sm}` through `{rounded.xxxl}` automatically.
- Use `{spacing.xxl}` as the page gutter on every page — it is the one constant holding the layouts together.
- Reach for an inset ring inside the shadow stack when an edge is needed, keeping true borders for the FAQ divider alone.
- Let the canvas tint vary across `{colors.canvas}` and its five siblings; components are designed to be indifferent to which one is active.
- Underline every link. `{link-inline}` and `{link-intro}` both rely on the underline, never on colour alone.
- Step weight from 400 to 600 at the same size to create emphasis before reaching for a larger size.

### Don't
- Don't introduce a second accent hue. `{colors.orange}`, `{colors.red}` and `{colors.green}` are single-purpose signals, not a secondary palette.
- Don't paint `{colors.green}` onto a button or heading — it means "operational status" and nothing else.
- Don't round `{highlight-mark}`. A radius turns a marker stroke into a chip and loses the hand-annotated quality.
- Don't give `{testimonial-cell}` a background, border, or shadow. The quotes are meant to sit directly on the page.
- Don't use pure black for text; `{colors.ink}` is the darkest text tone in light mode.
- Don't introduce font-size breakpoints. The scale is fluid by design — adjust the `max()` floor instead.
- Don't hard-code a canvas colour into a component. Components should inherit whichever tint the page is carrying.
- Don't square off `{plan-panel}`'s right corners or round its left ones — the asymmetry is what fuses it to the tier list.
