import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const README = `# Fixture Collection

## Collection

### AI & LLM Platforms

- [**Alpha Labs**](https://getdesign.md/alpha/design-md) - Warm editorial lab. Terracotta accents, serif headlines
- [**Beta Studio**](https://getdesign.md/beta/design-md) - Close sibling of Alpha with the same type and shape scale
- [**Delta & <Labs>**](https://getdesign.md/delta/design-md) - Dark fintech terminal. Monospace voice, emerald accents

### Fintech & Crypto

- [**Legacy Kit**](https://getdesign.md/legacy/design-md) - Markdown-only legacy system with an emerald accent

## License

MIT
`;

const ALPHA = `---
version: alpha
name: Alpha-design-analysis
description: "Warm light editorial lab on ivory paper."
colors:
  primary: "#112233"
  canvas: "#faf9f5"
  accent: "#cc785c"
  hairline: "#dedcd1"
typography:
  display:
    fontFamily: "'Alpha Serif', Georgia, serif"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  body:
    fontFamily: Inter, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  caption:
    fontFamily: Inter, sans-serif
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  full: 9999px
spacing:
  xs: 8px
  md: 16px
  lg: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
  input:
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sm}"
---

# Alpha Labs

## Overview

Warm light editorial lab on ivory paper.
`;

const BETA = `---
version: alpha
name: Beta-design-analysis
description: "Close sibling of Alpha with the same type and shape scale."
colors:
  primary: "#112233"
  canvas: "#ffffff"
  accent: "#c0705a"
  hairline: "#e0ded8"
typography:
  display:
    fontFamily: "'Alpha Serif', Georgia, serif"
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  body:
    fontFamily: Inter, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  caption:
    fontFamily: Inter, sans-serif
    fontSize: 13px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  full: 9999px
spacing:
  xs: 8px
  md: 16px
  lg: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
  input:
    borderColor: "{colors.hairline}"
    rounded: "{rounded.sm}"
---

# Beta Studio

## Overview

Close sibling of Alpha with the same type and shape scale.
`;

const DELTA = `---
version: alpha
name: Delta-design-analysis
description: "Dark-first fintech terminal on a near-black canvas."
colors:
  primary: "#10b981"
  canvas: "#0b0e11"
  surface: "#151a21"
  ink: "#e5e7eb"
  danger: "#ef4444"
typography:
  display:
    fontFamily: "'Delta Sans', Helvetica, sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -1px
  body:
    fontFamily: "'Delta Mono', monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
rounded:
  none: 0px
  sm: 4px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
  ticker-row:
    borderColor: "{colors.surface}"
  order-form:
    backgroundColor: "{colors.surface}"
---

# Delta & <Labs>

## Overview

Dark-first fintech terminal on a near-black canvas with emerald accents.
`;

const LEGACY = `# Design System Inspired by Legacy Kit

## 1. Visual Theme & Atmosphere

Legacy Kit is a markdown-only legacy system on a white background with emerald (\`#3ecf8e\`) accents and near-black ink (\`#0b0e11\`).

## 2. Color Palette & Roles

- **Emerald** (\`#3ecf8e\`): accent and CTA.
- **Ink** (\`#0b0e11\`): dark surface.
- **Cream** (\`#faf9f5\`): light surface.

## 3. Typography Rules

### Font Families

- **Display**: \`Legacy Display\`, fallbacks: \`Georgia, serif\`
- **Body**: \`Legacy Text\`, fallbacks: \`Helvetica, sans-serif\`

## 4. Component Stylings

Buttons use \`#3ecf8e\` on \`#0b0e11\`.

## 5. Do's and Don'ts

- Do keep it simple.
`;

export function setupFixture() {
  const root = mkdtempSync(join(tmpdir(), 'design-md-compare-'));
  writeFileSync(join(root, 'README.md'), README, 'utf8');
  const write = (slug, content) => {
    mkdirSync(join(root, 'design-md', slug), { recursive: true });
    writeFileSync(join(root, 'design-md', slug, 'DESIGN.md'), content, 'utf8');
  };
  write('alpha', ALPHA);
  write('beta', BETA);
  write('delta', DELTA);
  write('legacy', LEGACY);
  return root;
}
