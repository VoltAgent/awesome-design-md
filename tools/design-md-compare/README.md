# design-md-compare

Compare two brand design systems from the collection, find the design systems closest to a brand, or find brands whose palette matches a hex color. Outputs Markdown reports, JSON, plain-text tables, or a self-contained visual HTML comparison.

Zero dependencies, Node.js 18+.

## Quick start

```bash
# Markdown comparison report
node tools/design-md-compare/cli.mjs anthropic openai

# JSON (full palettes, typography, scale diffs, score breakdown)
node tools/design-md-compare/cli.mjs anthropic openai --format json

# Self-contained HTML visual report
node tools/design-md-compare/cli.mjs stripe linear.app --format html --out stripe-vs-linear.html

# Rank every brand by similarity to one brand
node tools/design-md-compare/cli.mjs --nearest anthropic --limit 5

# Find brands whose palette comes closest to a color
node tools/design-md-compare/cli.mjs --palette "#3ecf8e"
```

Brand arguments accept a slug from `design-md/` (for example `anthropic`, `linear.app`, `x.ai`) or a path to a `DESIGN.md` file / brand directory.

## Modes

| Mode | Description |
| --- | --- |
| `<brandA> <brandB>` | Full comparison: palette, typography, radii, spacing, components, tone. Formats: `md` (default), `json`, `html`. |
| `--nearest <brand>` | Compares `<brand>` with every other entry and returns the top `--limit` (default 5). Formats: `table` (default), `md`, `json`. |
| `--palette <#hex>` | Finds the closest color in every brand palette using CIE76 ΔE. Formats: `table` (default), `md`, `json`. |

Options: `-f, --format`, `-o, --out <file>`, `--limit <n>`, `-r, --root <dir>` (repository root containing `design-md/` and `README.md`), `-h, --help`.

Exit codes: `0` success, `1` unknown brand / path / runtime error, `2` usage error (bad flags, invalid hex, invalid format, bad limit).

## How similarity is scored

Overall similarity is a weighted average of available metrics (0–100):

| Metric | Weight | How it is computed |
| --- | --- | --- |
| Palette | 45% | 100 minus the symmetric average nearest-neighbor CIE76 ΔE between the two unique hex palettes, clamped to 0–100. Exact shared hex colors and the closest color pairs are reported alongside. |
| Typography | 20% | Average of font-family Jaccard similarity (all primary + fallback families, generic keywords removed) and size-range similarity (1 minus the average relative difference of min and max font sizes). Display font = family of the largest size token; body font = family of the `body` token, else the first `body-*` token. |
| Radii | 15% | Per-key similarity over the union of radius keys: identical px values = 100%, otherwise `1 − |a − b| / max(a, b, 1)`; keys missing on one side = 0%. Averaged across the union. |
| Spacing | 10% | Same keyed comparison as radii, over spacing tokens. |
| Components | 10% | Jaccard similarity of component name sets. |

- Metrics unavailable on either side are dropped and the remaining weights are renormalized (`coverage` = sum of available weights, from `0.45` to `1`).
- If only the palette is available, `overallSimilarity` equals palette similarity and `paletteOnly` is `true`.
- `--nearest` sorts by **rank score = overall × coverage**, so palette-only markdown fallbacks do not outrank full five-metric comparisons. Legacy targets still work: every comparison is palette-only, so ranking follows palette similarity.
- Palette distances use CIE76 ΔE in CIE L\*a\*b\* (D65): 0 is identical, ~100 is black vs white.

## Markdown fallback

121 of the 134 entries have parseable front matter today. The tool still loads the other 13:

- 10 legacy markdown-only files without front matter (`legacy: true`)
- 3 files whose front matter currently fails YAML parsing (`elevenlabs`, `raycast`, `supabase`) — reported as `markdown fallback`, not legacy

For those files the palette is extracted from inline hex codes in the markdown and font names from typography bullets where present. Typography, radii, spacing, and component comparisons are marked unavailable. HTML and Markdown reports label this clearly.

## Outputs

- **Markdown**: at-a-glance table, weighted score breakdown, palette section (shared colors, primary ΔE, closest pairs), typography section (shared fonts, display/body fonts, size ranges), radii and spacing difference tables, component overlap, and source links.
- **JSON**: `{ tool, version, a, b, overallSimilarity, coverage, paletteOnly, toneMatch, tone, breakdown, palette, typography, radii, spacing, components }`; `a` and `b` include full palettes, typography entries, and scale maps.
- **HTML**: single self-contained file (no external assets, no scripts) with score ring, score bars, brand cards with palette swatches, shared-color strip, closest-pairs table, typography specimens rendered with each token's font family/size/weight/line-height, radii previews, spacing bars, and component chips. All user-controlled text is HTML-escaped and print-friendly.

## Repository examples (current main)

```text
$ node tools/design-md-compare/cli.mjs anthropic openai
# Design System Comparison: Anthropic vs OpenAI
**Overall similarity: 60 / 100** · Tone: light vs light (match)
Palette 82.8 · Typography 36.2 · Radii 64 · Spacing 53.2 · Components 5.5

$ node tools/design-md-compare/cli.mjs --nearest anthropic --limit 5
 #  rank    overall  cover  palette  shared  tone  brand
 1  71.3    71.3     1      93.7     0       yes   v0 [v0] — AI & LLM Platforms
 2  70.6    70.6     1      95.7     0       no    Retool [retool] — Developer Tools & IDEs
 3  70.3    70.3     1      90.4     3       yes   Claude [claude] — AI & LLM Platforms
 ...

$ node tools/design-md-compare/cli.mjs --palette "#3ecf8e" --limit 3
 #  deltaE  match  closest  token     close  brand
 1  0.00    100    #3ecf8e  inline-1      1  Supabase [supabase] — Backend, Database & DevOps (markdown fallback)
 2  4.33    95.7   #34d399  badge-emerald 2  Cal.com [cal] — Productivity & SaaS
 3  4.66    95.3   #37cd84  inline-15     1  Sanity [sanity] — Backend, Database & DevOps (markdown fallback)
```

## Tests

```bash
node --test tools/design-md-compare/test/color.test.mjs tools/design-md-compare/test/compare.test.mjs tools/design-md-compare/test/cli.test.mjs
```

The suite covers color math (sRGB → Lab → ΔE, luminance, contrast), fixture parsing, identical/sibling/distant comparisons, symmetry, legacy and broken-front-matter fallbacks, nearest ranking, palette matching, Markdown escaping, HTML escaping/structure, CLI modes and exit codes, and a full pass over all 134 repository entries.
