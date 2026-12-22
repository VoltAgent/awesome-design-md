---
version: alpha
name: Nothing-design-analysis
description: A distinctive consumer-technology visual language built around expressive restraint: monochrome foundations, precise typography, visible engineering, graphic dot structures, confident product photography, and carefully rationed signal red. The system should feel experimental and human rather than sterile. Apply it across product interfaces, brand sites, launch pages, and editorial storytelling without turning every screen into a black-and-red Nothing advertisement.

colors:
  black: "#000000"
  white: "#FFFFFF"
  red: "#D71921"
  red-hover: "#B9161D"
  red-soft: "#FBEAEC"
  gray-950: "#111111"
  gray-900: "#1A1A1A"
  gray-800: "#292929"
  gray-700: "#454545"
  gray-600: "#666666"
  gray-500: "#8A8A8A"
  gray-400: "#B1B3B3"
  gray-300: "#D2D2D2"
  gray-200: "#E6E6E6"
  gray-100: "#F4F4F4"
  gray-50: "#FAFAFA"
  canvas: "#FFFFFF"
  canvas-inverse: "#000000"
  surface: "#F4F4F4"
  surface-raised: "#FFFFFF"
  surface-dark: "#111111"
  text-primary: "#000000"
  text-secondary: "#666666"
  text-inverse: "#FFFFFF"
  border: "#D2D2D2"
  border-subtle: "#E6E6E6"
  focus: "#D71921"
  success: "#247A50"
  warning: "#A66A00"
  danger: "#D71921"

typography:
  display:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: -2.5px
  display-compact:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -1.8px
  heading-1:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -1px
  heading-2:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.5px
  heading-3:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 21px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.2px
  body:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-small:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  label:
    fontFamily: "LL Lettera Mono, SFMono-Regular, Consolas, monospace"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0.6px
  data-display:
    fontFamily: "NDot 55, NDot, monospace"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.5px
  button:
    fontFamily: "NType 82, Arial, Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 20px
  xl: 28px
  pill: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 64px
  section: 96px

components:
  button-primary:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 13px 22px
  button-accent:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 13px 22px
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 12px 21px
    border: "1px solid {colors.black}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.black}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 8px 0
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: 24px
  card-dark:
    backgroundColor: "{colors.gray-950}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.md}"
    padding: 24px
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.sm}"
    padding: 12px 14px
    border: "1px solid {colors.gray-300}"
  divider:
    backgroundColor: "{colors.border-subtle}"
  badge:
    backgroundColor: "{colors.gray-100}"
    textColor: "{colors.gray-800}"
    rounded: "{rounded.xs}"
    padding: 5px 8px

layout:
  grid: "12-column editorial grid"
  base-unit: 8px
  content-max: 1440px
  reading-max: 680px
  page-gutter: "clamp(20px, 5vw, 80px)"
  section-gap: "clamp(64px, 9vw, 144px)"
  density: "Sparse to medium; use deliberate negative space"

---

# Nothing — Brand Design Language

> An independent, AI-readable interpretation of Nothing's publicly visible brand language. It is not an official Nothing document and is not endorsed by Nothing Technology Limited.

## 1. Visual theme and atmosphere

Nothing's visual identity balances engineering clarity with cultural energy. It should feel precise, curious, tactile, and a little unexpected. The system is not simply a dark interface with a red accent.

Core ideas:

- **Expressive restraint:** remove decoration that does not add meaning, but keep the experience distinctive.
- **Visible engineering:** use diagrams, component details, material close-ups, exploded views, and transparent-layer imagery when they explain the product.
- **Human technology:** pair technical precision with real people, culture, music, art, and everyday situations.
- **Graphic rhythm:** use grids, dots, repeated marks, labels, and strong typographic scale as structural elements.
- **Quiet utility:** interfaces should reduce distraction and make the next action obvious.

Choose the visual mode based on the task. Product marketing can be cinematic and expressive; a utility app should be calm, legible, and restrained. Do not force every product to look like a launch campaign.

## 2. Color palette and roles

The core identity is monochrome with a signature red accent. Treat red as a signal, not as a background color for every component.

| Token | Value | Use |
|---|---|---|
| Black | `#000000` | Primary ink, dark canvases, wordmark contrast |
| White | `#FFFFFF` | Main canvas, inverse text |
| Nothing Red | `#D71921` | Key actions, important markers, occasional brand moments |
| Light Grey | `#F4F4F4` | Quiet section backgrounds |
| Mid Grey | `#B1B3B3` | Secondary labels, dividers, muted details |
| Deep Grey | `#111111` | Softer alternative to pure black |

Rules:

- Use black and white as the default foundation.
- Reserve red for one or two high-priority moments in a view: primary CTA, active indicator, or meaningful status.
- Do not use red for long paragraphs, large decorative gradients, or every icon.
- Use neutral greys to create hierarchy before adding more colors.
- Product-specific colorways may introduce additional hues, but keep them tied to the product rather than changing the core brand palette.
- Check contrast in both light and dark contexts. Never rely on red alone to communicate status.

## 3. Typography rules

Typography should be geometric, modern, direct, and highly legible.

Preferred brand type references:

- **NType 82:** primary brand typography for headings and general interface text where licensed and available.
- **NDot / NDot 55:** distinctive dot-matrix display treatment for short labels, product identifiers, numbers, and selected graphic moments. It is not a body-text font.
- **LL Lettera Mono:** technical labels, metadata, annotations, and compact interface details where licensed and available.

Fallback stacks are included in the token definitions. Do not download, bundle, or redistribute proprietary font files without checking their licences. If the exact font is unavailable, use a restrained geometric sans-serif for primary text and a legible monospace for technical labels. Do not imitate a proprietary font by distorting unrelated typefaces.

Typography behavior:

- Use large, confident headlines with short line lengths.
- Prefer sentence case for explanatory copy; use uppercase sparingly for compact technical labels.
- Keep body text comfortably readable. Do not use dot-matrix type for paragraphs.
- Use mono labels as a secondary layer, not as the dominant voice.
- Avoid excessive tracking on long text and avoid ultra-light weights at small sizes.

## 4. Component styling

### Buttons

- Primary actions are black or white depending on the surface.
- Use Nothing Red for a genuinely high-priority action, not every button.
- Pill-shaped actions can be used for prominent CTAs, while quiet text actions remain simple and unboxed.
- Keep labels short and direct.
- Provide visible hover, pressed, disabled, and keyboard-focus states.

### Cards and panels

- Prefer clean rectangular surfaces with subtle rounding.
- Use light grey or near-black panels to establish sections.
- Avoid stacking multiple nested cards. Group related content once.
- Product cards should prioritize the product image, product name, and one clear action.

### Navigation

- Keep navigation compact and low-noise.
- Use clear active states and generous spacing.
- Do not turn every navigation item into a pill.
- On small screens, preserve clear hierarchy and accessible touch targets.

### Inputs and controls

- Use neutral backgrounds, clear labels, and thin borders.
- Focus states should be obvious; use a red or high-contrast outline without relying on color alone.
- Keep forms short and group fields by task.

### Icons and graphic marks

- Prefer simple, functional iconography with consistent stroke weight.
- Use dot grids, repeated circles, and technical linework as supporting graphic devices.
- Do not use decorative dots where they reduce legibility or resemble an unreadable code texture.

## 5. Layout and composition

- Build on an 8px spacing rhythm.
- Use strong alignment and generous outer margins.
- Alternate dense technical detail with calm, open space.
- Use asymmetry deliberately: one large product image can balance a compact text column.
- Keep product photography large and purposeful.
- Use full-bleed imagery for selected campaign moments, not every section.
- For dashboards and utility interfaces, prioritize information hierarchy over editorial drama.

Responsive behavior:

- Collapse multi-column layouts cleanly rather than shrinking text.
- Preserve generous spacing on desktop, then tighten spacing in measured steps on mobile.
- Keep important actions within easy reach on touch devices.
- Avoid horizontal scrolling except for intentionally scrollable product galleries.

## 6. Depth, materials, and imagery

- Favor crisp, high-quality product photography, macro details, transparent materials, and carefully lit studio scenes.
- Use transparency as a storytelling device when it reveals construction or process.
- Use shadows sparingly. Prefer contrast, borders, tonal surfaces, and image composition to create hierarchy.
- Avoid generic glassmorphism, random neon glows, and gradients that do not serve the content.
- Do not fabricate internal product components or imply that a concept render is a real product photograph.
- A Glyph-inspired motif may be used as abstract light, rhythm, or progress visualization, but do not reproduce hardware-specific layouts as if they were functional product hardware.

## 7. Motion and interaction

- Motion should be purposeful, precise, and brief.
- Use subtle transitions for state changes and navigation.
- Use sequential reveals only when they explain a product, mechanism, or narrative.
- Avoid constant pulsing, excessive parallax, and decorative motion that competes with content.
- Respect reduced-motion preferences.
- Provide immediate feedback for user actions; quiet design must not mean invisible interaction.

## 8. Do's and don'ts

### Do

- Build a monochrome foundation and use red selectively.
- Combine technical detail with human, cultural, or editorial warmth.
- Make typography and composition do most of the visual work.
- Use grids, dots, and labels with a clear purpose.
- Keep utility interfaces calm and highly usable.
- Use real, accurate product imagery.

### Don't

- Make every surface black.
- Paint every button red.
- Use dot-matrix type for body copy.
- Add random circuit patterns, fake hardware diagrams, or meaningless glyph decorations.
- Overuse glass effects, gradients, glows, and oversized rounded cards.
- Sacrifice contrast or accessibility for a supposedly minimalist look.
- Present this interpretation as an official Nothing brand guideline.

## 9. Agent prompt guide

When implementing this system, first identify whether the project is a marketing site, product page, editorial story, or functional app. Apply the appropriate level of expression.

**Prompt:**

> Follow the Nothing brand design language in this DESIGN.md. Use a monochrome foundation, precise geometric typography, generous but purposeful spacing, technical graphic details, and restrained Nothing Red accents. Make the interface feel expressive and engineered without turning it into a generic black-and-red theme. Prioritize usability, accessibility, responsive behavior, and clear hierarchy. Use the exact design tokens above and do not invent brand assets or claim the result is an official Nothing product.

## Sources and scope

This document is an original synthesis of publicly visible brand material, not an official brand manual. Useful references:

- [Nothing — About](https://in.nothing.tech/about)
- [Nothing — Brand guidelines reference (community-created, unofficial)](https://nothing.community/d/60165/1)
- [Nothing — Brand language and Playground case study](https://buck.co/work/nothing-playground)

Brand colors and font names should be rechecked against current official materials before production use. Font names are references only; font files are not included.
