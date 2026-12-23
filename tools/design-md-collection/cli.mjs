#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  RULES,
  applyBaseline,
  buildBaseline,
  checkRepository,
  parseBaseline,
  summarize,
} from './check.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..', '..');
const DEFAULT_BASELINE = join(__dirname, 'baseline.json');

const HELP = `design-md-collection — keep the README Collection in sync with design-md/

Usage:
  node tools/design-md-collection/cli.mjs [options]

Checks:
  - every design-md/<slug>/DESIGN.md is listed in the README "## Collection" section
  - every README entry points at an existing brand directory and canonical getdesign.md URL
  - duplicate slugs/names, malformed bullets, empty categories, missing DESIGN.md files
  - the "DESIGN.md count" badge matches the number of DESIGN.md files
  - suggests draft README lines (name, URL, description) for unlisted brands

Options:
  --root <dir>            Repository root containing README.md and design-md/ (default: this repo)
  --format <text|markdown|json>   Output format (default: text); --json is shorthand for --format json
  --json                  Print machine-readable JSON
  --baseline <file>       Compare findings against a baseline JSON file
                          (default: tools/design-md-collection/baseline.json when present)
  --no-baseline           Ignore the baseline and report every finding
  --update-baseline       Write current findings to the baseline and exit 0
  --strict-baseline       Also fail when a baseline entry no longer occurs
  --write-badge           Rewrite the README DESIGN.md count badge to the current file count and exit
  --list-rules            List all check rules and exit
  -h, --help              Show this help

Exit codes:
  0  no new findings (or baseline/saved badge updated)
  1  active findings (or stale baseline entries with --strict-baseline)
  2  usage, I/O, or baseline format error

Examples:
  node tools/design-md-collection/cli.mjs
  node tools/design-md-collection/cli.mjs --no-baseline
  node tools/design-md-collection/cli.mjs --format markdown
  node tools/design-md-collection/cli.mjs --json
  node tools/design-md-collection/cli.mjs --update-baseline
  node tools/design-md-collection/cli.mjs --write-badge
`;

class UsageError extends Error {}

function parseArgs(argv) {
  const options = {
    root: REPO_ROOT,
    format: null,
    json: false,
    baseline: null,
    noBaseline: false,
    updateBaseline: false,
    strictBaseline: false,
    writeBadge: false,
    listRules: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const take = (name) => {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) throw new UsageError(`${name} requires a value`);
      i += 1;
      return value;
    };
    if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg === '--root') options.root = resolve(process.cwd(), take(arg));
    else if (arg.startsWith('--root=')) options.root = resolve(process.cwd(), arg.slice('--root='.length));
    else if (arg === '--format') options.format = take(arg);
    else if (arg.startsWith('--format=')) options.format = arg.slice('--format='.length);
    else if (arg === '--json') options.json = true;
    else if (arg === '--baseline') options.baseline = take(arg);
    else if (arg.startsWith('--baseline=')) options.baseline = arg.slice('--baseline='.length);
    else if (arg === '--no-baseline') options.noBaseline = true;
    else if (arg === '--update-baseline') options.updateBaseline = true;
    else if (arg === '--strict-baseline') options.strictBaseline = true;
    else if (arg === '--write-badge') options.writeBadge = true;
    else if (arg === '--list-rules') options.listRules = true;
    else throw new UsageError(`Unknown option: ${arg}`);
  }
  return options;
}

function loadBaseline(path) {
  if (!existsSync(path)) throw new UsageError(`Baseline file not found: ${path}`);
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    throw new UsageError(`Baseline file is not valid JSON (${path}): ${error.message}`);
  }
  try {
    return parseBaseline(parsed);
  } catch (error) {
    throw new UsageError(`Invalid baseline (${path}): ${error.message}`);
  }
}

function writeBadge(options) {
  const readmePath = join(options.root, 'README.md');
  if (!existsSync(readmePath)) {
    console.error(`design-md-collection: README.md not found under ${options.root}`);
    return 1;
  }
  const readme = readFileSync(readmePath, 'utf8');
  const match = /DESIGN\.md%20count-(\d+)/.exec(readme);
  if (!match) {
    console.error('design-md-collection: no "DESIGN.md count" badge found in README.md (expected DESIGN.md%20count-<n>)');
    return 1;
  }
  const report = checkRepository(options.root);
  if (!report.collection && report.designFiles === 0) return 1;
  const target = report.designFiles;
  const current = Number(match[1]);
  if (current === target) {
    console.log(`Badge already matches: ${target} DESIGN.md files.`);
    return 0;
  }
  const updated = readme.replace(/DESIGN\.md%20count-\d+/g, `DESIGN.md%20count-${target}`);
  writeFileSync(readmePath, updated, 'utf8');
  console.log(`Updated DESIGN.md count badge in README.md: ${current} → ${target}`);
  return 0;
}

function findingLocation(finding) {
  return finding.line ? `${finding.file}:${finding.line}` : finding.file;
}

function printText(report, active, baselinedCount, stale) {
  console.log(`Collection check: ${report.collection.entries} README entries in ${report.collection.categories} categories · design-md/ has ${report.directories} directories (${report.designFiles} DESIGN.md) · badge ${report.badge ?? 'missing'}`);
  if (active.length > 0) {
    const byFile = new Map();
    for (const finding of active) {
      if (!byFile.has(finding.file)) byFile.set(finding.file, []);
      byFile.get(finding.file).push(finding);
    }
    for (const [file, findings] of [...byFile.entries()].sort(([a], [b]) => a.localeCompare(b))) {
      console.log(file);
      for (const finding of findings) {
        const loc = finding.line ? `:${finding.line}` : '';
        console.log(`  ${finding.severity.padEnd(7)} ${finding.rule}${loc}  ${finding.message}`);
      }
    }
    console.log('');
  }
  const summary = summarize(active);
  if (active.length === 0) {
    console.log(`✔ No new collection findings${baselinedCount > 0 ? ` (${baselinedCount} baselined)` : ''}.`);
  } else {
    const parts = [`${active.length} active finding${active.length === 1 ? '' : 's'}`, `${summary.errors} error${summary.errors === 1 ? '' : 's'}`, `${summary.warnings} warning${summary.warnings === 1 ? '' : 's'}`];
    if (baselinedCount > 0) parts.push(`${baselinedCount} baselined`);
    console.log(`✖ ${parts.join(' · ')}`);
  }
  if (stale.length > 0) {
    console.log(`Note: ${stale.length} baseline entr${stale.length === 1 ? 'y is' : 'ies are'} no longer produced; run --update-baseline to prune.`);
  }
  const activeSlugs = new Set(active.filter((finding) => finding.rule === 'collection/missing-entry').map((finding) => finding.subject.replace(/^slug:/, '')));
  const suggestions = report.suggestions.filter((suggestion) => activeSlugs.has(suggestion.slug));
  if (suggestions.length > 0) {
    console.log('\nSuggested README entries (draft — edit name, description, and category before committing):');
    for (const suggestion of suggestions) console.log(`  ${suggestion.line}`);
  }
}

function mdCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function renderMarkdown(report, active, baselinedCount, stale) {
  const summary = summarize(active);
  const lines = [
    '# Collection Check Report',
    '',
    `- README Collection: ${report.collection.entries} entries in ${report.collection.categories} categories`,
    `- design-md/: ${report.directories} directories, ${report.designFiles} DESIGN.md files`,
    `- README badge count: ${report.badge ?? 'missing'}`,
    `- Result: **${active.length} active finding${active.length === 1 ? '' : 's'}** (${summary.errors} error${summary.errors === 1 ? '' : 's'}, ${summary.warnings} warning${summary.warnings === 1 ? '' : 's'})${baselinedCount > 0 ? ` · ${baselinedCount} baselined` : ''}`,
    '',
  ];
  if (active.length === 0) {
    lines.push('No new collection findings.', '');
  } else {
    lines.push('| Severity | Rule | Location | Message |', '| --- | --- | --- | --- |');
    for (const finding of active) {
      lines.push(`| ${finding.severity} | \`${finding.rule}\` | \`${mdCell(findingLocation(finding))}\` | ${mdCell(finding.message)} |`);
    }
    lines.push('');
  }
  const activeSlugs = new Set(active.filter((finding) => finding.rule === 'collection/missing-entry').map((finding) => finding.subject.replace(/^slug:/, '')));
  const suggestions = report.suggestions.filter((suggestion) => activeSlugs.has(suggestion.slug));
  if (suggestions.length > 0) {
    lines.push('## Suggested README entries', '', 'Draft entries generated from each brand\'s DESIGN.md front matter. Edit name, description, and category before committing.', '', '```markdown', ...suggestions.map((suggestion) => suggestion.line), '```', '');
  }
  if (stale.length > 0) {
    lines.push(`Stale baseline entries: ${stale.map((id) => `\`${id}\``).join(', ')}`, '');
  }
  lines.push('Generated by `tools/design-md-collection`.', '');
  return lines.join('\n');
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`design-md-collection: ${error.message}`);
    return 2;
  }

  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }
  if (options.listRules) {
    for (const [name, rule] of Object.entries(RULES)) console.log(`${name.padEnd(36)} ${rule.severity.padEnd(8)} ${rule.description}`);
    return 0;
  }

  const format = options.json ? 'json' : (options.format ?? 'text');
  if (!['text', 'markdown', 'json'].includes(format)) {
    console.error(`design-md-collection: unknown format "${format}". Expected text, markdown, or json.`);
    return 2;
  }

  if (options.writeBadge) {
    try {
      return writeBadge(options);
    } catch (error) {
      console.error(`design-md-collection: ${error.message}`);
      return 1;
    }
  }

  let report;
  try {
    report = checkRepository(options.root);
  } catch (error) {
    console.error(`design-md-collection: ${error.message}`);
    return 1;
  }

  const usingDefaultRoot = resolve(options.root) === resolve(REPO_ROOT);
  const defaultBaselineExists = usingDefaultRoot && existsSync(DEFAULT_BASELINE);
  const baselinePath = options.baseline
    ? resolve(process.cwd(), options.baseline)
    : (usingDefaultRoot && (options.updateBaseline || defaultBaselineExists) ? DEFAULT_BASELINE : null);

  if (options.updateBaseline) {
    if (!baselinePath) {
      console.error('design-md-collection: no baseline path available; pass --baseline <file>');
      return 2;
    }
    const baseline = buildBaseline(report.findings);
    writeFileSync(baselinePath, `${JSON.stringify(baseline, null, 2)}\n`, 'utf8');
    if (format === 'json') {
      console.log(JSON.stringify({ updated: baselinePath, findings: baseline.findings.length, summary: summarize(report.findings) }, null, 2));
    } else {
      console.log(`Wrote ${baseline.findings.length} baseline finding${baseline.findings.length === 1 ? '' : 's'} to ${baselinePath}`);
    }
    return 0;
  }

  let baselineIds = null;
  if (!options.noBaseline && baselinePath) {
    try {
      baselineIds = loadBaseline(baselinePath);
    } catch (error) {
      console.error(`design-md-collection: ${error.message}`);
      return 2;
    }
  }

  let active = report.findings;
  let baselinedCount = 0;
  let stale = [];
  if (baselineIds) {
    const result = applyBaseline(report.findings, baselineIds);
    active = result.active;
    baselinedCount = result.baselined.length;
    stale = result.stale;
  }

  const summary = summarize(active);
  const ok = active.length === 0 && !(options.strictBaseline && stale.length > 0);

  if (format === 'json') {
    const payload = {
      ok,
      root: report.root,
      summary: {
        directories: report.directories,
        designFiles: report.designFiles,
        entries: report.collection.entries,
        categories: report.collection.categories,
        badge: report.badge,
        active: summary.total,
        errors: summary.errors,
        warnings: summary.warnings,
      },
      baseline: baselineIds ? { applied: true, path: baselinePath, entries: baselineIds.size, suppressed: baselinedCount, stale } : { applied: false },
      findings: active,
      suggestions: report.suggestions,
    };
    console.log(JSON.stringify(payload, null, 2));
  } else if (format === 'markdown') {
    process.stdout.write(renderMarkdown(report, active, baselinedCount, stale));
  } else {
    printText(report, active, baselinedCount, stale);
    if (options.strictBaseline && stale.length > 0) console.error(`design-md-collection: ${stale.length} stale baseline entries (--strict-baseline)`);
  }
  return ok ? 0 : 1;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`design-md-collection: ${error.message}`);
  process.exitCode = 2;
}
