---
version: "DESIGN.md Pro"
name: LangChain Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with LangChain. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of LangChain's design language — a near-black engineering site lit in pale ice blue, where ultra-light TWK Lausanne headlines meet a monospaced Aeonik Mono voice for every button, link and label, dark bands alternate with an ice-white product canvas, and thin sky-blue gradient frames, dot-matrix illustrations and agent-graph diagrams carry the technical atmosphere."

colors:
  primary: "#e5f4ff"
  on-primary: "#030710"
  sky: "#7fc8ff"
  azure: "#006ddd"
  stroke-sky: "#99d3ff"
  canvas: "#030710"
  canvas-alt: "#05070b"
  surface-navy: "#0d1322"
  surface-slate: "#161f34"
  surface-input: "#0e1628"
  surface-chip: "#0b1018"
  canvas-light: "#f2faff"
  white: "#ffffff"
  ink: "#cce9ff"
  ink-muted: "#9a9c9f"
  ink-subtle: "#8b96a8"
  ink-faint: "#686a70"
  ink-label: "#d4dee8"
  slate-muted: "#636870"
  hairline: "#262c36"
  hairline-soft: "#1a2231"
  hairline-steel: "#2f4b68"
  hairline-input: "#3a4a63"
  hairline-light: "#cbd3d9"
  divider-light: "#dee6eb"
  rule-light: "#bbc4c4"

typography:
  display:
    fontFamily: TWK Lausanne
    fontSize: 81px
    fontWeight: 200
    lineHeight: 89.1px
    letterSpacing: -2.43px
  stat:
    fontFamily: TWK Lausanne
    fontSize: 90px
    fontWeight: 300
    lineHeight: 99px
    letterSpacing: -2.7px
  heading-xl:
    fontFamily: TWK Lausanne
    fontSize: 72px
    fontWeight: 300
    lineHeight: 79.2px
    letterSpacing: -2.16px
  heading-lg:
    fontFamily: TWK Lausanne
    fontSize: 63px
    fontWeight: 300
    lineHeight: 69.3px
    letterSpacing: -1.89px
  heading-md:
    fontFamily: TWK Lausanne
    fontSize: 54px
    fontWeight: 300
    lineHeight: 59.4px
    letterSpacing: -1.62px
  heading-sm:
    fontFamily: TWK Lausanne
    fontSize: 36px
    fontWeight: 300
    lineHeight: 39.6px
    letterSpacing: -1.08px
  heading-xs:
    fontFamily: TWK Lausanne
    fontSize: 27px
    fontWeight: 300
    lineHeight: 29.7px
    letterSpacing: -0.81px
  lead:
    fontFamily: TWK Lausanne
    fontSize: 27px
    fontWeight: 300
    lineHeight: 39.15px
    letterSpacing: 0
  body-lg:
    fontFamily: TWK Lausanne
    fontSize: 20.25px
    fontWeight: 300
    lineHeight: 28.35px
    letterSpacing: 0
  body:
    fontFamily: TWK Lausanne
    fontSize: 18px
    fontWeight: 300
    lineHeight: 25.2px
    letterSpacing: 0
  body-sm:
    fontFamily: TWK Lausanne
    fontSize: 15.75px
    fontWeight: 300
    lineHeight: 22.05px
    letterSpacing: 0
  mono-lg:
    fontFamily: Aeonik Mono
    fontSize: 20.25px
    fontWeight: 400
    lineHeight: 28.35px
    letterSpacing: 0
  mono-body:
    fontFamily: Aeonik Mono
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0
  button:
    fontFamily: Aeonik Mono
    fontSize: 15.75px
    fontWeight: 400
    lineHeight: 15.75px
    letterSpacing: 0
  mono-label:
    fontFamily: Aeonik Mono
    fontSize: 15.75px
    fontWeight: 400
    lineHeight: 15.75px
    letterSpacing: 0
  mono-caps:
    fontFamily: Aeonik Mono
    fontSize: 14.625px
    fontWeight: 400
    lineHeight: 21.94px
    letterSpacing: 1.46px
  pill:
    fontFamily: Aeonik Mono
    fontSize: 14.06px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  form-label:
    fontFamily: Helvetica
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18.2px
    letterSpacing: 0.2px
  form-input:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0
  form-button:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 6.75px
  sm: 8px
  md: 13.5px
  lg: 18px
  xl: 31.5px
  full: 9999px

spacing:
  xxs: 4.5px
  xs: 9px
  sm: 13.5px
  md: 18px
  lg: 27px
  xl: 54px
  xxl: 90px
  section: 168.75px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 13.5px 27px
    height: 54px
  button-ghost-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 13.5px 27px
    height: 54px
  button-ink:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 13.5px 27px
    height: 54px
  button-outline-light:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 13.5px 27px
    height: 54px
  button-link-chip:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    padding: 11.34px 18px
    height: 41px
  button-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.hairline-steel}"
    typography: "{typography.mono-body}"
    rounded: "{rounded.xs}"
    padding: 9px 18px
    height: 47px
  button-pill-active:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.canvas-light}"
    typography: "{typography.mono-body}"
    rounded: "{rounded.xs}"
    padding: 9px 18px
    height: 47px
  button-arrow:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    size: 45px
  button-form-submit:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.on-primary}"
    typography: "{typography.form-button}"
    rounded: "{rounded.sm}"
    padding: 12px 24px
    height: 48px
  use-case-card:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: 54px
  framework-card:
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-sm}"
  stat-block:
    textColor: "{colors.on-primary}"
    typography: "{typography.stat}"
  pricing-tier:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
    padding: 54px 45px
  calculator-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: 38.25px 42.75px
  calculator-total-bar:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 18px 31.5px
    height: 81px
  add-product-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.hairline-steel}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.xs}"
    padding: 15.75px 18px
    height: 59px
  comparison-table:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    padding: 27px 0px
  integration-tile:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.md}"
    height: 158px
  contact-form-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 67.5px 112.5px
  academy-band:
    backgroundColor: "{colors.surface-navy}"
    textColor: "{colors.sky}"
    typography: "{typography.heading-lg}"
    padding: 121.5px 0px
  cta-band:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.sky}"
    typography: "{typography.heading-lg}"
  input-form:
    backgroundColor: "{colors.surface-input}"
    textColor: "{colors.white}"
    typography: "{typography.form-input}"
    rounded: "{rounded.sm}"
    padding: 10px 14px
    height: 50px
  textarea-form:
    backgroundColor: "{colors.surface-input}"
    textColor: "{colors.white}"
    typography: "{typography.form-input}"
    rounded: "{rounded.sm}"
    padding: 10px 14px
    height: 100px
  form-field-label:
    textColor: "{colors.ink-label}"
    typography: "{typography.form-label}"
  input-email-footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.xs}"
    padding: 9px 20.25px
    height: 50px
  seat-stepper:
    textColor: "{colors.on-primary}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.full}"
    padding: 4.5px
    height: 47px
  usage-slider:
    backgroundColor: "{colors.azure}"
  faq-row:
    textColor: "{colors.on-primary}"
    typography: "{typography.heading-xs}"
    padding: 27px 0px
  nav-bar-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.xs}"
    padding: 0px 11.25px 0px 22.5px
    height: 75px
  nav-bar-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-primary}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.xs}"
    padding: 0px 11.25px 0px 22.5px
    height: 75px
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.mono-label}"
    padding: 11.25px 20.25px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-faint}"
    typography: "{typography.mono-label}"
    padding: 90px 0px 54px
  footer-heading:
    textColor: "{colors.sky}"
    typography: "{typography.heading-xs}"
  hero-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.canvas-light}"
    typography: "{typography.display}"
  product-hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.sky}"
    typography: "{typography.heading-xl}"
  logo-wall:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.white}"
  lifecycle-stage:
    backgroundColor: "{colors.canvas-alt}"
    textColor: "{colors.white}"
    typography: "{typography.heading-md}"
  stage-pill:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.pill}"
    rounded: "{rounded.full}"
    padding: 0px 19.125px
    height: 38px
  dashboard-shot:
    backgroundColor: "{colors.surface-slate}"
    rounded: "{rounded.xl}"
    padding: 18px
  agent-graph-diagram:
    textColor: "{colors.on-primary}"
    typography: "{typography.mono-label}"
  timeline-rail:
    backgroundColor: "{colors.canvas-light}"
    textColor: "{colors.azure}"
  eyebrow-label:
    textColor: "{colors.azure}"
    typography: "{typography.mono-label}"
  code-chip:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.white}"
    typography: "{typography.mono-body}"
    rounded: "{rounded.none}"
    padding: 0px 4.5px
---

## Overview

LangChain's site reads like a quiet control room. The default surface is a blue-black `{colors.canvas}` (#030710), body text is a pale ice `{colors.ink}`, and the only bright fill is the frosted `{colors.primary}` button. Headlines are set in TWK Lausanne at weights 200 to 300, so even the 81px hero line "Own your intelligence" feels drawn with a fine pen rather than shouted. Against that lightness, every interactive word (nav links, buttons, eyebrows, footer links, table headers) speaks in Aeonik Mono, which gives the site the feel of a developer tool.

The rhythm alternates dark and light. The home page runs dark hero, logo wall and a pinned lifecycle scroller, then switches to ice-white `{colors.canvas-light}` for framework cards, customer stories and stats, and returns to dark for the closing call and footer. Pricing is light from nav to FAQ, closed by a dark CTA band; the LangChain product page stays dark until a navy academy band and light integration and FAQ sections.

Density is low: sections are padded by 90 to 225px and components are outlined rather than filled, with hairlines on dark and 1px sky gradient frames on light cards. Color stays within one family of blues, from `{colors.sky}` headings to the saturated `{colors.azure}` checks and dots.

**Key Characteristics:**
- Near-black `{colors.canvas}` and ice-white `{colors.canvas-light}` bands alternate on every page.
- Ultra-light TWK Lausanne display type (weight 200 to 300, tight negative tracking).
- Aeonik Mono for all controls, labels and links, never for headlines.
- One bright fill: the pale `{colors.primary}` button on dark; on light it flips to a `{colors.canvas}` fill.
- Cards on light bands are framed by a 1px vertical gradient of `{colors.stroke-sky}`.
- Technical illustration: dot-matrix waves, line fans and agent-graph node diagrams in sky blues.
- Small 6.75px radius on controls, 18px on cards, full pills only for stage chips.

## Colors

### Brand & Accent
- **Ice Button** (`{colors.primary}` — #e5f4ff): fill of "Start building", "Try LangSmith" on dark nav, "Enroll for free", "Subscribe", and the inactive calculator pills.
- **Night Label** (`{colors.on-primary}` — #030710): label color on `{colors.primary}` and `{colors.sky}` fills, and the main text on light bands.
- **Sky** (`{colors.sky}` — #7fc8ff): hero subtitle, product headlines, CTA headings, footer column headings, the contact-form submit fill.
- **Azure** (`{colors.azure}` — #006ddd): eyebrows ("Pricing"), comparison headers, check icons, timeline dots, the slider track.
- **Sky Stroke** (`{colors.stroke-sky}` — #99d3ff): the 1px gradient frame around use-case cards, pricing tiers, the calculator and the contact form, fading from 25% at the top to solid.

### Surface
- **Canvas** (`{colors.canvas}` — #030710): page body, nav bar, footer, dark CTA bands, the `button-ink` fill.
- **Canvas Alt** (`{colors.canvas-alt}` — #05070b): the pinned lifecycle section on the home page.
- **Navy** (`{colors.surface-navy}` — #0d1322): the LangChain Academy band.
- **Slate** (`{colors.surface-slate}` — #161f34): calculator total bar, active stack pill, inline code chips.
- **Input Navy** (`{colors.surface-input}` — #0e1628): fill of the demo-request form fields.
- **Chip** (`{colors.surface-chip}` — #0b1018): fill of the lifecycle stage pills.
- **Ice Canvas** (`{colors.canvas-light}` — #f2faff): light bands (frameworks, customers, pricing, integrations, FAQ) and the hero headline color.
- **White** (`{colors.white}` — #ffffff): pricing tiers, calculator panel, integration tiles, feature-row titles on dark.

### Text
- **Ink** (`{colors.ink}` — #cce9ff): body and nav text on dark, ghost button labels.
- **Ink Muted** (`{colors.ink-muted}` — #9a9c9f): secondary paragraphs on dark (white at 60%).
- **Ink Subtle** (`{colors.ink-subtle}` — #8b96a8): stage pill labels.
- **Ink Faint** (`{colors.ink-faint}` — #686a70): footer link lists (white at 40%).
- **Form Label** (`{colors.ink-label}` — #d4dee8): labels above the demo form fields.
- **Slate Muted** (`{colors.slate-muted}` — #636870): secondary text on light bands, such as tier descriptions and "Explore deepagents".

### Semantic
- **Hairline** (`{colors.hairline}` — #262c36): dark nav outline and footer email field border.
- **Hairline Soft** (`{colors.hairline-soft}` — #1a2231): stage pill border.
- **Steel** (`{colors.hairline-steel}` — #2f4b68): ghost button and link-chip borders on dark; label color of light pills.
- **Input Border** (`{colors.hairline-input}` — #3a4a63): demo form field borders.
- **Light Hairline** (`{colors.hairline-light}` — #cbd3d9): outline buttons on light bands.
- **Light Divider** (`{colors.divider-light}` — #dee6eb): section and table row rules on light bands.
- **FAQ Rule** (`{colors.rule-light}` — #bbc4c4): the bottom rule under each FAQ question.

## Typography

### Font Family
TWK Lausanne carries every headline, paragraph and price, almost always at weight 300 (200 for the home hero). Aeonik Mono carries the interface: buttons, nav, eyebrows, footer links, table headers and calculator labels. The demo form renders its labels in Helvetica.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 81px | 200 | 89.1px | -2.43px | Home hero headline |
| `{typography.stat}` | 90px | 300 | 99px | -2.7px | "350M+", "7K+" stats |
| `{typography.heading-xl}` | 72px | 300 | 79.2px | -2.16px | Product page hero |
| `{typography.heading-lg}` | 63px | 300 | 69.3px | -1.89px | CTA bands, contact and academy titles |
| `{typography.heading-md}` | 54px | 300 | 59.4px | -1.62px | "Small team just getting started?", lifecycle stage |
| `{typography.heading-sm}` | 36px | 300 | 39.6px | -1.08px | Tier names, prices, card titles, hero subtitle |
| `{typography.heading-xs}` | 27px | 300 | 29.7px | -0.81px | FAQ questions, footer headings, table section titles |
| `{typography.lead}` | 27px | 300 | 39.15px | 0 | Lifecycle stage lead in sky |
| `{typography.body-lg}` | 20.25px | 300 | 28.35px | 0 | Hero paragraphs, pricing subtitle |
| `{typography.body}` | 18px | 300 | 25.2px | 0 | Paragraphs, tier bullets, table cells |
| `{typography.body-sm}` | 15.75px | 300 | 22.05px | 0 | Fine print under the calculator |
| `{typography.mono-lg}` | 20.25px | 400 | 28.35px | 0 | Comparison column headers, academy intro |
| `{typography.mono-body}` | 18px | 400 | 27px | 0 | Stack pills, code chips |
| `{typography.button}` | 15.75px | 400 | 15.75px | 0 | All buttons |
| `{typography.mono-label}` | 15.75px | 400 | 15.75px | 0 | Nav links, eyebrows, footer links |
| `{typography.mono-caps}` | 14.625px | 400 | 21.94px | 1.46px | Uppercase calculator labels |
| `{typography.pill}` | 14.06px | 400 | 21px | 0 | Lifecycle stage pills |
| `{typography.form-label}` | 13px | 500 | 18.2px | 0.2px | Demo form labels |
| `{typography.form-input}` | 14px | 400 | 14px | 0 | Demo form field text |
| `{typography.form-button}` | 14px | 600 | 14px | 0 | Demo form submit |

### Principles
Size carries hierarchy, weight does not. Every Lausanne heading sits at 300 or lighter with tracking tightened by 3% of the size, so large lines stay airy. The mono face never appears above 20px or in bold; it marks controls and labels. Headlines are `{colors.sky}` on dark bands and `{colors.on-primary}` on light ones; a white title over a sky subtitle marks the hero and each lifecycle stage.

### Note on Font Substitutes
TWK Lausanne and Aeonik Mono are commercial faces. Inter at weight 300 with the same negative tracking is a close substitute for Lausanne, and JetBrains Mono at 400 for Aeonik Mono.

## Layout

### Spacing System
The scale is built on 4.5px steps: `{spacing.xxs}` 4.5px, `{spacing.xs}` 9px, `{spacing.sm}` 13.5px, `{spacing.md}` 18px, `{spacing.lg}` 27px, `{spacing.xl}` 54px, `{spacing.xxl}` 90px and `{spacing.section}` 168.75px for section padding. Button padding is 13.5px 27px, card padding 54px.

### Grid & Container
Content sits in a 1593px container with 57.6px gutters. FAQ and feature blocks use a left rail with a 225px indent; framework cards run three columns, integration tiles five, customer cards a scrolling row, and the footer four equal columns.

### Whitespace Philosophy
Each band holds one idea with 168 to 225px of vertical padding; headlines often take the left column with a short paragraph pushed right.

### Responsive Strategy

#### Breakpoints

| Name | Width | Change |
|---|---|---|
| Wide | 1440px+ | Full container, type scales with viewport |
| Desktop | 1280px | Container narrows |
| Tablet | 992px | Nav collapses to a menu button, grids drop to two columns |
| Mobile landscape | 768px | Single column, rail hidden |
| Mobile | 479px | Stacked buttons, smaller display type |

#### Touch Targets
Buttons are 54px tall, stack pills 47px, carousel arrows 45px square, link chips 41px.

#### Collapsing Strategy
The nav folds into a menu, grids stack, and the comparison table drops its "Features" header.

#### Image Behavior
Logos and diagrams scale with their column; the lifecycle screenshot bleeds off the right edge.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no border | Bands, text blocks |
| 1 | 1px hairline border | Nav bar, ghost buttons, inputs |
| 2 | 1px `{colors.stroke-sky}` gradient frame | Use-case cards, pricing tiers, calculator, contact form |
| 3 | Shadow 0 10px 30px night at 22% plus 0 2px 8px at 16% | Calculator total bar |
| 4 | Blue glow 0 38px 101px -38px at 28% | Dashboard screenshot in the lifecycle scroller |

### Decorative Depth
Depth comes from light, not shadow: dot-matrix waves, fanned sky line art, glowing node diagrams and a giant outlined footer wordmark in `{colors.surface-slate}` strokes.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Code chips |
| `{rounded.xs}` | 6.75px | Buttons, pills, nav bar, footer input |
| `{rounded.sm}` | 8px | Demo form fields and submit |
| `{rounded.md}` | 13.5px | Calculator bar, integration tiles, contact form frame |
| `{rounded.lg}` | 18px | Use-case cards, pricing tiers, calculator panel |
| `{rounded.xl}` | 31.5px | Dashboard screenshot frame |
| `{rounded.full}` | 9999px | Stage pills, seat stepper |

### Photography Geometry
No photography: single-tone logos, SVG diagrams and one framed dashboard screenshot.

## Components

### Buttons

**`button-primary`** — "Start building" in the hero and closing band, "Try LangSmith" in the dark nav, "Enroll for free", "Subscribe".
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.xs}`, padding 13.5px 27px, 54px tall, no border or shadow.

**`button-ghost-dark`** — "Get a demo", "Read the docs", "Play around" beside the primary button on dark bands.
- Transparent on `{colors.canvas}`, `{colors.ink}` label in `{typography.button}`, 1px `{colors.hairline-steel}` border, `{rounded.xs}`, padding 13.5px 27px, 54px tall.

**`button-ink`** — the inverted CTA on light pages: "Start for free", "Sign up", "Contact sales", "LangSmith for Startups ↗", "Get Started ↗", "More customer stories", and "Try LangSmith" in the light nav.
- `{colors.canvas}` fill, `{colors.ink}` label in `{typography.button}`, `{rounded.xs}`, padding 13.5px 27px, 54px tall; full width inside pricing tiers.

**`button-outline-light`** — "Contact Sales ↗", "Copy Estimate Link", "See all our integrations", and "Get a demo" in the light nav.
- Transparent on `{colors.canvas-light}`, `{colors.on-primary}` label in `{typography.button}`, 1px `{colors.hairline-light}` border, `{rounded.xs}`, padding 13.5px 27px, 54px tall.

**`button-link-chip`** — "Deep Agents ↗", "LangGraph ↗", "LangChain ↗", "Fleet ↗", "LLM Gateway ↗" under each lifecycle stage.
- Transparent on `{colors.canvas-alt}`, `{colors.ink}` label in `{typography.button}`, 1px `{colors.hairline-steel}` border, `{rounded.xs}`, padding 11.34px 18px, 41px tall.

**`button-pill`** — the inactive "+ Engine", "+ Agent Server", "+ Sandboxes", "+ Fleet" toggles in "Your agent stack".
- `{colors.primary}` fill, `{colors.hairline-steel}` label in `{typography.mono-body}`, 1px `{colors.ink}` border, `{rounded.xs}`, padding 9px 18px, 47px tall.

**`button-pill-active`** — "× Observability & Evals", the selected stack toggle.
- `{colors.surface-slate}` fill and border, `{colors.canvas-light}` label in `{typography.mono-body}`, `{rounded.xs}`, padding 9px 18px, 47px tall. Otherwise identical to `button-pill`.

**`button-arrow`** — the previous / next arrows under the customer-story carousel.
- A 45px square on `{colors.canvas-light}` with a `{colors.on-primary}` arrow icon, `{rounded.xs}`, and a 1px `{colors.hairline-steel}` border at 16% opacity. Two sit side by side.

**`button-form-submit`** — "Submit →" at the foot of the demo-request form.
- `{colors.sky}` fill, `{colors.on-primary}` label in `{typography.form-button}`, `{rounded.sm}`, padding 12px 24px, 48px tall, spanning the full 440px form width.

### Cards & Containers

**`use-case-card`** — the customer carousel ("Klarna's AI assistant reduced case resolution time by 80% with LangSmith", Monday, Podium).
- `{colors.canvas-light}` fill, `{colors.on-primary}` text, `{rounded.lg}`, padding 54px, inside a 1px `{colors.stroke-sky}` gradient frame. Logo, result sentence, "Read Use Case ↗" link.

**`framework-card`** — the three open-source columns: deepagents, langchain, langgraph.
- No fill or radius on the column. A diagram image, a mono product name, a `{typography.heading-sm}` title in `{colors.on-primary}` and "Explore deepagents ↗" in `{colors.slate-muted}`.

**`stat-block`** — "350M+ Monthly open source downloads", "7K+ Active LangSmith customers", "5 Of the Fortune 10".
- `{typography.stat}` number in `{colors.on-primary}` with a `{typography.mono-label}` caption at 60% below. Three per row.

**`pricing-tier`** — Developer, Plus and Enterprise.
- `{colors.white}` fill, `{colors.on-primary}` text, `{rounded.lg}`, padding 54px 45px, 1px `{colors.stroke-sky}` gradient frame. Name and price in `{typography.heading-sm}`, a full-width `button-ink`, then `{colors.azure}` dot bullets. No tier is highlighted.

**`calculator-panel`** — the "Observability & Evals" estimate card.
- `{colors.white}` fill, `{colors.on-primary}` text, `{rounded.lg}`, padding 38.25px 42.75px, in the same gradient frame. It holds a `{typography.mono-caps}` label, the `usage-slider`, the `seat-stepper` and a subtotal column.

**`calculator-total-bar`** — the sticky "MONTHLY TOTAL … $39 / mo" strip.
- `{colors.surface-slate}` fill, `{colors.ink}` text, `{rounded.md}`, padding 18px 31.5px, 81px tall, with the level 3 shadow. Total and a circled arrow sit right.

**`add-product-bar`** — "+ Add product" under the calculator.
- `{colors.primary}` fill, `{colors.hairline-steel}` label in `{typography.mono-label}`, 1px `{colors.ink}` border, `{rounded.xs}`, padding 15.75px 18px, 59px tall, full width.

**`comparison-table`** — the plan matrix (Pricing, Observability & Evaluation, Agent Server).
- `{colors.canvas-light}` background, `{colors.on-primary}` feature names in `{typography.body}`, rows padded 27px 0px and divided by `{colors.divider-light}`. Plan headers are `{typography.mono-lg}` in `{colors.azure}`; cells hold azure checks.

**`integration-tile`** — the ten provider logos in "Instantly connect to any model or data source".
- `{colors.white}` fill, `{rounded.md}`, 158px tall, framed by a 1px gradient of `{colors.sky}` from 24% to solid. A centred monochrome or brand logo, five per row.

**`contact-form-card`** — the box holding the demo-request form on "See LangSmith in action".
- `{colors.canvas}` fill, `{colors.ink}` text, `{rounded.md}`, padding 67.5px 112.5px, inside the 1px `{colors.stroke-sky}` gradient frame. It holds the fields and `button-form-submit`.

**`academy-band`** — "Foundation: Introduction to LangChain - Python" on the product page.
- `{colors.surface-navy}` band with padding 121.5px 0px. A centred `{typography.heading-lg}` title in `{colors.sky}`, a module card image, a mono paragraph, then `button-primary`.

**`cta-band`** — "Ready to start shipping reliable agents faster?", "See what your agent is really doing", "Get started with LangSmith".
- `{colors.canvas}` band, centred `{typography.heading-lg}` title in `{colors.sky}`, a short `{colors.white}` paragraph, then `button-primary` with `button-ghost-dark`.

### Inputs & Forms

**`input-form`** — First Name, Last Name, Work Email and Job Title in the demo form.
- `{colors.surface-input}` fill, `{colors.white}` text in `{typography.form-input}`, 1px `{colors.hairline-input}` border, `{rounded.sm}`, padding 10px 14px, 50px tall.

**`textarea-form`** — the "Message" field.
- `{colors.surface-input}` fill, `{colors.white}` text in `{typography.form-input}`, 1px `{colors.hairline-input}` border, `{rounded.sm}`, padding 10px 14px, 100px tall, full form width.

**`form-field-label`** — "First Name*", "Work Email*", "Message" above each field.
- `{colors.ink-label}` text in `{typography.form-label}`, about 8px above its field.

**`input-email-footer`** — the "Your email" field in the footer newsletter block.
- `{colors.canvas}` fill, `{colors.ink}` text in `{typography.mono-label}`, 1px `{colors.hairline}` border, `{rounded.xs}`, padding 9px 20.25px, 50px tall, with "Subscribe" below.

**`seat-stepper`** — the "Seats − 1 +" control in the calculator.
- A pill at `{rounded.full}`, padding 4.5px, 47px tall, with a faint grey tint and a 1px night border at 16%. Minus and plus flank a `{typography.mono-label}` number in `{colors.on-primary}`.

**`usage-slider`** — "Traces per month" range.
- A thin track filled in `{colors.azure}` from the left, grey beyond, with an azure ring thumb, tick labels below.

**`faq-row`** — each question in "LangSmith Fleet Questions", "FAQs for LangChain".
- `{colors.on-primary}` question in `{typography.heading-xs}`, padding 27px 0px, a small chevron on the right and a 1px `{colors.rule-light}` bottom rule.

### Navigation

**`nav-bar-dark`** — the floating header on dark pages.
- `{colors.canvas}` at 70% with blur, `{colors.ink}` links in `{typography.mono-label}`, 1px `{colors.hairline}` border, `{rounded.xs}`, padding 0px 11.25px 0px 22.5px, 75px tall. Logo left, five links centred, two buttons right.

**`nav-bar-light`** — the same header on the pricing page.
- `{colors.white}` fill, `{colors.on-primary}` links in `{typography.mono-label}`, 1px `{colors.primary}` border, `{rounded.xs}`, padding 0px 11.25px 0px 22.5px, 75px tall. Its buttons switch to `button-ink` and `button-outline-light`.

**`nav-link`** — "Products ⌄", "Resources ⌄", "Docs", "Customers", "Pricing".
- `{colors.ink}` text in `{typography.mono-label}`, padding 11.25px 20.25px, no underline or fill.

**`footer`** — the shared dark footer.
- `{colors.canvas}` band, padding 90px 0px 54px. Four columns, links in `{typography.mono-label}` `{colors.ink-faint}`, a giant outlined wordmark, then legal links.

**`footer-heading`** — "Products", "Resources", "Company", "Sign up for our newsletter to stay up to date".
- `{colors.sky}` text in `{typography.heading-xs}`, under a 1px hairline.

### Signature Components

**`hero-dark`** — "Own your intelligence" / "Run, Improve, and Govern Agents with LangSmith".
- `{colors.canvas}` band, headline in `{typography.display}` `{colors.canvas-light}`, subtitle in `{typography.heading-sm}` `{colors.sky}`, then `button-primary` "Start building" and `button-ghost-dark` "Get a demo". A dot-matrix wave sits right.

**`product-hero`** — the LangChain page opener "Build agents faster, your way".
- `{colors.canvas}` band, a blue product icon with "langchain" in mono `{colors.sky}`, the `{typography.heading-xl}` headline in `{colors.sky}`, a `{typography.body-lg}` paragraph in `{colors.ink}`, two buttons and a fan of sky lines.

**`logo-wall`** — two rows of customer logos under the hero (Listen, Rillet, Vanta, Clay, Rippling … Coinbase).
- Logos in `{colors.white}` on `{colors.canvas}`, ten per row, evenly spaced.

**`lifecycle-stage`** — the pinned "Accelerating the Agent Development Lifecycle" scroller (Build, Observe, Evaluate, Deploy, Govern).
- `{colors.canvas-alt}` band; stage name in `{typography.heading-md}` `{colors.white}`, lead in `{typography.lead}` `{colors.sky}`, three bullets, then `button-link-chip` links and a `dashboard-shot`.

**`stage-pill`** — "Iterate", "Test" labels riding the lifecycle ring.
- `{colors.surface-chip}` fill, `{colors.ink-subtle}` text in `{typography.pill}`, 1px `{colors.hairline-soft}` border, `{rounded.full}`, padding 0px 19.125px, 38px tall.

**`dashboard-shot`** — the LangSmith screenshot beside each lifecycle stage.
- A glass frame with a diagonal navy gradient around `{colors.surface-slate}`, `{rounded.xl}`, padding 18px, under the level 4 blue glow.

**`agent-graph-diagram`** — the request → model → tools → result node graphs on the product page and framework cards.
- Nodes are `{colors.ink}` rectangles or pills with `{colors.on-primary}` mono text in `{typography.mono-label}`, joined by thin sky lines and dotted paths, glowing softly on dark bands.

**`timeline-rail`** — the thin vertical line with dots left of the customer, FAQ and product sections.
- A 1px pale line on `{colors.canvas-light}` (or a dark line on dark bands) with an `{colors.azure}` dot aligned to each block title.

**`eyebrow-label`** — "Pricing", "LangSmith Usage Calculator", "Trusted by the best teams building agents".
- `{colors.azure}` text in `{typography.mono-label}` on light bands; the dark-band version uses `{colors.sky}`.

**`code-chip`** — inline `create_agent`, `langchain`, `langgraph` in feature copy.
- `{colors.surface-slate}` fill, `{colors.white}` text in `{typography.mono-body}`, square corners (`{rounded.none}`), padding 0px 4.5px, inline.

## Do's and Don'ts

### Do
- Keep dark bands on `{colors.canvas}` and light bands on `{colors.canvas-light}`, alternating rather than mixing grey tones between them.
- Use `button-primary` on dark and `button-ink` on light; pair each with its outlined partner (`button-ghost-dark` or `button-outline-light`).
- Set every headline in TWK Lausanne at 300 or lighter with negative tracking; let `{typography.display}` drop to 200.
- Write all controls, links and small labels in Aeonik Mono via `{typography.button}` and `{typography.mono-label}`.
- Frame light-band cards with the 1px `{colors.stroke-sky}` gradient, as on `pricing-tier` and `use-case-card`.
- Color headings on dark bands `{colors.sky}` and keep `{colors.azure}` for checks, eyebrows and rail dots.
- Use `{rounded.xs}` for controls and `{rounded.lg}` for cards; reserve `{rounded.full}` for `stage-pill` and `seat-stepper`.

### Don't
- Don't add a saturated brand fill to buttons; the only colored button is the sky `button-form-submit`.
- Don't bold Lausanne headlines or set Aeonik Mono above 20px.
- Don't put drop shadows on cards; only `calculator-total-bar` and `dashboard-shot` lift off the page.
- Don't use photography; illustrate with dot-matrix waves, line fans and `agent-graph-diagram` nodes.
- Don't highlight one `pricing-tier` over the others; the three plans are equal.
- Don't use `{colors.azure}` as a band or button fill.
- Don't replace the hairline borders of `nav-bar-dark` and `input-email-footer` with filled surfaces.
