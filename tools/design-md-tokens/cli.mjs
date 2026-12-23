#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DesignTokenError,
  FORMATS,
  convertDesign,
  listDesignDirs,
  resolveDesignInput,
  tokenizeDesign,
} from './convert.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..', '..');

const HELP = `design-md-tokens — turn DESIGN.md front matter into usable design tokens

Usage:
  node tools/design-md-tokens/cli.mjs <brand|path> [options]
  node tools/design-md-tokens/cli.mjs --all <out-dir> [options]

Arguments:
  <brand|path>                A brand slug from design-md/ (for example anthropic) or a
                              path to a DESIGN.md file or brand directory.

Options:
  -f, --format <format>       css | tailwind | json | w3c (default: css)
  -o, --out <file>            Write single-brand output to a file instead of stdout
      --prefix <prefix>       Prefix CSS custom properties, e.g. --prefix brand- (css only)
      --selector <selector>   Selector for css output (default: :root)
      --all <out-dir>         Convert every brand with parseable front matter into <out-dir>
      --strict                With --all, exit 1 if any brand is skipped
  -r, --root <dir>            Repository root containing design-md/ (default: this repo)
  -h, --help                  Show this help

Formats:
  css       CSS custom properties (:root by default), component refs resolved to var()
  tailwind  Tailwind CSS v4 @theme block (colors, fonts, text sizes, radius, spacing)
  json      Structured JSON with raw token values and {group.key} references preserved
  w3c       W3C Design Tokens Community Group style JSON ($type/$value/aliases)

Examples:
  node tools/design-md-tokens/cli.mjs anthropic
  node tools/design-md-tokens/cli.mjs anthropic --format tailwind --out theme.css
  node tools/design-md-tokens/cli.mjs design-md/stripe/DESIGN.md --format json
  node tools/design-md-tokens/cli.mjs --all ./generated-tokens --format css
`;

function parseArgs(argv) {
  const options = {
    input: null,
    format: 'css',
    out: null,
    prefix: '',
    selector: ':root',
    all: null,
    strict: false,
    root: REPO_ROOT,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const takeValue = (name) => {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) throw new Error(`${name} requires a value`);
      i += 1;
      return value;
    };
    if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg === '-f' || arg === '--format') options.format = takeValue(arg);
    else if (arg.startsWith('--format=')) options.format = arg.slice('--format='.length);
    else if (arg === '-o' || arg === '--out') options.out = takeValue(arg);
    else if (arg.startsWith('--out=')) options.out = arg.slice('--out='.length);
    else if (arg === '--prefix') options.prefix = takeValue(arg);
    else if (arg.startsWith('--prefix=')) options.prefix = arg.slice('--prefix='.length);
    else if (arg === '--selector') options.selector = takeValue(arg);
    else if (arg.startsWith('--selector=')) options.selector = arg.slice('--selector='.length);
    else if (arg === '--all') options.all = takeValue(arg);
    else if (arg.startsWith('--all=')) options.all = arg.slice('--all='.length);
    else if (arg === '--strict') options.strict = true;
    else if (arg === '-r' || arg === '--root') options.root = resolve(process.cwd(), takeValue(arg));
    else if (arg.startsWith('--root=')) options.root = resolve(process.cwd(), arg.slice('--root='.length));
    else if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    else if (options.input === null) options.input = arg;
    else throw new Error(`Unexpected argument: ${arg}`);
  }
  return options;
}

function toPosix(path) {
  return path.split(sep).join('/');
}

function displayPath(file, root) {
  const rel = relative(root, file);
  return rel && !rel.startsWith('..') ? toPosix(rel) : toPosix(file);
}

function printWarnings(warnings) {
  for (const warning of [...new Set(warnings)]) {
    console.error(`warning: ${warning}`);
  }
}

function runAll(options) {
  const outDir = resolve(process.cwd(), options.all);
  mkdirSync(outDir, { recursive: true });
  const extension = options.format === 'css' || options.format === 'tailwind' ? '.css' : '.json';
  const brands = listDesignDirs(options.root);
  const skipped = [];
  const warnings = [];
  let converted = 0;

  for (const brand of brands) {
    const file = join(options.root, 'design-md', brand, 'DESIGN.md');
    const source = `design-md/${brand}/DESIGN.md`;
    let tokens;
    try {
      tokens = tokenizeDesign(readFileSync(file, 'utf8'), { brand, source });
    } catch (error) {
      if (error instanceof DesignTokenError) {
        skipped.push({ brand, message: error.message });
        continue;
      }
      throw error;
    }
    const result = convertDesign(tokens, options.format, { prefix: options.prefix, selector: options.selector });
    warnings.push(...result.warnings);
    writeFileSync(join(outDir, `${brand}${extension}`), result.output, 'utf8');
    converted += 1;
  }

  for (const skip of skipped) console.error(`Skipped ${skip.brand}: ${skip.message}`);
  printWarnings(warnings);
  console.log(`Converted ${converted} brand${converted === 1 ? '' : 's'} to ${outDir} (${skipped.length} skipped)`);
  if (converted === 0) return 1;
  if (options.strict && skipped.length > 0) return 1;
  return 0;
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`design-md-tokens: ${error.message}`);
    return 2;
  }

  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }
  if (!FORMATS.includes(options.format)) {
    console.error(`design-md-tokens: unknown format "${options.format}". Expected one of: ${FORMATS.join(', ')}`);
    return 2;
  }
  if (options.all) {
    if (options.input) {
      console.error('design-md-tokens: pass either a brand/path or --all <out-dir>, not both');
      return 2;
    }
    if (options.out) {
      console.error('design-md-tokens: --out cannot be combined with --all; use --all <out-dir>');
      return 2;
    }
    try {
      return runAll(options);
    } catch (error) {
      console.error(`design-md-tokens: ${error.message}`);
      return error instanceof DesignTokenError ? 1 : 2;
    }
  }
  if (!options.input) {
    console.error('design-md-tokens: missing brand or path. Run with --help for usage.');
    return 2;
  }

  try {
    const { file, brand } = resolveDesignInput(options.input, options.root);
    const sourceDisplay = displayPath(file, options.root);
    const tokens = tokenizeDesign(readFileSync(file, 'utf8'), { brand, source: sourceDisplay });

    const result = convertDesign(tokens, options.format, { prefix: options.prefix, selector: options.selector });
    printWarnings(result.warnings);
    if (options.out) {
      const outPath = resolve(process.cwd(), options.out);
      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, result.output, 'utf8');
      console.log(`Wrote ${outPath} (${Buffer.byteLength(result.output, 'utf8')} bytes)`);
    } else {
      process.stdout.write(result.output);
    }
    return 0;
  } catch (error) {
    console.error(`design-md-tokens: ${error.message}`);
    return error instanceof DesignTokenError ? 1 : 2;
  }
}

process.exitCode = main();
