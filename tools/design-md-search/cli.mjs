#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildIndex, loadIndex } from './index.mjs';
import { SearchError, listBrands, searchBrands } from './search.mjs';
import { createMcpContext, runStdioServer } from './mcp.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..', '..');

const HELP = `design-md-search — index, search, and serve the awesome-design-md collection

Usage:
  node tools/design-md-search/cli.mjs index [--out <file>] [--compact] [--root <dir>]
  node tools/design-md-search/cli.mjs search [query...] [filters] [--json]
  node tools/design-md-search/cli.mjs list [filters] [--json]
  node tools/design-md-search/cli.mjs mcp [--root <dir>]

Commands:
  index     Build a JSON index of every brand (metadata, palette, fonts, tone, category)
  search    Rank brands by a free-text query and/or filters; searches full DESIGN.md text
  list      List brands with slug, tone, category, and name
  mcp       Start a stdio Model Context Protocol server exposing search/list/get tools

Search and list filters:
  --category <text>       Case-insensitive category substring, e.g. "Fintech" or "Developer"
  --tone <light|dark>     Filter by canvas polarity heuristic
  --color <#hex>          Brands whose palette contains this exact hex color
  --font <name>           Brands using a font family containing this text
  --limit <n>             Maximum results (search default 10, list unlimited)

Options:
  --json                  Print machine-readable JSON
  --any                   Search: match any query term instead of all terms
  --root <dir>            Repository root containing design-md/ and README.md (default: this repo)
  --index <file>          Load a previously generated index JSON instead of rebuilding
  -o, --out <file>        index: write the index JSON to a file
  --compact               index: emit compact JSON instead of pretty-printed JSON
  -h, --help              Show this help

Examples:
  node tools/design-md-search/cli.mjs index --out ./design-index.json
  node tools/design-md-search/cli.mjs search warm editorial serif
  node tools/design-md-search/cli.mjs search --category fintech --tone dark --json
  node tools/design-md-search/cli.mjs search --color "#3ecf8e"
  node tools/design-md-search/cli.mjs search --font "JetBrains Mono"
  node tools/design-md-search/cli.mjs list --tone light
  node tools/design-md-search/cli.mjs mcp
`;

class UsageError extends Error {}

function parseOptions(argv, { valueFlags = [], boolFlags = [], positional = false } = {}) {
  const options = { _: [] };
  const valueSet = new Set(valueFlags);
  const boolSet = new Set(boolFlags);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      options.help = true;
      continue;
    }
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=');
      const name = eq === -1 ? arg.slice(2) : arg.slice(2, eq);
      if (boolSet.has(name)) {
        if (eq !== -1) throw new UsageError(`--${name} does not take a value`);
        options[name] = true;
      } else if (valueSet.has(name)) {
        let value;
        if (eq !== -1) value = arg.slice(eq + 1);
        else {
          value = argv[i + 1];
          if (value === undefined || value.startsWith('--')) throw new UsageError(`--${name} requires a value`);
          i += 1;
        }
        options[name] = value;
      } else {
        throw new UsageError(`Unknown option: ${arg}`);
      }
      continue;
    }
    if (arg === '-o') {
      if (!valueSet.has('out')) throw new UsageError('Unknown option: -o');
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) throw new UsageError('-o requires a value');
      options.out = value;
      i += 1;
      continue;
    }
    if (arg.startsWith('-') && arg !== '-') throw new UsageError(`Unknown option: ${arg}`);
    if (!positional) throw new UsageError(`Unexpected argument: ${arg}`);
    options._.push(arg);
  }
  return options;
}

function resolveRoot(options) {
  return options.root ? resolve(process.cwd(), options.root) : REPO_ROOT;
}

function getIndex(options) {
  const root = resolveRoot(options);
  const indexPath = options.index ? resolve(process.cwd(), options.index) : null;
  return { index: loadIndex(indexPath, root), root };
}

function parseLimit(raw, fallback) {
  if (raw === undefined) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) throw new UsageError(`--limit must be a positive integer, got "${raw}"`);
  return value;
}

function runIndex(argv) {
  const options = parseOptions(argv, { valueFlags: ['root', 'out'], boolFlags: ['compact', 'help'] });
  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }
  const root = resolveRoot(options);
  const index = buildIndex(root);
  const json = options.compact ? JSON.stringify(index) : JSON.stringify(index, null, 2);
  if (options.out) {
    const outPath = resolve(process.cwd(), options.out);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, `${json}\n`, 'utf8');
    console.log(`Wrote index with ${index.brandCount} brands (${index.frontMatterCount} with front matter) to ${outPath}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
  return 0;
}

function printSearchHuman(payload) {
  if (payload.results.length === 0) {
    console.log('No design systems matched.');
    return;
  }
  console.log(`${payload.results.length} of ${payload.totalMatches} match${payload.totalMatches === 1 ? '' : 'es'} (showing ${payload.results.length}):`);
  payload.results.forEach((result, i) => {
    const score = payload.query ? `  ·  score ${result.score}` : '';
    console.log(`${i + 1}. ${result.name}  ·  ${result.category}  ·  ${result.tone}${score}`);
    console.log(`   ${result.url}  ·  ${result.path}`);
    if (result.description) console.log(`   ${result.description}`);
    if (result.snippet && result.snippet !== result.description) console.log(`   > ${result.snippet}`);
  });
}

function runSearch(argv) {
  const options = parseOptions(argv, {
    valueFlags: ['root', 'index', 'category', 'tone', 'color', 'font', 'limit'],
    boolFlags: ['json', 'any', 'help'],
    positional: true,
  });
  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }
  const query = options._.join(' ').trim();
  const limit = parseLimit(options.limit, 10);
  const { index, root } = getIndex(options);
  const payload = searchBrands(index, {
    query,
    category: options.category,
    tone: options.tone,
    color: options.color,
    font: options.font,
    limit,
    any: Boolean(options.any),
    root,
  });
  if (options.json) process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
  else printSearchHuman(payload);
  return 0;
}

function printListHuman(brands) {
  if (brands.length === 0) {
    console.log('No design systems matched.');
    return;
  }
  const slugWidth = Math.max(4, ...brands.map((brand) => brand.slug.length));
  const toneWidth = Math.max(4, ...brands.map((brand) => brand.tone.length));
  const categoryWidth = Math.max(8, ...brands.map((brand) => brand.category.length));
  console.log(`${'slug'.padEnd(slugWidth)}  ${'tone'.padEnd(toneWidth)}  ${'category'.padEnd(categoryWidth)}  name`);
  for (const brand of brands) {
    console.log(`${brand.slug.padEnd(slugWidth)}  ${brand.tone.padEnd(toneWidth)}  ${brand.category.padEnd(categoryWidth)}  ${brand.name}`);
  }
  console.log(`\n${brands.length} design system${brands.length === 1 ? '' : 's'}`);
}

function runList(argv) {
  const options = parseOptions(argv, {
    valueFlags: ['root', 'index', 'category', 'tone', 'color', 'font', 'limit'],
    boolFlags: ['json', 'help'],
  });
  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }
  const limit = options.limit === undefined ? null : parseLimit(options.limit, null);
  const { index } = getIndex(options);
  const brands = listBrands(index, {
    category: options.category,
    tone: options.tone,
    color: options.color,
    font: options.font,
    limit,
  });
  if (options.json) process.stdout.write(`${JSON.stringify({ count: brands.length, brands }, null, 2)}\n`);
  else printListHuman(brands);
  return 0;
}

async function runMcp(argv) {
  const options = parseOptions(argv, { valueFlags: ['root', 'index'], boolFlags: ['help'] });
  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }
  const { index, root } = getIndex(options);
  const ctx = createMcpContext({ root, index });
  await runStdioServer(ctx);
  return 0;
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  if (!command || command === '-h' || command === '--help') {
    process.stdout.write(HELP);
    return command ? 0 : 2;
  }
  try {
    switch (command) {
      case 'index':
        return runIndex(rest);
      case 'search':
        return runSearch(rest);
      case 'list':
        return runList(rest);
      case 'mcp':
        return await runMcp(rest);
      default:
        console.error(`design-md-search: unknown command "${command}". Run with --help for usage.`);
        return 2;
    }
  } catch (error) {
    console.error(`design-md-search: ${error.message}`);
    if (error instanceof UsageError || (error instanceof SearchError && error.code === 'USAGE')) return 2;
    return error instanceof SearchError ? 2 : 1;
  }
}

process.exitCode = await main();
