import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_FM, makeSource } from './fixtures.mjs';

const CLI = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'cli.mjs');
const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

function run(args, options = {}) {
  return spawnSync(process.execPath, [CLI, ...args], {
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
    ...options,
  });
}

function setupFixture() {
  const root = mkdtempSync(join(tmpdir(), 'design-md-lint-'));
  mkdirSync(join(root, 'design-md', 'good'), { recursive: true });
  writeFileSync(join(root, 'design-md', 'good', 'DESIGN.md'), makeSource());
  const badFm = DEFAULT_FM.replace('description: "A compact demo system used by tests."', 'description: Broken: unquoted colon');
  mkdirSync(join(root, 'design-md', 'bad'), { recursive: true });
  writeFileSync(join(root, 'design-md', 'bad', 'DESIGN.md'), makeSource({ fm: badFm }));
  return root;
}

test('cli prints help and rule catalog', () => {
  const help = run(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Usage:/);
  assert.match(help.stdout, /--baseline/);

  const rules = run(['--list-rules']);
  assert.equal(rules.status, 0);
  assert.match(rules.stdout, /front-matter-parse-error\s+error/);
  assert.match(rules.stdout, /section-missing\s+warning/);
});

test('cli reports findings as JSON and exits 1 on a new error', () => {
  const root = setupFixture();
  try {
    const bad = join(root, 'design-md', 'bad', 'DESIGN.md');
    const result = run([bad, '--no-baseline', '--json']);
    assert.equal(result.status, 1);
    const report = JSON.parse(result.stdout);
    assert.equal(report.ok, false);
    assert.equal(report.baseline.applied, false);
    assert.ok(report.active.some((finding) => finding.rule === 'front-matter-parse-error' && finding.line === 4));
    assert.ok(report.summary.errors >= 1);

    const good = join(root, 'design-md', 'good', 'DESIGN.md');
    const clean = run([good, '--no-baseline', '--json']);
    assert.equal(clean.status, 0);
    assert.deepEqual(JSON.parse(clean.stdout).active, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli writes a baseline and then suppresses only covered findings', () => {
  const root = setupFixture();
  try {
    const designDir = join(root, 'design-md');
    const baselinePath = join(root, 'baseline.json');
    const update = run([designDir, '--baseline', baselinePath, '--update-baseline']);
    assert.equal(update.status, 0, update.stderr);
    assert.match(update.stdout, /Wrote \d+ baseline finding/);

    const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'));
    assert.ok(baseline.findings.some((entry) => entry.rule === 'front-matter-parse-error'));

    const covered = run([designDir, '--baseline', baselinePath, '--json']);
    assert.equal(covered.status, 0, covered.stderr);
    const report = JSON.parse(covered.stdout);
    assert.equal(report.ok, true);
    assert.deepEqual(report.active, []);
    assert.ok(report.baseline.suppressed >= 1);

    mkdirSync(join(root, 'design-md', 'new-bad'), { recursive: true });
    writeFileSync(join(root, 'design-md', 'new-bad', 'DESIGN.md'), '# No front matter\n\n## Overview\n\nToo short.\n');
    const fresh = run([designDir, '--baseline', baselinePath, '--json']);
    assert.equal(fresh.status, 1);
    const freshReport = JSON.parse(fresh.stdout);
    assert.ok(freshReport.active.some((finding) => finding.file.endsWith('design-md/new-bad/DESIGN.md') && finding.rule === 'front-matter-missing'));
    assert.ok(freshReport.baseline.suppressed >= 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli --strict-baseline fails on stale entries and --errors-only ignores warnings', () => {
  const root = setupFixture();
  try {
    const good = join(root, 'design-md', 'good', 'DESIGN.md');
    const stalePath = join(root, 'stale.json');
    writeFileSync(stalePath, JSON.stringify({ findings: [{ id: 'ghost|rule|subject' }] }));
    const stale = run([good, '--baseline', stalePath, '--strict-baseline', '--json']);
    assert.equal(stale.status, 1);
    const staleReport = JSON.parse(stale.stdout);
    assert.equal(staleReport.ok, false);
    assert.deepEqual(staleReport.baseline.stale, ['ghost|rule|subject']);

    const lenient = run([good, '--baseline', stalePath, '--json']);
    assert.equal(lenient.status, 0);

    const warningFm = DEFAULT_FM.replace('license: "getdesign.md License - https://getdesign.md/license"\n', '');
    const warningFile = join(root, 'warning.md');
    writeFileSync(warningFile, makeSource({ fm: warningFm }));
    const errorsOnly = run([warningFile, '--no-baseline', '--errors-only', '--json']);
    assert.equal(errorsOnly.status, 0, errorsOnly.stderr);
    const warningReport = JSON.parse(errorsOnly.stdout);
    assert.ok(warningReport.active.some((finding) => finding.rule === 'front-matter-license-missing'));
    assert.equal(warningReport.ok, true);

    const defaultMode = run([warningFile, '--no-baseline', '--json']);
    assert.equal(defaultMode.status, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli handles missing/invalid baselines and unknown options with exit code 2', () => {
  const root = setupFixture();
  try {
    const good = join(root, 'design-md', 'good', 'DESIGN.md');
    const missing = run([good, '--baseline', join(root, 'does-not-exist.json')]);
    assert.equal(missing.status, 2);
    assert.match(missing.stderr, /Baseline file not found/);

    const invalidPath = join(root, 'invalid.json');
    writeFileSync(invalidPath, '{"nope": true}');
    const invalid = run([good, '--baseline', invalidPath]);
    assert.equal(invalid.status, 2);
    assert.match(invalid.stderr, /Invalid baseline/);

    const unknown = run(['--bogus']);
    assert.equal(unknown.status, 2);
    assert.match(unknown.stderr, /Unknown option/);

    const gone = run([join(root, 'missing-dir')]);
    assert.equal(gone.status, 2);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli passes against the checked-in repository baseline', () => {
  const result = run([], { cwd: REPO_ROOT });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /No new lint findings in \d+ DESIGN\.md files/);
  assert.match(result.stdout, /baselined/);
});
