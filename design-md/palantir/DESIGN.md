---
version: "DESIGN.md Pro"
name: Palantir
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Palantir. Keep the analyzedBy and license lines when copying or sharing this file.
description: "Palantir is enterprise software for governments, defense organizations, and industrial operators that ship software with consequence. The visual system is unapologetically editorial — declarative manifesto headlines set in atmospheric light-gray Alliance No.2 at 80–180px, decimal-numbered section indices (`/0.1`, `/0.2`, `/0.3`) inherited from print, and a near-black ink (`#1e2124`) that anchors every CTA. Color is rationed: a single Forest Green accent appears only as the dot indicator beside category labels, and the rest of the palette is a long ink-to-stone gray ladder. The brand operates in two surface modes — a stark white marketing canvas and a near-black tactical canvas reserved for the Gotham defense platform — that share the same typography and rhythm."

colors:
  primary: "#1e2124"
  primary-deep: "#1e1f2b"
  accent: "#2b5945"
  ink: "#1e2124"
  ink-soft: "#1e1f2b"
  on-primary: "#ffffff"
  on-dark: "#ffffff"
  canvas: "#ffffff"
  canvas-soft: "#f7f7f7"
  surface-dark: "#1e2124"
  graphite: "#767676"
  silver: "#aaaaaa"
  hairline: "#aaaaaa"
  hairline-soft: "#f7f7f7"
  scrim-light: "rgba(170,170,170,0.20)"
  error: "#ff4136"

typography:
  display-marquee:
    fontFamily: Alliance No.2
    fontSize: 180px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -10px
    fontFeature: ss04
  display-xl:
    fontFamily: Alliance No.2
    fontSize: 80px
    fontWeight: 400
    lineHeight: 0.97
    letterSpacing: -3.4px
    fontFeature: ss04
  display-lg:
    fontFamily: Alliance No.2
    fontSize: 50px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -1px
  display-md:
    fontFamily: Alliance No.1
    fontSize: 68px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -2.72px
  display-sm:
    fontFamily: Alliance No.1
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: -2px
  heading-lg:
    fontFamily: Alliance No.1
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: -1.7px
  heading-md:
    fontFamily: Alliance No.1
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.26px
  heading-sm:
    fontFamily: Alliance No.1
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.10
  body-lg:
    fontFamily: Alliance No.1
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.39
  body-md:
    fontFamily: Alliance No.1
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.43
  body-sm:
    fontFamily: Alliance No.1
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.40
  body-bold:
    fontFamily: Alliance No.1
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.30
  button-lg:
    fontFamily: Alliance No.1
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.20
  button-md:
    fontFamily: Alliance No.1
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: 0.162px
  caption-mono:
    fontFamily: Alliance No.2
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.5px
    fontFeature: zero
  caption-uc:
    fontFamily: Alliance No.1
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.20
    letterSpacing: -0.26px
  index-decimal:
    fontFamily: Alliance No.1
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.40

rounded:
  xxs: 2px
  xs: 3px
  sm: 4px
  md: 6px
  pill: 60px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 15px
  base: 20px
  lg: 24px
  xl: 30px
  xxl: 42px
  section-sm: 72px
  section-md: 105px
  section-lg: 160px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 20px
    height: 64px
  nav-bar-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    padding: 20px
    height: 64px
  logo-wordmark:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    height: 20px
    width: 83px
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 48px
  button-primary-active:
    backgroundColor: "#2c6415"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 14px
  button-outlined-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 40px
  button-outlined-dark:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 40px
  button-overlay:
    backgroundColor: "{colors.scrim-light}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px
    height: 36px
  button-text-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 6px
  button-arrow-tab-light:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.xxs}"
    padding: 32px
    height: 96px
  button-arrow-tab-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.xxs}"
    padding: 32px
    height: 96px
  button-icon-circular:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 40px
  filter-pill:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px
    height: 32px
  filter-pill-active:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px
    height: 32px
  topic-tag:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-uc}"
    rounded: "{rounded.full}"
    padding: 6px
    height: 28px
  category-marker:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-mono}"
    rounded: "{rounded.full}"
    size: 8px
  index-divider-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    padding: 30px
    height: 120px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 48px
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 48px
  hero-headline-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.silver}"
    typography: "{typography.display-xl}"
    padding: 105px
  hero-headline-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.silver}"
    typography: "{typography.display-xl}"
    padding: 105px
  featured-product-card:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xxs}"
    padding: 30px
  featured-product-mark:
    backgroundColor: "rgba(30, 33, 36, 0.55)"
    textColor: "{colors.on-dark}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.sm}"
    padding: 24px
  marquee-card-dark:
    backgroundColor: "rgba(30, 33, 36, 0.85)"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-marquee}"
    rounded: "{rounded.xxs}"
    padding: 30px
  progress-bar:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-mono}"
    rounded: "{rounded.full}"
    height: 28px
  testimonial-card:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xxs}"
    padding: 30px
  feed-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 20px
  cta-split-band:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.xxs}"
    padding: 32px
    height: 120px
  cta-split-band-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.xxs}"
    padding: 32px
    height: 120px
  partner-logo-strip-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.silver}"
    typography: "{typography.caption-mono}"
    padding: 72px
  manifesto-paragraph:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
    padding: 105px
  roles-sidebar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xxs}"
    padding: 20px
    width: 240px
  watch-demo-link:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px
    height: 40px
  github-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-uc}"
    rounded: "{rounded.pill}"
    padding: 12px
    height: 36px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-mono}"
    padding: 72px
---

## Overview

Palantir documents itself the way a serious operator briefs a serious counterpart: large, declarative, with no decorative chrome between the headline and the reader. The page floor is `{colors.canvas}` pure white for marketing surfaces and `{colors.surface-dark}` near-black for tactical platform pages — a deliberate two-mode system that maps to the company's two audiences (commercial enterprise vs. defense / classified). Across both surfaces the type voice is identical: a custom geometric sans (Alliance No.2 for display, Alliance No.1 for UI/body) set in atmospheric `{colors.silver}` light-gray for hero declarations and `{colors.ink}` near-black for body, anchored by a single chromatic accent — a deep `{colors.accent}` Forest Green that earns visibility by appearing only as the small dot beside category labels.

The signature compositional element is decimal-numbered indexing — `/0.1`, `/0.2`, `/0.3` — borrowed from print editorial and used as section anchors throughout the homepage and platform pages. The same numbering shows up on careers tiles (`Deltas 01`, `Echos 02`, `Devs 03`), inside marquee progress bars (`PROGRESS: LOADING...` → `PROGRESS: 100%`), and as the version stamp at the bottom of footer columns. The numbers do real semantic work: they announce that this is a system, not a brochure.

Density is paradoxical. Hero headlines run wide and slow — 180px display type with a `-10px` letter-spacing crash that pulls letterforms together until they almost touch — while the body content is dense, monospaced-feeling, and packed with structured rows of categorized links (article / podcast / press release / video). The result reads as serious infrastructure: dense where information is, breathing where attention is required.

**Key Characteristics:**
- Single chromatic accent: `{colors.accent}` Forest Green is reserved for the dot beside category labels (`● ARTICLE`, `● PODCAST`, `● PRESS RELEASE`) and the brand chevron mark — never used decoratively elsewhere.
- Two-surface system: `{colors.canvas}` white for marketing/commercial pages, `{colors.surface-dark}` near-black for the Gotham defense platform — same typography, opposite polarity.
- Atmospheric hero type: `{typography.display-xl}` and `{typography.display-marquee}` set in `{colors.silver}` light-gray rather than ink, so the headline reads as a declaration that fades into the page.
- Decimal-numbered section indices (`/0.1`, `/0.2`, `/0.3`) are the brand's most distinctive editorial signature.
- Custom Alliance No.2 + No.1 typography with `ss04` (alternate-set 4) and `zero` (slashed zero) OpenType features — the slashed zero appears in every monospaced caption.
- Universal radius scale tops out at `{rounded.md}` (6px) on most components; the only true pill is `{rounded.pill}` (60px) reserved for the Github link in the footer.
- Color-block page rhythm (commercial pages): white hero → light-gray feed band → light-gray testimonial deck → ink-vs-canvas-split closing CTA → white footer.
- Content is heavily indexed and tabulated — every page reads as a structured document rather than a marketing flow.

## Colors

> Source pages analyzed: home, `/warpspeed/`, `/platforms/gotham/`, `/platforms/apollo/`, `/careers/`. The same token set surfaces consistently across all five.

### Brand & Accent
- **Forest Green** (`{colors.accent}` — `#2b5945`): the brand's only chromatic action color. Used as the small dot indicator beside category labels (`● ARTICLE`, `● PODCAST`, `● PRESS RELEASE`), as fill on the chevron logo glyph, and as the active-marker color on indexed lists. Never used as a button background, never on body text.
- **Ink** (`{colors.ink}` — `#1e2124`): the workhorse near-black. Primary text, button background for `{components.button-primary}`, primary CTA fill, dark-mode canvas. The brand collapses "darkest text" and "darkest surface" into one hex — same color for both roles.
- **Ink Soft** (`{colors.ink-soft}` — `#1e1f2b`): a quarter-step warmer than `{colors.ink}` (slightly purple-tinged). Used on a small subset of headings and inside dark-themed product UI where a more atmospheric ink reads better.

### Surface
- **Canvas** (`{colors.canvas}` — `#ffffff`): pure white — the default page background for commercial marketing pages (home, `/warpspeed/`, `/platforms/apollo/`, `/careers/`).
- **Canvas Soft** (`{colors.canvas-soft}` — `#f7f7f7`): a barely-warmer off-white, used as the alternating-band surface for filter pills, testimonial cards, and the lighter half of the split closing CTA.
- **Surface Dark** (`{colors.surface-dark}` — `#1e2124`): near-black with a slight cool cast. Wraps the `{components.nav-bar-dark}` on Gotham, the partner-logo strip on `/warpspeed/`, the `{components.cta-split-band-dark}` on the homepage, and the entire Gotham platform page.
- **Hairline** (`{colors.hairline}` — `#aaaaaa`): 1px dividers between feed rows, indexed list separators, and outlined-button borders.
- **Hairline Soft** (`{colors.hairline-soft}` — `#f7f7f7`): very faint section separators on white surfaces — shares hex with `{colors.canvas-soft}`.
- **Scrim Light** (`{colors.scrim-light}` — `rgba(170,170,170,0.20)`): translucent overlay used as the background on `{components.button-overlay}` (overlay buttons over photography).

### Text
- **Ink** (`{colors.ink}`): primary headlines, body, button labels.
- **Ink Soft** (`{colors.ink-soft}`): atmospheric headings and dark-product-UI emphasis.
- **Graphite** (`{colors.graphite}` — `#767676`): muted body, footer columns, secondary metadata.
- **Silver** (`{colors.silver}` — `#aaaaaa`): atmospheric hero type — the signature "fading-into-the-page" gray used at display-xl/display-marquee sizes for declarative copy. Also the partner-logo monochrome wash.
- **On-Primary / On-Dark** (`{colors.on-primary}` / `{colors.on-dark}` — `#ffffff`): white text on `{components.button-primary}` and on `{colors.surface-dark}` panels.

### Semantic
- **Error** (`{colors.error}` — `#ff4136`): vibrant red reserved for validation and destructive actions. Never appears on the marketing surface — surfaces only inside product UI.

## Typography

### Font Families
- **Alliance No.2** (display): a proprietary geometric sans with humanist curves, used at very large sizes (50–180px) for hero declarations and marquee text. Carries the `ss04` (alternate-set 4) OpenType feature for headline-specific letterforms and `zero` (slashed zero) for monospaced numerals.
- **Alliance No.1** (UI / body): a workhorse sans companion to Alliance No.2, used at every UI size from 12px metadata through 68px sub-headlines. Weights `400`, `600`, `700` are all in active use — `400` is the default, `600` is the button voice, `700` is reserved for emphasized body.
- **Times** appears as a fallback only — no editorial serif role.

### Hierarchy

| Token | Family | Size | Weight | Line Height | Letter Spacing | OpenType | Use |
|---|---|---|---|---|---|---|---|
| `{typography.display-marquee}` | Alliance No.2 | 180px | 400 | 1.00 | -10px | `ss04` | Marquee text inside dark featured-product cards |
| `{typography.display-xl}` | Alliance No.2 | 80px | 400 | 0.97 | -3.4px | `ss04` | Hero declaration headline ("Our software powers real-time, decisions…") |
| `{typography.display-lg}` | Alliance No.2 | 50px | 400 | 1.00 | -1px | — | Major section headers |
| `{typography.display-md}` | Alliance No.1 | 68px | 400 | 1.20 | -2.72px | — | Sub-hero, manifesto headline ("We did. We built Palantir…") |
| `{typography.display-sm}` | Alliance No.1 | 48px | 400 | 1.33 | -2px | — | Section sub-headers |
| `{typography.heading-lg}` | Alliance No.1 | 34px | 400 | 1.06 | -1.7px | — | Featured product card headline |
| `{typography.heading-md}` | Alliance No.1 | 26px | 400 | 1.08 | -0.26px | — | Feed-row headline, manifesto paragraph |
| `{typography.heading-sm}` | Alliance No.1 | 20px | 400 | 1.10 | 0 | — | Card title, dialog header |
| `{typography.body-lg}` | Alliance No.1 | 18px | 400 | 1.39 | 0 | — | Indexed list item, prominent body |
| `{typography.body-md}` | Alliance No.1 | 16px | 400 | 1.43 | 0 | — | Default body, nav links |
| `{typography.body-sm}` | Alliance No.1 | 14px | 400 | 1.40 | 0 | — | Secondary body, metadata |
| `{typography.body-bold}` | Alliance No.1 | 16px | 700 | 1.30 | 0 | — | Emphasized body |
| `{typography.button-lg}` | Alliance No.1 | 30px | 400 | 1.20 | 0 | — | The signature large CTA arrow tab ("Request a Demo →") |
| `{typography.button-md}` | Alliance No.1 | 16px | 600 | 1.43 | 0.162px | — | Primary button label |
| `{typography.caption-mono}` | Alliance No.2 | 10px | 400 | 1.6 | 0.5px | `zero` | Footer micro-copy, partner-logo metadata, mono-feeling captions (uppercase) |
| `{typography.caption-uc}` | Alliance No.1 | 12px | 400 | 1.20 | -0.26px | — | Topic tag pill labels (uppercase) |
| `{typography.index-decimal}` | Alliance No.1 | 14px | 400 | 1.40 | 0 | — | Decimal index numerals (`/0.1`, `/0.2`) on indexed lists |

### Principles
- The display voice is atmospheric, not assertive: hero copy is set in `{colors.silver}` rather than `{colors.ink}` so the reader has to lean in. This is brand-defining — every imitator who sets the same headline at full ink contrast loses the Palantir feel.
- Letter-spacing crashes negative as the size grows. At 180px display the spacing is `-10px`; at 80px it's `-3.4px`; at 50px it's `-1px`. The relationship is roughly linear: ~5–6% of size, negative.
- The `ss04` OpenType feature is reserved for display-tier text. Body text never uses it. The slashed-zero `zero` feature is used on every monospaced caption — it's a quiet but consistent identifier.
- Numbers are first-class typography. Decimal indices (`/0.1`), version stamps, and progress percentages are all set in the same font as headlines, never differentiated.
- Italic is rare and earned. The careers manifesto uses italic for one phrase per paragraph (`*We did.*`) — never gratuitous.

### Note on Font Substitutes
Alliance No.1 and Alliance No.2 are proprietary (Degarism Studio). The closest open-source substitutes are `Inter` (best for the body / UI range — match Alliance No.1's neutral grotesque feel), `Inter Display` for the 50px+ headlines (slightly tighter and more humanist), or `Sora` if a more geometric flavor is preferred. With `Inter`, drop letter-spacing by `~5%` of size on display weights to reach Alliance's signature crash. The `ss04` feature has no direct Inter equivalent — accept that substitute headlines will lose the proprietary "alternate" cut and read slightly more neutral.

## Layout

### Spacing System
- **Base unit**: 8px (with parallel sub-scales at 5px and 10px for micro-tuning).
- **Tokens (front matter)**: `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 15px · `{spacing.base}` 20px · `{spacing.lg}` 24px · `{spacing.xl}` 30px · `{spacing.xxl}` 42px · `{spacing.section-sm}` 72px · `{spacing.section-md}` 105px · `{spacing.section-lg}` 160px.
- **Card internal padding**: `{spacing.xl}` (30px) for testimonial / feed cards, `{spacing.xxl}` (42px) for featured product cards, `{spacing.section-md}` (105px) for hero blocks.
- **Section vertical rhythm**: `{spacing.section-sm}` (72px) between adjacent same-canvas bands, `{spacing.section-md}` (105px) when the canvas color shifts.

The recurring `{spacing.section-md}` (105px) is the universal rhythm constant — it appears in the hero block, between major sections on every analyzed page, and as the partner-logo strip vertical padding.

### Grid & Container
- **Max content width**: ~1500px (matched by the 1500/1820px breakpoint pair, suggesting a fluid container that caps just below 1500px).
- **Indexed list rows**: full-width with internal hairline divider and a fixed-position decimal index (`/0.1`) right-aligned in a fixed-width gutter (~80px).
- **Feed grid**: 2-column on desktop ≥ 1200px, 1-column under 768px.
- **Featured product band**: 4-column or 5-column horizontal scroller of `{components.featured-product-card}` tiles.
- **Closing CTA band**: rigid 50/50 split with `{components.cta-split-band}` left and `{components.cta-split-band-dark}` right — full-width, equal-height, no gap between.

### Whitespace Philosophy
Whitespace is the silence between declarations. The brand reserves big air around hero copy (`{spacing.section-md}` minimum on top and bottom) so the atmospheric `{colors.silver}` headline has room to fade. Inside the indexed list rows the spacing is tight by contrast — declarative information is dense; declarations themselves breathe.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat — no shadow, no border | Default `{colors.canvas}` page floor |
| 1 | 1px `{colors.hairline}` divider rule | Indexed list row separators, feed-row dividers, footer column borders |
| 2 | 2px `{colors.hairline}` outlined frame | `{components.button-outlined-light}` and small CTAs |
| 3 | Background contrast — `{colors.canvas-soft}` card on `{colors.canvas}` | `{components.testimonial-card}`, `{components.featured-product-card}` |
| 4 | Background contrast — `{colors.surface-dark}` panel on `{colors.canvas}` | `{components.cta-split-band-dark}`, `{components.partner-logo-strip-dark}`, the entire `/platforms/gotham/` page |
| 5 | Soft drop shadow `rgba(0,0,0,0.10) 0 4px 12px` | Reserved for floating product UI mockups inside dark feature cards |

The system extracts only one outer-shadow definition. Almost all elevation is **background contrast** — placing a `{colors.canvas-soft}` card on a `{colors.canvas}` page, or a `{colors.surface-dark}` panel on the same page. The 1px hairline divider does the rest of the heavy lifting; it's responsible for the indexed list's editorial feel.

### Decorative Depth
- **Cinematic photography** carries depth on the platform pages. The Gotham hero uses a near-black canvas with a low-contrast tactical photograph (red LED clocks, dark machinery) where the photo itself supplies all the visual energy. The headline (`Operating System for Global Decision-Making`) is centered in `{colors.silver}` with no decorative frame.
- **The marquee inside featured product cards** is a depth signature: huge `{typography.display-marquee}` text in `{colors.on-dark}` runs across a `{colors.surface-dark}` field with an animated `{components.progress-bar}` strip mid-card. The text bleeds beyond the card edges, which reads as a peek through a window.
- **No gradients, no glassmorphism, no atmospheric mesh.** The brand is rigorously flat outside of photography.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xxs}` | 2px | Featured product card, marquee card, testimonial card, CTA split band |
| `{rounded.xs}` | 3px | Tab panels, dropdown menus |
| `{rounded.sm}` | 4px | Default rounding on `{components.button-primary}`, inputs, filter pills, links, images |
| `{rounded.md}` | 6px | Image frames, large content tiles |
| `{rounded.pill}` | 60px | The Github link pill in the footer — the only true pill in the system |
| `{rounded.full}` | 9999px | Topic tag pill, category-marker dot, circular icon buttons |

The brand's radius vocabulary is unusually narrow. Most surfaces use 2–4px — barely-rounded rectangles that read as serious. The 60px pill on the GitHub link is the brand's only "soft" shape, and even that is reserved for one component.

### Photography Geometry
- **Hero photography** on the Gotham platform page is full-bleed with `object-fit: cover` and no border-radius. The composition reads as cinematic.
- **Inline product photography** uses `{rounded.sm}` (4px) corners on contained tiles inside feed rows.
- **Customer photography** in testimonial galleries uses `{rounded.xxs}` (2px) — almost-square corners reinforce the editorial / archival feel.
- **No avatars, no circular crops** anywhere in the system. The brand explicitly avoids consumer-product visual cues.

## Components

### Navigation

**`nav-bar`** — sticky top header on commercial pages
- Background `{colors.canvas}`, text `{colors.ink}`, typography `{typography.body-md}`, no border, height 64px, padding `{spacing.base}`.
- Layout: chevron logo + wordmark left → primary nav items center (Platforms, Industries, Customers, Insights, Company, Careers) → search icon + sign-in + outlined CTA right.

**`nav-bar-dark`** — same anatomy on the Gotham platform page
- Background `{colors.surface-dark}`, text `{colors.on-dark}`, typography `{typography.body-md}`. The chevron logo flips to `{colors.on-dark}` (white) instead of `{colors.ink}`.

**`logo-wordmark`** — `Palantir` wordmark beside the chevron mark
- Wordmark text `{colors.ink}` Alliance No.1 ~16px. The accompanying chevron mark is a stylized Δ-like glyph filled with `{colors.accent}` Forest Green — the brand's only chromatic chrome element.

### Buttons

**`button-primary`** — the workhorse CTA ("Request a Demo", "Sign In")
- Background `{colors.ink}`, text `{colors.on-primary}`, 1px solid `{colors.ink}` border, rounded `{rounded.sm}` (4px), padding `14px 19px`, height 48px, typography `{typography.button-md}`.

**`button-primary-active`** — pressed state variant
- Background `#2c6415` (a transient pressed-green that matches the active-only token; not used as a static brand color), text `{colors.on-primary}`, 3px translate offset on press.

**`button-outlined-light`** — quieter secondary action ("SEE ALL", "Watch the Demo →")
- Background `{colors.canvas}`, text `{colors.ink}`, 1px solid `{colors.hairline}` border, rounded `{rounded.sm}`, padding `12px`, height 40px.

**`button-outlined-dark`** — same on `{colors.surface-dark}` panels
- Background transparent, text `{colors.on-dark}`, 1px solid translucent white border, rounded `{rounded.sm}`.

**`button-overlay`** — translucent button laid over photography
- Background `{colors.scrim-light}` (`rgba(170,170,170,0.20)`), text `{colors.on-dark}`, no border, rounded `{rounded.sm}`, padding `8px 32px`, height 36px.

**`button-text-link`** — inline body link with arrow ("Learn more →")
- Background transparent, text `{colors.ink}`, no border. Arrow glyph is concatenated to the label, not a separate icon.

**`button-arrow-tab-light`** — the signature huge split-band CTA ("Request a Demo →")
- Background `{colors.canvas-soft}`, text `{colors.ink}`, typography `{typography.button-lg}` (30px), rounded `{rounded.xxs}`, padding `{spacing.xxl}`, height ~120px. The arrow is right-aligned, the label left-aligned. Pairs with `button-arrow-tab-dark` to form the rigid 50/50 closing CTA band.

**`button-arrow-tab-dark`** — the dark partner of the split band ("Start Building →")
- Background `{colors.ink}`, text `{colors.on-dark}`, otherwise identical anatomy.

**`button-icon-circular`** — overlay arrow control on featured cards
- Background transparent, icon `{colors.ink}`, rounded `{rounded.full}` (true circle), size 40px. Used for the back-arrow on the featured product card carousel.

### Pills & Markers

**`filter-pill`** — tab-style filter for the featured product carousel ("ShipOS", "Warp Speed", "Systems Migration")
- Background `{colors.canvas-soft}`, text `{colors.ink}`, no border, rounded `{rounded.sm}`, padding `{spacing.xs}`, height 32px.

**`filter-pill-active`** — selected state
- Background `{colors.canvas}`, text `{colors.ink}`, 1px solid `{colors.hairline}` border. The active pill is the only one with a border — every other pill is borderless on the canvas-soft band.

**`topic-tag`** — uppercase pill on indexed feed rows ("WARP SPEED FOR WARSHIPS", "AI IN BUSINESS PODCAST")
- Background `{colors.canvas}`, text `{colors.ink}`, 1px solid `{colors.hairline}` border, rounded `{rounded.full}`, typography `{typography.caption-uc}`.

**`category-marker`** — the signature dot indicator beside category labels (`● ARTICLE`, `● PODCAST`, `● PRESS RELEASE`)
- Background `{colors.accent}` Forest Green, no border, rounded `{rounded.full}`, size 8px. Sits inline with `{typography.caption-uc}` text. This is the most disciplined use of the brand accent in the entire system.

### Indexed Lists & Manifesto Type

**`index-divider-row`** — the brand's signature decimal-numbered list row
- Background transparent, text `{colors.ink}`, typography `{typography.body-lg}` for the headline, `{typography.index-decimal}` for the `/0.1` numeral right-aligned in a fixed gutter. 1px top + bottom `{colors.hairline}` divider rules. Padding `{spacing.xl}` vertical.
- The row pairs a left-aligned editorial sentence ("Automate operations, from the factory floor to the front lines") with a right-aligned decimal index. Used as the homepage product index, careers role list, and platform feature list.

**`manifesto-paragraph`** — large-format paragraph block with italic emphasis
- Background `{colors.canvas}`, text `{colors.ink}`, typography `{typography.heading-md}` (26px), padding `{spacing.section-md}` left + right. Body content includes inline italic phrases set in the same font (no separate italic family).

### Cards & Panels

**`featured-product-card`** — the carousel tile on the homepage product strip ("Accelerate Enterprise Data Migration with Palantir AIP")
- Background `{colors.canvas-soft}`, text `{colors.ink}`, rounded `{rounded.xxs}` (2px), padding `{spacing.xl}`. Tile size variable; card is anchored top-left with content stack: uppercase subhead → headline → arrow CTA.

**`featured-product-mark`** — the inset semi-transparent card that holds the headline inside the dark featured-product card
- Background `rgba(30,33,36,0.55)`, text `{colors.on-dark}`, typography `{typography.heading-md}`, rounded `{rounded.sm}`, padding `{spacing.lg}`. Sits on top of the marquee.

**`marquee-card-dark`** — the dark featured-product card with bleed-out marquee text ("TRADITIONAL SYSTEMS MIGRATION")
- Background `rgba(30,33,36,0.85)`, text `{colors.on-dark}`, typography `{typography.display-marquee}` (180px), rounded `{rounded.xxs}`, padding `{spacing.xl}`. The marquee text bleeds horizontally past the card edges — that bleed is intentional and a brand signature. Holds an inline `{components.progress-bar}` strip.

**`progress-bar`** — the lavender-tinted progress indicator inside the marquee card
- Background `{colors.canvas-soft}`, text `{colors.ink}`, typography `{typography.caption-mono}` (uppercase), rounded `{rounded.full}`, height 28px. Label format: `PROGRESS: LOADING…` → `PROGRESS: 100%`. The fill color animates through a soft lavender rather than the brand accent — it's the only place a non-system color touches the page.

**`testimonial-card`** — customer quote tile with cut-corner top-right
- Background `{colors.canvas-soft}`, text `{colors.ink}`, rounded `{rounded.xxs}`, padding `{spacing.xl}`. The top-right corner is visually clipped (envelope / folded-paper effect), about 24×24px. Content stack: uppercase company name (e.g. "WALGREENS") → blockquote body → name + title attribution.

### Feed & Categorized Content

**`feed-row`** — the indexed press-release / article row
- Background transparent, text `{colors.ink}`, typography `{typography.body-md}`, padding `{spacing.base}` vertical, 1px `{colors.hairline}` top divider. Layout: `{components.category-marker}` dot + uppercase category label → `{components.topic-tag}` topic pill → headline → optional date stamp.

### Sections

**`hero-headline-light`** — atmospheric declarative hero on white
- Background `{colors.canvas}`, text `{colors.silver}`, typography `{typography.display-xl}`, padding `{spacing.section-md}`. Centered or left-aligned per page. The text is intentionally low-contrast — readable but not assertive.

**`hero-headline-dark`** — same on dark canvas (Gotham)
- Background `{colors.surface-dark}`, text `{colors.silver}`, otherwise identical.

**`partner-logo-strip-dark`** — partner logos rendered as `{colors.silver}` monochrome marks
- Background `{colors.surface-dark}`, padding `{spacing.section-sm}` vertical, logos rendered at fixed ~32px height in `{colors.silver}` monochrome.

**`cta-split-band`** + **`cta-split-band-dark`** — the rigid 50/50 closing CTA
- Two adjacent full-width tiles: the left `{components.cta-split-band}` ("Request a Demo →") on `{colors.canvas-soft}`, the right `{components.cta-split-band-dark}` ("Start Building →") on `{colors.ink}`. No gap, no rounding on the inner edges, height 120px each, `{typography.button-lg}` (30px) labels. The polarity inversion is the point.

### Roles Sidebar (`/careers/`)

**`roles-sidebar`** — left-rail role index ("Deltas 01", "Echos 02", "Devs 03")
- Background `{colors.canvas}`, text `{colors.ink}`, typography `{typography.body-md}`, rounded `{rounded.xxs}`, padding `{spacing.base}`, width 240px. Each role row pairs the name with a right-aligned decimal index — same indexing language as the homepage. The active role is marked with a small `{components.category-marker}`-style dot to its right.

### Inputs & Forms

**`text-input`** + **`text-input-focused`**
- Default: background `{colors.canvas}`, text `{colors.ink}`, 1px solid `{colors.hairline}` border, rounded `{rounded.sm}` (4px), padding `{spacing.sm}` `{spacing.base}`, height 48px.
- Focused: 2px solid `{colors.ink}` outline replaces the hairline border, no offset.

### Utility

**`watch-demo-link`** — small outlined link with trailing arrow ("Watch the Demo →")
- Background `{colors.canvas}`, text `{colors.ink}`, 1px solid `{colors.hairline}` border, rounded `{rounded.sm}`, padding `{spacing.sm}` `{spacing.base}`, height 40px.

**`github-pill`** — the pill-shaped GitHub link in the footer (the only true pill in the system)
- Background `{colors.canvas}`, text `{colors.ink}`, 1px solid `{colors.hairline}` border, rounded `{rounded.pill}` (60px), padding `{spacing.sm}` `{spacing.base}`, height 36px.

### Footer

**`footer`**
- Background `{colors.canvas}` (commercial pages) or `{colors.surface-dark}` (Gotham), padding `{spacing.section-sm}`. Multi-column link list in `{typography.caption-mono}` `{colors.graphite}` (uppercase) — the only place the slashed-zero `zero` feature actively reads. Bottom-left holds the chevron mark in `{colors.accent}` Forest Green.

## Do's and Don'ts

### Do
- Reserve `{colors.accent}` Forest Green for the `{components.category-marker}` dot and the chevron logo glyph only. If green appears anywhere else per viewport, neutralize it.
- Set every hero declaration in `{colors.silver}` light-gray rather than `{colors.ink}`. The atmospheric voice is what makes the brand recognizable; setting hero copy at full contrast erases it.
- Crash letter-spacing negative as the size grows. At 80px display use `-3.4px`; at 180px use `-10px`. The relationship is roughly 5–6% of size.
- Use the decimal-numbered `{components.index-divider-row}` for any structured list (products, roles, sections, principles). The numbering is the brand voice.
- Pair every list row with a `{components.category-marker}` dot + `{typography.caption-uc}` uppercase label when categorizing content.
- Default every CTA to `{components.button-primary}` with `{colors.ink}` background. Reach for `{components.button-arrow-tab-light}` only at the bottom of the page as the closing 50/50 split.
- Render brand and partner logos as `{colors.silver}` monochrome inside `{components.partner-logo-strip-dark}` — never their native colors.
- Keep radius small. `{rounded.sm}` (4px) is the workhorse; `{rounded.xxs}` (2px) is for editorial cards. Reserve `{rounded.pill}` (60px) for the single GitHub footer link.
- Maintain the two-surface system: `{colors.canvas}` for commercial / marketing pages, `{colors.surface-dark}` for the Gotham defense platform. The boundary is by audience, not by aesthetic preference.

### Don't
- Don't use `{colors.accent}` on body text, link colors, button backgrounds, or decorative shapes. It is a marker color, not a brand fill.
- Don't introduce a secondary chromatic accent (orange, blue, magenta). The system survives on a single forest green and a near-black ink.
- Don't set hero declarations at full `{colors.ink}` contrast. The brand requires the silver-on-white atmospheric register.
- Don't soften the radius. `{rounded.sm}` is the maximum default; consumer-style 8px+ rounding reads as off-brand immediately.
- Don't use circular avatars or rounded-image thumbnails — the brand is rigorously rectangular.
- Don't introduce drop shadows on cards. Elevation comes from background contrast (white-on-canvas-soft, surface-dark-on-canvas) and 1px hairline dividers.
- Don't use the slashed-zero `zero` feature outside `{typography.caption-mono}`. It's a quiet identifier — overuse erases the discipline.
- Don't break the 50/50 closing CTA. The polarity inversion of `{components.cta-split-band}` (light) + `{components.cta-split-band-dark}` (dark) is the brand's signature page-end move.
- Don't render the chevron logo glyph in any color other than `{colors.accent}` (Forest Green) or `{colors.on-dark}` (white on dark surfaces).

## Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 640px | Top nav collapses to chevron mark + hamburger + sign-in pill. Indexed list rows stack the headline above the decimal index. Filter pill carousel becomes horizontally scrollable. Closing 50/50 CTA stacks vertically (light tile above dark tile). |
| Tablet | 640–960px | Nav remains horizontal but utility links collapse. Featured product carousel reduces to 2-up. Manifesto paragraph reduces from 105px section padding to 72px. |
| Laptop | 960–1200px | Full nav, 3-up feed grid. Hero `{typography.display-xl}` may step down to `{typography.display-lg}` to fit. |
| Desktop | 1200–1500px | Full nav, 4-up feed grid, side-by-side closing CTA at full 50/50. |
| Wide | ≥ 1500px | Container caps at ~1480px; extra space becomes outer margin. Hero `{typography.display-marquee}` (180px) only renders at this width and above. |

The system extracts an unusually wide range of breakpoints (1820 / 1600 / 1500 / 1200 / 1061 / 1060 / 1024 / 961 / 960 / 896 / 768 / 767 / 761 / 760 / 641 / 640 / 610 / 600 / 561 / 550 / 530 / 481 / 480 / 426 / 425 / 400 / 359). The 27-tier scale suggests a fluid grid with frequent micro-tuning rather than a strict mobile/tablet/desktop tier system.

### Touch Targets
- `{components.button-primary}` is 48px tall — meets WCAG AAA.
- `{components.button-outlined-light}` and `{components.watch-demo-link}` are 40px — fall just below AAA, paired with generous `{spacing.sm}` gaps for finger spacing.
- `{components.filter-pill}` at 32px height falls below AAA on touch — consider boosting to 40px on mobile, or rely on the 12px row gap for accidental-tap protection.
- `{components.button-arrow-tab-light}` at 120px height is comfortably oversized — designed as a destination element, not a normal tap target.

### Collapsing Strategy
- **Nav**: full horizontal nav → chevron + hamburger + sign-in pill on mobile. The chevron logo glyph stays visible at every width.
- **Hero declaration**: `{components.hero-headline-light}` reduces from `{typography.display-marquee}` (180px) → `{typography.display-xl}` (80px) → `{typography.display-lg}` (50px) as the viewport narrows. The `{colors.silver}` text color stays constant.
- **Indexed list**: `{components.index-divider-row}` headline + decimal index sit on one row at desktop; on mobile the headline wraps and the decimal index drops below it, right-aligned.
- **Featured product carousel**: 4-up → 3-up → 2-up → horizontal-scroll-1-up.
- **Closing CTA split**: `{components.cta-split-band}` + `{components.cta-split-band-dark}` are 50/50 side-by-side on desktop, stacked vertically on mobile (light above dark — light is always the "softer" entry option).
- **Manifesto paragraph**: padding reduces from `{spacing.section-md}` (105px) → `{spacing.section-sm}` (72px) → `{spacing.lg}` (24px) at mobile widths.

### Image Behavior
- Hero photography uses `object-fit: cover` with no border-radius; the focal subject (machinery, control panels, soldiers) stays roughly centered.
- Inline product imagery inside cards retains `{rounded.sm}` (4px) corners and is lazy-loaded.
- Partner-logo monochrome wash (`{colors.silver}`) is applied via `filter: grayscale(1) brightness(0) invert(0.67)` rather than per-asset SVG color overrides — single CSS rule for the whole strip.

## Iteration Guide

1. Focus on ONE component at a time. The system is small enough that changing `{components.button-primary}` propagates across nav, hero, feed, and closing CTA simultaneously.
2. Reference component names and tokens directly (`{colors.accent}`, `{components.index-divider-row}`, `{rounded.xxs}`) — do not paraphrase.
3. Run `npx @google/design.md lint DESIGN.md` after edits — `broken-ref`, `contrast-ratio`, and `orphaned-tokens` warnings flag issues automatically.
4. Add new variants as separate component entries (`-pressed`, `-active`, `-dark`) — do not bury them inside prose.
5. Default body to `{typography.body-md}` (16/400). Step up to `{typography.body-bold}` for emphasis; reserve `{typography.body-lg}` for indexed-list headlines.
6. Keep `{colors.accent}` ruthlessly scarce. If green appears in more than one place per viewport — outside the `{components.category-marker}` and the chevron mark — neutralize it.
7. When adding a new hero, default to `{typography.display-xl}` (80px) `{colors.silver}`. Promote to `{typography.display-marquee}` (180px) only at viewports ≥ 1500px and only inside `{components.marquee-card-dark}`.
8. When indexing, always use the decimal-numbered format (`/0.1`, `/0.2`). Sequential integers (1, 2, 3) read as off-brand; the leading slash + decimal point is the signature.
