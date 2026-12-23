import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const README = `# Fixture Collection

## Collection

### AI & LLM Platforms

- [**Alpha Labs**](https://getdesign.md/alpha/design-md) - Warm editorial lab. Terracotta accents, serif headlines

### Fintech & Crypto

- [**Delta Finance**](https://getdesign.md/delta/design-md) - Bright fintech dashboard. Emerald accents, crisp grids

### Developer Tools & IDEs

- [**Beta Tools**](https://getdesign.md/beta/design-md) - Dark developer terminal. Monospace voice, neon edges

## License

MIT
`;

export const ALPHA = `---
version: alpha
name: Alpha-design-analysis
description: "Warm editorial lab system."
colors:
  primary: "#112233"
  canvas: "#faf9f5"
  accent: "#abc"
  on-primary: "#ffffff"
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
rounded:
  md: 10px
spacing:
  md: 16px
components:
  button:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.md}"
---

# Alpha Labs

## Overview

Warm editorial serif terracotta companion for research teams. Ivory paper, oat pills, quiet rules.

## Colors

- Primary #112233 and canvas #faf9f5.

## Typography

Display uses Alpha Serif, body uses Inter.

## Layout

Eight-point grid.

## Components

Buttons use the primary color.

## Do's and Don'ts

- Do keep it warm.
`;

export const BETA = `---
version: alpha
name: Beta-design-analysis
description: "Dark developer terminal system."
colors:
  primary: "#ff5c00"
  canvas: "#07080a"
  accent: "#3ecf8e"
typography:
  body:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
rounded:
  sm: 6px
spacing:
  sm: 8px
components:
  button:
    backgroundColor: "{colors.primary}"
---

# Beta Tools

## Overview

Dark developer terminal with neon edges and monospace voice for shell-first workflows.

## Colors

- Primary #ff5c00 on #07080a.

## Typography

JetBrains Mono everywhere.

## Layout

Dense rows.

## Components

Square terminal buttons.

## Do's and Don'ts

- Do stay dark.
`;

export const DELTA = `---
version: alpha
name: Delta-design-analysis
description: "Dual-canvas fintech system."
colors:
  primary: "#10b981"
  canvas-light: "#ffffff"
  canvas-dark: "#000000"
typography:
  body:
    fontFamily: Sohne
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0
rounded:
  md: 8px
spacing:
  md: 16px
---

# Delta Finance

## Overview

A dark-first cinematic fintech surface opening on canvas-dark before switching to light reporting pages, with emerald accents and crisp grids.

## Colors

- Emerald #10b981.

## Typography

Sohne.

## Layout

Grid.

## Components

Cards.

## Do's and Don'ts

- Do stay crisp.
`;

export const GAMMA = `# Design System Inspired by Gamma

## 1. Visual Theme & Atmosphere

Gamma is a warm editorial serif system on ivory paper (\`#f7f4ed\`) with ink (\`#1c1c1c\`) and accent (\`#3ecf8e\`).

## 2. Color Palette & Roles

- **Ivory** (\`#f7f4ed\`): page background.
- **Ink** (\`#1c1c1c\`): text.
- **Accent** (\`#3ecf8e\`): highlights.

## 3. Typography Rules

### Font Families
- **Display**: \`Gamma Display\`, fallbacks: \`Georgia, serif\`
- **Body**: \`Gamma Text\`, fallbacks: \`Helvetica, sans-serif\`

## 4. Component Stylings

Buttons use \`#3ecf8e\` on \`#1c1c1c\`.

## 5. Do's and Don'ts

- Do keep it quiet.
`;

export function setupFixture() {
  const root = mkdtempSync(join(tmpdir(), 'design-md-search-'));
  writeFileSync(join(root, 'README.md'), README, 'utf8');
  const write = (slug, content) => {
    mkdirSync(join(root, 'design-md', slug), { recursive: true });
    writeFileSync(join(root, 'design-md', slug, 'DESIGN.md'), content, 'utf8');
  };
  write('alpha', ALPHA);
  write('beta', BETA);
  write('delta', DELTA);
  write('gamma', GAMMA);
  return root;
}
