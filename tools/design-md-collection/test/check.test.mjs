import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  RULES,
  applyBaseline,
  buildBaseline,
  buildSuggestion,
  checkRepository,
  parseBaseline,
  parseCollection,
  parseEntryUrl,
  slugToName,
  summarize,
} from '../check.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

const MODERN = (name, description) => `---
version: alpha
name: ${name}-design-analysis
description: "${description}"
colors:
  primary: "#112233"
  canvas: "#ffffff"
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

function makeRepo({ readme, dirs = [], files = {}, createDesignDir = true }) {
  const root = mkdtempSync(join(tmpdir(), 'design-md-collection-'));
  if (readme !== undefined) writeFileSync(join(root, 'README.md'), readme, 'utf8');
  if (createDesignDir) mkdirSync(join(root, 'design-md'), { recursive: true });
  for (const slug of dirs) {
    mkdirSync(join(root, 'design-md', slug), { recursive: true });
    if (files[slug] !== undefined) writeFileSync(join(root, 'design-md', slug, 'DESIGN.md'), files[slug], 'utf8');
  }
  return root;
}

function readmeWith(entries, { badge = entries.length, categories = ['AI & LLM Platforms'], extra = '' } = {}) {
  const lines = ['# Fixture', '', '## Collection', ''];
  const grouped = new Map(categories.map((category) => [category, []]));
  for (const entry of entries) {
    const category = entry.category ?? categories[0];
    if (!grouped.has(category)) grouped.set(category, []);
    grouped.get(category).push(entry);
  }
  for (const [category, items] of grouped) {
    lines.push(`### ${category}`, '');
    for (const item of items) lines.push(item.raw ?? `- [**${item.name}**](${item.url ?? `https://getdesign.md/${item.slug}/design-md`}) - ${item.description ?? 'A description'}`);
    lines.push('');
  }
  if (extra) lines.push(extra, '');
  lines.push(`Badge: ![count](https://img.shields.io/badge/DESIGN.md%20count-${badge}-10b981)`, '', '## License', '', 'MIT', '');
  return lines.join('\n');
}

function cleanFixture() {
  return makeRepo({
    readme: readmeWith([
      { name: 'Alpha', slug: 'alpha' },
      { name: 'Beta', slug: 'beta' },
    ], { badge: 2 }),
    dirs: ['alpha', 'beta'],
    files: {
      alpha: MODERN('Alpha', 'Warm editorial lab on ivory paper.'),
      beta: MODERN('Beta', 'Dark developer terminal for shell workflows.'),
    },
  });
}

test('parseEntryUrl validates canonical, short, and external URLs', () => {
  assert.deepEqual(parseEntryUrl('https://getdesign.md/anthropic/design-md'), { slug: 'anthropic', valid: true, formatIssue: false });
  assert.deepEqual(parseEntryUrl('https://getdesign.md/linear.app/design-md/'), { slug: 'linear.app', valid: true, formatIssue: false });
  assert.deepEqual(parseEntryUrl('https://getdesign.md/Stripe/design-md'), { slug: 'stripe', valid: true, formatIssue: false });
  assert.deepEqual(parseEntryUrl('https://getdesign.md/mistral.ai'), { slug: 'mistral.ai', valid: false, formatIssue: true });
  assert.deepEqual(parseEntryUrl('https://example.com/foo'), { slug: null, valid: false, formatIssue: false });
  assert.deepEqual(parseEntryUrl(''), { slug: null, valid: false, formatIssue: false });
});

test('parseCollection extracts entries, categories, line numbers, and malformed bullets', () => {
  const md = [
    '# Title',
    '',
    '## Collection',
    '',
    '### Cat A',
    '',
    '- [**Alpha**](https://getdesign.md/alpha/design-md) - Desc A',
    '- malformed bullet line',
    '',
    '### Cat B',
    '- [**Short**](https://getdesign.md/short) - Desc B',
    '',
    '## Next',
    '- [**Ignored**](https://getdesign.md/ignored/design-md) - Outside',
    '',
  ].join('\n');
  const parsed = parseCollection(md);
  assert.equal(parsed.found, true);
  assert.equal(parsed.startLine, 3);
  assert.equal(parsed.endLine, 13);
  assert.deepEqual(parsed.categories.map((category) => ({ name: category.name, line: category.line, count: category.entries.length })), [
    { name: 'Cat A', line: 5, count: 1 },
    { name: 'Cat B', line: 10, count: 1 },
  ]);
  assert.equal(parsed.entries.length, 2);
  assert.deepEqual(parsed.entries[0], {
    name: 'Alpha',
    url: 'https://getdesign.md/alpha/design-md',
    description: 'Desc A',
    category: 'Cat A',
    line: 7,
    slug: 'alpha',
    urlValid: true,
    urlFormatIssue: false,
  });
  assert.equal(parsed.entries[1].slug, 'short');
  assert.equal(parsed.entries[1].urlFormatIssue, true);
  assert.equal(parsed.entries[1].line, 11);
  assert.deepEqual(parsed.malformed, [{ line: 8, text: '- malformed bullet line' }]);

  const missing = parseCollection('# No collection\n');
  assert.deepEqual(missing, { found: false, startLine: null, endLine: null, categories: [], entries: [], malformed: [] });
});

test('slugToName and summarize/buildBaseline helpers behave deterministically', () => {
  assert.equal(slugToName('slack'), 'Slack');
  assert.equal(slugToName('bmw-m'), 'Bmw M');
  assert.equal(slugToName('1win'), '1Win');

  const findings = [
    { rule: 'collection/missing-entry', severity: 'error', file: 'design-md/slack', line: null, subject: 'slug:slack', id: 'collection/missing-entry:slug:slack', message: 'x' },
    { rule: 'readme/badge-missing', severity: 'warning', file: 'README.md', line: null, subject: 'badge', id: 'readme/badge-missing:badge', message: 'y' },
  ];
  assert.deepEqual(summarize(findings), { total: 2, errors: 1, warnings: 1, byRule: { 'collection/missing-entry': 1, 'readme/badge-missing': 1 } });
  const baseline = buildBaseline([...findings, ...findings]);
  assert.equal(baseline.findings.length, 2);
  assert.equal(baseline.findings[0].id, 'collection/missing-entry:slug:slack');
  const ids = parseBaseline(baseline);
  const applied = applyBaseline([findings[0], { ...findings[1], id: 'new-id' }], ids);
  assert.equal(applied.active.length, 1);
  assert.equal(applied.baselined.length, 1);
  assert.deepEqual(applied.stale, ['readme/badge-missing:badge']);
  assert.throws(() => parseBaseline({ nope: [] }), /findings/);
  assert.throws(() => parseBaseline({ findings: [{}] }), /string "id"/);
  assert.ok(RULES['collection/missing-entry']);
});

test('a clean repository produces zero findings', () => {
  const root = cleanFixture();
  try {
    const report = checkRepository(root);
    assert.deepEqual(report.findings, []);
    assert.equal(report.directories, 2);
    assert.equal(report.designFiles, 2);
    assert.equal(report.badge, 2);
    assert.equal(report.collection.entries, 2);
    assert.equal(report.collection.categories, 1);
    assert.deepEqual(report.suggestions, []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('unlisted directories produce missing-entry findings with draft suggestions', () => {
  const root = makeRepo({
    readme: readmeWith([{ name: 'Alpha', slug: 'alpha' }], { badge: 2 }),
    dirs: ['alpha', 'gamma'],
    files: {
      alpha: MODERN('Alpha', 'Warm editorial lab on ivory paper.'),
      gamma: MODERN('Gamma', 'A long editorial explanation that runs well past the one hundred twenty character limit so the draft suggestion gets trimmed at a word boundary cleanly.'),
    },
  });
  try {
    const report = checkRepository(root);
    assert.equal(report.findings.length, 1);
    const finding = report.findings[0];
    assert.equal(finding.rule, 'collection/missing-entry');
    assert.equal(finding.severity, 'error');
    assert.equal(finding.file, 'design-md/gamma');
    assert.equal(finding.subject, 'slug:gamma');
    assert.match(finding.message, /design-md\/gamma\/DESIGN\.md exists but "gamma" is not listed/);
    assert.equal(report.suggestions.length, 1);
    assert.equal(report.suggestions[0].slug, 'gamma');
    assert.equal(report.suggestions[0].name, 'Gamma');
    assert.ok(report.suggestions[0].description.length <= 120);
    assert.match(report.suggestions[0].description, /…$/);
    assert.equal(report.suggestions[0].line, `- [**Gamma**](https://getdesign.md/gamma/design-md) - ${report.suggestions[0].description}`);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('buildSuggestion handles front matter sentences, legacy paragraphs, and empty files', () => {
  const root = makeRepo({
    readme: readmeWith([], { badge: 3 }),
    dirs: ['modern', 'legacy', 'empty'],
    files: {
      modern: MODERN('Modern', 'Short modern blurb with a trailing period.'),
      legacy: '# Design System Inspired by Legacy\n\n## 1. Visual Theme & Atmosphere\n\nLegacy is a warm editorial serif system on ivory paper. It has more to say.\n',
      empty: '',
    },
  });
  try {
    assert.deepEqual(buildSuggestion(root, 'modern'), {
      slug: 'modern',
      name: 'Modern',
      description: 'Short modern blurb with a trailing period',
      line: '- [**Modern**](https://getdesign.md/modern/design-md) - Short modern blurb with a trailing period',
    });
    const legacy = buildSuggestion(root, 'legacy');
    assert.equal(legacy.description, 'Legacy is a warm editorial serif system on ivory paper');
    const empty = buildSuggestion(root, 'empty');
    assert.equal(empty.description, 'Design system analysis');
    assert.equal(empty.line, '- [**Empty**](https://getdesign.md/empty/design-md) - Design system analysis');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('orphan entries, duplicates, invalid URLs, malformed bullets, and empty categories are reported', () => {
  const readme = [
    '# Fixture',
    '',
    '## Collection',
    '',
    '- [**Early**](https://getdesign.md/early/design-md) - Before categories',
    '',
    '### Real',
    '',
    '- [**Alpha**](https://getdesign.md/alpha/design-md) - First',
    '- [**Alpha Again**](https://getdesign.md/alpha/design-md) - Duplicate slug',
    '- [**Alpha**](https://getdesign.md/ghost/design-md) - Duplicate name and orphan',
    '- [**Short**](https://getdesign.md/alpha) - Short URL format',
    '- [**External**](https://example.com/nope) - Invalid URL',
    '* [**Star**](https://getdesign.md/star/design-md) - Wrong bullet marker',
    '',
    '### Empty Category',
    '',
    'Badge: ![count](https://img.shields.io/badge/DESIGN.md%20count-3-10b981)',
    '',
    '## License',
    '',
  ].join('\n');
  const root = makeRepo({
    readme,
    dirs: ['alpha'],
    files: { alpha: MODERN('Alpha', 'Alpha blurb.') },
  });
  try {
    const report = checkRepository(root);
    const byRule = (rule) => report.findings.filter((finding) => finding.rule === rule);
    assert.equal(byRule('collection/entry-before-category').length, 1);
    assert.equal(byRule('collection/duplicate-slug').length, 2); // Alpha Again and the short URL entry both reuse slug alpha
    assert.equal(byRule('collection/duplicate-name').length, 1);
    assert.equal(byRule('collection/orphan-entry').map((finding) => finding.subject).sort().join(','), 'slug:early,slug:ghost');
    assert.equal(byRule('collection/url-format').length, 1);
    assert.equal(byRule('collection/url-format')[0].subject, 'slug:alpha');
    assert.equal(byRule('collection/invalid-url').length, 1);
    assert.equal(byRule('collection/invalid-url')[0].subject, 'entry:external');
    assert.equal(byRule('collection/entry-format').length, 1);
    assert.match(byRule('collection/entry-format')[0].message, /Star/);
    assert.equal(byRule('collection/empty-category').length, 1);
    assert.equal(byRule('collection/empty-category')[0].subject, 'category:empty category');
    assert.equal(byRule('collection/missing-entry').length, 0);
    assert.equal(byRule('readme/badge-count-mismatch').length, 1);
    assert.equal(byRule('readme/badge-count-mismatch')[0].message, 'Badge reports 3 DESIGN.md files but design-md/ contains 1');
    // Line numbers point at the actual README lines.
    assert.equal(byRule('collection/duplicate-slug')[0].line, 10);
    assert.equal(byRule('collection/invalid-url')[0].line, 13);
    assert.equal(byRule('collection/entry-format')[0].line, 14);
    assert.equal(byRule('collection/empty-category')[0].line, 16);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('badge, missing DESIGN.md, slug format, README, and design-md errors are reported', () => {
  const root = makeRepo({
    readme: readmeWith([{ name: 'Alpha', slug: 'alpha' }], { badge: 9 }),
    dirs: ['alpha', 'delta', 'Bad_Slug'],
    files: { alpha: MODERN('Alpha', 'Alpha blurb.') },
  });
  try {
    const report = checkRepository(root);
    const rules = report.findings.map((finding) => finding.rule).sort();
    assert.ok(rules.includes('readme/badge-count-mismatch'));
    assert.ok(rules.includes('design-md/missing-design-file'));
    assert.ok(rules.includes('design-md/slug-format'));
    assert.ok(rules.includes('collection/missing-entry'));
    const missingFiles = report.findings.filter((finding) => finding.rule === 'design-md/missing-design-file');
    assert.deepEqual(missingFiles.map((finding) => finding.subject).sort(), ['slug:Bad_Slug', 'slug:delta']);
    assert.equal(report.designFiles, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }

  const noBadge = makeRepo({
    readme: '# Fixture\n\n## Collection\n\n### Cat\n\n- [**Alpha**](https://getdesign.md/alpha/design-md) - Desc\n',
    dirs: ['alpha'],
    files: { alpha: MODERN('Alpha', 'Alpha blurb.') },
  });
  try {
    const report = checkRepository(noBadge);
    assert.deepEqual(report.findings.map((finding) => finding.rule), ['readme/badge-missing']);
    assert.equal(report.badge, null);
  } finally {
    rmSync(noBadge, { recursive: true, force: true });
  }

  const noReadme = makeRepo({ dirs: ['alpha'], files: { alpha: MODERN('Alpha', 'Alpha blurb.') } });
  try {
    const report = checkRepository(noReadme);
    assert.deepEqual(report.findings.map((finding) => finding.rule), ['readme/missing']);
    assert.equal(report.directories, 1);
  } finally {
    rmSync(noReadme, { recursive: true, force: true });
  }

  const noSection = makeRepo({ readme: '# Fixture\n\nBadge: DESIGN.md%20count-0\n', dirs: [] });
  try {
    const report = checkRepository(noSection);
    assert.deepEqual(report.findings.map((finding) => finding.rule), ['readme/collection-section-missing']);
  } finally {
    rmSync(noSection, { recursive: true, force: true });
  }

  const noDesignDir = makeRepo({ readme: '# Fixture\n\n## Collection\n\nNo entries yet.\n\nBadge: DESIGN.md%20count-0\n', createDesignDir: false });
  try {
    const report = checkRepository(noDesignDir);
    assert.deepEqual(report.findings.map((finding) => finding.rule), ['design-md/missing-directory']);
    assert.equal(report.directories, 0);
  } finally {
    rmSync(noDesignDir, { recursive: true, force: true });
  }
});

test('repository snapshot matches its checked-in baseline and keeps suggestions well-formed', () => {
  const baseline = parseBaseline(JSON.parse(readFileSync(resolve(REPO_ROOT, 'tools/design-md-collection/baseline.json'), 'utf8')));
  const report = checkRepository(REPO_ROOT);
  assert.ok(report.findings.length > 0, 'expected at least one documented finding on the current main');
  assert.equal(report.collection.found, true);
  assert.ok(report.directories >= 134);
  assert.equal(report.designFiles, report.directories);
  assert.equal(report.badge, report.designFiles);
  assert.equal(report.collection.entries, report.directories - report.findings.filter((finding) => finding.rule === 'collection/missing-entry').length);
  const result = applyBaseline(report.findings, baseline);
  assert.deepEqual(result.active, [], `unexpected active findings: ${result.active.map((finding) => finding.id).join(', ')}`);
  assert.equal(result.baselined.length + result.stale.length, baseline.size);
  for (const finding of report.findings.filter((item) => item.rule === 'collection/missing-entry')) {
    const suggestion = report.suggestions.find((item) => item.slug === finding.subject.replace(/^slug:/, ''));
    assert.ok(suggestion, `missing suggestion for ${finding.subject}`);
    assert.match(suggestion.line, /^- \[\*\*[^*]+\*\*\]\(https:\/\/getdesign\.md\/[a-z0-9.-]+\/design-md\) - .+$/);
  }
});
