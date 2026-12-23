import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildIndex,
  extractSlugFromUrl,
  hexToRgb,
  normalizeHex,
  parseReadmeCollection,
  relativeLuminance,
  toneFromText,
} from '../index.mjs';
import { README, setupFixture } from './fixtures.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

test('normalizeHex expands short hex, strips alpha, lowercases, and rejects non-hex', () => {
  assert.equal(normalizeHex('#ABC'), '#aabbcc');
  assert.equal(normalizeHex('#abcd'), '#aabbcc');
  assert.equal(normalizeHex('"#112233"'), '#112233');
  assert.equal(normalizeHex('#11223380'), '#112233');
  assert.equal(normalizeHex('rgba(0,0,0,0.5)'), null);
  assert.equal(normalizeHex('red'), null);
  assert.equal(normalizeHex(null), null);
});

test('relativeLuminance orders black, white, and mid grey correctly', () => {
  assert.deepEqual(hexToRgb('#ffffff'), { r: 255, g: 255, b: 255 });
  assert.equal(relativeLuminance('#000000'), 0);
  assert.ok(relativeLuminance('#ffffff') > 0.99);
  const grey = relativeLuminance('#777777');
  assert.ok(grey > 0.15 && grey < 0.25);
  assert.equal(relativeLuminance('nope'), null);
});

test('toneFromText classifies dark-first and light-first copy', () => {
  assert.equal(toneFromText('A dark-first cinematic surface on a near-black canvas').tone, 'dark');
  assert.equal(toneFromText('Warm ivory paper with a bright white background').tone, 'light');
  assert.equal(toneFromText('A neutral system with few adjectives').tone, 'unknown');
  assert.equal(toneFromText('').tone, 'unknown');
});

test('parseReadmeCollection extracts categories, entries, slugs, and line numbers', () => {
  const parsed = parseReadmeCollection(README);
  assert.deepEqual(parsed.categories.map((category) => category.name), ['AI & LLM Platforms', 'Fintech & Crypto', 'Developer Tools & IDEs']);
  assert.equal(parsed.entries.length, 3);
  assert.deepEqual(parsed.entries[0], {
    name: 'Alpha Labs',
    url: 'https://getdesign.md/alpha/design-md',
    description: 'Warm editorial lab. Terracotta accents, serif headlines',
    category: 'AI & LLM Platforms',
    slug: 'alpha',
    line: 7,
  });
  assert.equal(parsed.bySlug.get('beta').name, 'Beta Tools');
  assert.equal(parsed.bySlug.get('beta').category, 'Developer Tools & IDEs');
  assert.equal(parsed.entries[1].category, 'Fintech & Crypto');
});

test('parseReadmeCollection handles URL variants and ignores unrelated sections', () => {
  const md = `# Title

## Collection

### Misc

- [**Mistral AI**](https://getdesign.md/mistral.ai/design-md) - Open-weight LLM provider
- [**Local**](design-md/local-brand/DESIGN.md) - Local link
- [**Short**](https://getdesign.md/short) - Short URL
- [**External**](https://example.com/nope) - Not a getdesign link

## What's Inside

- [**Ignored**](https://getdesign.md/ignored/design-md) - Outside the collection
`;
  const parsed = parseReadmeCollection(md);
  assert.deepEqual(parsed.entries.map((entry) => entry.slug), ['mistral.ai', 'local-brand', 'short', null]);
  assert.equal(parsed.bySlug.size, 3);
  assert.equal(extractSlugFromUrl('https://getdesign.md/x.ai/design-md'), 'x.ai');
  assert.equal(extractSlugFromUrl('https://example.com/foo'), null);
  assert.deepEqual(parseReadmeCollection('# No collection here'), { entries: [], categories: [], bySlug: new Map() });
});

test('buildIndex summarizes modern, dual-canvas, and legacy entries from a fixture root', () => {
  const root = setupFixture();
  try {
    const index = buildIndex(root);
    assert.equal(index.version, 1);
    assert.equal(index.brandCount, 4);
    assert.equal(index.listedCount, 3);
    assert.equal(index.unlistedCount, 1);
    assert.equal(index.frontMatterCount, 3);
    assert.deepEqual(index.categories, ['AI & LLM Platforms', 'Fintech & Crypto', 'Developer Tools & IDEs']);
    assert.deepEqual(index.brands.map((brand) => brand.slug), ['alpha', 'beta', 'delta', 'gamma']);

    const alpha = index.brands.find((brand) => brand.slug === 'alpha');
    assert.equal(alpha.name, 'Alpha Labs');
    assert.equal(alpha.category, 'AI & LLM Platforms');
    assert.equal(alpha.url, 'https://getdesign.md/alpha/design-md');
    assert.equal(alpha.path, 'design-md/alpha/DESIGN.md');
    assert.equal(alpha.listedInReadme, true);
    assert.equal(alpha.frontMatterName, 'Alpha-design-analysis');
    assert.equal(alpha.tone, 'light');
    assert.equal(alpha.background, '#faf9f5');
    assert.equal(alpha.primaryColor, '#112233');
    assert.deepEqual(alpha.palette, ['#112233', '#faf9f5', '#aabbcc', '#ffffff']);
    assert.ok(alpha.fonts.includes('Alpha Serif'));
    assert.ok(alpha.fonts.includes('Inter'));
    assert.ok(!alpha.fonts.includes('serif'));
    assert.equal(alpha.displayFont, 'Alpha Serif');
    assert.equal(alpha.bodyFont, 'Inter');
    assert.deepEqual(alpha.tokenCounts, { colors: 4, typography: 2, rounded: 1, spacing: 1, components: 1 });
    assert.ok(alpha.headings.includes('Overview'));
    assert.ok(alpha.headings.includes("Do's and Don'ts"));
    assert.ok(alpha.wordCount > 20);

    const beta = index.brands.find((brand) => brand.slug === 'beta');
    assert.equal(beta.tone, 'dark');
    assert.equal(beta.background, '#07080a');
    assert.deepEqual(beta.fonts, ['JetBrains Mono']);

    const delta = index.brands.find((brand) => brand.slug === 'delta');
    assert.equal(delta.tone, 'dark');
    assert.equal(delta.background, '#000000');
    assert.deepEqual(delta.palette, ['#10b981', '#ffffff', '#000000']);

    const gamma = index.brands.find((brand) => brand.slug === 'gamma');
    assert.equal(gamma.legacy, true);
    assert.equal(gamma.hasFrontMatter, false);
    assert.equal(gamma.frontMatterStatus, 'missing');
    assert.equal(gamma.listedInReadme, false);
    assert.equal(gamma.category, 'Uncategorized');
    assert.equal(gamma.name, 'Gamma');
    assert.equal(gamma.url, 'https://getdesign.md/gamma/design-md');
    assert.equal(gamma.tone, 'light');
    assert.equal(gamma.background, null);
    assert.equal(gamma.primaryColor, '#1c1c1c');
    assert.deepEqual(gamma.palette, ['#f7f4ed', '#1c1c1c', '#3ecf8e']);
    assert.deepEqual(gamma.fonts, ['Gamma Display', 'Gamma Text']);
    assert.match(gamma.description, /^Gamma is a warm editorial serif system/);
    assert.ok(gamma.headings.includes('1. Visual Theme & Atmosphere'));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('buildIndex throws for a root without design-md', () => {
  assert.throws(() => buildIndex(join(REPO_ROOT, 'does-not-exist')), /No design-md directory/);
});

test('buildIndex covers the checked-in repository', () => {
  const index = buildIndex(REPO_ROOT);
  const dirCount = readdirSync(join(REPO_ROOT, 'design-md'), { withFileTypes: true }).filter((entry) => entry.isDirectory()).length;
  assert.equal(index.brandCount, dirCount);
  assert.ok(index.frontMatterCount >= 121);
  assert.equal(index.frontMatterCount + index.brands.filter((brand) => brand.legacy).length, index.brandCount);
  assert.ok(index.categories.length >= 10);
  assert.ok(index.listedCount >= 133);
  assert.ok(index.brands.every((brand) => brand.url.startsWith('https://getdesign.md/') && brand.path === `design-md/${brand.slug}/DESIGN.md`));
  assert.ok(index.brands.every((brand) => ['light', 'dark', 'unknown'].includes(brand.tone)));

  const anthropic = index.brands.find((brand) => brand.slug === 'anthropic');
  assert.equal(anthropic.category, 'AI & LLM Platforms');
  assert.equal(anthropic.tone, 'light');
  assert.equal(anthropic.displayFont, 'Anthropic Serif');
  assert.ok(anthropic.fonts.includes('Anthropic Sans'));
  assert.ok(anthropic.palette.includes('#141413'));
  assert.equal(anthropic.listedInReadme, true);

  const slack = index.brands.find((brand) => brand.slug === 'slack');
  assert.equal(slack.listedInReadme, false);
  assert.equal(slack.category, 'Uncategorized');

  const kraken = index.brands.find((brand) => brand.slug === 'kraken');
  assert.equal(kraken.legacy, true);
  assert.ok(kraken.palette.includes('#7132f5'));
  assert.ok(kraken.fonts.length > 0);
});
