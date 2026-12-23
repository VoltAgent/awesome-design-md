#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  RULES,
  applyBaseline,
  buildBaseline,
  discoverDesignFiles,
  lintDesignSource,
  parseBaseline,
  sortFindings,
  summarize,
} from './lint.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..', '..');
const DEFAULT_BASELINE = join(__dirname, 'baseline.json');

const HELP = `design-md-lint — validate DESIGN.md front matter and structure

Usage:
  node tools/design-md-lint/cli.mjs [paths...] [options]

Arguments:
  paths                       DESIGN.md files, brand directories, design-md/, or a repo root.
                              Defaults to the repository's design-md/ directory.

Options:
  --baseline <file>           Compare findings against a baseline JSON file
                              (default: tools/design-md-lint/baseline.json when present)
  --no-baseline               Ignore the baseline and report every finding
  --update-baseline           Write current findings to the baseline and exit 0
  --strict-baseline           Also fail when a baseline entry no longer occurs
  --errors-only               Exit 1 only for active error-severity findings
  --json                      Print machine-readable JSON
  --list-rules                List all lint rules and exit
  --no-color                  Disable ANSI colors
  -h, --help                  Show this help

Exit codes:
  0  no new findings (or baseline updated)
  1  new findings (or stale baseline entries with --strict-baseline)
  2  usage, I/O, or baseline format error

Examples:
  node tools/design-md-lint/cli.mjs
  node tools/design-md-lint/cli.mjs design-md/anthropic/DESIGN.md
  node tools/design-md-lint/cli.mjs --no-baseline --json
  node tools/design-md-lint/cli.mjs --update-baseline
`;

function toPosix(path) {
  return path.split(sep).join('/');
}

function parseArgs(argv) {
  const options = {
    paths: [],
    baseline: undefined,
    noBaseline: false,
    updateBaseline: false,
    strictBaseline: false,
    errorsOnly: false,
    json: false,
    listRules: false,
    color: !process.env.NO_COLOR,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--baseline') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) throw new Error('--baseline requires a file path');
      options.baseline = value;
      i += 1;
    } else if (arg.startsWith('--baseline=')) {
      options.baseline = arg.slice('--baseline='.length);
    } else if (arg === '--no-baseline') options.noBaseline = true;
    else if (arg === '--update-baseline') options.updateBaseline = true;
    else if (arg === '--strict-baseline') options.strictBaseline = true;
    else if (arg === '--errors-only') options.errorsOnly = true;
    else if (arg === '--json') options.json = true;
    else if (arg === '--list-rules') options.listRules = true;
    else if (arg === '--no-color') options.color = false;
    else if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    else options.paths.push(arg);
  }
  return options;
}

function toRelativeFile(absFile) {
  const insideRepo = !relative(REPO_ROOT, absFile).startsWith('..');
  const base = insideRepo ? REPO_ROOT : process.cwd();
  const rel = toPosix(relative(base, absFile));
  return rel.startsWith('..') ? toPosix(absFile) : rel;
}

function collectTargets(paths) {
  if (paths.length === 0) {
    const designDir = join(REPO_ROOT, 'design-md');
    if (!existsSync(designDir)) throw new Error(`Default target not found: ${designDir}`);
    return discoverDesignFiles(REPO_ROOT);
  }
  const files = new Set();
  for (const input of paths) {
    const abs = resolve(process.cwd(), input);
    if (!existsSync(abs)) throw new Error(`Path does not exist: ${input}`);
    const stats = statSync(abs);
    if (stats.isFile()) {
      files.add(abs);
    } else if (stats.isDirectory()) {
      const direct = join(abs, 'DESIGN.md');
      if (existsSync(direct) && statSync(direct).isFile()) {
        files.add(direct);
        continue;
      }
      const nested = discoverDesignFiles(abs);
      if (nested.length > 0) {
        nested.forEach((file) => files.add(file));
        continue;
      }
      // A design-md/ directory itself: design-md/<brand>/DESIGN.md
      if (existsSync(join(abs, 'design-md'))) {
        discoverDesignFiles(abs).forEach((file) => files.add(file));
        continue;
      }
      let found = false;
      for (const entry of readdirSync(abs, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const candidate = join(abs, entry.name, 'DESIGN.md');
        if (existsSync(candidate) && statSync(candidate).isFile()) {
          files.add(candidate);
          found = true;
        }
      }
      if (!found) throw new Error(`No DESIGN.md files found under: ${input}`);
    }
  }
  return [...files].sort();
}

function loadBaseline(path) {
  if (!existsSync(path)) throw new Error(`Baseline file not found: ${path}`);
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    throw new Error(`Baseline file is not valid JSON (${path}): ${error.message}`);
  }
  try {
    return parseBaseline(parsed);
  } catch (error) {
    throw new Error(`Invalid baseline (${path}): ${error.message}`);
  }
}

function colorize(enabled, code, text) {
  return enabled ? `\u001b[${code}m${text}\u001b[0m` : text;
}

function paintFinding(enabled, finding, text) {
  return colorize(enabled, finding.severity === 'error' ? '31' : '33', text);
}

function printHuman({ active, baselined, stale, fileCount, color, errorsOnly }) {
  if (active.length > 0) {
    const byFile = new Map();
    for (const finding of active) {
      if (!byFile.has(finding.file)) byFile.set(finding.file, []);
      byFile.get(finding.file).push(finding);
    }
    for (const [file, findings] of [...byFile.entries()].sort(([a], [b]) => a.localeCompare(b))) {
      console.log(colorize(color, '1', file));
      for (const finding of findings) {
        const location = finding.line ? `:${finding.line}` : '';
        const head = `${finding.severity.padEnd(7)} ${finding.rule}${location}`;
        console.log(`  ${paintFinding(color, finding, head)}  ${finding.message}`);
      }
    }
    console.log('');
  }

  const summary = summarize(active);
  const fileTotal = fileCount;
  if (active.length === 0) {
    console.log(colorize(color, '32', `✔ No new lint findings in ${fileTotal} DESIGN.md file${fileTotal === 1 ? '' : 's'}.`) + (baselined > 0 ? ` (${baselined} baselined)` : ''));
  } else {
    const parts = [`${active.length} new finding${active.length === 1 ? '' : 's'}`, `${summary.errors} error${summary.errors === 1 ? '' : 's'}`, `${summary.warnings} warning${summary.warnings === 1 ? '' : 's'}`];
    if (baselined > 0) parts.push(`${baselined} baselined`);
    console.log(paintFinding(color, { severity: summary.errors > 0 || !errorsOnly ? 'error' : 'warning' }, `✖ ${parts.join(' · ')}`));
  }
  if (stale.length > 0) {
    console.log(colorize(color, '33', `Note: ${stale.length} baseline entr${stale.length === 1 ? 'y is' : 'ies are'} no longer produced; run --update-baseline to prune.`));
  }
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`design-md-lint: ${error.message}`);
    return 2;
  }

  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }

  if (options.listRules) {
    for (const [name, rule] of Object.entries(RULES)) {
      console.log(`${name.padEnd(30)} ${rule.severity.padEnd(8)} ${rule.description}`);
    }
    return 0;
  }

  let files;
  try {
    files = collectTargets(options.paths);
  } catch (error) {
    console.error(`design-md-lint: ${error.message}`);
    return 2;
  }

  const findings = sortFindings(files.flatMap((file) => {
    let source;
    try {
      source = readFileSync(file, 'utf8');
    } catch (error) {
      throw new Error(`Could not read ${file}: ${error.message}`);
    }
    return lintDesignSource(source, { file: toRelativeFile(file) });
  }));

  const defaultBaselineExists = existsSync(DEFAULT_BASELINE);
  const baselinePath = options.baseline
    ? resolve(process.cwd(), options.baseline)
    : (options.updateBaseline || defaultBaselineExists ? DEFAULT_BASELINE : null);

  if (options.updateBaseline) {
    if (!baselinePath) {
      console.error('design-md-lint: no baseline path available; pass --baseline <file>');
      return 2;
    }
    const baseline = buildBaseline(findings);
    writeFileSync(baselinePath, `${JSON.stringify(baseline, null, 2)}\n`, 'utf8');
    if (options.json) {
      console.log(JSON.stringify({ updated: baselinePath, findings: baseline.findings.length, summary: summarize(findings) }, null, 2));
    } else {
      console.log(`Wrote ${baseline.findings.length} baseline finding${baseline.findings.length === 1 ? '' : 's'} to ${toPosix(relative(process.cwd(), baselinePath)) || baselinePath}`);
    }
    return 0;
  }

  let baselineIds = null;
  if (!options.noBaseline && baselinePath) {
    try {
      baselineIds = loadBaseline(baselinePath);
    } catch (error) {
      console.error(`design-md-lint: ${error.message}`);
      return 2;
    }
  }

  let active = findings;
  let baselined = 0;
  let stale = [];
  if (baselineIds) {
    const result = applyBaseline(findings, baselineIds);
    active = result.active;
    baselined = result.baselined.length;
    stale = result.stale;
  }

  const summary = summarize(active);
  const failing = options.errorsOnly ? summary.errors > 0 : active.length > 0;
  const staleFailure = options.strictBaseline && stale.length > 0;
  const ok = !failing && !staleFailure;

  if (options.json) {
    console.log(JSON.stringify({
      ok,
      fileCount: files.length,
      baseline: baselineIds ? { applied: true, path: baselinePath, entries: baselineIds.size, suppressed: baselined, stale } : { applied: false },
      summary,
      active,
    }, null, 2));
  } else {
    printHuman({ active, baselined, stale, fileCount: files.length, color: options.color && process.stdout.isTTY, errorsOnly: options.errorsOnly });
    if (staleFailure) console.error(`design-md-lint: ${stale.length} stale baseline entries (--strict-baseline)`);
  }
  return ok ? 0 : 1;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`design-md-lint: ${error.message}`);
  process.exitCode = 2;
}
