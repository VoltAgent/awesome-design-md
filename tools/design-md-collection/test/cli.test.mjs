import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkRepository } from '../check.mjs';

const CLI = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'cli.mjs');
const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

const DESIGN = (name, description) => `---
version: alpha
name: ${name}-design-analysis
description: "${description}"
colors:
  primary: "#112233"
typography:
  body:
    fontFamily: Demo Sans
    fontSize: 16px
rounded:
  md: 10px
spacing:
  md: 16px
components:
  button:
    backgroundColor: "{colors.primary}"
---

# ${name}

## Overview

${description}
`;

function run(args, options = {}) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' }, ...options });
}

function makeCleanRepo() {
  const root = mkdtempSync(join(tmpdir(), 'design-md-collection-cli-'));
  const readme = `# Fixture

## Collection

### AI & LLM Platforms

- [**Alpha**](https://getdesign.md/alpha/design-md) - Warm editorial lab on ivory paper
- [**Beta**](https://getdesign.md/beta/design-md) - Dark developer terminal for shell workflows

Badge: ![count](https://img.shields.io/badge/DESIGN.md%20count-2-10b981)

## License

MIT
`;
  writeFileSync(join(root, 'README.md'), readme, 'utf8');
  for (const [slug, desc] of [['alpha', 'Warm editorial lab on ivory paper.'], ['beta', 'Dark developer terminal for shell workflows.']]) {
    mkdirSync(join(root, 'design-md', slug), { recursive: true });
    writeFileSync(join(root, 'design-md', slug, 'DESIGN.md'), DESIGN(slug[0].toUpperCase() + slug.slice(1), desc), 'utf8');
  }
  return root;
}

test('cli help, rules, and unknown options', () => {
  const help = run(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /design-md-collection/);
  assert.match(help.stdout, /--write-badge/);

  const rules = run(['--list-rules']);
  assert.equal(rules.status, 0);
  assert.match(rules.stdout, /collection\/missing-entry\s+error/);
  assert.match(rules.stdout, /readme\/badge-count-mismatch\s+warning/);

  assert.equal(run(['--bogus']).status, 2);
  assert.equal(run(['--format', 'xml']).status, 2);
  assert.equal(run(['--root']).status, 2);
});

test('clean fixture passes in text, json, and markdown formats', () => {
  const root = makeCleanRepo();
  try {
    const text = run(['--root', root]);
    assert.equal(text.status, 0, text.stderr);
    assert.match(text.stdout, /Collection check: 2 README entries in 1 categories · design-md\/ has 2 directories \(2 DESIGN\.md\) · badge 2/);
    assert.match(text.stdout, /No new collection findings/);

    const json = run(['--root', root, '--json']);
    assert.equal(json.status, 0, json.stderr);
    const payload = JSON.parse(json.stdout);
    assert.equal(payload.ok, true);
    assert.deepEqual(payload.findings, []);
    assert.deepEqual(payload.summary, { directories: 2, designFiles: 2, entries: 2, categories: 1, badge: 2, active: 0, errors: 0, warnings: 0 });
    assert.equal(payload.baseline.applied, false);

    const markdown = run(['--root', root, '--format', 'markdown']);
    assert.equal(markdown.status, 0, markdown.stderr);
    assert.match(markdown.stdout, /^# Collection Check Report/);
    assert.match(markdown.stdout, /No new collection findings\./);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('failing fixture reports findings and suggestions in every format', () => {
  const root = makeCleanRepo();
  try {
    mkdirSync(join(root, 'design-md', 'gamma'), { recursive: true });
    writeFileSync(join(root, 'design-md', 'gamma', 'DESIGN.md'), DESIGN('Gamma', 'Warm editorial companion for research teams.'), 'utf8');

    const text = run(['--root', root]);
    assert.equal(text.status, 1);
    assert.match(text.stdout, /design-md\/gamma/);
    assert.match(text.stdout, /collection\/missing-entry.*"gamma" is not listed/);
    assert.match(text.stdout, /✖ 2 active findings · 1 error · 1 warning/);
    assert.match(text.stdout, /Suggested README entries/);
    assert.match(text.stdout, /- \[\*\*Gamma\*\*\]\(https:\/\/getdesign\.md\/gamma\/design-md\) - Warm editorial companion for research teams/);

    const json = run(['--root', root, '--no-baseline', '--json']);
    assert.equal(json.status, 1);
    const payload = JSON.parse(json.stdout);
    assert.equal(payload.ok, false);
    assert.equal(payload.summary.active, 2);
    assert.equal(payload.summary.errors, 1);
    assert.equal(payload.summary.warnings, 1);
    assert.deepEqual(payload.findings.map((finding) => finding.rule).sort(), ['collection/missing-entry', 'readme/badge-count-mismatch']);
    assert.equal(payload.suggestions.length, 1);
    assert.equal(payload.suggestions[0].slug, 'gamma');

    const markdown = run(['--root', root, '--format', 'markdown']);
    assert.equal(markdown.status, 1);
    assert.match(markdown.stdout, /\| error \| `collection\/missing-entry` \| `design-md\/gamma` \|/);
    assert.match(markdown.stdout, /## Suggested README entries/);
    assert.match(markdown.stdout, /```markdown\n- \[\*\*Gamma\*\*\]/);

    const errorsOnly = run(['--root', root, '--json']);
    assert.equal(errorsOnly.status, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('baseline write, suppression, staleness, and errors behave correctly', () => {
  const root = makeCleanRepo();
  try {
    mkdirSync(join(root, 'design-md', 'gamma'), { recursive: true });
    writeFileSync(join(root, 'design-md', 'gamma', 'DESIGN.md'), DESIGN('Gamma', 'Warm editorial companion for research teams.'), 'utf8');
    const baselineDir = mkdtempSync(join(tmpdir(), 'design-md-collection-baseline-'));
    try {
      const baselinePath = join(baselineDir, 'baseline.json');
      const update = run(['--root', root, '--baseline', baselinePath, '--update-baseline']);
      assert.equal(update.status, 0, update.stderr);
      assert.match(update.stdout, /Wrote 2 baseline findings/);
      const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'));
      assert.deepEqual(baseline.findings.map((entry) => entry.id).sort(), ['collection/missing-entry:slug:gamma', 'readme/badge-count-mismatch:badge']);

      const covered = run(['--root', root, '--baseline', baselinePath, '--json']);
      assert.equal(covered.status, 0, covered.stderr);
      const coveredPayload = JSON.parse(covered.stdout);
      assert.equal(coveredPayload.ok, true);
      assert.deepEqual(coveredPayload.findings, []);
      assert.equal(coveredPayload.baseline.suppressed, 2);

      // Fix the badge: existing baseline entries become stale (warning unless --strict-baseline).
      const readmePath = join(root, 'README.md');
      writeFileSync(readmePath, readFileSync(readmePath, 'utf8').replace('DESIGN.md%20count-2', 'DESIGN.md%20count-3'), 'utf8');
      const staleLenient = run(['--root', root, '--baseline', baselinePath, '--json']);
      assert.equal(staleLenient.status, 0, staleLenient.stderr);
      assert.deepEqual(JSON.parse(staleLenient.stdout).baseline.stale, ['readme/badge-count-mismatch:badge']);

      const staleStrict = run(['--root', root, '--baseline', baselinePath, '--strict-baseline', '--json']);
      assert.equal(staleStrict.status, 1);
      const strictPayload = JSON.parse(staleStrict.stdout);
      assert.equal(strictPayload.ok, false);
      assert.deepEqual(strictPayload.baseline.stale, ['readme/badge-count-mismatch:badge']);

      // A new unlisted brand still fails.
      mkdirSync(join(root, 'design-md', 'delta'), { recursive: true });
      writeFileSync(join(root, 'design-md', 'delta', 'DESIGN.md'), DESIGN('Delta', 'Fintech terminal.'), 'utf8');
      const fresh = run(['--root', root, '--baseline', baselinePath, '--json']);
      assert.equal(fresh.status, 1);
      assert.deepEqual(JSON.parse(fresh.stdout).findings.map((finding) => finding.subject), ['slug:delta']);

      const missingBaseline = run(['--root', root, '--baseline', join(baselineDir, 'missing.json')]);
      assert.equal(missingBaseline.status, 2);
      assert.match(missingBaseline.stderr, /Baseline file not found/);

      const invalidPath = join(baselineDir, 'invalid.json');
      writeFileSync(invalidPath, '{"nope": true}');
      const invalidBaseline = run(['--root', root, '--baseline', invalidPath]);
      assert.equal(invalidBaseline.status, 2);
      assert.match(invalidBaseline.stderr, /Invalid baseline/);
    } finally {
      rmSync(baselineDir, { recursive: true, force: true });
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('--write-badge updates README and is idempotent', () => {
  const root = makeCleanRepo();
  try {
    const readmePath = join(root, 'README.md');
    writeFileSync(readmePath, readFileSync(readmePath, 'utf8').replace('DESIGN.md%20count-2', 'DESIGN.md%20count-7'), 'utf8');
    const update = run(['--root', root, '--write-badge']);
    assert.equal(update.status, 0, update.stderr);
    assert.match(update.stdout, /Updated DESIGN\.md count badge in README\.md: 7 → 2/);
    assert.match(readFileSync(readmePath, 'utf8'), /DESIGN\.md%20count-2-10b981/);
    const again = run(['--root', root, '--write-badge']);
    assert.equal(again.status, 0, again.stderr);
    assert.match(again.stdout, /Badge already matches: 2 DESIGN\.md files/);

    writeFileSync(readmePath, '# No badge here\n', 'utf8');
    const noBadge = run(['--root', root, '--write-badge']);
    assert.equal(noBadge.status, 1);
    assert.match(noBadge.stderr, /no "DESIGN\.md count" badge found/);

    rmSync(readmePath);
    const noReadme = run(['--root', root, '--write-badge']);
    assert.equal(noReadme.status, 1);
    assert.match(noReadme.stderr, /README\.md not found/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli passes against the checked-in repository baseline', () => {
  const baselinePath = join(REPO_ROOT, 'tools/design-md-collection/baseline.json');
  const result = run(['--baseline', baselinePath], { cwd: REPO_ROOT });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Collection check: \d+ README entries in \d+ categories · design-md\/ has \d+ directories \(\d+ DESIGN\.md\) · badge \d+/);
  assert.match(result.stdout, /No new collection findings/);
  assert.ok(existsSync(baselinePath));

  const json = run(['--json', '--baseline', baselinePath], { cwd: REPO_ROOT });
  assert.equal(json.status, 0, json.stderr);
  const payload = JSON.parse(json.stdout);
  assert.equal(payload.ok, true);
  assert.deepEqual(payload.findings, []);
  assert.ok(payload.summary.directories >= 134);
  assert.equal(payload.summary.badge, payload.summary.designFiles);

  const report = checkRepository(REPO_ROOT);
  for (const finding of report.findings) {
    assert.ok(payload.baseline.entries >= 1);
  }
});
