import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const CLI = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'cli.mjs');

function run(args, options = {}) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', ...options });
}

const MODERN = `---
version: alpha
name: Fixture Design Analysis
description: "Fixture brand."
colors:
  primary: "#112233"
  canvas: "#ffffff"
typography:
  body:
    fontFamily: Fixture Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
rounded:
  md: 10px
spacing:
  md: 16px
components:
  button:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.md}"
---

# Fixture

## Overview

Fixture body.
`;

function setupRoot() {
  const root = mkdtempSync(join(tmpdir(), 'design-md-tokens-'));
  mkdirSync(join(root, 'design-md', 'good'), { recursive: true });
  writeFileSync(join(root, 'design-md', 'good', 'DESIGN.md'), MODERN);
  mkdirSync(join(root, 'design-md', 'legacy'), { recursive: true });
  writeFileSync(join(root, 'design-md', 'legacy', 'DESIGN.md'), '# Legacy\n\n## Overview\n\nNo front matter here.\n');
  mkdirSync(join(root, 'design-md', 'broken'), { recursive: true });
  writeFileSync(join(root, 'design-md', 'broken', 'DESIGN.md'), '---\nname: Broken\ndescription: Bad: colon\n---\n# Broken\n');
  return root;
}

test('cli prints help and validates usage', () => {
  const help = run(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /design-md-tokens/);
  assert.match(help.stdout, /--format/);

  assert.equal(run([]).status, 2);
  assert.equal(run(['anthropic', '--format', 'xml']).status, 2);
  assert.equal(run(['anthropic', '--all', 'out']).status, 2);
  assert.equal(run(['--nope']).status, 2);
  const missingAllValue = run(['--all']);
  assert.equal(missingAllValue.status, 2);
});

test('cli converts a brand slug to CSS and JSON on stdout', () => {
  const css = run(['anthropic']);
  assert.equal(css.status, 0, css.stderr);
  assert.match(css.stdout, /--color-primary: #141413;/);
  assert.match(css.stdout, /--component-button-primary-background-color: var\(--color-primary\);/);

  const json = run(['anthropic', '--format', 'json']);
  assert.equal(json.status, 0, json.stderr);
  const parsed = JSON.parse(json.stdout);
  assert.equal(parsed.brand, 'anthropic');
  assert.equal(parsed.source, 'design-md/anthropic/DESIGN.md');
  assert.equal(parsed.colors.primary, '#141413');
});

test('cli writes --out files and applies prefix/selector options', () => {
  const root = mkdtempSync(join(tmpdir(), 'design-md-tokens-out-'));
  try {
    const outFile = join(root, 'nested', 'theme.css');
    const result = run(['anthropic', '--format', 'tailwind', '--out', outFile]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Wrote .*theme\.css/);
    const written = readFileSync(outFile, 'utf8');
    assert.match(written, /@theme \{/);
    assert.match(written, /--text-display-serif: 80px;/);
    assert.match(written, /--text-display-serif--line-height: 1;/);

    const prefixed = run(['anthropic', '--prefix', 'brand-', '--selector', '.brand']);
    assert.equal(prefixed.status, 0, prefixed.stderr);
    assert.match(prefixed.stdout, /\.brand \{/);
    assert.match(prefixed.stdout, /--brand-color-primary: #141413;/);
    assert.match(prefixed.stdout, /var\(--brand-color-primary\)/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli rejects legacy and malformed DESIGN.md files on the single-brand path', () => {
  const legacy = run(['kraken']);
  assert.equal(legacy.status, 1);
  assert.match(legacy.stderr, /no YAML front matter/);

  const broken = run(['elevenlabs']);
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /parse error at line 4/);

  const unknown = run(['not-a-real-brand']);
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown brand or path/);
});

test('cli --all converts every convertible brand in a fixture root and skips the rest', () => {
  const root = setupRoot();
  const outDir = join(root, 'out');
  try {
    const result = run(['--all', outDir, '--format', 'json', '--root', root]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Converted 1 brand to/);
    assert.match(result.stderr, /Skipped legacy: .*no YAML front matter/);
    assert.match(result.stderr, /Skipped broken: .*parse error at line 3/);
    assert.ok(existsSync(join(outDir, 'good.json')));
    assert.ok(!existsSync(join(outDir, 'legacy.json')));
    const parsed = JSON.parse(readFileSync(join(outDir, 'good.json'), 'utf8'));
    assert.equal(parsed.brand, 'good');
    assert.equal(parsed.source, 'design-md/good/DESIGN.md');

    const strict = run(['--all', join(root, 'out-strict'), '--format', 'css', '--root', root, '--strict']);
    assert.equal(strict.status, 1);
    assert.ok(existsSync(join(root, 'out-strict', 'good.css')));

    const single = run(['good', '--root', root, '--format', 'w3c']);
    assert.equal(single.status, 0, single.stderr);
    const doc = JSON.parse(single.stdout);
    assert.equal(doc.color.primary.$value, '#112233');
    assert.equal(doc.component.button['background-color'].$value, '{color.primary}');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('cli --all converts the checked-in collection for every format', () => {
  const root = mkdtempSync(join(tmpdir(), 'design-md-tokens-repo-'));
  try {
    for (const [format, ext] of [['css', '.css'], ['tailwind', '.css'], ['json', '.json'], ['w3c', '.json']]) {
      const outDir = join(root, format);
      const result = run(['--all', outDir, '--format', format]);
      assert.equal(result.status, 0, result.stderr);
      const match = /Converted (\d+) brands? to .* \((\d+) skipped\)/.exec(result.stdout);
      assert.ok(match, `unexpected summary: ${result.stdout}`);
      assert.ok(Number(match[1]) >= 120);
      assert.ok(Number(match[2]) >= 1);
      assert.ok(existsSync(join(outDir, `anthropic${ext}`)));
      assert.ok(existsSync(join(outDir, `stripe${ext}`)));
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
