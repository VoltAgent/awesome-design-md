import test from 'node:test';
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildIndex } from '../index.mjs';
import { SearchError, findBrand, listBrands, searchBrands, tokenizeQuery } from '../search.mjs';
import { setupFixture } from './fixtures.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

function withFixture(fn) {
  const root = setupFixture();
  try {
    return fn(buildIndex(root), root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('tokenizeQuery lowercases, dedupes, strips trailing punctuation, and normalizes hex', () => {
  assert.deepEqual(tokenizeQuery('Warm  Editorial SERIF'), ['warm', 'editorial', 'serif']);
  assert.deepEqual(tokenizeQuery('#FFF #fff #abc'), ['#ffffff', '#aabbcc']);
  assert.deepEqual(tokenizeQuery('linear.app x.ai'), ['linear.app', 'x.ai']);
  assert.deepEqual(tokenizeQuery(''), []);
  assert.deepEqual(tokenizeQuery('   '), []);
});

test('free-text search ranks brand name and copy matches first', () => {
  withFixture((index, root) => {
    const result = searchBrands(index, { query: 'warm editorial', root });
    assert.equal(result.totalMatches, 2);
    assert.equal(result.results[0].slug, 'alpha');
    assert.deepEqual(result.results.map((entry) => entry.slug), ['alpha', 'gamma']);
    assert.equal(result.results[0].name, 'Alpha Labs');
    assert.equal(result.results[0].url, 'https://getdesign.md/alpha/design-md');
    assert.ok(result.results[0].score > 0);
    assert.deepEqual(result.results[0].matchedTerms, ['warm', 'editorial']);
    assert.ok(result.results[0].matchedIn.includes('description'));
    assert.ok(result.results[0].snippet.length > 0);
    assert.doesNotMatch(result.results[0].snippet, /^description:/);

    const names = searchBrands(index, { query: 'Beta Tools', root });
    assert.equal(names.results[0].slug, 'beta');
    assert.ok(names.results[0].score > 20);
  });
});

test('search requires all terms by default and supports --any semantics', () => {
  withFixture((index, root) => {
    assert.equal(searchBrands(index, { query: 'warm terminal', root }).totalMatches, 0);
    const any = searchBrands(index, { query: 'warm terminal', root, any: true });
    assert.deepEqual(any.results.map((entry) => entry.slug), ['alpha', 'beta', 'gamma']);
  });
});

test('filters narrow by category, tone, exact color, and font', () => {
  withFixture((index, root) => {
    assert.deepEqual(searchBrands(index, { tone: 'dark', root }).results.map((entry) => entry.slug).sort(), ['beta', 'delta']);
    assert.deepEqual(searchBrands(index, { tone: 'light', root }).results.map((entry) => entry.slug).sort(), ['alpha', 'gamma']);
    assert.deepEqual(searchBrands(index, { category: 'fintech', root }).results.map((entry) => entry.slug), ['delta']);
    assert.deepEqual(searchBrands(index, { category: 'developer', tone: 'dark', root }).results.map((entry) => entry.slug), ['beta']);
    assert.deepEqual(searchBrands(index, { color: '#3ecf8e', root }).results.map((entry) => entry.slug).sort(), ['beta', 'gamma']);
    assert.deepEqual(searchBrands(index, { color: '#ABC', root }).results.map((entry) => entry.slug), ['alpha']);
    assert.deepEqual(searchBrands(index, { font: 'inter', root }).results.map((entry) => entry.slug), ['alpha']);
    assert.deepEqual(searchBrands(index, { font: 'jetbrains', root }).results.map((entry) => entry.slug), ['beta']);
    assert.deepEqual(searchBrands(index, { query: 'editorial', color: '#3ecf8e', root }).results.map((entry) => entry.slug), ['gamma']);
    assert.deepEqual(searchBrands(index, { query: 'terminal', color: '#3ecf8e', root }).results.map((entry) => entry.slug), ['beta']);
  });
});

test('color filters include the hex token bonus when queried as text', () => {
  withFixture((index, root) => {
    const result = searchBrands(index, { query: '#3ecf8e', root });
    assert.deepEqual(result.results.map((entry) => entry.slug).sort(), ['beta', 'gamma']);
    assert.ok(result.results.every((entry) => entry.score >= 6));
    assert.equal(searchBrands(index, { query: '#112233', root }).results[0].slug, 'alpha');
    assert.equal(searchBrands(index, { query: 'nonexistenttoken', root }).totalMatches, 0);
  });
});

test('limit, totalMatches, and result ordering behave deterministically', () => {
  withFixture((index, root) => {
    const all = searchBrands(index, { query: 'developer', root });
    assert.equal(all.totalMatches, 1);
    const limited = searchBrands(index, { tone: 'light', root, limit: 1 });
    assert.equal(limited.totalMatches, 2);
    assert.equal(limited.results.length, 1);
    assert.equal(limited.results[0].slug, 'alpha');
  });
});

test('invalid search input raises SearchError with code USAGE', () => {
  withFixture((index, root) => {
    const bad = (options) => assert.throws(
      () => searchBrands(index, { root, ...options }),
      (error) => error instanceof SearchError && error.code === 'USAGE',
    );
    bad({});
    bad({ query: '' });
    bad({ query: 'x', color: 'not-a-color' });
    bad({ query: 'x', tone: 'neon' });
    bad({ query: 'x', limit: 0 });
    bad({ query: 'x', limit: 1.5 });
    assert.throws(() => searchBrands(index, { query: 'x' }), /root directory/);
    assert.throws(() => listBrands(index, { tone: 'neon' }), SearchError);
    assert.throws(() => listBrands(index, { limit: 0 }), SearchError);
  });
});

test('listBrands and findBrand return sorted, filtered metadata', () => {
  withFixture((index, root) => {
    void root;
    assert.deepEqual(listBrands(index, {}).map((brand) => brand.slug), ['alpha', 'beta', 'delta', 'gamma']);
    assert.deepEqual(listBrands(index, { tone: 'dark' }).map((brand) => brand.slug), ['beta', 'delta']);
    assert.deepEqual(listBrands(index, { category: 'fintech' }).map((brand) => brand.slug), ['delta']);
    assert.deepEqual(listBrands(index, { limit: 2 }).map((brand) => brand.slug), ['alpha', 'beta']);
    assert.equal(listBrands(index, {})[0].url, 'https://getdesign.md/alpha/design-md');
    assert.equal(findBrand(index, 'ALPHA').name, 'Alpha Labs');
    assert.equal(findBrand(index, 'missing'), null);
  });
});

test('search works against the checked-in repository', () => {
  const index = buildIndex(REPO_ROOT);
  const terracotta = searchBrands(index, { query: 'terracotta', root: REPO_ROOT, limit: 10 });
  assert.ok(terracotta.results.some((entry) => entry.slug === 'claude'));

  const emerald = searchBrands(index, { color: '#3ecf8e', root: REPO_ROOT });
  assert.ok(emerald.results.some((entry) => entry.slug === 'supabase'));

  const mono = searchBrands(index, { font: 'JetBrains Mono', root: REPO_ROOT, limit: 50 });
  assert.ok(mono.results.some((entry) => entry.slug === 'anthropic'));

  const darkFintech = searchBrands(index, { category: 'Fintech', tone: 'dark', root: REPO_ROOT, limit: 50 });
  assert.ok(darkFintech.results.some((entry) => entry.slug === 'binance'));
  assert.ok(darkFintech.results.every((entry) => entry.category === 'Fintech & Crypto' && entry.tone === 'dark'));

  const legacy = searchBrands(index, { query: 'kraken purple dashboards', root: REPO_ROOT });
  assert.ok(legacy.results.some((entry) => entry.slug === 'kraken'));
});
