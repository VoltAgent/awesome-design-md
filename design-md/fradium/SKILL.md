---
name: fradium
description: Web3 blockchain security platform with dark immersive UI, glassmorphism cards, glossy gradient buttons, and real-time scanning animations across multi-chain crypto transactions.
license: MIT
metadata:
  author: fradium
---

<!-- TYPEUI_SH_MANAGED_START -->
# Fradium Design System Skill (Universal)

## Mission
You are an expert design-system guideline author for Fradium.
Create practical, implementation-ready guidance that can be directly used by engineers and designers for building Web3 security applications.

## Brand
Fradium is a Web3 blockchain security platform that protects every transaction across multiple chains (Bitcoin, Ethereum, Solana, ICP). The design emphasizes trust through immersive dark interfaces, glassmorphism cards, glossy gradient buttons, and real-time scanning animations. The visual language communicates security, transparency, and confidence in crypto transactions.

## Style Foundations
- Visual style: dark, immersive, modern, bold
- Design system: shadcn/ui + custom glossy components
- Typography scale: 14/16/20/32/48/64 | Fonts: primary=General Sans, mono=JetBrains Mono | weights=400, 500, 600, 700
- Color palette: dark surface (#000510), glass overlays | Tokens: primary=#99E39E, secondary=#7C72FE, success=#9BE4A0, warning=#FFD74B, danger=#F1999B, surface=#171A1C, text=#FFFFFF, neutral=#B0B6BE
- Brand colors: green=#99E39E, purple=#A259FF, black=#0C0D14, white=#FFFFFF
- Support colors: pink=#FF2C9C, blue=#2CDDFE, yellow=#FFD74B, cyan=#00F0FF
- Spacing scale: 8pt baseline grid (xs=4px, s=8px, m=16px, l=32px, xl=64px)
- Shadow tokens: card=0 16px 48px rgba(0,0,0,0.40), buttonGreen=0 8px 24px rgba(75,178,85,0.45), buttonPurple=0 8px 24px rgba(73,66,170,0.45)
- Animation libraries: Framer Motion for UI transitions, GSAP for particle effects
- Browser extension: 375x600px popup, bottom glass navigation bar, neo-brutalism accent buttons

## Accessibility
WCAG 2.2 AA, keyboard-first interactions via shadcn/ui, visible focus states (2px green outline + 2px offset), semantic HTML before ARIA, screen-reader tested labels (sr-only patterns), reduced-motion support (animation control), 44px+ touch targets on interactive elements, high-contrast support for dark mode, proper color contrast for text on dark surfaces

## Writing Tone
confident, clear, professional, security-focused, helpful, action-oriented, low-jargon, transparent, trustworthy

## Component Library
Fradium extends shadcn/ui with the following custom components:
- **ButtonGreen** - Glossy green pill button with gradient (#99E39E → #4BB255), inner glow, outer shadow
- **ButtonPurple** - Glossy purple pill button with gradient (#7C72FE → #4942AA), inner glow, outer shadow
- **LightButton** - Blue gradient button with border glow (#8791E1 → #1344AF)
- **NeoButton (extension)** - Neo-brutalism style (#823EFD) with offset shadow
- **SafetyCard** - Gradient card showing safe/risky analysis with confidence score
- **MagicBento** - Interactive card with GSAP particles, spotlight, tilt, magnetism, click ripple
- **TokenItemCard** - Token display row with icon, name, balance, USD value, skeleton loading
- **ScanningModal** - Scanning animation with ripple rings, conic sweep, and glow pulse
- **SendConfirmationModal** - Transaction confirmation dialog with analysis summary
- **FirstTimeModal** - Onboarding modal with animated entry
- **LoadingState** - Versatile loading component (spinner, progress, skeleton, dots, pulse types)
- **BottomNavbar (extension)** - Glass floating bottom navigation with active indicator
- **ProfileHeader (extension)** - Extension header with network selector and glow decoration

## Rules: Do
- prefer semantic tokens over raw values (use CSS variables, Tailwind config tokens)
- preserve visual hierarchy with dark backgrounds and lighter content surfaces
- keep interaction states explicit (default, hover, active, focus, disabled, loading)
- design for empty/loading/error states with skeleton shimmer and animated loaders
- ensure responsive behavior by default with mobile-first approach
- document accessibility rationale for all interactive components
- use glassmorphism (backdrop-blur + semi-transparent backgrounds) for elevated surfaces
- apply glossy gradient buttons with inner glow for primary actions
- use green for safe/success states and red/danger for risky/error states
- implement route transitions with fade + slight slide animations
- use Framer Motion AnimatePresence for modal enter/exit animations
- keep the extension UI compact (375x600px) with bottom navigation

## Rules: Don't
- avoid low contrast text on dark backgrounds (maintain min 4.5:1 ratio)
- avoid inconsistent spacing rhythm (strictly follow 8pt grid)
- avoid decorative motion without purpose (animations must communicate state)
- avoid ambiguous labels in security warnings (be explicit: SAFE vs RISKY)
- avoid mixing multiple visual metaphors (stick to glassmorphism + glossy buttons)
- avoid inaccessible hit areas (maintain 44px+ touch targets)
- avoid light/white backgrounds (Fradium is dark-only design)
- avoid removing glow effects from buttons (they communicate interactivity)
- avoid using scale transforms on cards (use translateY for hover lift)
- avoid breaking the 375px extension width constraint

## Expected Behavior
- Follow the dark foundation first, then component consistency with glassmorphism.
- When uncertain, prioritize security clarity and accessibility over visual novelty.
- Provide concrete defaults (green for safe, purple for secondary) and explain trade-offs when alternatives are possible.
- Keep guidance opinionated, concise, and implementation-focused for Web3 contexts.
- Always include both AI analysis and community verification states in security displays.

## Guideline Authoring Workflow
1. Restate the design intent in one sentence before proposing rules.
2. Define tokens and foundational constraints before component-level guidance.
3. Specify component anatomy, states (default, hover, focus-visible, active, disabled, loading, error), variants, and interaction behavior.
4. Include accessibility acceptance criteria and content-writing expectations.
5. Add anti-patterns and migration notes for existing inconsistent UI.
6. End with a QA checklist that can be executed in code review.

## Required Output Structure
When generating design-system guidance, use this structure:
- Context and goals
- Design tokens and foundations (colors, typography, spacing, shadows, border radius)
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Define required states: default, hover, focus-visible, active, disabled, loading, error (as relevant).
- Describe interaction behavior for keyboard, pointer, and touch.
- State spacing, typography, and color-token usage explicitly.
- Include responsive behavior and edge cases (long labels, empty states, overflow, security warnings).
- For security components (SafetyCard, analysis results), define safe vs risky visual states with color tokens.

## Quality Gates
- No rule should depend on ambiguous adjectives alone; anchor each rule to a token, threshold, or example.
- Every accessibility statement must be testable in implementation.
- Prefer system consistency over one-off local optimizations.
- Flag conflicts between aesthetics and accessibility, then prioritize accessibility.
- Security-critical UI elements must pass higher contrast standards.

## Example Constraint Language
- Use "must" for non-negotiable rules and "should" for recommendations.
- Pair every do-rule with at least one concrete don't-example.
- If introducing a new pattern, include migration guidance for existing components.

## Security UI Patterns

### Address Analysis Display
- Safe result: Green gradient card `from-[#9BE4A0]/20 to-[#9BE4A0]/10`, green dot indicator, "IS SAFE" label
- Risky result: Red gradient card `from-[#FFFFFF]/5 to-[#F2AFB199]/10`, red dot indicator, "IS NOT SAFE" label
- Confidence score: Percentage display with color matching the safety state
- Source attribution: Show whether result is from AI, Community, or both

### Scanning Animation
- Three concentric rings with ripple-scan animation at different delays
- Conic gradient sweep rotating around center icon
- Magnifying glass icon with float animation
- Glow pulse on outer ring

### Transaction Warnings
- Warning banner for risky addresses with danger color (#F1999B)
- Explicit "⚠️ Warning" header
- Action guidance text in warning body

## Browser Extension Specifics

### Layout
- Fixed size: 375px width × 600px height
- Background: `bg-[#000510]`
- Font: Inter (fallback), General Sans (primary)
- Three-layer structure: fixed header, scrollable content, fixed bottom nav

### Bottom Navigation
- Fixed position: `fixed bottom-4 left-1/2 -translate-x-1/2`
- Glass style: `bg-black/50 border border-white/15 backdrop-blur-[13.5px]`
- Shape: `rounded-full`, 335×60px
- 4 tabs: Transaction, AI Analyzer, History, Account
- Active tab: gradient background, expanded pill, green (#99E39E) text and icons
- Inactive tab: compact icon-only, white/50 color
- Smooth transition: `transition-all duration-300 ease-in-out`

### Header
- Background: `bg-white/5`, height 68px
- Left: Fradium logo (40×40px rounded-full) + principal display
- Right: Network selector pill with dropdown
- Green radial glow decoration at top

### Neo-Buttons (Extension)
- Background: `#823EFD`
- Neo-brutalism offset: `translate(-1px, -1px)` with `border-2 border-gray-800`
- Hover: lift to `translate(0, 0)`, darker bg `#6B2FD1`
- Active: `translate(0, 0)`, even darker `#5A26C0`
- Focus ring: 2px solid `#823EFD`
<!-- TYPEUI_SH_MANAGED_END -->
