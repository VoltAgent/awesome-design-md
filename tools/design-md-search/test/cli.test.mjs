import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setupFixture } from './fixtures.mjs';

const CLI = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'cli.mjs');

function run(args, options = {}) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', ...options });
}

test('cli help and unknown commands', () => {
  const help = run(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /design-md-search/);
  assert.match(help.stdout, /search \[query\.\.\.\]/);

  assert.equal(run([]).status, 2);
  const unknown = run(['bogus']);
  assert.equal(unknown.status, 2);
  assert.match(unknown.stderr, /unknown command/);
  const unknownFlag = run(['search', 'warm', '--bogus']);
  assert.equal(unknownFlag.status, 2);
  assert.match(unknownFlag.stderr, /Unknown option/);
});

test('index writes a JSON index that search and list can reuse', () => {
  const root = setupFixture();
  const outDir = mkdtempSync(join(tmpdir(), 'design-md-search-out-'));
  try {
    const indexPath = join(outDir, 'nested', 'index.json');
    const built = run(['index', '--root', root, '--out', indexPath]);
    assert.equal(built.status, 0, built.stderr);
    assert.match(built.stdout, /Wrote index with 4 brands \(3 with front matter\)/);
    assert.ok(existsSync(indexPath));
    const parsed = JSON.parse(readFileSync(indexPath, 'utf8'));
    assert.equal(parsed.brandCount, 4);
    assert.equal(parsed.brands.length, 4);

    const search = run(['search', '--root', root, '--index', indexPath, 'warm', 'editorial', '--json']);
    assert.equal(search.status, 0, search.stderr);
    const payload = JSON.parse(search.stdout);
    assert.equal(payload.results[0].slug, 'alpha');
    assert.equal(payload.query, 'warm editorial');

    const listed = run(['list', '--root', root, '--index', indexPath, '--tone', 'dark', '--json']);
    assert.equal(listed.status, 0, listed.stderr);
    assert.deepEqual(JSON.parse(listed.stdout).brands.map((brand) => brand.slug), ['beta', 'delta']);

    const compact = run(['index', '--root', root, '--compact']);
    assert.equal(compact.status, 0, compact.stderr);
    assert.equal(compact.stdout.trim().split('\n').length, 1);
    assert.equal(JSON.parse(compact.stdout).brandCount, 4);
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(outDir, { recursive: true, force: true });
  }
});

test('human-readable search and list output includes links, metadata, and filters', () => {
  const root = setupFixture();
  try {
    const human = run(['search', '--root', root, 'warm', 'editorial']);
    assert.equal(human.status, 0, human.stderr);
    assert.match(human.stdout, /1\. Alpha Labs {2}· {2}AI & LLM Platforms {2}· {2}light {2}· {2}score/);
    assert.match(human.stdout, /https:\/\/getdesign\.md\/alpha\/design-md {2}· {2}design-md\/alpha\/DESIGN\.md/);

    const filterOnly = run(['search', '--root', root, '--color', '#3ecf8e']);
    assert.equal(filterOnly.status, 0, filterOnly.stderr);
    assert.match(filterOnly.stdout, /Beta Tools/);
    assert.match(filterOnly.stdout, /Gamma/);
    assert.doesNotMatch(filterOnly.stdout, /score/);

    const none = run(['search', '--root', root, 'definitelynotpresent']);
    assert.equal(none.status, 0, none.stderr);
    assert.match(none.stdout, /No design systems matched/);

    const list = run(['list', '--root', root, '--category', 'fintech']);
    assert.equal(list.status, 0, list.stderr);
    assert.match(list.stdout, /slug\s+tone\s+category\s+name/);
    assert.match(list.stdout, /delta\s+dark\s+Fintech & Crypto\s+Delta Finance/);
    assert.match(list.stdout, /1 design system/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('usage errors exit 2 with a clear message', () => {
  const root = setupFixture();
  try {
    const noQuery = run(['search', '--root', root]);
    assert.equal(noQuery.status, 2);
    assert.match(noQuery.stderr, /Provide a search query or at least one filter/);

    const badColor = run(['search', '--root', root, '--color', 'nope']);
    assert.equal(badColor.status, 2);
    assert.match(badColor.stderr, /Invalid color/);

    const badTone = run(['search', '--root', root, '--tone', 'neon']);
    assert.equal(badTone.status, 2);
    assert.match(badTone.stderr, /Invalid tone/);

    const badLimit = run(['list', '--root', root, '--limit', '0']);
    assert.equal(badLimit.status, 2);
    assert.match(badLimit.stderr, /--limit must be a positive integer/);

    const missingValue = run(['search', '--root', root, '--category']);
    assert.equal(missingValue.status, 2);
    assert.match(missingValue.stderr, /--category requires a value/);

    const badIndex = run(['list', '--index', join(root, 'missing.json')]);
    assert.equal(badIndex.status, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli works against the checked-in repository', () => {
  const index = run(['index']);
  assert.equal(index.status, 0, index.stderr);
  const built = JSON.parse(index.stdout);
  assert.ok(built.brandCount >= 134);

  const search = run(['search', 'terracotta', '--json']);
  assert.equal(search.status, 0, search.stderr);
  assert.ok(JSON.parse(search.stdout).results.some((entry) => entry.slug === 'claude'));

  const color = run(['search', '--color', '#3ecf8e', '--json']);
  assert.equal(color.status, 0, color.stderr);
  assert.ok(JSON.parse(color.stdout).results.some((entry) => entry.slug === 'supabase'));

  const listed = run(['list', '--category', 'Automotive', '--json']);
  assert.equal(listed.status, 0, listed.stderr);
  assert.ok(JSON.parse(listed.stdout).brands.some((brand) => brand.slug === 'bmw-m'));
});
