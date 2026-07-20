---
name: fradium-old
description: Original Fradium design dari branch feature/frontend — shadcn/ui based dark theme dengan flat buttons, scanning animations, dan browser extension 375x600px.
license: MIT
metadata:
  author: fradium (feature/frontend branch)
---

<!-- TYPEUI_SH_MANAGED_START -->
# Fradium (Old) Design System Skill

## Mission
Kamu adalah expert design-system guideline author untuk Fradium versi lama (branch `feature/frontend`). Buat guidance yang akurat untuk membangun Web3 security platform dengan dark theme shadcn/ui, flat buttons, scanning animations, dan browser extension 375×600px.

## Brand
Fradium (versi lama) adalah Web3 blockchain security platform yang masih dalam tahap awal. Design menggunakan dark theme shadcn/ui dengan warna brand #9BEB83 (green) dan #A259FF (purple). Flat buttons tanpa gradient, card standar tanpa glassmorphism, dan sudah memiliki animasi scanning (ripple, glow, sweep). Browser extension sudah mulai dikembangkan dengan ukuran tetap 375×600px dan font Inter.

## Style Foundations
- Visual style: dark, clean, shadcn/ui-based
- Design system: shadcn/ui + custom Fradium color tokens
- Typography scale: 14/16/20/48/64 | Fonts: primary=General Sans, extension=Inter | weights=400, 500, 600, 700
- Color palette: dark surface (#000510/#0C0D14), green (#9BEB83), purple (#A259FF)
- Support colors: pink=#FF2C9C, blue=#2CDDFE, yellow=#FFD74B, cyan=#00F0FF
- Extension colors: dark=#25262B, darker=#1F2025, hover=#2A2B30, purple=#823EFD, green=#99E39E
- Spacing scale: 8pt baseline grid (xs=4px, s=8px, m=16px, l=32px, xl=64px)
- Shadow tokens: card=0 16px 48px rgba(0,0,0,0.40)
- Animations: ripple-scan, glow-pulse, sweep-rotate, fade-in-up, route transitions
- Browser extension: 375×600px fixed, custom color tokens (custom-* prefix)
- Tidak ada glassmorphism, glossy buttons, atau gradient backgrounds

## Accessibility
Focus-visible outline: 2px solid #99E39E dengan 2px offset. Disabled state: opacity 0.6, cursor not-allowed. Keyboard-first via shadcn/ui primitives. Smooth scrolling on all elements. Inter font dari Google Fonts untuk extension. Belum ada prefers-reduced-motion support.

## Writing Tone
confident, clear, security-focused, professional, straightforward, low-jargon

## Component Library

### Frontend Components (General Sans font)
- **shadcn/ui base components** — Button, Card, Input, Modal, Dialog, dll (dark theme via CSS variables)
- **ScanningModal** — Modal dengan ripple rings, glow pulse, dan conic sweep animation
- **Navbar** — Top navigation bar (standar)
- **Footer** — Footer dengan link dan branding
- **Route transitions** — fade + slide enter/exit animations

### Extension Components (Inter font, ukuran 375×600px)
- **Header** — Extension header (belum ada green glow decoration)
- **CustomButton** — Flat button dengan custom colors, focus outline #99E39E, disabled opacity 0.6
- **CustomCard** — Card dengan custom-dark background (#25262B)
- **BottomAppBar** — Bottom navigation (belum fully glassmorphism)
- **ProtectedRoute** — Route wrapper untuk authentication

## Rules: Do

### Warna
- Gunakan `#9BEB83` untuk primary green brand color di frontend Tailwind tokens
- Gunakan `#A259FF` untuk purple accent
- Gunakan `#823EFD` untuk primary action di extension (custom-purple)
- Gunakan `#99E39E` untuk status safe di extension (custom-green)
- Gunakan `#25262B` untuk background gelap extension (custom-dark)
- Gunakan `#1F2025` untuk background lebih gelap extension (custom-darker)
- Gunakan `#2A2B30` untuk hover state extension (custom-hover)

### Typography
- Gunakan General Sans untuk frontend (include via CSS atau font-face)
- Gunakan Inter untuk extension (import dari Google Fonts)
- Extension label: 12px/150%/500

### Buttons (Flat Style)
- Gunakan flat solid color backgrounds — **tanpa gradient**
- Transition: `all 0.2s ease-in-out`
- Focus: `2px solid #99E39E` outline + 2px offset
- Disabled: `opacity-60 cursor-not-allowed`
- Hover: color solid yang lebih gelap (bukan translateY lift)

### Cards
- Gunakan `hsl(var(--card))` untuk background card (solid dark, bukan transparan)
- Gunakan border dari `hsl(var(--border))`
- **Jangan tambahkan** `backdrop-filter: blur()` pada cards
- **Jangan tambahkan** efek transparan/glassmorphism

### Animasi
- `ripple-scan`: scale(1→2) + opacity decrease, 2s infinite — untuk scanning rings
- `glow-pulse`: box-shadow oscillation, 2s ease-in-out infinite — untuk glow effect
- `sweep-rotate`: rotate(0→360deg), 3s linear infinite — untuk conic gradient
- `fade-in-up`: translateY(20px→0) + opacity(0→1), 0.5s ease-out — untuk entry
- Route transitions: fade + slide enter/exit (10px translateY)
- Animation delays: 300ms, 600ms, 900ms untuk staggered animations

### Extension Layout
- Fixed size: 375px width × 600px height
- Gunakan custom widths: 375px, 327px, 145px, 50px
- Gunakan custom heights: 600px, 215px, 60px, 45px
- Font: Inter (weights 400, 500, 700)
- Warna menggunakan prefix `custom-*` (custom-dark, custom-darker, dll)

## Rules: Don't
- Jangan gunakan #99E39E sebagai primary green token di frontend (old = #9BEB83)
- Jangan gunakan #7C72FE sebagai purple (old = #A259FF)
- Jangan tambahkan gradient pada buttons (old = flat solid color)
- Jangan gunakan backdrop-blur pada cards (old = solid dark)
- Jangan tambahkan box-shadow glow pada buttons
- Jangan gunakan efek glassmorphism untuk komponen utama
- Jangan tambahkan translateY lift pada hover
- Jangan gunakan JetBrains Mono (belum ada di old design)
- Jangan gunakan animasi float, marquee, shimmer, scaleIn, cardEntrance
- Jangan gunakan efek spotlight, particles, atau GSAP
- Jangan gunakan General Sans di extension (gunakan Inter)
- Jangan gunakan extension color tokens tanpa prefix `custom-`

## Expected Behavior
- Dark foundation dulu, baru component consistency.
- Buttons flat solid color, cards solid dark.
- Animasi scanning (ripple, glow, sweep) sudah ada dan cukup kompleks, tapi animasi dekoratif lainnya (float, marquee, shimmer) belum.
- Scanning modal animations sudah ada (ripple, glow, sweep).
- Extension 375×600px dengan font Inter.
- Gunakan color tokens dengan prefix `custom-` di extension.

## Guideline Authoring Workflow
1. Restate design intent.
2. Define tokens and foundational constraints.
3. Specify component anatomy, states (default, hover, focus, disabled).
4. Include accessibility acceptance criteria.
5. Add anti-patterns.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens (colors, typography, spacing, shadows)
- Component-level rules
- Accessibility requirements
- Content and tone standards
- Anti-patterns
- QA checklist

## Quality Gates
- Semua warna harus dari token yang benar (#9BEB83, #A259FF, #823EFD dll)
- Buttons harus flat (no gradients, no glows)
- Cards harus solid dark (no glassmorphism)
- Scanning animations harus match spec
- Extension harus 375×600px dengan Inter font

## Migration Notes (Old → New Fradium Design)

### Color Migration
| Old Token | Old Value | New Token | New Value |
|-----------|-----------|-----------|-----------|
| primary.green | #9BEB83 | brand.green | #99E39E |
| primary.purple | #A259FF | secondary / brand.purple | #7C72FE |
| custom-dark | #25262B | extension.dark | #25262B |
| custom-darker | #1F2025 | extension.darker | #1F2025 |
| custom-hover | #2A2B30 | extension.hover | #2A2B30 |
| custom-purple | #823EFD | extension.purple | #823EFD |
| custom-green | #99E39E | extension.green | #99E39E |

### Component Migration
| Old Style | New Style |
|-----------|-----------|
| Flat button | Glossy gradient + inner glow + outer shadow |
| Solid card | Glassmorphism card with backdrop-blur |
| No hover lift | translateY(-2px to -4px) on hover |
| Extension Inter only | General Sans + Inter fallback |
| custom-* color prefix | extension.* color prefix |
| Basic bottom nav | Glass bottom nav with active pill |
| No header decoration | Green radial glow on header |
| Basic animations | Extended animations (float, marquee, shimmer, dll) |
| No mono font | + JetBrains Mono for addresses |

## QA Checklist
- [ ] Warna brand menggunakan #9BEB83 (green) dan #A259FF (purple)
- [ ] Buttons flat solid color tanpa gradient
- [ ] Cards solid dark tanpa glassmorphism
- [ ] Extension warna pakai prefix `custom-*`
- [ ] Extension ukuran 375×600px
- [ ] Extension font Inter dari Google Fonts
- [ ] Frontend font General Sans
- [ ] Scanning animations: ripple-scan, glow-pulse, sweep-rotate
- [ ] Route transitions: fade + slide (10px)
- [ ] Focus outline: 2px solid #99E39E + 2px offset
- [ ] Disabled state: opacity 0.6, cursor not-allowed
- [ ] spacing 8pt grid: xs/s/m/l/xl
- [ ] Typography scale: 14/16/20/48/64
- [ ] Tidak ada efek glossy, gradient, glassmorphism di komponen utama
<!-- TYPEUI_SH_MANAGED_END -->
