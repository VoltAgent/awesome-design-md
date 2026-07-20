---
name: Fradium (Old — branch feature/frontend)
colors:
  brand:
    green: "#9BEB83"
    purple: "#A259FF"
    black: "#0C0D14"
    white: "#FFFFFF"
  support:
    pink: "#FF2C9C"
    blue: "#2CDDFE"
    yellow: "#FFD74B"
    cyan: "#00F0FF"
  extension:
    dark: "#25262B"
    darker: "#1F2025"
    hover: "#2A2B30"
    purple: "#823EFD"
    green: "#99E39E"
    greenAlt: "#99E4A0"
    textGreen: "#9BE4A0"
  bg:
    page: "#000510"
    body: "#0C0D14" 
    surface: "#0C0D14"
  shadcn: "Standard shadcn/ui dark theme via CSS variables (hsl) — see global.css for :root and .dark values"
typography:
  fontFamily:
    sans: "General Sans"
    fallback: "system-ui, sans-serif"
    extension: "Inter"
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
  extensionLabel:
    fontFamily: "Inter"
    fontSize: 12px
    lineHeight: "150%"
    fontWeight: 500
  sourceScale: "14/16/20/48/64"
  weights: "400, 500, 600, 700"
spacing:
  xs: 4px
  s: 8px
  m: 16px
  l: 32px
  xl: 64px
  sourceScale: "8pt baseline grid"
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
shadows:
  card: "0 16px 48px rgba(0,0,0,0.40)"
  glass: "0 16px 48px rgba(0,0,0,0.40)"
---

## Overview

Fradium design dari branch `feature/frontend` — iterasi awal sebelum design modern (glassmorphism + glossy) di branch `feature/frontend2` dan `main`. Design ini masih menggunakan shadcn/ui murni dengan warna kustom Fradium, flat buttons, dan animasi scanning sederhana. Extension browser sudah mulai dikembangkan dengan ukuran tetap 375×600px.

## Style Foundations

- **Visual style:** dark, clean, shadcn/ui-based, mulai ada animasi scanning
- **Design system:** shadcn/ui + kustom Fradium tokens
- **Typography scale:** 14/16/20/48/64
- **Typography fonts:** primary=General Sans, extension=Inter
- **Typography weights:** 400, 500, 600, 700
- **Color palette:** dark surface (#000510/#0C0D14), green (#9BEB83), purple (#A259FF)
- **Spacing scale:** 8pt baseline grid
- **Animasi:** ripple-scan, glow-pulse, sweep-rotate, fade-in-up, route transitions
- **Browser extension:** 375×600px, fixed size, custom color tokens

## Colors

### Brand Colors
- **Green (#9BEB83):** Primary brand color — lebih terang dari design modern (#99E39E). Digunakan untuk tombol, badge, dan aksen hijau.
- **Purple (#A259FF):** Brand purple — lebih ungu terang dibanding design modern (#7C72FE). Digunakan untuk aksen dan elemen dekoratif.
- **Black (#0C0D14):** Warna dasar untuk background halaman dan card surface.
- **White (#FFFFFF):** Teks utama dan konten.

### Support Colors (sama dengan design modern)
- **Pink (#FF2C9C):** Aksen pendukung.
- **Blue (#2CDDFE):** Aksen pendukung.
- **Yellow (#FFD74B):** Aksen pendukung, warning.
- **Cyan (#00F0FF):** Aksen pendukung.

### Extension Colors (sebelum di-refactor)
- **custom-dark (#25262B):** Background gelap untuk komponen extension.
- **custom-darker (#1F2025):** Background lebih gelap.
- **custom-hover (#2A2B30):** Warna hover state.
- **custom-purple (#823EFD):** Warna aksi primary di extension — berbeda dari purple brand (#A259FF).
- **custom-green (#99E39E):** Warna hijau untuk status safe/success di extension.
- **custom-green-alt (#99E4A0):** Alternatif hijau.
- **custom-text-green (#9BE4A0):** Warna teks hijau.

### Background
- **Page (#000510):** Background utama aplikasi (sama dengan design modern).
- **Body (#0C0D14):** Background body (lebih terang dari page).
- **Surface (#0C0D14):** Background card dan container.

### shadcn/ui Dark Theme
Menggunakan CSS variables standar shadcn/ui dengan dark mode class:
```css
:root { /* default light */ }
.dark { /* dark overrides */ }
```
Variable mencakup: `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`.

## Typography

### Frontend (General Sans)
- **H1 (64px/120%/700):** Hero headings — sudah menggunakan General Sans.
- **H2 (48px/120%/600):** Section headings.
- **Subtitle (20px/150%/500):** Subheadings.
- **Body (16px/150%/400):** Teks utama.
- **Caption (14px/140%/500):** Teks kecil, metadata.
- **Button (16px/130%/600):** Label tombol.
- **Font stack:** `"General Sans", "system-ui", "sans-serif"`.

### Extension (Inter)
- **Font:** Inter dari Google Fonts (`@import url(...)`).
- **Weights:** 400, 500, 700.
- **Extension label:** 12px/150%/500 — untuk teks kompak di UI extension.

## Spacing (8pt Grid)

Sama dengan design modern: xs=4px, s=8px, m=16px, l=32px, xl=64px.

## Border Radius

- **4px (sm):** Elemen kecil.
- **8px (md):** shadcn default.
- **12px (lg):** Radius shadcn via CSS variable.
- **16px (xl/2xl):** Card besar.
- **Full (9999px):** Pills.

## Shadows

- **Card:** `0 16px 48px rgba(0,0,0,0.40)` — shadow standar untuk card.
- **Glass:** `0 16px 48px rgba(0,0,0,0.40)` — shadow untuk glassmorphism card.
- **Button:** Belum ada shadow khusus button (menggunakan default shadcn).

## Design Elements

### Buttons (Flat Style — Belum Glossy)
- **Style:** Flat solid color, **tanpa gradient**, **tanpa inner glow**, **tanpa outer glow**.
- **Background:** Warna solid (misal #9BEB83 untuk primary action).
- **Hover:** Perubahan opacity atau warna solid yang lebih gelap.
- **Transition:** `all 0.2s ease-in-out`.
- **Focus:** `2px solid #99E39E` dengan `outline-offset: 2px`.
- **Disabled:** `opacity-60 cursor-not-allowed`.
- **Belum ada** `radial-gradient`, `box-shadow glow`, atau `translateY` lift effect.

### Cards (shadcn Standard — Belum Glassmorphism)
- **Background:** `hsl(var(--card))` — solid dark color dari CSS variable.
- **Border:** `hsl(var(--border))`.
- **Shadow:** `var(--shadow-card)` atau default shadcn.
- **Belum ada** `backdrop-filter: blur()`, `bg-white/5`, atau efek transparan pada card utama.
- **Belum ada** efek `translateY(-4px)` pada hover.

### Scanning Modal (Sudah Ada!)
Ini adalah elemen design lama yang masih dipertahankan di design modern:
- **Ripple rings:** Tiga lingkaran konsentris dengan animasi `ripple-scan`.
- **Glow effect:** Animasi `glow-pulse` dengan oscillating box-shadow.
- **Conic sweep:** Rotasi gradient `sweep-rotate` 360°.
- **Fade in up:** Entry animasi `fade-in-up`.

### Route Transitions (Sudah Ada!)
- **Enter:** `opacity 0→1`, `translateY(10px→0)` — class `.route-fade-enter`.
- **Exit:** `opacity 1→0`, `translateY(0→-10px)` — class `.route-fade-exit`.

### Custom Scrollbar (Sudah Ada!)
- Sama dengan design modern: width 6px, track transparent, thumb rgba(255,255,255,0.2).
- Class `.custom-scrollbar` untuk elemen tertentu.

### Extension Layout (Versi Lama)
- **Ukuran:** 375px × 600px (fixed).
- **Background:** Tidak ada token tailwind `#000510` di extension config; background extension kemungkinan dari CSS manual atau inline styles. Warna utama: `custom-dark/#25262B`.
- **Font:** Inter (bukan General Sans).
- **Components:** Header, custom-button, custom-card, protected-route, bottom-app-bar.
- **Navigation:** Bottom app bar sudah ada tapi belum fully glassmorphism.
- **Belum ada** green radial glow decoration di header.
- **Belum ada** neo-brutalism buttons dengan offset shadow.

## Animations

### Custom Keyframes (Sudah Ada di Design Lama)
- `ripple-scan`: `scale(1 → 2)` + `opacity` decrease — 2s infinite.
- `glow-pulse`: `box-shadow` oscillation — 2s ease-in-out infinite.
- `fade-in-up`: `translateY(20px → 0)` + `opacity(0 → 1)` — 0.5s ease-out.
- `sweep-rotate`: `rotate(0deg → 360deg)` — 3s linear infinite.

### Animation Classes
- `.ripple-ring`: Menerapkan `ripple-scan`.
- `.glow-effect`: Menerapkan `glow-pulse`.
- `.fade-in-up`: Menerapkan `fade-in-up`.
- `.scan-sweep`: Menerapkan `sweep-rotate`.
- `animation-delay-300/600/900`: Utility classes untuk staggered animation.

### Yang BELUM Ada di Design Lama
- `fradium-float` (translateY oscillate)
- `fradium-ring-pulse` (scale + opacity)
- `fradium-icon-float` (scale + rotate)
- `marquee` (infinite scroll)
- `shimmer` (gradient sweep)
- `scaleIn` (scale + fade)
- `cardEntrance` (composite entrance)
- `dotBounce` (loading dots)
- `gentlePulse` (subtle scale)
- Spotlight, particle effects, GSAP integration

## Component States

- **Default:** Normal display dengan warna solid.
- **Hover:** Warna solid lebih gelap atau opacity change.
- **Focus:** `2px solid #99E39E` outline + 2px offset.
- **Disabled:** `opacity-60`, `cursor-not-allowed`.
- **Loading:** Belum ada implementasi spesifik.
- **Safe (analysis):** Text hijau, border hijau.
- **Risky (analysis):** Text merah/danger.

## Perbandingan: Old vs New Design

| Aspek | Old (feature/frontend) | New (main) |
|-------|----------------------|------------|
| **Green brand** | `#9BEB83` | `#99E39E` |
| **Purple brand** | `#A259FF` | `#7C72FE` |
| **Extension purple** | `#823EFD` | `#823EFD` (sama) |
| **Extension green** | `#99E39E` | `#99E39E` (sama) |
| **Extension naming** | `custom-dark`, `custom-darker` | `extension.dark`, `extension.darker` |
| **Buttons** | Flat solid color | Glossy gradient + inner/outer glow |
| **Cards** | shadcn standard solid | Glassmorphism blurred |
| **Hover lift** | Tidak ada | `translateY(-2px to -4px)` |
| **Button shadow** | Tidak ada shadow khusus | Green/Purple glow shadow |
| **Background** | `#000510` / `#0C0D14` | `#000510` (distandarisasi) |
| **Font extension** | Inter | General Sans + Inter fallback |
| **Glassmorphism** | Minimal (mungkin di footer) | Dimana-mana (cards, nav, modal) |
| **Animasi** | ripple, glow, sweep, fade | Jauh lebih banyak (float, marquee, shimmer, dll) |
| **Bottom nav** | Ada (sederhana) | Glass effect, active pill, animated |
| **Header extension** | Sederhana | Glass effect + green glow decoration |
| **Neo buttons** | Tidak ada | Ada di extension |
| **JetBrains Mono** | Tidak ada | Ada untuk address/contract |
