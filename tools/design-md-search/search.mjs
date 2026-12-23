import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeHex } from './index.mjs';

export class SearchError extends Error {
  constructor(message, code = 'SEARCH_ERROR') {
    super(message);
    this.name = 'SearchError';
    this.code = code;
  }
}

export function tokenizeQuery(query) {
  const raw = String(query ?? '').toLowerCase().match(/[#a-z0-9][#a-z0-9._-]*/g) ?? [];
  const terms = [];
  for (const token of raw) {
    const cleaned = token.replace(/[._-]+$/g, '');
    if (!cleaned) continue;
    const normalized = /^#[0-9a-f]{3,8}$/.test(cleaned) ? (normalizeHex(cleaned) ?? cleaned) : cleaned;
    if (!terms.includes(normalized)) terms.push(normalized);
  }
  return terms;
}

function countOccurrences(haystack, needle) {
  if (!haystack || !needle) return 0;
  let count = 0;
  let index = 0;
  while ((index = haystack.indexOf(needle, index)) !== -1) {
    count += 1;
    index += needle.length;
  }
  return count;
}

function cleanSnippetLine(line) {
  return line
    .replace(/[`*]/g, '')
    .replace(/^#+\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSnippet(brand, body, terms) {
  const sources = body.split(/\r?\n/);
  const needles = terms.filter((term) => !term.startsWith('#'));
  const searchTerms = needles.length > 0 ? needles : terms;
  if (searchTerms.length > 0) {
    for (const source of sources) {
      const lower = source.toLowerCase();
      for (const term of searchTerms) {
        const index = lower.indexOf(term);
        if (index === -1) continue;
        const line = cleanSnippetLine(source);
        if (!line) continue;
        const cleanedLower = line.toLowerCase();
        const at = cleanedLower.indexOf(term);
        const start = Math.max(0, at - 60);
        const end = Math.min(line.length, start + 190);
        const prefix = start > 0 ? '…' : '';
        const suffix = end < line.length ? '…' : '';
        return `${prefix}${line.slice(start, end).trim()}${suffix}`;
      }
    }
  }
  const fallback = cleanSnippetLine(brand.description ?? '').slice(0, 180);
  return fallback ? `${fallback}${brand.description.length > 180 ? '…' : ''}` : '';
}

function normalizeFilters(options = {}) {
  const filters = {
    category: options.category ? String(options.category).trim().toLowerCase() : null,
    tone: options.tone ? String(options.tone).trim().toLowerCase() : null,
    color: null,
    font: options.font ? String(options.font).trim().toLowerCase() : null,
  };
  if (filters.tone && !['light', 'dark', 'unknown'].includes(filters.tone)) {
    throw new SearchError(`Invalid tone "${options.tone}". Expected light or dark.`, 'USAGE');
  }
  if (options.color !== undefined && options.color !== null && String(options.color).trim() !== '') {
    const hex = normalizeHex(String(options.color));
    if (!hex) throw new SearchError(`Invalid color "${options.color}". Expected a hex value such as #3ecf8e.`, 'USAGE');
    filters.color = hex;
  }
  return filters;
}

function matchesFilters(brand, filters) {
  if (filters.category && !String(brand.category ?? '').toLowerCase().includes(filters.category)) return false;
  if (filters.tone && String(brand.tone ?? '').toLowerCase() !== filters.tone) return false;
  if (filters.color && !(brand.palette ?? []).includes(filters.color)) return false;
  if (filters.font && !(brand.fonts ?? []).some((font) => font.toLowerCase().includes(filters.font))) return false;
  return true;
}

function readBody(rootDir, brand, cache) {
  if (cache.has(brand.path)) return cache.get(brand.path);
  const file = join(rootDir, brand.path);
  const raw = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  cache.set(brand.path, body);
  return body;
}

/**
 * Rank brands for a free-text query plus optional filters.
 */
export function searchBrands(index, options = {}) {
  const rootDir = options.root;
  if (!rootDir) throw new SearchError('A root directory is required to read DESIGN.md bodies', 'USAGE');
  const filters = normalizeFilters(options);
  const terms = tokenizeQuery(options.query);
  const limit = options.limit === undefined || options.limit === null ? 10 : Number(options.limit);
  if (!Number.isInteger(limit) || limit < 1) throw new SearchError('limit must be a positive integer', 'USAGE');
  const any = Boolean(options.any);
  const hasFilters = Boolean(filters.category || filters.tone || filters.color || filters.font);
  if (terms.length === 0 && !hasFilters) {
    throw new SearchError('Provide a search query or at least one filter (--category, --tone, --color, --font).', 'USAGE');
  }

  const bodyCache = new Map();
  const results = [];

  for (const brand of index.brands) {
    if (!matchesFilters(brand, filters)) continue;
    const body = readBody(rootDir, brand, bodyCache);
    const paletteText = [...Object.keys(brand.colors ?? {}), ...(brand.palette ?? [])].join(' ').toLowerCase();
    const fields = [
      { name: 'name', weight: 6, text: String(brand.name ?? '').toLowerCase() },
      { name: 'slug', weight: 5, text: String(brand.slug ?? '').toLowerCase() },
      { name: 'category', weight: 3, text: String(brand.category ?? '').toLowerCase() },
      { name: 'description', weight: 2.5, text: `${brand.description ?? ''} ${brand.frontMatterDescription ?? ''}`.toLowerCase() },
      { name: 'colors', weight: 1.5, text: paletteText },
      { name: 'fonts', weight: 2, text: (brand.fonts ?? []).join(' ').toLowerCase() },
      { name: 'headings', weight: 1.2, text: (brand.headings ?? []).join(' ').toLowerCase() },
      { name: 'body', weight: 0.6, text: body.toLowerCase() },
    ];

    let score = 0;
    const matchedTerms = [];
    const matchedIn = new Set();
    let termHits = 0;

    for (const term of terms) {
      let hit = false;
      for (const field of fields) {
        const count = countOccurrences(field.text, term);
        if (count === 0) continue;
        hit = true;
        matchedIn.add(field.name);
        score += field.weight * (1 + Math.log2(1 + count));
        if (field.name === 'colors' && term.startsWith('#')) score += 6;
      }
      if (hit) {
        termHits += 1;
        matchedTerms.push(term);
      }
    }

    if (terms.length > 0) {
      if (any ? termHits === 0 : termHits !== terms.length) continue;
      const phrase = String(options.query ?? '').trim().toLowerCase();
      if (phrase.length >= 3) {
        if (fields[0].text.includes(phrase)) score += 3;
        if (fields[3].text.includes(phrase)) score += 2;
        if (fields[7].text.includes(phrase)) score += 1;
      }
    }

    results.push({
      slug: brand.slug,
      name: brand.name,
      category: brand.category,
      url: brand.url,
      path: brand.path,
      tone: brand.tone,
      score: Math.round(score * 100) / 100,
      primaryColor: brand.primaryColor,
      background: brand.background,
      paletteSize: brand.paletteSize,
      fonts: (brand.fonts ?? []).slice(0, 4),
      description: brand.description,
      snippet: buildSnippet(brand, body, terms),
      matchedTerms,
      matchedIn: [...matchedIn],
      listedInReadme: brand.listedInReadme,
    });
  }

  results.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return {
    query: options.query ?? '',
    filters: {
      category: filters.category,
      tone: filters.tone,
      color: filters.color,
      font: filters.font,
    },
    totalMatches: results.length,
    results: results.slice(0, limit),
  };
}

export function listBrands(index, options = {}) {
  const filters = normalizeFilters(options);
  const limit = options.limit === undefined || options.limit === null ? null : Number(options.limit);
  if (limit !== null && (!Number.isInteger(limit) || limit < 1)) throw new SearchError('limit must be a positive integer', 'USAGE');
  let brands = index.brands.filter((brand) => matchesFilters(brand, filters));
  brands = brands.map((brand) => ({
    slug: brand.slug,
    name: brand.name,
    category: brand.category,
    tone: brand.tone,
    url: brand.url,
    path: brand.path,
    primaryColor: brand.primaryColor,
    fonts: (brand.fonts ?? []).slice(0, 3),
    listedInReadme: brand.listedInReadme,
  }));
  brands.sort((a, b) => a.name.localeCompare(b.name));
  return limit === null ? brands : brands.slice(0, limit);
}

export function findBrand(index, slug) {
  const wanted = String(slug ?? '').trim().toLowerCase();
  return index.brands.find((brand) => brand.slug.toLowerCase() === wanted) ?? null;
}
