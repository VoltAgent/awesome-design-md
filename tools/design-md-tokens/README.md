# design-md-tokens

Convert the YAML front matter of a DESIGN.md into tokens your project can consume: CSS custom properties, a Tailwind CSS v4 `@theme` block, plain JSON, or W3C Design Tokens Community Group style JSON.

Zero dependencies, Node.js 18+.

## Quick start

```bash
# CSS custom properties on :root
node tools/design-md-tokens/cli.mjs anthropic

# Tailwind CSS v4 theme block
node tools/design-md-tokens/cli.mjs anthropic --format tailwind --out theme.css

# Structured JSON (raw token values, references preserved)
node tools/design-md-tokens/cli.mjs design-md/stripe/DESIGN.md --format json

# W3C Design Tokens style JSON ($type / $value / aliases)
node tools/design-md-tokens/cli.mjs anthropic --format w3c --out tokens.json

# Convert every brand that has parseable front matter
node tools/design-md-tokens/cli.mjs --all ./generated-tokens --format css

# Namespaced CSS variables and a scoped selector
node tools/design-md-tokens/cli.mjs anthropic --prefix acme- --selector '[data-theme="acme"]'
```

`<brand|path>` accepts a folder name from `design-md/` (for example `anthropic`, `linear.app`, `x.ai`) or a direct path to a `DESIGN.md` file or brand directory.

## Formats

### `css` (default)

```css
:root {
  /* Colors */
  --color-primary: #141413;
  /* Typography */
  --font-display-serif: Anthropic Serif;
  --text-display-serif-size: 80px;
  --text-display-serif-weight: 500;
  --text-display-serif-leading: 1;
  --text-display-serif-tracking: 0;
  --typography-display-serif: 500 80px/1 Anthropic Serif;
  /* Rounded */
  --radius-md: 10px;
  /* Spacing */
  --spacing-md: 16px;
  /* Components */
  --component-button-primary-background-color: var(--color-primary);
  --component-button-primary-typography: var(--typography-body);
  --component-button-primary-rounded: var(--radius-md);
}
```

- Colors → `--color-<key>`
- Typography → `--font-<key>`, `--text-<key>-size|weight|leading|tracking`, and a composite `--typography-<key>` shorthand for component references
- Rounded → `--radius-<key>`
- Spacing → `--spacing-<key>`
- Components → `--component-<name>-<property>`, with `{colors.x}`, `{rounded.x}`, `{spacing.x}`, and `{typography.x}` references resolved to `var(...)`
- Component `description` fields are prose and are omitted from CSS/Tailwind output
- `--prefix <p>` prefixes every variable name and every generated `var(...)` reference

### `tailwind`

A Tailwind CSS v4 `@theme` block using the framework's theme namespaces:

- `--color-*`
- `--font-*`, `--text-*`, plus `--text-*--line-height`, `--text-*--font-weight`, and `--text-*--letter-spacing`
- `--radius-*`
- `--spacing-*`

Component specs are not part of Tailwind's theme namespaces, so use `css`, `json`, or `w3c` when you need them.

### `json`

Keys are preserved as authored, with `$generator`, `brand`, `source`, metadata fields, `colors`, `typography`, `rounded`, `spacing`, and `components`. References such as `"{colors.primary}"` stay as references.

### `w3c`

DTCG-style output with:

- `color.<key>` → `{ "$type": "color", "$value": "#141413" }`
- `typography.<key>` → `{ "$type": "typography", "$value": { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } }`; extra fields (`fontFeature`, `textTransform`, `textDecoration`) go under `$extensions["design-md-tokens"]`
- `radius.<key>` and `spacing.<key>` → `{ "$type": "dimension", "$value": "10px" }`
- `component.<name>` tokens with aliases rewritten from `{colors.primary}` to `{color.primary}`, and component `description` mapped to `$description`

## Options

| Option | Description |
| --- | --- |
| `-f, --format <css\|tailwind\|json\|w3c>` | Output format (default `css`) |
| `-o, --out <file>` | Write the single-brand result to a file |
| `--prefix <prefix>` | Prefix CSS custom properties (`css` format only) |
| `--selector <selector>` | Selector for `css` output (default `:root`) |
| `--all <out-dir>` | Convert every brand with parseable front matter into `<out-dir>` as `<brand>.css` or `<brand>.json` |
| `--strict` | With `--all`, exit 1 if any brand is skipped |
| `-r, --root <dir>` | Repository root containing `design-md/` (defaults to this repository) |

Exit codes: `0` success, `1` conversion error / unknown brand / strict skip, `2` usage error.

## Current collection coverage

Of the 134 directories in `design-md/`, 121 currently convert cleanly. The tool skips the rest with an explicit message instead of failing the whole batch:

- 10 legacy markdown-only files without YAML front matter (`kraken`, `lamborghini`, `lovable`, `mastercard`, `runwayml`, `sanity`, `spotify`, `starbucks`, `tesla`, `theverge`)
- 3 files whose front matter does not parse as YAML today (`elevenlabs`, `raycast`, `supabase` — tracked in #494 / #498)

Single-brand mode exits 1 for those files with the exact parse/legacy reason.

## Tests

```bash
node --test tools/design-md-tokens/test/convert.test.mjs tools/design-md-tokens/test/cli.test.mjs
```

The suite covers the front matter parser, reference resolution, every output format, prefix/selector handling, warnings, CLI exit codes, and a full conversion pass over all 134 entries in all four formats.
