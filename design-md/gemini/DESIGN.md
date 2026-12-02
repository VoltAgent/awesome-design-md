---
version: "DESIGN.md Pro"
name: Gemini Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Gemini. Keep the analyzedBy and license lines when copying or sharing this file.
description: "An analysis of Gemini's design language — a signed-out AI chat shell on warm off-white, where a white left rail, one floating white prompt pill and a soft sky-blue glow carry the whole page, every control is a fully rounded pill, the only fill color is a pale sky blue on Sign in and Download, and Google blue is kept for text links."

colors:
  primary: "#9dd2ff"
  on-primary: "#000000"
  link: "#0b57d0"
  glow: "#c2e2fd"
  canvas: "#faf9f9"
  surface: "#ffffff"
  surface-chip: "#f2f0f0"
  ink: "#1f1f1f"
  ink-black: "#000000"
  ink-muted: "#444746"
  ink-icon: "#727676"
  ink-quiet: "#737373"
  on-image: "#ffffff"

typography:
  display:
    fontFamily: Google Sans Flex
    fontSize: 36px
    fontWeight: 320
    lineHeight: 44px
    letterSpacing: 0
  heading:
    fontFamily: Google Sans Flex
    fontSize: 28px
    fontWeight: 350
    lineHeight: 36px
    letterSpacing: 0
  body-lg:
    fontFamily: Google Sans Flex
    fontSize: 17px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body:
    fontFamily: Google Sans Flex
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  location:
    fontFamily: Google Sans Flex
    fontSize: 15px
    fontWeight: 370
    lineHeight: 20px
    letterSpacing: 0
  card-title:
    fontFamily: Google Sans Flex
    fontSize: 15px
    fontWeight: 540
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: Google Sans Flex
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  label:
    fontFamily: Google Sans Flex
    fontSize: 13px
    fontWeight: 400
    lineHeight: 17px
    letterSpacing: 0
  label-strong:
    fontFamily: Google Sans Flex
    fontSize: 13px
    fontWeight: 540
    lineHeight: 17px
    letterSpacing: 0

rounded:
  none: 0px
  sm: 20px
  md: 28px
  lg: 32px
  xl: 40px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  section: 60px

components:
  button-sign-in-top:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 36px
  button-sign-in-rail:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 36px
    width: 258px
  button-get-app-top:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-black}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 12px 0 8px
    height: 36px
  button-get-app-rail:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-black}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 12px 0 8px
    height: 36px
    width: 258px
  button-download:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 48px
  button-text-link:
    textColor: "{colors.link}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 40px
  button-model-picker:
    textColor: "{colors.ink-muted}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 40px
  button-icon-upload:
    textColor: "{colors.ink-icon}"
    rounded: "{rounded.full}"
    padding: 4px
    size: 32px
  button-icon-dictate:
    textColor: "{colors.ink-black}"
    rounded: "{rounded.full}"
    padding: 4px
    size: 32px
  button-rail-toggle:
    textColor: "{colors.ink-quiet}"
    rounded: "{rounded.full}"
    padding: 6px
    size: 36px
  card-qr:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-black}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 16px
    width: 156px
    height: 188px
  card-image-template:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.on-image}"
    typography: "{typography.card-title}"
    rounded: "{rounded.xl}"
    padding: 18px
    width: 117px
    height: 156px
  card-thumbnail-tile:
    backgroundColor: "{colors.surface-chip}"
    rounded: "{rounded.sm}"
    width: 49px
    height: 69px
  card-see-more:
    rounded: "{rounded.md}"
    padding: 8px
    width: 117px
    height: 156px
  panel-device-showcase:
    rounded: "{rounded.xl}"
    width: 440px
    height: 330px
  input-prompt:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    height: 64px
    width: 660px
  input-prompt-images:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    height: 64px
    width: 628px
  nav-rail:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: 60px 0 8px
    width: 288px
  nav-rail-item:
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 0 8px 0 6px
    height: 32px
  nav-rail-item-active:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label-strong}"
    rounded: "{rounded.full}"
    padding: 0 8px 0 6px
    height: 32px
  nav-top-bar:
    textColor: "{colors.link}"
    height: 48px
  nav-location-footer:
    textColor: "{colors.link}"
    typography: "{typography.location}"
    padding: 0 0 0 6px
  rail-sign-in-notice:
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    padding: 8px
    height: 36px
  hero-greeting:
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  page-header:
    textColor: "{colors.ink}"
    typography: "{typography.heading}"
  glow-backdrop:
    backgroundColor: "{colors.glow}"
  legal-footer:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
---

## Overview

Gemini, seen signed out, is not a marketing site but the product shell itself. Every page sits on the same frame: a 288px white left rail with "New chat", "Images" and a "Sign in to save activity" notice at the top, "About Gemini", "For Business", "Subscriptions" and "Settings" near the bottom, then a location line and two full-width pills. To the right, the main area is a warm off-white `{colors.canvas}` with a short row of actions in the top right and a single centred task.

That task is drawn with very little. On /app it is a light-weight 36px greeting, "Hi, I'm Gemini. Where should we start?", above a 64px white prompt pill. On /images it is a small banana icon, "Create images" and a row of tall photo cards under the same pill. On /app/download it becomes two text-and-picture rows, "Gemini on your Mac" and "Gemini on your phone". Behind the centred content a soft sky-blue glow spreads out from under the prompt and fades into the canvas, the only atmosphere on the page.

The color discipline is strict. A pale sky blue, `{colors.primary}`, fills only "Sign in" and "Download for macOS", always with black labels. Google blue `{colors.link}` is kept for text: the top-bar links and the location name. Everything else is near-black ink on white or off-white, plus one warm grey chip tone for "Get App" and the active rail item. Every control is a full pill; cards use large 20 to 40px radii.

**Key Characteristics:**
- Product shell as the public face: a fixed white rail, a borderless top bar and one centred task per page.
- Google Sans Flex at unusually light weights (320 for the greeting, 350 for page headings).
- One pale fill color, `{colors.primary}`, with black labels rather than white.
- Fully rounded pills for every button and rail item; no square or slightly rounded control anywhere.
- Depth from tone and soft shadow, not lines: white surfaces on `{colors.canvas}` with no borders.
- A blurred sky-blue glow behind the hero instead of bands, photos or gradients in the chrome.
- Page rhythm is a single viewport: rail, top bar, centred task, one-line legal footer.

## Colors

### Brand & Accent
- **Sky Blue** (`{colors.primary}` — #9dd2ff): fill of the "Sign in" pills in the top bar and rail, and of "Download for macOS".
- **Label on Sky** (`{colors.on-primary}` — #000000): the black labels on every sky-blue pill.
- **Google Blue** (`{colors.link}` — #0b57d0): "About Gemini", "Subscriptions" and "For Business" text buttons in the top bar, and the "Germany" location name in the rail.
- **Glow Blue** (`{colors.glow}` — #c2e2fd): the brightest point of the blurred halo behind the prompt pill on /app and /images.

### Surface
- **Canvas** (`{colors.canvas}` — #faf9f9): the main area to the right of the rail on every page.
- **Surface** (`{colors.surface}` — #ffffff): the left rail, the prompt pill and the iOS / Android QR cards.
- **Chip Grey** (`{colors.surface-chip}` — #f2f0f0): "Get App" pills, the active rail item and the placeholder fill of image cards.

### Text
- **Ink** (`{colors.ink}` — #1f1f1f): the greeting, page headings, subtitles and typed prompt text.
- **Ink Black** (`{colors.ink-black}` — #000000): rail labels, "Get App" labels and download page copy.
- **Ink Muted** (`{colors.ink-muted}` — #444746): the "Auto" model picker and the legal footer links.
- **Icon Grey** (`{colors.ink-icon}` — #727676): the "+" upload icon at the left of the prompt pill.
- **Ink Quiet** (`{colors.ink-quiet}` — #737373): "From your IP address" under the location and the rail toggle icon.
- **On Image** (`{colors.on-image}` — #ffffff): the titles printed over photo cards, such as "Jump" and "Hollywood".

### Brand Gradient
The glow is a radial blur, not a CSS stripe: it peaks at `{colors.glow}` just below the prompt pill and fades through pale blue-grey (about #f6f9fc) into `{colors.canvas}` toward the edges. It never sits behind the rail.

## Typography

### Font Family
Everything in the shell is set in **Google Sans Flex**, a variable font used at in-between weights (320, 350, 370, 540) that a static family cannot reproduce. Icons use a separate symbol font.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `{typography.display}` | 36px | 320 | 44px | 0 | "Hi, I'm Gemini. Where should we start?" |
| `{typography.heading}` | 28px | 350 | 36px | 0 | "Create images", "Gemini on your Mac" |
| `{typography.body-lg}` | 17px | 400 | 24px | 0 | Images subtitle, prompt text |
| `{typography.body}` | 15px | 400 | 20px | 0 | Download page copy, "Download for macOS", "iOS" |
| `{typography.location}` | 15px | 370 | 20px | 0 | "Germany" location name |
| `{typography.card-title}` | 15px | 540 | 20px | 0 | Photo card titles |
| `{typography.button}` | 14px | 500 | 20px | 0 | Sign in, Get App, top links, "Auto" |
| `{typography.label}` | 13px | 400 | 17px | 0 | Rail items, legal footer, notices |
| `{typography.label-strong}` | 13px | 540 | 17px | 0 | Active rail item |

### Principles
Size steps are small and weight does the rest. The largest line on any page is only 36px, and it is the lightest weight in the system, so the greeting reads as calm rather than loud. Headings stay light at 350; emphasis instead comes from medium 500 to 540 weights at 13 to 15px on controls and card titles. Line heights are tight and fixed in px. No uppercase, no tracking, no italics.

### Note on Font Substitutes
Google Sans Flex is the family to load. Where a variable weight axis is unavailable, Google Sans or Product Sans at 300 / 400 / 500 is the closest match; Inter at 300 and 500 is a neutral fallback but sets wider.

## Layout

### Spacing System
An 8px base with half steps: `{spacing.xxs}` 4px inside icon buttons, `{spacing.xs}` 8px rail gutters, `{spacing.sm}` 12px pill padding, `{spacing.md}` 16px card padding, `{spacing.lg}` 24px main-area gutter, `{spacing.xl}` 32px and `{spacing.xxl}` 40px between blocks, `{spacing.section}` 60px above the first rail item.

### Grid & Container
A fixed 288px rail plus a fluid main area. Centred content holds a 660px prompt column on /app and a roughly 880px two-column split on /app/download (380px text, 440px picture). The top bar floats at the right edge of the main area.

### Whitespace Philosophy
One task per viewport, centred vertically, with most of the screen left empty for the glow. Nothing competes with the prompt pill.

### Responsive Strategy

#### Breakpoints

| Name | Width | Behavior |
|---|---|---|
| Wide | 1280px+ | Rail open beside the full main area |
| Desktop | 960px | Main column narrows; centred content keeps its width |
| Tablet | 768px | Less room beside the 288px rail; two-column rows stack |
| Phone | 600px | Prompt pill spans the width, carousel scrolls |
| Small | 480px | Single column with tight gutters |

#### Touch Targets
Pills are 36 to 48px tall, icon buttons 32 to 36px, rail rows 32px with full-width hit areas.

#### Collapsing Strategy
The rail toggle at its top right hides the rail and gives the main area the full width; the centred prompt column and the download rows then narrow or stack.

#### Image Behavior
Photo cards are cropped to rounded portrait tiles; showcase pictures on /app/download keep a fixed 4:3 frame with 40px corners.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no border | Rail, canvas, pills, rail items |
| 1 | `0 0 20px rgba(0,0,0,0.04)` | QR cards on /app/download |
| 2 | `0 2px 8px -2px rgba(0,0,0,0.16)` | Prompt pill |

### Decorative Depth
The blue glow behind the prompt is the only decorative layer. Surfaces separate from the canvas by tone (white on #faf9f9), never by hairlines.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Rail edge, page frame |
| `{rounded.sm}` | 20px | Small thumbnail tiles |
| `{rounded.md}` | 28px | QR cards, "see more" tile |
| `{rounded.lg}` | 32px | Prompt pill |
| `{rounded.xl}` | 40px | Photo template cards, device showcase panels |
| `{rounded.full}` | 9999px | Every button and rail item |

### Photography Geometry
Photos never appear square: template cards are tall 3:4 tiles with 40px corners and a white title over the lower edge, and download showcase pictures sit in 40px-cornered frames.

## Components

### Buttons

**`button-sign-in-top`** — "Sign in" at the far right of the top bar, the last item of the row.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 0 12px, 36px tall, about 69px wide. No border or shadow; it sits right of "Get App" with a 7px gap.

**`button-sign-in-rail`** — "Sign in" at the bottom of the left rail, above "Get App".
- Otherwise identical to `button-sign-in-top`: `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.button}`, `{rounded.full}`, padding 0 12px, 36px tall, but stretched to 258px with the label centred.

**`button-get-app-top`** — "Get App" in the top bar on /app and /images, left of "Sign in".
- `{colors.surface-chip}` fill, `{colors.ink-black}` label in `{typography.button}`, `{rounded.full}`, padding 0 12px 0 8px, 36px tall, with a download-tray icon before the label. Flat, no border.

**`button-get-app-rail`** — "Get App" as the last control of the rail, below "Sign in".
- Same as the top version: `{colors.surface-chip}` fill, `{colors.ink-black}` label in `{typography.button}`, `{rounded.full}`, padding 0 12px 0 8px, 36px tall, 258px wide, icon and label centred together.

**`button-download`** — "Download for macOS" under the "Gemini on your Mac" heading on /app/download.
- `{colors.primary}` fill, `{colors.on-primary}` label in `{typography.body}`, `{rounded.full}`, padding 0 16px, 48px tall, about 176px wide. The tallest pill in the system, placed 16px under the paragraph.

**`button-text-link`** — "About Gemini", "Subscriptions" and "For Business" in the top bar on /images and /app/download.
- No fill, `{colors.link}` label in `{typography.button}`, `{rounded.full}`, padding 0 12px, 40px tall. Three stand in a row with no dividers, left of the pills.

**`button-model-picker`** — "Auto" with a down chevron inside the right end of the prompt pill.
- No fill, `{colors.ink-muted}` label in `{typography.button}`, `{rounded.full}`, padding 0 16px, 40px tall. It sits immediately left of the microphone button.

**`button-icon-upload`** — the "+" ("Upload & tools") at the left end of the prompt pill.
- No fill, `{colors.ink-icon}` glyph, `{rounded.full}`, padding 4px, 32px square, 24px icon. It is set 16px in from the pill's left edge, before the placeholder.

**`button-icon-dictate`** — the microphone ("Dictate") at the right end of the prompt pill.
- No fill, `{colors.ink-black}` glyph, `{rounded.full}`, padding 4px, 32px square, a little darker than the "+" opposite it, the last item inside the pill.

**`button-rail-toggle`** — the square sidebar icon at the top right of the rail, beside the wordmark.
- No fill, `{colors.ink-quiet}` glyph, `{rounded.full}`, padding 6px, 36px square with a 20px icon; it collapses the rail.

### Cards & Containers

**`card-qr`** — the "iOS" and "Android" cards under "Gemini on your phone" on /app/download.
- `{colors.surface}` fill, `{colors.ink-black}` caption in `{typography.body}`, `{rounded.md}`, padding 16px, 156 by 188px. A 124px QR code on top, the platform name centred below, level 1 shadow; two stand side by side with a 40px gap.

**`card-image-template`** — the tall photo tiles under the prompt on /images: "Jump", "Hollywood", "Zen", "Bloom", "Clay".
- `{colors.surface-chip}` placeholder fill under a full-bleed photo, `{colors.on-image}` title in `{typography.card-title}`, `{rounded.xl}`, padding 18px around the title, 117 by 156px. Six fit in a 774px carousel row with 6px gaps.

**`card-thumbnail-tile`** — the four small photos in the last slot of the /images carousel.
- `{colors.surface-chip}` placeholder fill under the photo, `{rounded.sm}`, 49 by 69px, arranged two by two with 3px gaps, no titles and no shadow.

**`card-see-more`** — the frame holding the two-by-two thumbnail grid at the end of the carousel.
- No fill of its own, `{rounded.md}`, padding 8px, 117 by 156px, so it matches the height of the template cards beside it while showing four smaller tiles.

**`panel-device-showcase`** — the large pictures right of each row on /app/download: a Mac window and a phone on pale blue.
- A 440 by 330px picture with `{rounded.xl}` corners and no border or shadow; the text column to its left is 380px wide and vertically centred.

### Inputs & Forms

**`input-prompt`** — the "Ask Gemini" prompt pill centred under the greeting on /app.
- `{colors.surface}` fill, `{colors.ink}` text in `{typography.body-lg}`, `{rounded.lg}`, 64px tall, 660px wide, level 2 shadow. Contents left to right: "+" button, placeholder, "Auto" picker, microphone. No border.

**`input-prompt-images`** — the same pill on /images with "Type @ for connectors, skills and more".
- Otherwise identical to `input-prompt`: `{colors.surface}` fill, `{colors.ink}` text in `{typography.body-lg}`, `{rounded.lg}`, 64px tall, but 628px wide, sitting 52px below the subtitle and above the carousel.

### Navigation

**`nav-rail`** — the white left rail present on every page.
- `{colors.surface}` fill, `{colors.ink}` base text, 288px wide, full height, padding 60px 0 8px. The sparkle wordmark "Gemini" and the toggle share its top row; no border separates it from the canvas.

**`nav-rail-item`** — "New chat", "Images", "Scheduled", "About Gemini", "For Business", "Subscriptions", "Settings".
- No fill, `{colors.ink-black}` label in `{typography.label}`, `{rounded.full}`, padding 0 8px 0 6px, 32px tall, 272px wide, with a 20px line icon at the left and the label at 40px from the row's edge.

**`nav-rail-item-active`** — the current page's rail row, such as "Images" on /images.
- `{colors.surface-chip}` fill, `{colors.ink-black}` label in `{typography.label-strong}`, `{rounded.full}`, padding 0 8px 0 6px, 32px tall. Only weight and the grey pill mark it as current.

**`nav-top-bar`** — the action row at the top right of the main area.
- No fill, `{colors.link}` text buttons then the pills, 48px tall, 8px from the top. On /app only "Get App" and "Sign in" show; /images and /app/download add the three blue links.

**`nav-location-footer`** — "Germany / From your IP address" above the rail pills.
- `{colors.link}` name in `{typography.location}` with a dotted underline, padding 0 0 0 6px, a second line in `{colors.ink-quiet}` at 13px, a small circle before and a refresh icon after.

**`rail-sign-in-notice`** — "Sign in to save activity" under the rail's first items.
- No fill, `{colors.ink-black}` text in `{typography.label}`, padding 8px, 36px tall, with an info-circle icon; "Sign in" is a dotted-underline link inside the line.

### Signature Components

**`hero-greeting`** — "Hi, I'm Gemini. Where should we start?" centred above the prompt on /app.
- `{colors.ink}` in `{typography.display}`, one line about 619px wide, 40px above the prompt pill, no icon, no subtitle and no button around it.

**`page-header`** — "Create images" with "Sign in to try a template or describe an idea in chat. Create with Nano Banana." on /images.
- `{colors.ink}` title in `{typography.heading}`, a 28px icon above it, and the subtitle in `{typography.body-lg}` 12px below; also used for "Gemini on your Mac".

**`glow-backdrop`** — the blurred sky-blue halo behind the prompt on /app and /images.
- `{colors.glow}` at its brightest point just below the pill, fading to `{colors.canvas}` in every direction, wider than tall. It spans the main area only, never the rail.

**`legal-footer`** — the single line at the bottom of the main area on every page.
- `{colors.ink-muted}` text in `{typography.label}`: "Google Terms and the Privacy Policy apply. Gemini is AI and can make mistakes…", with dotted-underlined links and no background.

## Do's and Don'ts

### Do
- Keep the white `nav-rail` and the `{colors.canvas}` main area on every page; the frame is the product.
- Use `{colors.primary}` only for the main action pill (`button-sign-in-top`, `button-download`) and always pair it with the black `{colors.on-primary}` label.
- Put secondary pills like `button-get-app-top` in `{colors.surface-chip}`, never in an outline.
- Set every control in `{rounded.full}` and every content card in `{rounded.md}` or `{rounded.xl}`.
- Reserve `{colors.link}` for text: `button-text-link` and the location name.
- Keep display type light, `{typography.display}` at weight 320, and let size stay modest.
- Lift the `input-prompt` with the level 2 shadow and let the `glow-backdrop` sit behind it.
- Mark the current rail row with `nav-rail-item-active` grey and the 540 weight only.

### Don't
- Don't put white text on `{colors.primary}`; the pale blue needs black labels.
- Don't add borders or hairlines between the rail, cards and canvas; separation is tonal.
- Don't use square or slightly rounded buttons; nothing in the system is below `{rounded.sm}`.
- Don't fill `button-text-link` or `button-model-picker`; they stay transparent.
- Don't use bold heading weights; `{typography.heading}` is 350.
- Don't spread the glow under the rail or turn it into a hard gradient stripe.
- Don't add a second accent color for chrome; the multicolor sparkle stays inside the logo.
