---
version: "DESIGN.md Pro"
name: Character.AI Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Character.AI. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Character.AI's design language — a quiet zinc-grey product shell where a single near-black pill carries every call to action, a rounded white sign-up card floats over a faded character video, and the company pages switch to square black story cards, a black footer and one pastel aurora wash, all set in the proprietary atHauss grotesque."

colors:
  primary: "#202024"
  on-primary: "#fafafa"
  primary-deep: "#131316"
  canvas: "#f4f4f5"
  canvas-soft: "#f8f8f8"
  surface-raised: "#fafafa"
  white: "#ffffff"
  black: "#000000"
  ink: "#26272b"
  ink-deep: "#1f2937"
  ink-muted: "#585962"
  hairline: "#d9d9df"
  hairline-strong: "#d4d4da"
  outline-gray: "#6b7280"
  chip: "#e4e4e7"
  aurora-cyan: "#c6f9ff"
  aurora-lilac: "#f2d0ff"
  aurora-cream: "#fffdea"

typography:
  display-hero:
    fontFamily: atHauss
    fontSize: 36px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.72px
  display-page:
    fontFamily: atHauss
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: 0
  statement:
    fontFamily: atHauss
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0
  heading-section:
    fontFamily: atHauss
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0
  heading-md:
    fontFamily: atHauss
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0
  heading-step:
    fontFamily: atHauss
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0
  heading-light:
    fontFamily: atHauss
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0
  lead:
    fontFamily: atHauss
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0
  subtitle:
    fontFamily: atHauss
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0
  title-sm:
    fontFamily: atHauss
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0
  body:
    fontFamily: atHauss
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-sm:
    fontFamily: atHauss
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: atHauss
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button-lg:
    fontFamily: atHauss
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  caption:
    fontFamily: atHauss
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  caption-thin:
    fontFamily: atHauss
    fontSize: 12px
    fontWeight: 100
    lineHeight: 16px
    letterSpacing: 0
  micro:
    fontFamily: atHauss
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  sm: 12px
  lg: 24px
  xl: 28px
  pill: 30px
  frame: 32px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 48px
  section: 96px

components:
  button-primary-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0px 16px
    height: 40px
  button-outline-pill:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0px 16px
    height: 40px
  button-header-ghost:
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0px 16px
    height: 40px
  button-auth-dark:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: 0px 16px
    height: 50px
  button-auth-outline:
    textColor: "{colors.primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.sm}"
    padding: 0px 16px
    height: 50px
  button-help-circle:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 8px
    size: 40px
  button-step-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 4px 20px
    height: 32px
  button-step:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 4px 20px
    height: 32px
  button-social-icon:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: 0px
    size: 32px
  signup-card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.display-hero}"
    rounded: "{rounded.lg}"
    padding: 24px 20px
    width: 400px
  hero-video-frame:
    rounded: "{rounded.frame}"
    height: 580px
  photo-banner:
    rounded: "{rounded.none}"
    width: 900px
  feature-quad:
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
  update-card:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    typography: "{typography.lead}"
    rounded: "{rounded.none}"
    padding: 24px
  topic-card:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 24px
    width: 212px
  guideline-card:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: 24px
    width: 288px
  step-panel-graphite:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: 448px
  step-panel-black:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    typography: "{typography.heading-step}"
    rounded: "{rounded.none}"
    padding: 48px
  auth-divider:
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption-thin}"
  consent-note:
    textColor: "{colors.ink-muted}"
    typography: "{typography.micro}"
  app-header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: 22px 40px 14px
    height: 77px
  site-header:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: 12px 48px
    height: 64px
  footer-links-row:
    textColor: "{colors.ink-muted}"
    typography: "{typography.body}"
    padding: 8px 16px
  site-footer:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    typography: "{typography.caption}"
    padding: 48px
  wordmark:
    textColor: "{colors.ink}"
    height: 28px
  aurora-band:
    backgroundColor: "{colors.aurora-lilac}"
    textColor: "{colors.black}"
    typography: "{typography.heading-md}"
    height: 528px
  headquarters-band:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.black}"
    typography: "{typography.statement}"
    height: 288px
---

## Overview

Character.AI shows signed-out visitors almost nothing but an invitation. The home page is a product shell: a pale zinc bar with the parenthesised "(character.ai)" wordmark, two pills on the right, and a wide rounded frame playing a washed-out character video. Over its left edge floats a white sign-up card, "Get access to 10M+ Characters", holding the only real decision on the page: Google, Apple or email. A thin row of company links sits below and a grey "?" circle waits in the corner.

The company pages, About and Safety Center, use a second register. A white sticky header with three ghost pills, centred bold headings in atHauss, full-width office photographs with square corners, and rows of square black cards with white type. Each ends in a black footer. Colour is held back: a zinc ladder from #f4f4f5 to #131316, pure black panels, and one pastel aurora wash behind the Safety topics.

Density is low and centred. Content runs in a column of roughly 900px with 48px gaps, type is one family at a handful of sizes, and the only depth is the small shadow under the sign-up card.

**Key Characteristics:**
- One near-black `{colors.primary}` pill is the call to action everywhere: "Sign Up to Chat", "View Open Roles".
- The app shell rounds at 12–32px; company-page cards and photos are square.
- Black is a surface, not just text: story cards, step panel and footer are flat `{colors.black}` blocks.
- A single proprietary grotesque, atHauss, from 11px legal links to 36px headlines.
- Colour accent comes from one blurred cyan-lilac-cream gradient and from content imagery, never from buttons.
- Page rhythm (company pages): white header, grey canvas, photo, text grid, black cards, aurora or sparkle band, black footer.

## Colors

### Brand & Accent
- **Charcoal** (`{colors.primary}` — #202024): fill of "Sign Up to Chat", "View Open Roles" and the footer social circles; label of outline and ghost pills.
- **On Charcoal** (`{colors.on-primary}` — #fafafa): labels on every dark button and on the active step pill.
- **Deep Charcoal** (`{colors.primary-deep}` — #131316): fill of "Continue with Google" and "Continue with Apple".

### Surface
- **Zinc Canvas** (`{colors.canvas}` — #f4f4f5): page background of the home shell and Safety Center, and the fill of the home header bar.
- **Soft Canvas** (`{colors.canvas-soft}` — #f8f8f8): the About page body and its sparkle headquarters band.
- **Raised Surface** (`{colors.surface-raised}` — #fafafa): the sign-up card on the home page.
- **White** (`{colors.white}` — #ffffff): the sticky company-page header, the icon tiles of topic cards, and all type on black panels.
- **Black** (`{colors.black}` — #000000): update, topic and guideline card panels, the Step panel, the footer, and the Topics and headquarters headings.
- **Chip Grey** (`{colors.chip}` — #e4e4e7): fill of the floating "?" help circle.

### Text
- **Ink** (`{colors.ink}` — #26272b): headlines and body copy on the light canvas, the wordmark, and the active step pill fill.
- **Ink Deep** (`{colors.ink-deep}` — #1f2937): the "Sign up in just ten seconds" subtitle in the sign-up card.
- **Ink Muted** (`{colors.ink-muted}` — #585962): the home link row, legal links, the "OR" divider and the consent note.

### Semantic
- **Hairline** (`{colors.hairline}` — #d9d9df): the 1px border of "Login" and the fill of inactive step pills.
- **Hairline Strong** (`{colors.hairline-strong}` — #d4d4da): the 1px bottom rule under the home header.
- **Outline Grey** (`{colors.outline-gray}` — #6b7280): the 1px border of "Continue with email".

### Brand Gradient
- **Aurora Cyan** (`{colors.aurora-cyan}` — #c6f9ff): first stop of the blurred Safety topics wash, top-left.
- **Aurora Lilac** (`{colors.aurora-lilac}` — #f2d0ff): the middle stop, the dominant haze around the topic cards.
- **Aurora Cream** (`{colors.aurora-cream}` — #fffdea): the last stop, warm cream at the right edge.

## Typography

### Font Family
Every element uses **atHauss**, a proprietary grotesque, with `ui-sans-serif, system-ui` behind it. Weights in use are 100, 400, 500, 600 and 700.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-hero}` | 36px | 600 | 40px | -0.72px | "Get access to 10M+ Characters" |
| `{typography.display-page}` | 36px | 700 | 40px | 0 | "About Character.AI", "Safety Center" |
| `{typography.statement}` | 36px | 400 | 40px | 0 | Headquarters statement on About |
| `{typography.heading-section}` | 30px | 700 | 36px | 0 | "Our Purpose" |
| `{typography.heading-md}` | 24px | 700 | 32px | 0 | "Topics", "Our Parental Insights Tool" |
| `{typography.heading-step}` | 24px | 600 | 32px | 0 | "Step 1" |
| `{typography.heading-light}` | 24px | 400 | 32px | 0 | "Latest Company Updates" |
| `{typography.lead}` | 20px | 400 | 30px | 0 | Safety intro, update card titles |
| `{typography.subtitle}` | 18px | 400 | 27px | 0 | "Sign up in just ten seconds" |
| `{typography.title-sm}` | 16px | 600 | 24px | 0 | Feature titles, footer column heads |
| `{typography.body}` | 16px | 400 | 24px | 0 | Body copy, home link row |
| `{typography.body-sm}` | 14px | 400 | 20px | 0 | Paragraphs, copyright |
| `{typography.button}` | 14px | 400 | 20px | 0 | Header pills |
| `{typography.button-lg}` | 16px | 400 | 24px | 0 | Auth buttons |
| `{typography.caption}` | 12px | 400 | 16px | 0 | "Continue reading", footer links |
| `{typography.caption-thin}` | 12px | 100 | 16px | 0 | "OR" divider |
| `{typography.micro}` | 11px | 500 | 16px | 0 | "Terms", "Privacy Policy" in the card |

### Principles
Weight, not size, separates the two registers. The shell's one headline is semibold with tight -0.02em tracking; company headings are bold with no tracking; statements and card titles drop back to regular. Buttons are never bold: every label, even the primary pill, stays at 400, so the dark fill carries emphasis. Muted copy is a colour shift to `{colors.ink-muted}` or 80% opacity rather than a smaller size.

### Note on Font Substitutes
atHauss is not publicly licensed. Hanken Grotesk or Inter at the same weights is the closest open substitute; keep the -0.72px tracking on the hero line only.

## Layout

### Spacing System
The CSS scale runs `{spacing.xxs}` 4px, `{spacing.xs}` 8px, `{spacing.sm}` 12px, `{spacing.md}` 16px, `{spacing.lg}` 20px and `{spacing.xl}` 24px. Page sections stack with `{spacing.xxl}` 48px gaps, and centred paragraphs carry `{spacing.section}` 96px side padding.

### Grid & Container
Company pages centre a column of about 900px. The About purpose block is a two-column grid, update cards run three across, topic cards four across, guideline cards three across. The home shell has no column: the video frame spans 75% of the viewport and the 400px card overlaps it from the left.

### Whitespace Philosophy
Space is generous and symmetric; black cards are the only dense blocks, so the eye jumps from heading to card row.

### Responsive Strategy

#### Breakpoints
| Name | Width | Change |
|---|---|---|
| md | 768px | Footer "Join our community" line and 96px side padding appear |
| lg | 1024px | Centred paragraphs gain 96px side padding |

#### Touch Targets
Header pills and the help circle are 40px tall, auth buttons 50px, step pills and social circles 32px.

#### Collapsing Strategy
Card rows wrap to fewer columns; footer columns stack under the wordmark.

#### Image Behavior
Photos and video use object-cover inside fixed-height frames, so they crop rather than letterbox.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no shadow | Cards, panels, footer, header pills |
| 1 | 1px `{colors.hairline-strong}` bottom rule | Fixed home header |
| 2 | 0 4px 6px -1px and 0 2px 4px -2px, black at 10% | `signup-card` |

### Decorative Depth
Depth is atmospheric: the blurred aurora gradient behind the Safety topics and an animated canvas of soft yellow sparkles behind the About headquarters statement.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Photos, story cards, step panels |
| `{rounded.sm}` | 12px | Auth buttons |
| `{rounded.lg}` | 24px | Sign-up card |
| `{rounded.xl}` | 28px | Footer social circles |
| `{rounded.pill}` | 30px | Header pills |
| `{rounded.frame}` | 32px | Home video frame |
| `{rounded.full}` | 9999px | Step pills, help circle |

### Photography Geometry
Office photographs on About and Safety are 16:9 at full column width with square corners. Update cards pair a 284×159 image tile with a black text panel.

## Components

### Buttons

**`button-primary-pill`** — "Sign Up to Chat" in the home header and "View Open Roles" under the About careers blurb, the brand's single filled call to action.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.pill}`, padding 0px 16px, 40px tall. No border or shadow; 12px left of "Login".

**`button-outline-pill`** — "Login", right of the sign-up pill in the home header.
- Transparent fill with a 1px `{colors.hairline}` border, `{colors.primary}` label in `{typography.button}`, `{rounded.pill}`, padding 0px 16px, 40px tall, 80px wide; otherwise identical to `button-primary-pill`.

**`button-header-ghost`** — "Blog", "News" and "Careers" at the right of the company-page header.
- No fill and no border, `{colors.primary}` label in `{typography.button}`, `{rounded.pill}`, padding 0px 16px, 40px tall, 80px wide each, three in a row.

**`button-auth-dark`** — "Continue with Google" and "Continue with Apple", stacked in the sign-up card.
- `{colors.primary-deep}` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.sm}`, padding 0px 16px, 50px tall, 356px wide. Brand logo at the left edge, label centred, 12px apart.

**`button-auth-outline`** — "Continue with email", below the "OR" divider.
- Transparent fill, 1px `{colors.outline-gray}` border, `{colors.primary}` label in `{typography.button-lg}`, `{rounded.sm}`, padding 0px 16px, 50px tall, 360px wide, with an envelope outline icon at the left.

**`button-help-circle`** — the "?" button fixed at the bottom-right corner of the home shell.
- `{colors.chip}` fill, `{colors.primary}` glyph in `{typography.button}`, `{rounded.full}`, padding 8px, 40px square. The only grey-filled control.

**`button-step-active`** — "1", the selected tab above the Parental Insights steps on Safety Center.
- `{colors.ink}` fill, `{colors.on-primary}` numeral in `{typography.body}`, `{rounded.full}`, padding 4px 20px, 32px tall, 47px wide, first of five pills spaced 8px apart.

**`button-step`** — "2", "3", "4" and "5", the unselected step tabs.
- `{colors.hairline}` fill, `{colors.ink}` numeral in `{typography.body}`, `{rounded.full}`, padding 4px 20px, 32px tall; otherwise identical to `button-step-active`.

**`button-social-icon`** — the "Discord", "Instagram", "TikTok", "Reddit", "X", "Facebook" and "YouTube" circles under "Join our community" in the footer.
- `{colors.primary}` fill, `{colors.on-primary}` glyph, `{rounded.xl}`, padding 0px, 32px square, seven in an evenly spaced row, charcoal circles on the black footer.

### Cards & Containers

**`signup-card`** — "Get access to 10M+ Characters", the floating panel at the left of the home page.
- `{colors.surface-raised}` fill, `{colors.ink}` headline in `{typography.display-hero}`, `{rounded.lg}`, padding 24px 20px, 400px wide, level 2 shadow. Holds headline, subtitle, two `button-auth-dark`, `auth-divider`, `button-auth-outline`, `consent-note`.

**`hero-video-frame`** — the wide media frame behind the sign-up card on the home page.
- `{rounded.frame}` corners, 580px tall, 75% of viewport width, no fill or border. It plays a pale, low-contrast character video cropped with object-cover.

**`photo-banner`** — the office photographs under "About Character.AI" and "Safety Center".
- 900px wide at 16:9, `{rounded.none}` square corners, no border or shadow. It sits between the centred page title and the intro paragraph, cropped with object-cover.

**`feature-quad`** — the four-item grid under "Our Purpose": "Limitless Entertainment", "Neverending Ways to Create", "Unbounded Connection", "Endless Exploration".
- No fill; titles in `{typography.title-sm}` `{colors.ink}`, descriptions in `{typography.body-sm}` at 80% opacity, two columns, two rows.

**`update-card`** — "Chapter 11 Update and Transaction Notice" and its two siblings under "Latest Company Updates".
- `{colors.black}` panel, `{colors.white}` title in `{typography.lead}` clamped to two lines, `{rounded.none}`, padding 24px, 164px tall, "Continue reading" with a chevron in `{typography.caption}` at the bottom; image tile above.

**`topic-card`** — "Parental Insights", "Content Moderation", "Teen Safety", "Reporting" on Safety Center.
- A 212px `{colors.white}` square holding a pastel line icon, above a `{colors.black}` panel: `{colors.white}` title in `{typography.body}`, `{rounded.none}`, padding 24px, 128px tall, "Continue reading" at the bottom.

**`guideline-card`** — "View our community guidelines", "Get support", "Our commitment to teen safety".
- A pastel illustration tile above a `{colors.black}` panel with `{colors.white}` title in `{typography.body}`, `{rounded.none}`, padding 24px, 288px wide, "Learn more" with chevron; three in a row.

**`step-panel-graphite`** — the left half of the Parental Insights step viewer.
- `{colors.ink}` fill, `{rounded.none}`, 448px wide and about 805px tall, holding a phone screenshot of the app settings centred vertically. It butts directly against `step-panel-black`.

**`step-panel-black`** — the right half of the step viewer, "Step 1" and its instructions.
- `{colors.black}` fill, `{colors.white}` heading in `{typography.heading-step}`, body in `{typography.body}`, `{rounded.none}`, padding 48px, content vertically centred.

### Inputs & Forms

**`auth-divider`** — the "OR" line between the social buttons and the email button in the sign-up card.
- `{colors.ink-muted}` text in `{typography.caption-thin}`, centred, 16px tall, with no rule lines on either side.

**`consent-note`** — "By continuing, you agree with the Terms and Privacy Policy" at the foot of the sign-up card.
- `{colors.ink-muted}` text in `{typography.micro}`, centred on two lines, "Terms" and "Privacy Policy" as same-colour links, 20px below the email button.

### Navigation

**`app-header`** — the fixed bar of the home shell with the wordmark and "Sign Up to Chat" / "Login".
- `{colors.canvas}` fill, `{colors.ink}` text, padding 22px 40px 14px, 77px tall, full width, a 1px `{colors.hairline-strong}` bottom rule.

**`site-header`** — the sticky header of About and Safety Center.
- `{colors.white}` fill, `{colors.ink}` text, padding 12px 48px, 64px tall, no border or shadow. The wordmark sits at the left of the 900px column, three `button-header-ghost` at its right.

**`footer-links-row`** — "About", "Careers", "Safety Center", "Blog" centred under the home video, then the legal row.
- `{colors.ink-muted}` text in `{typography.body}`, padding 8px 16px per link; the legal row below drops to `{typography.caption}` with 8px padding.

**`site-footer`** — the black footer closing About and Safety Center.
- `{colors.black}` fill, `{colors.white}` links in `{typography.caption}`, padding 48px, 376px tall. Left: wordmark, copyright, "Join our community", social row. Right: "Company", "Product", "Resources" columns headed in `{typography.title-sm}`.

### Signature Components

**`wordmark`** — "(character.ai)", the lowercase logotype with parentheses at the top-left of every page.
- `{colors.ink}` on light headers, white in the footer, 28px tall and 182px wide; no symbol, the parentheses are the mark.

**`aurora-band`** — the "Topics" section of Safety Center.
- A 528px band whose `{colors.aurora-lilac}` haze comes from a blurred radial gradient, cyan top-left through lilac to cream. The `{colors.black}` heading uses `{typography.heading-md}`; four `topic-card` sit on it.

**`headquarters-band`** — "We are headquartered in Silicon Valley with offices in Seattle and New York." on About.
- `{colors.canvas-soft}` ground, `{colors.black}` statement in `{typography.statement}` centred over two lines, 288px tall, with a canvas of drifting soft yellow sparkles behind it.

## Do's and Don'ts

### Do
- Use `button-primary-pill` in `{colors.primary}` for the one action that matters on a screen, and keep its label at weight 400.
- Pair the filled pill with `button-outline-pill` when a second action is needed; the 1px `{colors.hairline}` border is enough.
- Give auth actions their own shape: `button-auth-dark` and `button-auth-outline` at `{rounded.sm}` and 50px, never the header pill.
- Build story and topic cards as `{colors.black}` panels with `{colors.white}` type and square corners, an image tile on top.
- Keep the page on `{colors.canvas}` and let the black footer and black cards create contrast.
- Set everything in atHauss; separate levels with weight and `{colors.ink-muted}` instead of extra sizes.
- Reserve the aurora gradient for one band per page, blurred, behind cards rather than inside them.

### Don't
- Don't introduce a coloured button; blue, green and the aurora tones never fill a control.
- Don't round the company-page cards or photos; `{rounded.none}` is what separates them from the app shell.
- Don't add shadows beyond the single level 2 shadow on `signup-card`.
- Don't put the step pills at `{rounded.pill}`; they use `{rounded.full}` and a lighter `{colors.hairline}` fill.
- Don't use pure `{colors.black}` for body copy on the light canvas; `{colors.ink}` is the text colour, black is a surface.
- Don't let content imagery (character art, the home video) set the palette; it stays inside `hero-video-frame` and image tiles.
