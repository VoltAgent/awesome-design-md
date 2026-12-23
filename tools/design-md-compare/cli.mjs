#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeHex } from './color.mjs';
import {
  CompareError,
  compareBrands,
  loadAllBrands,
  loadBrand,
  nearestBrands,
  paletteMatches,
  renderHtml,
  renderMarkdown,
  renderNearestMarkdown,
  renderPaletteMarkdown,
} from './compare.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..', '..');

const HELP = `design-md-compare — compare two brand design systems or find similar ones

Usage:
  node tools/design-md-compare/cli.mjs <brandA> <brandB> [--format md|json|html] [--out <file>]
  node tools/design-md-compare/cli.mjs --nearest <brand> [--limit <n>] [--format table|md|json]
  node tools/design-md-compare/cli.mjs --palette <#hex> [--limit <n>] [--format table|md|json]

Arguments:
  <brandA> <brandB>       Brand slugs from design-md/ (e.g. anthropic openai) or paths to DESIGN.md files

Modes:
  (default)               Compare two design systems across palette, typography, radii, spacing, and components
  --nearest <brand>       Rank all other brands by overall similarity to <brand>
  --palette <#hex>        Rank brands whose palette comes closest to a hex color (CIE76 Delta E)

Options:
  -f, --format <format>   Compare: md (default) | json | html
                          --nearest / --palette: table (default) | md | json
  -o, --out <file>        Write output to a file instead of stdout
      --limit <n>         Number of results for --nearest / --palette (default: 5)
  -r, --root <dir>        Repository root containing design-md/ and README.md (default: this repo)
  -h, --help              Show this help

Scoring:
  Palette 45%, typography 20%, radii 15%, spacing 10%, components 10%.
  Metrics unavailable on either side (for example legacy markdown-only files with no
  typography/rounded/spacing/components tokens) are dropped and weights are renormalized;
  if only the palette is available the overall score equals palette similarity.
  Palette similarity = 100 minus the symmetric average nearest-neighbor CIE76 Delta E
  between the two unique hex palettes, clamped to 0-100.

Examples:
  node tools/design-md-compare/cli.mjs anthropic openai
  node tools/design-md-compare/cli.mjs stripe linear.app --format html --out stripe-vs-linear.html
  node tools/design-md-compare/cli.mjs anthropic openai --format json
  node tools/design-md-compare/cli.mjs --nearest anthropic --limit 5
  node tools/design-md-compare/cli.mjs --palette "#3ecf8e"
`;

class UsageError extends Error {}

function parseArgs(argv) {
  const options = { positional: [], nearest: null, palette: null, format: null, out: null, limit: null, root: REPO_ROOT, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const take = (name) => {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) throw new UsageError(`${name} requires a value`);
      i += 1;
      return value;
    };
    if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg === '--nearest') options.nearest = take(arg);
    else if (arg.startsWith('--nearest=')) options.nearest = arg.slice('--nearest='.length);
    else if (arg === '--palette') options.palette = take(arg);
    else if (arg.startsWith('--palette=')) options.palette = arg.slice('--palette='.length);
    else if (arg === '-f' || arg === '--format') options.format = take(arg);
    else if (arg.startsWith('--format=')) options.format = arg.slice('--format='.length);
    else if (arg === '-o' || arg === '--out') options.out = take(arg);
    else if (arg.startsWith('--out=')) options.out = arg.slice('--out='.length);
    else if (arg === '--limit') options.limit = take(arg);
    else if (arg.startsWith('--limit=')) options.limit = arg.slice('--limit='.length);
    else if (arg === '-r' || arg === '--root') options.root = resolve(process.cwd(), take(arg));
    else if (arg.startsWith('--root=')) options.root = resolve(process.cwd(), arg.slice('--root='.length));
    else if (arg.startsWith('-')) throw new UsageError(`Unknown option: ${arg}`);
    else options.positional.push(arg);
  }
  return options;
}

function parseLimit(raw, fallback = 5) {
  if (raw === null) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) throw new UsageError(`--limit must be a positive integer, got "${raw}"`);
  return value;
}

function padCell(value, width) {
  return String(value).padEnd(width);
}

function renderNearestTable(payload) {
  const rows = payload.results;
  if (rows.length === 0) return `No other design systems found near ${payload.brand.name}.`;
  const lines = [
    `Design systems nearest to ${payload.brand.name} (${payload.brand.path})`,
    '',
    ` #  ${padCell('rank', 6)}  ${padCell('overall', 7)}  ${padCell('cover', 5)}  ${padCell('palette', 7)}  ${padCell('shared', 6)}  ${padCell('tone', 4)}  brand`,
  ];
  rows.forEach((row, index) => {
    const name = `${row.name} [${row.slug}] — ${row.category}${row.fallback ? ' (markdown fallback)' : ''}`;
    lines.push(`${String(index + 1).padStart(2)}  ${padCell(row.rankScore ?? 'n/a', 6)}  ${padCell(row.overallSimilarity ?? 'n/a', 7)}  ${padCell(row.coverage, 5)}  ${padCell(row.paletteSimilarity ?? 'n/a', 7)}  ${padCell(row.sharedColors.length, 6)}  ${padCell(row.toneMatch ? 'yes' : 'no', 4)}  ${name}`);
  });
  lines.push('', 'Rank score = overall × coverage (share of the 5 metrics available on both sides), so palette-only fallbacks do not outrank full comparisons. Scores are 0–100.');
  return lines.join('\n');
}

function renderPaletteTable(payload) {
  const rows = payload.results;
  if (rows.length === 0) return `No design systems have hex colors near ${payload.color}.`;
  const tokenWidth = Math.max(5, ...rows.map((row) => row.closest.key.length));
  const hexWidth = Math.max(7, ...rows.map((row) => row.closest.hex.length));
  const lines = [
    `Design systems closest to ${payload.color}`,
    '',
    ` #  ${padCell('deltaE', 6)}  ${padCell('match', 5)}  ${padCell('closest', hexWidth)}  ${padCell('token', tokenWidth)}  ${padCell('close', 5)}  brand`,
  ];
  rows.forEach((row, index) => {
    const name = `${row.name} [${row.slug}] — ${row.category}${row.fallback ? ' (markdown fallback)' : ''}`;
    lines.push(`${String(index + 1).padStart(2)}  ${padCell(row.closest.deltaE.toFixed(2), 6)}  ${padCell(row.matchScore, 5)}  ${padCell(row.closest.hex, hexWidth)}  ${padCell(row.closest.key, tokenWidth)}  ${padCell(row.closeColors, 5)}  ${name}`);
  });
  lines.push('', 'Distances use CIE76 ΔE in CIE L*a*b*; 0 is an exact match. "close" counts palette colors within ΔE 10.');
  return lines.join('\n');
}

function emit(output, outPath) {
  if (outPath) {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, output.endsWith('\n') ? output : `${output}\n`, 'utf8');
    console.log(`Wrote ${outPath} (${Buffer.byteLength(output, 'utf8')} bytes)`);
  } else {
    process.stdout.write(output.endsWith('\n') ? output : `${output}\n`);
  }
}

function runCompare(options) {
  if (options.positional.length !== 2) {
    throw new UsageError(`Expected two brands to compare, got ${options.positional.length}. Run with --help for usage.`);
  }
  const format = options.format ?? 'md';
  if (!['md', 'json', 'html'].includes(format)) throw new UsageError(`Unknown format "${format}". Expected md, json, or html.`);
  const root = options.root;
  const [aInput, bInput] = options.positional;
  const a = loadBrand(aInput, { root });
  const b = loadBrand(bInput, { root });
  const comparison = compareBrands(a, b);
  let output;
  if (format === 'json') output = `${JSON.stringify(comparison, null, 2)}\n`;
  else if (format === 'html') output = renderHtml(comparison);
  else output = renderMarkdown(comparison);
  emit(output, options.out ? resolve(process.cwd(), options.out) : null);
  return 0;
}

function loadTargetAndBrands(input, root) {
  const target = loadBrand(input, { root });
  const brands = loadAllBrands(root);
  const index = brands.findIndex((brand) => brand.slug === target.slug);
  if (index === -1) brands.push(target);
  else brands[index] = target;
  return { target, brands };
}

function runNearest(options) {
  const format = options.format ?? 'table';
  if (!['table', 'md', 'json'].includes(format)) throw new UsageError(`Unknown format "${format}" for --nearest. Expected table, md, or json.`);
  const limit = parseLimit(options.limit);
  const { target, brands } = loadTargetAndBrands(options.nearest, options.root);
  const payload = nearestBrands(target, brands, { limit });
  let output;
  if (format === 'json') output = `${JSON.stringify(payload, null, 2)}\n`;
  else if (format === 'md') output = renderNearestMarkdown(payload);
  else output = renderNearestTable(payload);
  emit(output, options.out ? resolve(process.cwd(), options.out) : null);
  return 0;
}

function runPalette(options) {
  const format = options.format ?? 'table';
  if (!['table', 'md', 'json'].includes(format)) throw new UsageError(`Unknown format "${format}" for --palette. Expected table, md, or json.`);
  const limit = parseLimit(options.limit);
  const color = normalizeHex(options.palette);
  if (!color) throw new UsageError(`Invalid color "${options.palette}". Expected a hex value such as #3ecf8e.`);
  const brands = loadAllBrands(options.root);
  const payload = paletteMatches(color, brands, { limit });
  let output;
  if (format === 'json') output = `${JSON.stringify(payload, null, 2)}\n`;
  else if (format === 'md') output = renderPaletteMarkdown(payload);
  else output = renderPaletteTable(payload);
  emit(output, options.out ? resolve(process.cwd(), options.out) : null);
  return 0;
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`design-md-compare: ${error.message}`);
    return 2;
  }
  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }

  const modes = [options.nearest !== null, options.palette !== null].filter(Boolean).length;
  if (modes > 1) {
    console.error('design-md-compare: --nearest and --palette cannot be combined');
    return 2;
  }

  try {
    if (options.nearest !== null) {
      if (options.positional.length > 0) throw new UsageError('--nearest takes one brand; do not pass extra positional arguments');
      return runNearest(options);
    }
    if (options.palette !== null) {
      if (options.positional.length > 0) throw new UsageError('--palette takes one hex color; do not pass extra positional arguments');
      return runPalette(options);
    }
    return runCompare(options);
  } catch (error) {
    console.error(`design-md-compare: ${error.message}`);
    if (error instanceof UsageError || (error instanceof CompareError && error.code === 'USAGE')) return 2;
    return 1;
  }
}

process.exitCode = main();
