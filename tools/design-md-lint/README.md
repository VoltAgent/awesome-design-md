# design-md-lint

Zero-dependency validator for the DESIGN.md collection. It catches broken front matter, missing tokens, unresolved component references, malformed hex colors, and structural gaps before they reach `main`.

Requires Node.js 18 or newer. Nothing to install.

## Quick start

```bash
# Lint the whole collection against the checked-in baseline
node tools/design-md-lint/cli.mjs

# Lint a single brand or file
node tools/design-md-lint/cli.mjs design-md/anthropic/DESIGN.md
node tools/design-md-lint/cli.mjs design-md/linear.app

# See everything, including the pre-existing findings tracked by the baseline
node tools/design-md-lint/cli.mjs --no-baseline

# Machine-readable output
node tools/design-md-lint/cli.mjs --no-baseline --json

# List every rule
node tools/design-md-lint/cli.mjs --list-rules
```

Exit codes: `0` means no new findings, `1` means new findings (or stale baseline entries with `--strict-baseline`), `2` means a usage, I/O, or baseline-format error.

## What gets checked

| Rule | Severity | What it catches |
| --- | --- | --- |
| `front-matter-missing` | warning | No YAML front matter block (for example the ten legacy markdown-only entries) |
| `front-matter-unclosed` | error | Opening `---` with no closing delimiter |
| `front-matter-parse-error` | error | Invalid YAML, unquoted `: ` in plain scalars, duplicate keys, malformed mapping keys |
| `front-matter-required-key` | error | Missing `version`, `name`, `description`, `colors`, `typography`, `rounded`, `spacing`, or `components` |
| `front-matter-field-empty` | error | A required key exists but is empty |
| `front-matter-unknown-key` | warning | Top-level key outside the known schema |
| `front-matter-license-missing` | warning | `analyzedBy` is set without the matching `license` line |
| `token-group-invalid` | error | `colors`, `typography`, `rounded`, `spacing`, or `components` is not a mapping |
| `color-invalid` | error | Color value is not hex, `rgb()`/`rgba()`, `hsl()`/`hsla()`, `transparent`, or `currentColor` |
| `color-key-invalid` | warning | Color token key is not lowercase kebab-case |
| `typography-missing-field` | warning | Typography token is not a mapping with `fontFamily` and `fontSize` |
| `typography-invalid-size` | warning | `fontSize` is not a CSS length |
| `token-reference-unresolved` | error | Component references `{group.key}` that does not exist |
| `section-missing` | warning | A required `##` section is absent (supports legacy numbered headings) |
| `section-empty` | warning | A `##` section has no content |
| `section-duplicate` | warning | A canonical section appears more than once |
| `body-invalid-hex` | error | Backticked hex color with a bad length or non-hex characters |
| `stray-placeholder` | warning | `TODO`, `FIXME`, `TBD`, `XXX`, or `lorem ipsum` outside code fences |
| `content-too-short` | warning | Body shorter than 1000 characters (likely a truncated file) |

The front matter parser is a small purpose-built YAML subset (nested mappings, quoted/plain scalars, block scalars `|`/`>`, inline comments, flow collections). It was checked against the `yaml` package on every front-matter file in the collection: identical output on all 121 parseable files and agreement on the 3 files that currently fail YAML parsing.

## Baseline workflow

The current collection has 14 pre-existing findings (ten legacy files without front matter, three files whose front matter does not parse, and `airbnb` missing a `Do's and Don'ts` section). They are recorded in [`baseline.json`](./baseline.json) so CI can pass today while blocking any new problem.

```bash
# After intentionally accepting current debt, regenerate the baseline
node tools/design-md-lint/cli.mjs --update-baseline

# Fail if an entry in the baseline no longer occurs (keeps it from rotting)
node tools/design-md-lint/cli.mjs --strict-baseline

# Only fail on errors; warnings still print but do not break CI
node tools/design-md-lint/cli.mjs --errors-only
```

Finding IDs are `file|rule|subject` (no line numbers), so unrelated edits elsewhere in a file do not invalidate the baseline.

## Tests

```bash
node --test tools/design-md-lint/test/frontmatter.test.mjs tools/design-md-lint/test/lint.test.mjs tools/design-md-lint/test/cli.test.mjs
```

The suite covers parser edge cases, every rule, baseline suppression and staleness, CLI exit codes, and a full pass over the repository.

## CI

[`.github/workflows/design-md-lint.yml`](../../.github/workflows/design-md-lint.yml) runs the test suite and then lints the collection against `baseline.json` on every push and pull request that touches `design-md/` or the tool.
