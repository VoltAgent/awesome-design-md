# design-md-collection

Keeps the root README Collection in sync with `design-md/`. It checks that every DESIGN.md is listed, every listing points at a real brand directory and canonical URL, categories and names are not duplicated or empty, and the README "DESIGN.md count" badge matches the collection. For unlisted brands it drafts a ready-to-edit README entry from the DESIGN.md front matter.

Zero dependencies, Node.js 18+.

## Quick start

```bash
# Check the repository (uses the checked-in baseline for known debt)
node tools/design-md-collection/cli.mjs

# Show everything, including baselined findings
node tools/design-md-collection/cli.mjs --no-baseline

# Machine-readable or PR-ready reports
node tools/design-md-collection/cli.mjs --no-baseline --json
node tools/design-md-collection/cli.mjs --no-baseline --format markdown

# Fix a stale README count badge in place
node tools/design-md-collection/cli.mjs --write-badge

# List every rule
node tools/design-md-collection/cli.mjs --list-rules
```

Options: `--root <dir>`, `--format text|markdown|json` (or `--json`), `--baseline <file>`, `--no-baseline`, `--update-baseline`, `--strict-baseline`, `--write-badge`, `--list-rules`.

Exit codes: `0` no active findings (or baseline/badge updated), `1` active findings (or stale baseline entries with `--strict-baseline`), `2` usage, I/O, or baseline-format error.

## What gets checked

| Rule | Severity | What it catches |
| --- | --- | --- |
| `readme/missing` | error | README.md does not exist at the repository root |
| `readme/collection-section-missing` | error | README.md has no `## Collection` section |
| `readme/badge-missing` | warning | No `DESIGN.md%20count-<n>` badge in README.md |
| `readme/badge-count-mismatch` | warning | Badge count differs from the number of DESIGN.md files |
| `design-md/missing-directory` | error | `design-md/` directory is missing |
| `design-md/missing-design-file` | error | A directory under `design-md/` has no `DESIGN.md` |
| `design-md/slug-format` | warning | Directory name is not lowercase kebab/dot form |
| `collection/entry-format` | warning | Bullet line in Collection does not match `- [**Name**](url) - Description` |
| `collection/entry-before-category` | warning | Entry appears before any `###` category heading |
| `collection/invalid-url` | error | Entry URL is not a getdesign.md brand link |
| `collection/url-format` | warning | Entry URL is missing the canonical `/<slug>/design-md` form |
| `collection/duplicate-slug` | error | The same brand slug is listed more than once |
| `collection/duplicate-name` | warning | The same display name is listed more than once |
| `collection/empty-category` | error | A `###` category heading has no entries |
| `collection/orphan-entry` | error | A README entry points at a slug with no `design-md/<slug>/DESIGN.md` |
| `collection/missing-entry` | error | A `design-md/<slug>/DESIGN.md` exists but is not listed in the README Collection |

Non-bullet prose inside the Collection section (for example the Retro Web intro paragraph) is ignored. Only lines starting with `- ` or `* ` are treated as entry candidates, so malformed bullets are caught without flagging prose.

## Suggestions for unlisted brands

For each active `collection/missing-entry` finding, the checker builds a draft line:

```markdown
- [**Slack**](https://getdesign.md/slack/design-md) - An inspired interpretation of ... — a workplace messaging brand...
```

- **Name:** derived from the directory slug (`Slack`, `Bmw M`, `1Win` style); edit when the brand capitalizes differently.
- **URL:** canonical `https://getdesign.md/<slug>/design-md`.
- **Description:** first sentence of the DESIGN.md front matter `description`, else the first paragraph of the markdown body, cleaned of markdown formatting, trimmed at a word boundary to 120 characters with an ellipsis, trailing period removed.
- **Category:** not guessed — place the line under the matching `###` heading yourself.

Suggestions are included in text, Markdown, and JSON output (`suggestions` array).

## Baseline workflow

Current `main` has exactly one finding: `design-md/slack/DESIGN.md` exists but Slack is not listed in the README Collection (tracked in #500 / #501). It is recorded in [`baseline.json`](./baseline.json) as `collection/missing-entry:slug:slack`, so CI passes today and fails on any new drift.

```bash
# Regenerate the baseline after intentionally accepting current debt
node tools/design-md-collection/cli.mjs --update-baseline

# Fail when a baseline entry no longer occurs (prunes rot once #501 lands)
node tools/design-md-collection/cli.mjs --baseline tools/design-md-collection/baseline.json --strict-baseline
```

The default baseline is only auto-applied when `--root` points at this repository. For other roots (fixtures, forks) pass `--baseline <file>` explicitly. Finding IDs are `rule:subject` (for example `collection/missing-entry:slug:slack`), independent of README line numbers and category ordering.

## `--write-badge`

Rewrites `DESIGN.md%20count-<n>` in the root README to the number of `design-md/<slug>/DESIGN.md` files and exits:

```text
$ node tools/design-md-collection/cli.mjs --write-badge
Updated DESIGN.md count badge in README.md: 132 → 134
```

Running it again reports `Badge already matches: 134 DESIGN.md files.` It exits 1 if README.md or the badge is missing.

## Repository snapshot

- 134 directories in `design-md/`, all containing DESIGN.md
- 133 README Collection entries across 11 categories
- Badge reads 134, matching the file count
- 1 baselined finding: missing Slack entry

## Tests

```bash
node --test tools/design-md-collection/test/check.test.mjs tools/design-md-collection/test/cli.test.mjs
```

The suite covers URL classification, README Collection parsing with line numbers, every rule on isolated fixtures, suggestion generation (modern, legacy, empty files, truncation), baseline write/suppress/stale behavior, badge rewriting, CLI output formats and exit codes, and a repository snapshot pass against `baseline.json`.

## CI

[`.github/workflows/collection-check.yml`](../../.github/workflows/collection-check.yml) runs the tests and the checker against `baseline.json` on pushes and pull requests touching `README.md`, `design-md/`, or the tool.
