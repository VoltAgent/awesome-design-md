---
version: alpha
name: Samsung-design-analysis
description: A human-centered, contemporary technology design language combining Samsung Blue, clear typography, confident product imagery, structured neutral surfaces, and a flexible supporting color system. For interfaces, apply One UI's task focus, natural interaction, visual comfort, reachability, and responsive adaptation. Keep corporate brand expression and One UI product-interface patterns related but distinct.

colors:
  samsung-blue: "#1428A0"
  samsung-blue-deep: "#071B66"
  samsung-blue-bright: "#2563EB"
  samsung-blue-soft: "#E8EEFF"
  black: "#000000"
  white: "#FFFFFF"
  ink: "#171717"
  ink-secondary: "#555B66"
  ink-muted: "#777E89"
  canvas: "#FFFFFF"
  canvas-soft: "#F5F6F8"
  surface: "#FFFFFF"
  surface-secondary: "#F2F4F7"
  surface-tertiary: "#E9EDF2"
  surface-dark: "#111318"
  border: "#D9DEE7"
  border-subtle: "#E8EBF0"
  focus: "#2563EB"
  illustrative-sky: "#63B5F5"
  illustrative-teal: "#37B7A5"
  illustrative-lavender: "#A99AEF"
  illustrative-green: "#6BBE83"
  illustrative-saffron: "#F2B84B"
  illustrative-coral: "#F07F79"
  success: "#16834A"
  warning: "#A66A00"
  danger: "#C62828"
  info: "#2563EB"

typography:
  display:
    fontFamily: "Samsung Sharp Sans, Arial, Helvetica, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -1.4px
  heading-1:
    fontFamily: "Samsung Sharp Sans, Arial, Helvetica, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.6px
  heading-2:
    fontFamily: "Samsung Sharp Sans, Arial, Helvetica, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.3px
  heading-3:
    fontFamily: "SamsungOne, Arial, Helvetica, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0
  body:
    fontFamily: "SamsungOne, Arial, Helvetica, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-small:
    fontFamily: "SamsungOne, Arial, Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  label:
    fontFamily: "SamsungOne, Arial, Helvetica, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.2px
  button:
    fontFamily: "SamsungOne, Arial, Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0

rounded:
  none: 0px
  xs: 6px
  sm: 10px
  md: 16px
  lg: 22px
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
  section: 88px

components:
  button-primary:
    backgroundColor: "{colors.samsung-blue}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 13px 24px
  button-secondary:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 13px 24px
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.samsung-blue}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 12px 23px
    border: "1px solid {colors.samsung-blue}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 20px
  card-soft:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 20px
  input:
    backgroundColor: "{colors.surface-secondary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 14px 16px
    border: "1px solid {colors.border}"
  navigation-item:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.md}"
    padding: 10px 14px
  navigation-item-active:
    backgroundColor: "{colors.samsung-blue-soft}"
    textColor: "{colors.samsung-blue}"
    rounded: "{rounded.md}"
    padding: 10px 14px
  divider:
    backgroundColor: "{colors.border-subtle}"
  badge:
    backgroundColor: "{colors.samsung-blue-soft}"
    textColor: "{colors.samsung-blue}"
    rounded: "{rounded.sm}"
    padding: 5px 9px

layout:
  grid: "12-column responsive grid"
  base-unit: 8px
  content-max: 1440px
  reading-max: 720px
  page-gutter: "clamp(20px, 4vw, 64px)"
  section-gap: "clamp(56px, 8vw, 112px)"
  density: "Comfortable; prioritize content clarity and predictable navigation"

---

# Samsung — Brand and One UI Design Language

> An independent, AI-readable interpretation of Samsung's public brand identity and One UI design principles. It is not an official Samsung design document and is not endorsed by Samsung.

## 1. Visual theme and atmosphere

Samsung's visual language should feel contemporary, dependable, accessible, and technologically capable. Its identity is not just a blue logo or a collection of rounded cards. It combines a recognizable corporate brand with product experiences that adapt to different devices and contexts.

Use two related modes:

1. **Samsung brand / marketing mode:** confident product imagery, Samsung Blue, strong typography, clear product storytelling, and a flexible supporting palette.
2. **One UI-inspired product mode:** task-focused screens, comfortable reading, natural interaction, reachable controls, clear hierarchy, and responsive adaptation.

Do not blend the two indiscriminately. A corporate landing page can be more expressive; a settings screen should be efficient and quiet.

Core principles:

- **Human-centered:** design for the person's task and context, not for visual uniformity.
- **Clear and dependable:** make controls, labels, and system status easy to understand.
- **Comfortable:** support legibility, visual comfort, and predictable interaction.
- **Adaptive:** respond to screen size, orientation, device category, and input method.
- **Distinctive but universal:** use recognizable brand cues without making every screen look like an advertisement.

## 2. Color palette and roles

Samsung Blue is the primary brand identifier. Official Samsung brand material identifies blue as its longstanding signature color and pairs it with black, white, and a broader illustrative palette.

| Token | Value | Use |
|---|---|---|
| Samsung Blue | `#1428A0` | Brand signature, selected marketing actions |
| Deep Blue | `#071B66` | Strong dark-blue surfaces and contrast |
| Bright Blue | `#2563EB` | Interactive emphasis and focus |
| White | `#FFFFFF` | Main canvas and inverse text |
| Black | `#000000` | Strong contrast and brand grounding |
| Soft Grey | `#F5F6F8` | Quiet page and section backgrounds |
| Sky | `#63B5F5` | Illustrative secondary color |
| Teal | `#37B7A5` | Supporting illustrations and data |
| Lavender | `#A99AEF` | Supporting illustrations and data |
| Saffron | `#F2B84B` | Supporting illustrations and data |
| Coral | `#F07F79` | Supporting illustrations and data |

Rules:

- Use Samsung Blue as a recognizable brand accent, not as a mandatory fill for every component.
- Use black and white contrast to establish hierarchy.
- Keep supporting colors secondary and assign them clear semantic or illustrative roles.
- Do not use multiple bright accents at equal prominence.
- In One UI-inspired interfaces, prioritize semantic states and accessibility over strict marketing palette purity.
- Verify text contrast in light and dark themes. Color must not be the only carrier of meaning.

The hex values above are practical design tokens for this interpretation. Where official brand specifications differ by medium or region, use the current official asset or specification.

## 3. Typography rules

Samsung's public brand materials reference Samsung Sharp Sans and SamsungOne. Use these only where properly licensed and available.

- **Samsung Sharp Sans:** display and prominent brand headings.
- **SamsungOne:** interface text, body copy, labels, and broad multilingual coverage.
- **Fallbacks:** use a clean humanist or modern sans-serif with strong legibility. Do not imitate proprietary letterforms.

Typography behavior:

- Use confident but readable headings.
- Keep body copy open, with comfortable line height.
- Maintain clear differentiation between headings, body text, labels, and metadata.
- Use sentence case for most interface labels.
- Avoid excessive uppercase, tight tracking, and ultra-light text at small sizes.
- Design for localization and scripts beyond Latin; never assume text lengths or glyph coverage from English samples alone.

## 4. Component styling

### Buttons

- Use Samsung Blue for the primary action when brand emphasis is appropriate.
- Secondary actions should use neutral surfaces or a restrained outline.
- Use rounded shapes consistently, but do not turn every element into a capsule.
- Keep labels explicit and action-oriented.
- Provide clear pressed, disabled, loading, and keyboard-focus states.

### Cards and surfaces

- Use comfortable rounded containers for grouped information.
- Keep elevation subtle and use tonal separation before heavy shadows.
- Reserve larger cards for meaningful content groups, not every individual control.
- Avoid excessive nesting and unnecessary decorative gradients.

### Navigation and reachability

For One UI-inspired mobile interfaces:

- Put frequently used actions in the natural interaction area, often toward the lower portion of a phone screen.
- Separate the viewing area from the interaction area when it improves reachability.
- Keep navigation consistent and predictable.
- Use clear labels alongside icons when an icon is not universally understood.
- Do not copy a mobile layout onto desktop without adapting its information architecture.

### Inputs and settings

- Group related settings by task.
- Use plain-language labels and concise supporting descriptions.
- Make current values and toggled states obvious.
- Use sufficiently large touch targets and visible focus states.
- Avoid hiding essential actions behind unexplained gestures.

### Iconography

- Use simple, consistent icon shapes with recognizable meanings.
- Keep stroke weights and optical sizes consistent.
- Pair ambiguous icons with text.
- Do not invent Samsung logos or modify official marks.

## 5. Layout and responsive behavior

- Use an 8px spacing rhythm and a clear alignment grid.
- Maintain comfortable margins and avoid crowding.
- Prioritize the user's task and the most important content.
- On mobile, keep common actions reachable and avoid forcing long journeys.
- On tablets and foldables, use the extra space for useful multi-pane layouts rather than simply stretching phone cards.
- On desktop, support pointer, keyboard, and larger information densities.
- Adapt navigation, content columns, and control placement to the device instead of scaling everything proportionally.
- Respect system text scaling and accessibility settings.

Suggested responsive behavior:

- **Compact phones:** single-column content, short task paths, reachable primary actions.
- **Large phones:** use the additional width for breathing room, not tiny side-by-side controls.
- **Tablets / foldables:** consider master-detail layouts, persistent navigation, and adaptive panes.
- **Desktop:** use wider grids, clear focus order, and keyboard-friendly interaction.

## 6. Imagery, depth, and product storytelling

- Use high-quality, accurate product imagery with meaningful placement.
- Show devices in context when it helps explain how people use them.
- Use black-and-white contrast and low-contrast textures to add depth without clutter.
- Keep lighting, reflections, and gradients purposeful.
- Do not fabricate product specifications, hardware details, or official campaign imagery.
- Avoid generic futuristic effects that make the interface less readable.

## 7. Motion, feedback, and accessibility

- Use motion to explain relationships, transitions, and state changes.
- Keep animations short, smooth, and interruptible.
- Provide immediate feedback for taps, toggles, navigation, and loading.
- Respect reduced-motion preferences.
- Support keyboard navigation, screen readers, text scaling, and high-contrast needs.
- Make touch targets comfortably sized.
- Test both light and dark themes, including disabled and error states.

## 8. Do's and don'ts

### Do

- Use Samsung Blue as a recognizable but controlled brand cue.
- Keep interfaces task-focused and comfortable.
- Design for reachability on phones and adaptation across devices.
- Use clear hierarchy, legible typography, and consistent iconography.
- Let product imagery support a clear story.
- Treat accessibility and localization as core requirements.

### Don't

- Make every component Samsung Blue.
- Assume One UI means oversized rounded rectangles everywhere.
- Put all important controls at the top of a tall phone screen.
- Stretch mobile layouts across tablets and desktops without rethinking them.
- Use decorative gradients or shadows to compensate for weak hierarchy.
- Rely on color alone for status or meaning.
- Present this interpretation as an official Samsung design guideline.

## 9. Agent prompt guide

Before implementation, decide whether the project needs Samsung brand / marketing mode or One UI-inspired product mode. Apply only the patterns appropriate to that context.

**Prompt:**

> Follow the Samsung brand and One UI design principles in this DESIGN.md. Use Samsung Blue as a controlled brand accent, clear typography, comfortable neutral surfaces, and strong product storytelling. For app interfaces, prioritize the user's task, natural interaction, reachable controls, visual comfort, accessibility, and responsive adaptation across phones, tablets, foldables, and desktop. Do not reduce the design to blue buttons and rounded cards. Use the tokens above consistently and do not invent official Samsung assets.

## Sources and scope

This document is an original synthesis of public Samsung brand and design-system material, not an official Samsung specification. Useful references:

- [Samsung — Brand color and typography](https://www.samsung.com/in/about-us/brand-identity/color-and-typo/)
- [Samsung — Brand logo and official colors](https://www.samsung.com/in/about-us/brand-identity/logo/)
- [Samsung Design — Vision and brand design identity](https://www.design.samsung.com/global/vision.html)
- [Samsung Developer — One UI design system overview](https://developer.samsung.com/one-ui/index.html)
- [Samsung Design — SamsungOne typeface](https://www.design.samsung.com/global/contents/samsungone/)

Font names are references only; font files are not included. Recheck official specifications before production use.
