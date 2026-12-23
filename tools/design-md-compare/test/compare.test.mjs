import test from 'node:test';
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CompareError,
  brandCard,
  compareBrands,
  loadAllBrands,
  loadBrand,
  nearestBrands,
  paletteMatches,
  parseBrandDesign,
  parseCssLengthToPx,
  readReadmeBrands,
  renderHtml,
  renderMarkdown,
  renderNearestMarkdown,
  renderPaletteMarkdown,
  slugToName,
} from '../compare.mjs';
import { setupFixture } from './fixtures.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

function withFixture(fn) {
  const root = setupFixture();
  try {
    return fn(root, loadAllBrands(root));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('parseCssLengthToPx handles px, rem, em, pt, and unitless values', () => {
  assert.equal(parseCssLengthToPx('16px'), 16);
  assert.equal(parseCssLengthToPx('1rem'), 16);
  assert.equal(parseCssLengthToPx('1.5em'), 24);
  assert.equal(parseCssLengthToPx('12pt'), 16);
  assert.equal(parseCssLengthToPx(0), 0);
  assert.equal(parseCssLengthToPx('0'), 0);
  assert.equal(parseCssLengthToPx('auto'), null);
  assert.equal(parseCssLengthToPx(null), null);
  assert.equal(parseCssLengthToPx('9999px'), 9999);
});

test('slugToName builds readable fallback names', () => {
  assert.equal(slugToName('bmw-m'), 'Bmw M');
  assert.equal(slugToName('linear.app'), 'Linear App');
  assert.equal(slugToName('1win'), '1Win');
});

test('readReadmeBrands maps slugs to names, categories, and URLs', () => {
  withFixture((root) => {
    const readme = readReadmeBrands(root);
    assert.equal(readme.bySlug.get('alpha').name, 'Alpha Labs');
    assert.equal(readme.bySlug.get('alpha').category, 'AI & LLM Platforms');
    assert.equal(readme.bySlug.get('delta').name, 'Delta & <Labs>');
    assert.equal(readme.bySlug.get('legacy').category, 'Fintech & Crypto');
    assert.equal(readme.bySlug.get('unknown'), undefined);
  });
});

test('loadAllBrands parses modern and legacy fixtures', () => {
  withFixture((root, brands) => {
    assert.deepEqual(brands.map((brand) => brand.slug), ['alpha', 'beta', 'delta', 'legacy']);

    const alpha = brands.find((brand) => brand.slug === 'alpha');
    assert.equal(alpha.name, 'Alpha Labs');
    assert.equal(alpha.category, 'AI & LLM Platforms');
    assert.equal(alpha.url, 'https://getdesign.md/alpha/design-md');
    assert.equal(alpha.tone, 'light');
    assert.equal(alpha.background, '#faf9f5');
    assert.equal(alpha.primaryColor, '#112233');
    assert.deepEqual(alpha.palette, [
      { key: 'primary', hex: '#112233' },
      { key: 'canvas', hex: '#faf9f5' },
      { key: 'accent', hex: '#cc785c' },
      { key: 'hairline', hex: '#dedcd1' },
    ]);
    assert.ok(alpha.fonts.includes('Alpha Serif'));
    assert.ok(alpha.fonts.includes('Inter'));
    assert.ok(!alpha.fonts.includes('serif'));
    assert.equal(alpha.displayFont, 'Alpha Serif');
    assert.equal(alpha.bodyFont, 'Inter');
    assert.deepEqual(alpha.rounded.md, { raw: '10px', px: 10 });
    assert.equal(alpha.spacing.lg.px, 32);
    assert.deepEqual(alpha.components, ['button-primary', 'card', 'input']);
    assert.equal(alpha.legacy, false);
    assert.equal(alpha.fallback, false);
    assert.equal(alpha.paletteSource, 'front-matter');

    const delta = brands.find((brand) => brand.slug === 'delta');
    assert.equal(delta.name, 'Delta & <Labs>');
    assert.equal(delta.tone, 'dark');
    assert.equal(delta.background, '#0b0e11');
    assert.equal(delta.displayFont, 'Delta Sans');
    assert.equal(delta.bodyFont, 'Delta Mono');

    const legacy = brands.find((brand) => brand.slug === 'legacy');
    assert.equal(legacy.name, 'Legacy Kit');
    assert.equal(legacy.category, 'Fintech & Crypto');
    assert.equal(legacy.legacy, true);
    assert.equal(legacy.fallback, true);
    assert.equal(legacy.frontMatterStatus, 'missing');
    assert.equal(legacy.paletteSource, 'markdown');
    assert.deepEqual(legacy.palette.map((entry) => entry.hex), ['#3ecf8e', '#0b0e11', '#faf9f5']);
    assert.equal(legacy.primaryColor, '#3ecf8e');
    assert.equal(legacy.tone, 'light');
    assert.deepEqual(legacy.fonts, ['Legacy Display', 'Legacy Text']);
    assert.equal(legacy.typography.length, 0);
    assert.deepEqual(legacy.components, []);
    assert.equal(legacy.rounded && Object.keys(legacy.rounded).length, 0);

    const loaded = loadBrand('alpha', { root });
    assert.equal(loaded.name, 'Alpha Labs');
    assert.equal(loaded.palette.length, 4);
  });
});

test('loadBrand rejects unknown brands and missing paths', () => {
  withFixture((root) => {
    assert.throws(() => loadBrand('does-not-exist', { root }), (error) => error instanceof CompareError && error.code === 'NOT_FOUND');
    assert.throws(() => loadBrand('./missing/DESIGN.md', { root }), (error) => error instanceof CompareError && error.code === 'NOT_FOUND');
  });
});

test('identical design systems score 100 across every metric', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const comparison = compareBrands(alpha, alpha);
    assert.equal(comparison.overallSimilarity, 100);
    assert.equal(comparison.coverage, 1);
    assert.equal(comparison.paletteOnly, false);
    assert.equal(comparison.toneMatch, true);
    assert.equal(comparison.palette.similarity, 100);
    assert.equal(comparison.palette.averageNearestDeltaE, 0);
    assert.equal(comparison.palette.exactSharedCount, 4);
    assert.equal(comparison.typography.similarity, 100);
    assert.equal(comparison.radii.similarity, 100);
    assert.equal(comparison.spacing.similarity, 100);
    assert.equal(comparison.components.similarity, 100);
    assert.ok(comparison.breakdown.every((entry) => entry.available && entry.score === 100));
    assert.equal(comparison.a.name, 'Alpha Labs');
    assert.equal(comparison.b.slug, 'alpha');
    assert.deepEqual(comparison.radii.differences, []);
    assert.deepEqual(comparison.spacing.differences, []);
  });
});

test('near-identical siblings score high and comparisons are symmetric', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const beta = brands.find((brand) => brand.slug === 'beta');
    const forward = compareBrands(alpha, beta);
    const backward = compareBrands(beta, alpha);

    assert.ok(forward.overallSimilarity >= 80 && forward.overallSimilarity < 100, `unexpected overall ${forward.overallSimilarity}`);
    assert.ok(forward.palette.similarity >= 80 && forward.palette.similarity < 100);
    assert.ok(forward.palette.sharedColors.includes('#112233'));
    assert.ok(forward.palette.closestPairs.length > 0);
    assert.equal(forward.palette.closestPairs[0].deltaE, 0);
    assert.equal(forward.toneMatch, true);
    assert.ok(forward.typography.sharedFonts.includes('Alpha Serif'));
    assert.ok(forward.typography.sharedFonts.includes('Inter'));
    assert.equal(forward.typography.displayFont.same, true);
    assert.equal(forward.typography.bodyFont.same, true);
    assert.equal(forward.radii.similarity, 100);
    assert.equal(forward.spacing.similarity, 100);
    assert.equal(forward.components.similarity, 100);

    assert.equal(forward.overallSimilarity, backward.overallSimilarity);
    assert.equal(forward.palette.similarity, backward.palette.similarity);
    assert.equal(forward.typography.similarity, backward.typography.similarity);
    assert.equal(forward.radii.similarity, backward.radii.similarity);
    assert.equal(forward.spacing.similarity, backward.spacing.similarity);
    assert.equal(forward.components.similarity, backward.components.similarity);
  });
});

test('distant designs score lower with clear metric differences', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const beta = brands.find((brand) => brand.slug === 'beta');
    const delta = brands.find((brand) => brand.slug === 'delta');
    const close = compareBrands(alpha, beta);
    const far = compareBrands(alpha, delta);

    assert.ok(far.overallSimilarity < close.overallSimilarity);
    assert.ok(far.overallSimilarity >= 0 && far.overallSimilarity <= 100);
    assert.equal(far.toneMatch, false);
    assert.equal(far.typography.displayFont.same, false);
    assert.equal(far.typography.sharedFonts.length, 0);
    assert.ok(far.radii.differences.some((diff) => diff.key === 'md' && diff.a === '10px' && diff.b === null));
    assert.ok(far.radii.differences.some((diff) => diff.key === 'sm' && diff.deltaPx === -2));
    assert.ok(far.components.shared.includes('button-primary'));
    assert.ok(far.components.onlyA.includes('card'));
    assert.ok(far.components.onlyB.includes('ticker-row'));
    const contributionSum = far.breakdown.reduce((sum, entry) => sum + (entry.weightedContribution ?? 0), 0);
    assert.ok(Math.abs(contributionSum - far.overallSimilarity) < 0.1);
  });
});

test('palette-only comparisons renormalize weight for legacy or unparseable front matter', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const legacy = brands.find((brand) => brand.slug === 'legacy');
    const comparison = compareBrands(alpha, legacy);
    assert.equal(comparison.palette.available, true);
    assert.equal(comparison.typography.available, false);
    assert.equal(comparison.radii.available, false);
    assert.equal(comparison.spacing.available, false);
    assert.equal(comparison.components.available, false);
    assert.equal(comparison.coverage, 0.45);
    assert.equal(comparison.overallSimilarity, comparison.palette.similarity);
    assert.equal(comparison.paletteOnly, true);
    assert.equal(comparison.a.legacy, false);
    assert.equal(comparison.b.legacy, true);
    assert.match(compareMarkdown(comparison), /legacy markdown/);
    assert.match(compareMarkdown(comparison), /Not available: typography tokens/);

    // A file with broken front matter is treated as markdown fallback, not as legacy.
    const broken = parseBrandDesign('---\nname: Broken\ndescription: Bad: colon\n---\n# Broken\n\n## Overview\n\nWhite background with `#112233` accent.\n', { slug: 'broken' });
    assert.equal(broken.legacy, false);
    assert.equal(broken.fallback, true);
    assert.equal(broken.frontMatterStatus, 'error');
    assert.equal(broken.paletteSource, 'markdown');
    assert.ok(broken.palette.some((entry) => entry.hex === '#112233'));
  });
});

function compareMarkdown(comparison) {
  return renderMarkdown(comparison);
}

test('nearestBrands ranks full comparisons ahead of palette-only fallbacks', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const result = nearestBrands(alpha, brands, { limit: 3 });
    assert.equal(result.brand.slug, 'alpha');
    assert.equal(result.results.length, 3);
    assert.ok(result.results.every((row) => row.slug !== 'alpha'));
    assert.equal(result.results[0].slug, 'beta');
    assert.equal(result.results[0].coverage, 1);
    assert.ok(result.results.every((row) => row.coverage === 1 || row.fallback));
    for (let i = 1; i < result.results.length; i += 1) {
      assert.ok(result.results[i - 1].rankScore >= result.results[i].rankScore);
    }

    const legacy = brands.find((brand) => brand.slug === 'legacy');
    const fromLegacy = nearestBrands(legacy, brands, { limit: 2 });
    assert.equal(fromLegacy.results.length, 2);
    assert.ok(fromLegacy.results.every((row) => row.coverage === 0.45));
    assert.equal(fromLegacy.results[0].rankScore, Math.round(fromLegacy.results[0].overallSimilarity * 0.45 * 10) / 10);

    assert.throws(() => nearestBrands(alpha, brands, { limit: 0 }), (error) => error instanceof CompareError && error.code === 'USAGE');
  });
});

test('paletteMatches finds exact and nearest colors with sorted distances', () => {
  withFixture((root, brands) => {
    const exact = paletteMatches('#3ecf8e', brands);
    assert.equal(exact.color, '#3ecf8e');
    assert.equal(exact.results[0].slug, 'legacy');
    assert.equal(exact.results[0].closest.hex, '#3ecf8e');
    assert.equal(exact.results[0].closest.deltaE, 0);
    assert.equal(exact.results[0].matchScore, 100);
    assert.equal(exact.results[0].closeColors, 1);

    const shared = paletteMatches('#112233', brands, { limit: 10 });
    assert.deepEqual(shared.results.slice(0, 2).map((row) => row.slug).sort(), ['alpha', 'beta']);
    assert.ok(shared.results[0].closest.deltaE === 0 && shared.results[1].closest.deltaE === 0);
    for (let i = 1; i < shared.results.length; i += 1) {
      assert.ok(shared.results[i - 1].closest.deltaE <= shared.results[i].closest.deltaE);
    }

    const short = paletteMatches('#3EC', brands);
    assert.equal(short.color, '#33eecc');
    assert.equal(paletteMatches('#3ecf8e', brands, { limit: 1 }).results.length, 1);
    assert.throws(() => paletteMatches('not-a-color', brands), (error) => error instanceof CompareError && error.code === 'USAGE');
    assert.throws(() => paletteMatches('#3ecf8e', brands, { limit: 0 }), (error) => error instanceof CompareError && error.code === 'USAGE');
  });
});

test('renderMarkdown produces a complete comparison report and escapes table pipes', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const delta = brands.find((brand) => brand.slug === 'delta');
    const comparison = compareBrands(alpha, delta);
    const markdown = renderMarkdown(comparison);
    assert.match(markdown, /^# Design System Comparison: Alpha Labs vs Delta & <Labs>/);
    assert.match(markdown, /## At a glance/);
    assert.match(markdown, /## Similarity breakdown/);
    assert.match(markdown, /## Palette/);
    assert.match(markdown, /## Typography/);
    assert.match(markdown, /## Radii/);
    assert.match(markdown, /## Spacing/);
    assert.match(markdown, /## Components/);
    assert.match(markdown, /Palette similarity: \*\*\d/);
    assert.match(markdown, /Shared fonts: none/);
    assert.match(markdown, /Generated by `tools\/design-md-compare` from `design-md\/alpha\/DESIGN\.md` and `design-md\/delta\/DESIGN\.md`/);

    const piped = { ...delta, name: 'Delta | Pipes' };
    const pipedMarkdown = renderMarkdown(compareBrands(alpha, piped));
    assert.match(pipedMarkdown, /Delta \\\| Pipes/);
    assert.doesNotMatch(pipedMarkdown, /\| Delta \| Pipes \|/);
  });
});

test('renderHtml produces a self-contained, escaped visual report', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const delta = brands.find((brand) => brand.slug === 'delta');
    const legacy = brands.find((brand) => brand.slug === 'legacy');
    const html = renderHtml(compareBrands(alpha, delta));
    assert.ok(html.startsWith('<!doctype html>'));
    assert.match(html, /<title>Alpha Labs vs Delta &amp; &lt;Labs&gt; — Design System Comparison<\/title>/);
    assert.doesNotMatch(html, /<Labs>/);
    assert.match(html, /background:#112233/);
    assert.match(html, /background:#cc785c/);
    assert.match(html, /class="score-ring"/);
    assert.match(html, /Similarity breakdown/);
    assert.match(html, /Almost before we knew it/);
    assert.match(html, /Alpha Serif/);
    assert.match(html, /Palette similarity/);
    assert.ok((html.match(/class="swatch"/g) ?? []).length >= 9);
    assert.doesNotMatch(html, /<script/i);

    const legacyHtml = renderHtml(compareBrands(alpha, legacy));
    assert.match(legacyHtml, /legacy markdown/);
    assert.match(legacyHtml, /typography tokens are only available/);
    assert.match(legacyHtml, /palette-only comparison/);

    const self = renderHtml(compareBrands(alpha, alpha));
    assert.match(self, /aria-label="Overall similarity 100 out of 100"/);
  });
});

test('nearest and palette markdown renderers include every result', () => {
  withFixture((root, brands) => {
    const alpha = brands.find((brand) => brand.slug === 'alpha');
    const nearest = renderNearestMarkdown(nearestBrands(alpha, brands, { limit: 2 }));
    assert.match(nearest, /^# Design systems nearest to Alpha Labs/);
    assert.match(nearest, /\| Rank score \| Overall \| Coverage \|/);
    assert.match(nearest, /\| \[Beta Studio\]\(https:\/\/getdesign\.md\/beta\/design-md\) \|/);

    const palette = renderPaletteMarkdown(paletteMatches('#3ecf8e', brands, { limit: 2 }));
    assert.match(palette, /^# Design systems closest to #3ecf8e/);
    assert.match(palette, /`#3ecf8e`/);
    assert.match(palette, /Legacy Kit/);
  });
});

test('brandCard exposes palette, typography, and scale data for renderers', () => {
  withFixture((root, brands) => {
    const card = brandCard(brands.find((brand) => brand.slug === 'alpha'));
    assert.equal(card.slug, 'alpha');
    assert.equal(card.palette.length, 4);
    assert.equal(card.typography.length, 3);
    assert.equal(card.rounded.md.px, 10);
    assert.equal(card.componentCount, 3);
    assert.equal(card.fallback, false);
  });
});

test('comparison works across the full checked-in repository', () => {
  const brands = loadAllBrands(REPO_ROOT);
  assert.ok(brands.length >= 134);
  assert.equal(brands.length, new Set(brands.map((brand) => brand.slug)).size);
  const bySlug = new Map(brands.map((brand) => [brand.slug, brand]));
  for (const slug of ['anthropic', 'openai', 'claude', 'stripe', 'linear.app', 'kraken', 'supabase']) {
    assert.ok(bySlug.has(slug), `missing ${slug}`);
  }
  const anthropic = bySlug.get('anthropic');
  const openai = bySlug.get('openai');
  assert.equal(anthropic.name, 'Anthropic');
  assert.equal(anthropic.tone, 'light');
  assert.equal(anthropic.displayFont, 'Anthropic Serif');
  const comparison = compareBrands(anthropic, openai);
  assert.equal(comparison.coverage, 1);
  assert.ok(comparison.overallSimilarity > 0 && comparison.overallSimilarity < 100);
  assert.ok(comparison.palette.similarity > 0 && comparison.palette.similarity <= 100);
  assert.ok(comparison.radii.keys.includes('full'));
  assert.equal(compareBrands(anthropic, anthropic).overallSimilarity, 100);

  const supabase = bySlug.get('supabase');
  assert.equal(supabase.legacy, false);
  assert.equal(supabase.fallback, true);
  assert.equal(supabase.paletteSource, 'markdown');

  const nearest = nearestBrands(anthropic, brands, { limit: 5 });
  assert.equal(nearest.results.length, 5);
  assert.ok(nearest.results.every((row) => row.coverage === 1 && !row.fallback));
  for (let i = 1; i < nearest.results.length; i += 1) {
    assert.ok(nearest.results[i - 1].rankScore >= nearest.results[i].rankScore);
  }

  const emerald = paletteMatches('#3ecf8e', brands, { limit: 5 });
  assert.ok(emerald.results.some((row) => row.slug === 'supabase' && row.closest.deltaE === 0));

  const html = renderHtml(compareBrands(bySlug.get('stripe'), bySlug.get('linear.app')));
  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.length > 10000);
});
