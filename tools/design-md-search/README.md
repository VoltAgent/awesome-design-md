# design-md-search

Index, search, and serve the awesome-design-md collection. It builds a structured index from every `design-md/<slug>/DESIGN.md` plus the README Collection metadata, ranks brands by free-text and filters, and ships an optional stdio MCP server so coding agents can discover and read DESIGN.md files on their own.

Zero dependencies, Node.js 18+.

## Quick start

```bash
# Build an index file (optional; search builds an in-memory index if omitted)
node tools/design-md-search/cli.mjs index --out ./design-index.json

# Free-text search across names, categories, descriptions, colors, fonts, headings, and full markdown
node tools/design-md-search/cli.mjs search warm editorial serif

# Filter-only searches
node tools/design-md-search/cli.mjs search --category fintech --tone dark
node tools/design-md-search/cli.mjs search --color "#3ecf8e"
node tools/design-md-search/cli.mjs search --font "JetBrains Mono"

# Combine query and filters; --any relaxes the default all-terms rule
node tools/design-md-search/cli.mjs search terminal --category "Developer Tools" --tone dark
node tools/design-md-search/cli.mjs search "warm terminal" --any

# Machine-readable output
node tools/design-md-search/cli.mjs search terracotta --json

# List brands with slug, tone, category, and name
node tools/design-md-search/cli.mjs list --tone light
```

Exit codes: `0` success (including zero matches), `1` runtime/I/O errors (for example an unreadable `--index` file), `2` usage errors (missing query and filters, invalid color/tone/limit/option).

## Commands

| Command | What it does |
| --- | --- |
| `index` | Builds a JSON index of all brands (metadata, palette, fonts, tone, category, token counts). Prints to stdout or writes with `--out`; `--compact` skips pretty-printing. |
| `search [query...]` | Ranks brands by a weighted score across name, slug, category, description, colors, fonts, headings, and markdown body, then applies filters. |
| `list` | Lists matching brands sorted by display name. Supports `--category`, `--tone`, `--color`, `--font`, `--limit`. |
| `mcp` | Starts a Model Context Protocol server over stdio (newline-delimited JSON-RPC 2.0). |

### Filters

- `--category <text>` — case-insensitive substring on the README category (`AI & LLM Platforms`, `Developer Tools & IDEs`, `Fintech & Crypto`, …)
- `--tone <light|dark>` — canvas polarity heuristic (see below)
- `--color <#hex>` — exact palette match; 3/4/8-digit hex values are normalized to `#rrggbb`
- `--font <name>` — substring match against extracted font family names
- `--limit <n>` — result cap (`search` defaults to 10; `list` is unlimited)

Search semantics: the query is tokenized on whitespace and punctuation, lowercased, and deduplicated; hex-looking tokens are normalized. All terms must match at least one field (AND) unless `--any` is passed. Field weights: name 6, slug 5, category 3, description 2.5, fonts 2, palette colors 1.5 (plus an exact-color bonus for hex terms), headings 1.2, body 0.6. Matching is substring-based with a logarithmic term-frequency boost and small exact-phrase bonuses for name/description/body.

## Index contents

Each brand entry contains:

- `slug`, `name` (README display name when listed, otherwise derived from the slug), `category`, `url`, `path`
- `listedInReadme`, `hasFrontMatter`, `legacy`, `frontMatterStatus`, `frontMatterName`
- `description` (README blurb when listed, otherwise front matter / first legacy paragraph), `frontMatterDescription`
- `tone`, `background`, `primaryColor`, `colors` (raw map), `palette` (normalized unique hex values in order), `paletteSize`
- `fonts` (primary family names, generic fallbacks removed), `displayFont` (family of the largest typography token), `bodyFont` (family of the `body` token, else first `body-*` token)
- `headings` (`##` titles), `tokenCounts`, `lineCount`, `wordCount`

Current repository snapshot: 134 brands, 133 listed in the README Collection (`slack` is unlisted → category `Uncategorized`), 121 with parseable front matter. The other 13 (10 legacy markdown-only files + `elevenlabs`, `raycast`, `supabase` with broken YAML) are still indexed with graceful markdown fallbacks: description from the first paragraph, palette from inline hex codes, and fonts from typography bullets where present.

### Tone heuristic

`tone` is an explicit heuristic, not an official brand property:

1. If `colors.canvas` is a hex value, its relative luminance decides light (`>= 0.45`) or dark.
2. Otherwise, for dual-canvas files (`canvas-light`/`canvas-dark`, `canvas-night`, `surface-canvas-*`), keyword matching on the README blurb + front matter description + first 4000 characters of the body picks light or dark, and the matching canvas token becomes `background`.
3. Otherwise, common background token names (`background`, `bg`, `surface`, …) are checked by luminance.
4. Legacy or unusual files fall back to keyword matching and the most frequent hex color; unknown when neither resolves.

## MCP server

`mcp` exposes three tools over stdio using the Model Context Protocol JSON-RPC interface (`initialize`, `ping`, `tools/list`, `tools/call`):

| Tool | Purpose |
| --- | --- |
| `search_design_systems` | Ranked search with `query`, `category`, `tone`, `color`, `font`, `limit` (1–50), `any`. Returns JSON text plus `structuredContent`. |
| `get_design_system` | Given `slug`, returns the full DESIGN.md markdown as text plus structured metadata (palette, fonts, category, link). |
| `list_design_systems` | Lists brands with optional `category`, `tone`, `limit` (1–200). |

Example client configuration (use an absolute path to your checkout):

```json
{
  "mcpServers": {
    "design-md-search": {
      "command": "node",
      "args": [
        "/absolute/path/to/awesome-design-md/tools/design-md-search/cli.mjs",
        "mcp"
      ]
    }
  }
}
```

Protocol notes: `initialize` echoes a supported `protocolVersion` (`2025-06-18`, `2025-03-26`, or `2024-11-05`) or falls back to `2025-06-18`; notifications receive no response; unknown tools return JSON-RPC `-32602`; unknown methods return `-32601`; malformed JSON lines return `-32700`; tool-level failures (unknown slug, invalid color, empty search) return a normal tool result with `isError: true`.

## Tests

```bash
node --test tools/design-md-search/test/index.test.mjs tools/design-md-search/test/search.test.mjs tools/design-md-search/test/mcp.test.mjs tools/design-md-search/test/cli.test.mjs
```

The suite covers README parsing, hex/luminance helpers, index building on fixtures and the full repository, search ranking, AND/`--any` semantics, every filter, usage errors, JSON-RPC protocol handling, stdio transport, and CLI output/exit codes.
