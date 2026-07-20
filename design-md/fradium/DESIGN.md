---
name: Fradium
colors:
  primary: "#99E39E"
  secondary: "#7C72FE"
  success: "#9BE4A0"
  warning: "#FFD74B"
  danger: "#F1999B"
  surface: "#171A1C"
  text: "#FFFFFF"
  neutral: "#B0B6BE"
  brand:
    green: "#99E39E"
    purple: "#A259FF"
    black: "#0C0D14"
    white: "#FFFFFF"
  support:
    pink: "#FF2C9C"
    blue: "#2CDDFE"
    yellow: "#FFD74B"
    cyan: "#00F0FF"
  bg:
    page: "#000510"
    card: "#171A1C"
    overlay: "#000000"
    surface: "rgba(255,255,255,0.05)"
    glass: "rgba(255,255,255,0.05)"
  border:
    subtle: "rgba(255,255,255,0.10)"
    hover: "rgba(255,255,255,0.15)"
  text:
    primary: "#FFFFFF"
    secondary: "#B0B6BE"
    muted: "rgba(255,255,255,0.75)"
    accent: "#99E39E"
    danger: "#F1999B"
    green: "#0A4C2A"
  button:
    green:
      from: "#99E39E"
      to: "#4BB255"
      text: "#0A4C2A"
      shadow: "rgba(75,178,85,0.45)"
      hoverShadow: "rgba(75,178,85,0.6)"
    purple:
      from: "#7C72FE"
      to: "#4942AA"
      text: "#FFFFFF"
      shadow: "rgba(73,66,170,0.45)"
      hoverShadow: "rgba(73,66,170,0.6)"
  extension:
    dark: "#25262B"
    darker: "#1F2025"
    hover: "#2A2B30"
    purple: "#823EFD"
    green: "#99E39E"
    background: "#000510"
  shadcn: "Standard shadcn/ui dark theme (see global.css for CSS variable values)"
typography:
  fontFamily:
    sans: "General Sans"
    mono: "JetBrains Mono"
  h1:
    fontFamily: "General Sans"
    fontSize: 64px
    lineHeight: "120%"
    fontWeight: 700
  h2:
    fontFamily: "General Sans"
    fontSize: 48px
    lineHeight: "120%"
    fontWeight: 600
  h3:
    fontFamily: "General Sans"
    fontSize: 32px
    lineHeight: "120%"
    fontWeight: 500
  subtitle:
    fontFamily: "General Sans"
    fontSize: 20px
    lineHeight: "150%"
    fontWeight: 500
  body:
    fontFamily: "General Sans"
    fontSize: 16px
    lineHeight: "150%"
    fontWeight: 400
  caption:
    fontFamily: "General Sans"
    fontSize: 14px
    lineHeight: "140%"
    fontWeight: 500
  button:
    fontFamily: "General Sans"
    fontSize: 16px
    lineHeight: "130%"
    fontWeight: 600
  extension:
    primary: "General Sans"
    fallback: "Inter"
    weights: "400, 500, 700"
  sourceScale: "14/16/20/48/64"
  weights: "400, 500, 600, 700"
rounded:
  sm: 4px
  md: 8px
  lg: 16px
  xl: 20px
  full: 9999px
spacing:
  xs: 4px
  s: 8px
  m: 16px
  l: 32px
  xl: 64px
  sourceScale: "8pt baseline grid"
shadows:
  card: "0 16px 48px rgba(0,0,0,0.40)"
  buttonGreen: "0 8px 24px rgba(75,178,85,0.45)"
  buttonPurple: "0 8px 24px rgba(73,66,170,0.45)"
  glass: "0 16px 48px rgba(0,0,0,0.40)"
  navBar: "0 16px 48px rgba(0,0,0,0.40)"
---

## Overview

Web3 blockchain security platform with dark immersive UI, glassmorphism cards, glossy gradient buttons, and real-time scanning animations. Focus on trust, protection, and transparency for crypto transactions across multiple chains (BTC, ETH, SOL, ICP).

## Style Foundations

- **Visual style:** dark, immersive, modern, bold
- **Design system:** shadcn/ui + custom glossy components
- **Typography scale:** 14/16/20/32/48/64
- **Typography fonts:** primary=General Sans, mono=JetBrains Mono
- **Typography weights:** 400, 500, 600, 700
- **Color palette:** dark surface, glass overlays, green/purple accent
- **Spacing scale:** 8pt baseline grid
- **Animation:** Framer Motion, GSAP for particle effects
- **Browser extension:** 375x600px popup, bottom navigation bar

## Colors

- **Primary Green (#99E39E):** Brand's signature security/protection color. Used for safe states, success indicators, glowing buttons, and accent highlights.
- **Secondary Purple (#7C72FE):** Secondary brand color. Used for CTA buttons, community features, info highlights.
- **Success (#9BE4A0):** Confirmed safe addresses, positive analysis results, completion states.
- **Warning (#FFD74B):** Medium-risk warnings, caution indicators.
- **Danger (#F1999B):** Scam/fraud alerts, risky addresses, error states, destructive actions.
- **Surface (#171A1C):** Modal backgrounds, card surfaces, dropdown menus.
- **Text (#FFFFFF):** Primary text color on dark backgrounds.
- **Neutral (#B0B6BE):** Secondary text, muted information, helper text.
- **Page Background (#000510):** Main app background color (near-black with slight blue tint).
- **Card Background (#171A1C):** Elevated surface for cards, modals, dialogs.
- **Border Subtle (rgba(255,255,255,0.10)):** Subtle borders for cards and containers.
- **Border Hover (rgba(255,255,255,0.15)):** Border color on hover states.
- **Glass Overlay (rgba(255,255,255,0.05)):** Glassmorphism surfaces with backdrop-blur.
- **Button Green Gradient:** From #99E39E to #4BB255 with dark green text (#0A4C2A).
- **Button Purple Gradient:** From #7C72FE to #4942AA with white text.
- **Extension Purple (#823EFD):** Primary action color in browser extension.
- **Support Colors:** Pink (#FF2C9C), Blue (#2CDDFE), Yellow (#FFD74B), Cyan (#00F0FF).

## Typography

- **Primary Font:** General Sans - clean, modern sans-serif used across all text styles.
- **Extension Fallback:** Inter - used in browser extension for broader compatibility.
- **H1 (64px/120%/700):** Hero headings and major page titles.
- **H2 (48px/120%/600):** Section headings.
- **H3 (32px/120%/500):** Card titles and subsection headings.
- **Subtitle (20px/150%/500):** Subheadings and descriptive titles.
- **Body (16px/150%/400):** Primary body text for descriptions and content.
- **Caption (14px/140%/500):** Secondary information, metadata, timestamps.
- **Button (16px/130%/600):** Button labels and interactive elements.
- **Extension (12px/150%/500):** Compact text for browser extension UI.

## Spacing

- **4px (xs):** Tiny gaps, icon padding.
- **8px (s):** Small gaps between related elements.
- **16px (m):** Standard spacing, card padding.
- **32px (l):** Large gaps between sections.
- **64px (xl):** Major section spacing.

## Border Radius

- **4px (sm):** Small elements, badges, chips.
- **8px (md):** Inputs, buttons, cards (default shadcn).
- **16px (lg/2xl):** Large cards, modals, containers.
- **20px (xl):** Hero cards, feature cards.
- **Full (9999px):** Pills, buttons, avatars, bottom nav bar.

## Shadows

- **Card:** `0 16px 48px rgba(0,0,0,0.40)` - Standard card elevation.
- **Button Green:** `0 8px 24px rgba(75,178,85,0.45)` - Green button glow shadow.
- **Button Purple:** `0 8px 24px rgba(73,66,170,0.45)` - Purple button glow shadow.
- **Glass:** `0 16px 48px rgba(0,0,0,0.40)` - Glassmorphism card shadow.
- **Nav Bar:** `0 16px 48px rgba(0,0,0,0.40)` - Floating bottom navigation.

## Design Elements

### Glassmorphism Cards
- Background: `rgba(0,0,0,0.60)` with `backdrop-blur-[2px]`
- Border: `1px solid rgba(255,255,255,0.10)`
- Border Radius: `rounded-[16px]` or `rounded-[20px]`
- Shadow: `0 16px 48px rgba(0,0,0,0.40)`

### Glossy Buttons
- Green variant: `bg-gradient-to-b from-[#99E39E] to-[#4BB255]`
- Purple variant: `bg-gradient-to-b from-[#7C72FE] to-[#4942AA]`
- Inner glow: `radial-gradient(120% 60% at 50% -30%, rgba(255,255,255,0.45), transparent)`
- Outer glow: `radial-gradient(120% 120% at 50% 120%, rgba(75,178,85,0.25), transparent)`
- Inner shadow: `inset 0 -2px 6px rgba(0,0,0,0.35)`
- Hover: `translateY(-1px)` with stronger shadow
- Active: `translateY(0)` with reduced shadow
- Disabled: `opacity-60 cursor-not-allowed`

### Modals
- Background: `#171A1C`
- Border: `1px solid rgba(255,255,255,0.10)`
- Border Radius: `rounded-2xl` (16px)
- Backdrop: `bg-black/60 backdrop-blur-sm`
- Animated entry with Framer Motion (scale + fade)
- Close button: top-right X icon

### Route Transitions
- Entry: `opacity 0 → 1, translateY(6px → 0)` over 300ms ease
- Exit: `opacity 1 → 0, translateY(0 → -6px)` over 240ms ease

### Scanning Animations
- Ripple rings: scale + fade repeating animation
- Glow pulse: box-shadow oscillation
- Conic sweep gradient rotating around scan icon

### Custom Scrollbar
- Width: 6px
- Track: transparent
- Thumb: `rgba(255,255,255,0.2)` with 3px border-radius
- Thumb hover: `rgba(255,255,255,0.3)`

### Extension Bottom Nav
- Fixed at bottom-center: `fixed bottom-4 left-1/2 -translate-x-1/2`
- Glass effect: `bg-black/50 border border-white/15 backdrop-blur-[13.5px]`
- Shape: `rounded-full`
- Size: 335x60px
- Active state: gradient background, green text, expanded width

### Extension Header
- Background: `bg-white/5`
- Height: 68px
- Width: 375px
- Network selector: rounded-full pill with icon + chevron
- Green radial glow decoration at top

## Animations

- `fradium-float`: 6s ease-in-out infinite, translateY(-12px) at 50%
- `fradium-ring-pulse`: 2s ease-in-out infinite, scale(1→1.1) opacity oscillation
- `fradium-icon-float`: 1.5s ease-in-out, scale(1→1.05) rotate(0→2.5deg)
- `marquee`: 10-20s linear infinite, translateX(0→-50%)
- `fadeInUp`: 0.8s ease-out, opacity+translate
- `scaleIn`: 0.6s ease-out, opacity+scale(0.9→1)
- `shimmer`: 2s linear gradient sweep
- `glow`: 2s ease-in-out box-shadow pulse
- `gentlePulse`: 2s ease-in-out scale(1→1.05)
- `cardEntrance`: 0.6s ease-out, opacity+translate+scale(0.95)
- NProgress bar: green (#10b981), 3px height
- MagicBento: GSAP-powered particle stars, spotlight follow, tilt, magnetism, click ripple

## Component States

- **Default:** Normal display state
- **Hover:** `translateY(-1px to -8px)`, stronger shadow, optional glow
- **Active:** `translateY(0)`, reduced shadow
- **Focus-visible:** 2px solid #99E39E outline, 2px offset
- **Disabled:** `opacity-60 cursor-not-allowed`
- **Loading:** Spinning loader icon, "Loading..." text
- **Error:** Red/danger color indicators
- **Safe (analysis):** Green gradient card, green dot indicator
- **Risky (analysis):** Red/danger gradient card, red dot indicator

## Skeleton / Loading States

- **Skeleton shimmer:** `bg-gradient-to-r from-[#393E4B] via-[#4A4F58] to-[#393E4B]` with `animate-pulse`
- **Loading spinner:** `animate-spin` with green/purple/white color depending on context
- **Loading dots:** Three bouncing dots with staggered animation delay
- **Progress bar:** Animated fill with spring physics
- **Full page loader:** Centered overlay with backdrop blur

## Accessibility

- Keyboard-first interactions via shadcn/ui primitives
- Visible focus states with green outline
- Screen-reader labels via sr-only patterns
- Reduced-motion support via animation control
- 44px+ touch targets on interactive elements
- Semantic HTML structure
