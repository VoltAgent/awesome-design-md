import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { extractFrontMatter } from './frontmatter.mjs';
import {
  deltaE,
  normalizeHex,
  relativeLuminance,
  round,
} from './color.mjs';

export class CompareError extends Error {
  constructor(message, code = 'COMPARE_ERROR') {
    super(message);
    this.name = 'CompareError';
    this.code = code;
  }
}

export const METRIC_WEIGHTS = {
  palette: 0.45,
  typography: 0.2,
  radii: 0.15,
  spacing: 0.1,
  components: 0.1,
};

const GENERIC_FAMILIES = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui',
  'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong',
  'inherit', 'initial', 'unset', 'revert',
]);

const DARK_TONE_RE = /\b(dark-first|dark mode|dark canvas|dark theme|dark dashboard|dark background|dark ui|dark interface|dark chrome|dark shell|dark cinematic|dark surface|dark pages?|near-black canvas|near-black background|black canvas|black background|void-black|pitch-black|midnight|deep-black|pure black)\b/gi;
const LIGHT_TONE_RE = /\b(light-first|light mode|light canvas|light theme|white canvas|white background|cream canvas|cream background|paper-white|paper white|ivory paper|off-white paper|bright white|white page|white shell|light surface|cream paper|warm ivory|warm cream|parchment|stark white)\b/gi;

const LIGHT_BG_KEYS = ['canvas-light', 'canvas-cream', 'surface-canvas-light', 'canvas-cool'];
const DARK_BG_KEYS = ['canvas-dark', 'canvas-night', 'surface-canvas-dark'];
const FONT_SAMPLE = 'Almost before we knew it, we had left the ground.';

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cleanFontFamilies(raw) {
  if (typeof raw !== 'string') return [];
  const families = [];
  for (const part of raw.split(',')) {
    const name = part.trim().replace(/^["']|["']$/g, '').trim();
    if (!name) continue;
    const lowered = name.toLowerCase();
    if (GENERIC_FAMILIES.has(lowered) || lowered.startsWith('-apple-system') || lowered === 'blinkmacsystemfont') continue;
    if (!families.includes(name)) families.push(name);
  }
  return families;
}

export function parseCssLengthToPx(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (value === null || value === undefined) return null;
  const text = String(value).trim().toLowerCase();
  const match = /^(-?\d+(?:\.\d+)?)(px|rem|em|pt)?$/.exec(text);
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = match[2] ?? '';
  if (unit === '' || unit === 'px') return amount;
  if (unit === 'rem' || unit === 'em') return amount * 16;
  if (unit === 'pt') return amount * (4 / 3);
  return null;
}

function keywordTone(text) {
  if (!text) return 'unknown';
  const dark = (text.match(DARK_TONE_RE) ?? []).length;
  const light = (text.match(LIGHT_TONE_RE) ?? []).length;
  if (dark > light) return 'dark';
  if (light > dark) return 'light';
  return 'unknown';
}

export function slugToName(slug) {
  return String(slug)
    .split(/[-_.]/)
    .filter(Boolean)
    .map((part) => {
      if (part.length <= 2) return part.toUpperCase();
      return part.replace(/^(\d*)([a-z])/, (match, digits, letter) => `${digits}${letter.toUpperCase()}`);
    })
    .join(' ');
}

function cleanFrontMatterName(raw) {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[-_ ]+(?:inspired[-_ ]+)?design[-_ ]+(?:analysis|md)$/i, '')
    .replace(/[-_ ]+analysis$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim();
}

function displayNameFor(slug, data, readme) {
  const fromReadme = readme?.bySlug?.get(slug);
  if (fromReadme?.name) return fromReadme.name;
  const cleaned = cleanFrontMatterName(data?.name);
  if (cleaned && /^[\x20-\x7E]+$/.test(cleaned)) return cleaned;
  return slugToName(slug);
}

function extractPaletteFromMarkdown(text) {
  const counts = new Map();
  const order = [];
  const re = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])/g;
  let match;
  while ((match = re.exec(text)) !== null) {
    const hex = normalizeHex(match[0]);
    if (!hex) continue;
    if (!counts.has(hex)) {
      counts.set(hex, 0);
      order.push(hex);
    }
    counts.set(hex, counts.get(hex) + 1);
  }
  let dominant = null;
  let best = -1;
  for (const hex of order) {
    const count = counts.get(hex);
    if (count > best) {
      best = count;
      dominant = hex;
    }
  }
  return { palette: order, counts, dominant };
}

function legacyFonts(body) {
  const fonts = [];
  const headings = [...body.matchAll(/^##\s+(.+?)\s*$/gm)];
  const section = headings.find((match) => /typography|font/i.test(match[1]));
  if (!section) return fonts;
  const start = section.index + section[0].length;
  const next = headings.find((match) => match.index > section.index);
  const text = body.slice(start, next ? next.index : body.length);
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*[-*]\s+\*\*[^*]+\*\*:\s*`([^`]+)`/.exec(line);
    if (!match) continue;
    const candidate = match[1].trim();
    if (!candidate || candidate.startsWith('#') || /\d+px/.test(candidate)) continue;
    for (const family of cleanFontFamilies(candidate.split(/\bfallbacks?\b/i)[0])) {
      if (!fonts.includes(family)) fonts.push(family);
    }
  }
  return fonts;
}

/**
 * Parse the README Collection into a slug -> { name, category, url } lookup.
 */
export function readReadmeBrands(rootDir) {
  const readmePath = join(rootDir, 'README.md');
  const map = new Map();
  if (!existsSync(readmePath)) return { bySlug: map };
  const lines = readFileSync(readmePath, 'utf8').split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Collection\s*$/.test(line.trim()));
  if (start === -1) return { bySlug: map };
  let category = 'Uncategorized';
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^##\s+/.test(line)) break;
    const heading = /^###\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) {
      category = heading[1].trim();
      continue;
    }
    const entry = /^-\s+\[\*\*(.+?)\*\*\]\((.+?)\)\s+-\s+(.+?)\s*$/.exec(line);
    if (!entry) continue;
    const slugMatch = /getdesign\.md\/([^/]+)\/design-md/i.exec(entry[2]);
    const slug = slugMatch ? slugMatch[1].toLowerCase() : null;
    if (slug && !map.has(slug)) map.set(slug, { name: entry[1].trim(), category, url: entry[2].trim(), description: entry[3].trim() });
  }
  return { bySlug: map };
}

export function resolveBrandInput(input, rootDir) {
  let stats = null;
  try {
    stats = statSync(input);
  } catch {
    stats = null;
  }
  if (stats?.isFile()) {
    const parent = dirname(input);
    return { file: input, slug: basename(parent) };
  }
  if (stats?.isDirectory()) {
    const file = join(input, 'DESIGN.md');
    try {
      if (statSync(file).isFile()) return { file, slug: basename(input) };
    } catch {
      // fall through
    }
    throw new CompareError(`No DESIGN.md found in directory: ${input}`, 'NOT_FOUND');
  }
  if (/[\\/]/.test(input) || input.endsWith('.md')) {
    throw new CompareError(`Path does not exist: ${input}`, 'NOT_FOUND');
  }
  const candidate = join(rootDir, 'design-md', input, 'DESIGN.md');
  try {
    if (statSync(candidate).isFile()) return { file: candidate, slug: input };
  } catch {
    // fall through
  }
  throw new CompareError(`Unknown brand or path "${input}". Try a slug from design-md/ or a path to a DESIGN.md file.`, 'NOT_FOUND');
}

function inferTone(normalizedColors, text, palette, dominant) {
  const canvas = normalizedColors.canvas;
  if (canvas) {
    return { background: canvas, tone: relativeLuminance(canvas) >= 0.45 ? 'light' : 'dark' };
  }
  const lightKey = LIGHT_BG_KEYS.find((key) => normalizedColors[key]);
  const darkKey = DARK_BG_KEYS.find((key) => normalizedColors[key]);
  if (lightKey || darkKey) {
    let tone = keywordTone(text);
    if (tone === 'unknown' && lightKey && !darkKey) tone = 'light';
    if (tone === 'unknown' && darkKey && !lightKey) tone = 'dark';
    if (tone === 'dark' && darkKey) return { background: normalizedColors[darkKey], tone };
    if (tone === 'light' && lightKey) return { background: normalizedColors[lightKey], tone };
    const fallbackKey = darkKey ?? lightKey;
    const background = normalizedColors[fallbackKey];
    return { background, tone: tone === 'unknown' ? (relativeLuminance(background) >= 0.45 ? 'light' : 'dark') : tone };
  }
  const fromText = keywordTone(text);
  if (fromText !== 'unknown') {
    let background = null;
    for (const entry of palette) {
      const lum = relativeLuminance(entry.hex);
      if (lum === null) continue;
      if (fromText === 'light' && lum >= 0.75) {
        background = entry.hex;
        break;
      }
      if (fromText === 'dark' && lum <= 0.12) {
        background = entry.hex;
        break;
      }
    }
    return { background, tone: fromText };
  }
  const anchor = dominant ?? (palette.find((entry) => ['primary', 'background', 'canvas'].includes(entry.key)) ?? palette[0])?.hex ?? null;
  if (!anchor) return { background: null, tone: 'unknown' };
  const lum = relativeLuminance(anchor);
  return { background: null, tone: lum !== null && lum >= 0.45 ? 'light' : 'dark' };
}

/**
 * Parse one DESIGN.md into a comparison-ready design system object.
 */
export function parseBrandDesign(source, options = {}) {
  const slug = options.slug ?? 'unknown';
  const path = options.path ?? `design-md/${slug}/DESIGN.md`;
  const readme = options.readme ?? null;
  const front = extractFrontMatter(source);
  const legacy = front.status === 'missing';
  const fallback = front.status !== 'ok';
  const frontOk = !fallback;
  const data = frontOk ? front.data : {};
  const body = frontOk ? front.body : source;

  const rawColors = frontOk && isPlainObject(data.colors) ? data.colors : {};
  const normalizedColors = {};
  const colorEntries = [];
  const palette = [];
  const seenHex = new Set();
  for (const [key, raw] of Object.entries(rawColors)) {
    const hex = normalizeHex(raw);
    if (!hex) continue;
    normalizedColors[key] = hex;
    colorEntries.push({ key, raw: String(raw).trim(), hex });
    if (!seenHex.has(hex)) {
      seenHex.add(hex);
      palette.push({ key, hex });
    }
  }
  let paletteSource = 'front-matter';
  let dominantHex = null;
  if (palette.length === 0) {
    paletteSource = 'markdown';
    const extracted = extractPaletteFromMarkdown(fallback ? source : body);
    extracted.palette.forEach((hex, index) => palette.push({ key: `inline-${index + 1}`, hex }));
    dominantHex = extracted.dominant;
  } else {
    dominantHex = normalizedColors.primary ?? palette[0]?.hex ?? null;
  }

  const typography = [];
  const fonts = [];
  const rawTypography = frontOk && isPlainObject(data.typography) ? data.typography : {};
  for (const [key, token] of Object.entries(rawTypography)) {
    if (!isPlainObject(token)) continue;
    const families = cleanFontFamilies(token.fontFamily);
    for (const family of families) {
      if (!fonts.includes(family)) fonts.push(family);
    }
    typography.push({
      key,
      family: families[0] ?? null,
      families,
      fontFamilyRaw: token.fontFamily !== undefined ? String(token.fontFamily).trim() : null,
      fontSizeRaw: token.fontSize !== undefined ? String(token.fontSize).trim() : null,
      fontSizePx: parseCssLengthToPx(token.fontSize),
      fontWeightRaw: token.fontWeight !== undefined ? String(token.fontWeight).trim() : null,
      lineHeightRaw: token.lineHeight !== undefined ? String(token.lineHeight).trim() : null,
      letterSpacingRaw: token.letterSpacing !== undefined ? String(token.letterSpacing).trim() : null,
    });
  }
  if (fallback) {
    for (const family of legacyFonts(body)) if (!fonts.includes(family)) fonts.push(family);
  }

  let displayFont = null;
  let displaySize = -1;
  let bodyFont = null;
  let bodyFontExact = null;
  for (const token of typography) {
    if (token.family && token.fontSizePx !== null && token.fontSizePx > displaySize) {
      displaySize = token.fontSizePx;
      displayFont = token.family;
    }
    if (token.family) {
      if (token.key.toLowerCase() === 'body') bodyFontExact = token.family;
      else if (!bodyFont && /^body(?:$|-|_)/i.test(token.key)) bodyFont = token.family;
    }
  }
  if (!displayFont) displayFont = fonts[0] ?? null;
  bodyFont = bodyFontExact ?? bodyFont ?? fonts.find((family) => family !== displayFont) ?? fonts[0] ?? null;

  const scaleFrom = (group) => {
    const out = {};
    if (isPlainObject(group)) {
      for (const [key, raw] of Object.entries(group)) {
        out[key] = { raw: String(raw).trim(), px: parseCssLengthToPx(raw) };
      }
    }
    return out;
  };

  const description = frontOk && data.description !== undefined ? String(data.description) : '';
  const toneText = `${description} ${body.slice(0, 4000)}`;
  const toneInfo = inferTone(normalizedColors, toneText, palette, dominantHex);

  const readmeEntry = readme?.bySlug?.get(slug) ?? null;
  const componentsRaw = frontOk && isPlainObject(data.components) ? data.components : {};

  return {
    slug,
    name: displayNameFor(slug, data, readme),
    category: readmeEntry?.category ?? 'Uncategorized',
    url: readmeEntry?.url ?? `https://getdesign.md/${slug}/design-md`,
    path,
    legacy,
    fallback,
    frontMatterStatus: front.status,
    tone: toneInfo.tone,
    background: toneInfo.background,
    primaryColor: dominantHex,
    paletteSource,
    palette,
    colorEntries,
    nonHexColorCount: Object.keys(rawColors).length - colorEntries.length,
    typography,
    fonts,
    displayFont,
    bodyFont,
    rounded: scaleFrom(frontOk ? data.rounded : null),
    spacing: scaleFrom(frontOk ? data.spacing : null),
    components: Object.keys(componentsRaw),
  };
}

export function brandCard(brand) {
  return {
    slug: brand.slug,
    name: brand.name,
    category: brand.category,
    url: brand.url,
    path: brand.path,
    tone: brand.tone,
    background: brand.background,
    primaryColor: brand.primaryColor,
    paletteSource: brand.paletteSource,
    legacy: brand.legacy,
    fallback: brand.fallback,
    fonts: brand.fonts,
    displayFont: brand.displayFont,
    bodyFont: brand.bodyFont,
    paletteSize: brand.palette.length,
    palette: brand.palette,
    typography: brand.typography,
    rounded: brand.rounded,
    spacing: brand.spacing,
    componentCount: brand.components.length,
  };
}

export function loadBrand(input, options = {}) {
  const rootDir = options.root ?? process.cwd();
  const { file, slug } = resolveBrandInput(input, rootDir);
  const readme = options.readme ?? readReadmeBrands(rootDir);
  const source = readFileSync(file, 'utf8');
  return parseBrandDesign(source, { slug, path: `design-md/${slug}/DESIGN.md`, readme });
}

export function loadAllBrands(rootDir) {
  const designDir = join(rootDir, 'design-md');
  if (!existsSync(designDir)) throw new CompareError(`No design-md directory found under ${rootDir}`, 'NOT_FOUND');
  const readme = readReadmeBrands(rootDir);
  const slugs = readdirSync(designDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const brands = [];
  for (const slug of slugs) {
    const file = join(designDir, slug, 'DESIGN.md');
    try {
      if (!statSync(file).isFile()) continue;
    } catch {
      continue;
    }
    brands.push(parseBrandDesign(readFileSync(file, 'utf8'), { slug, path: `design-md/${slug}/DESIGN.md`, readme }));
  }
  return brands;
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export function comparePalettes(a, b) {
  if (a.palette.length === 0 || b.palette.length === 0) {
    return { available: false, reason: 'one or both designs have no hex colors to compare' };
  }
  const nearestFrom = (source, target) => source.palette.map((entry) => {
    let best = null;
    for (const candidate of target.palette) {
      const distance = deltaE(entry.hex, candidate.hex);
      if (distance === null) continue;
      if (!best || distance < best.deltaE) best = { a: entry, b: candidate, deltaE: distance };
    }
    return best;
  }).filter(Boolean);
  const forward = nearestFrom(a, b);
  const backward = nearestFrom(b, a);
  const avgForward = forward.reduce((sum, pair) => sum + pair.deltaE, 0) / forward.length;
  const avgBackward = backward.reduce((sum, pair) => sum + pair.deltaE, 0) / backward.length;
  const averageNearest = (avgForward + avgBackward) / 2;
  const similarity = round(Math.max(0, Math.min(100, 100 - averageNearest)), 1);

  const setB = new Set(b.palette.map((entry) => entry.hex));
  const sharedColors = a.palette.map((entry) => entry.hex).filter((hex) => setB.has(hex));

  const pairSeen = new Set();
  const closestPairs = [];
  for (const pair of [...forward, ...backward]) {
    const key = [pair.a.hex, pair.b.hex].sort().join('|');
    if (pairSeen.has(key)) continue;
    pairSeen.add(key);
    closestPairs.push({
      a: { key: pair.a.key, hex: pair.a.hex },
      b: { key: pair.b.key, hex: pair.b.hex },
      deltaE: round(pair.deltaE, 2),
    });
  }
  closestPairs.sort((x, y) => x.deltaE - y.deltaE || x.a.hex.localeCompare(y.a.hex));

  const primaryDelta = a.primaryColor && b.primaryColor ? round(deltaE(a.primaryColor, b.primaryColor), 2) : null;

  return {
    available: true,
    similarity,
    averageNearestDeltaE: round(averageNearest, 2),
    sharedColors,
    exactSharedCount: sharedColors.length,
    paletteSizes: { a: a.palette.length, b: b.palette.length },
    closestPairs: closestPairs.slice(0, 6),
    primary: { a: a.primaryColor, b: b.primaryColor, deltaE: primaryDelta },
  };
}

export function compareTypography(a, b) {
  if (a.typography.length === 0 || b.typography.length === 0) {
    return { available: false, reason: 'typography tokens are only available for both front-matter designs' };
  }
  const familyMap = (brand) => {
    const map = new Map();
    for (const token of brand.typography) {
      for (const family of token.families) {
        const key = family.toLowerCase();
        if (!map.has(key)) map.set(key, family);
      }
    }
    return map;
  };
  const mapA = familyMap(a);
  const mapB = familyMap(b);
  const sharedKeys = [...mapA.keys()].filter((key) => mapB.has(key));
  const unionKeys = new Set([...mapA.keys(), ...mapB.keys()]);
  const fontJaccard = unionKeys.size === 0 ? 0 : sharedKeys.length / unionKeys.size;
  const sharedFonts = sharedKeys.map((key) => mapA.get(key)).sort((x, y) => x.localeCompare(y));
  const onlyAFonts = [...mapA.keys()].filter((key) => !mapB.has(key)).map((key) => mapA.get(key)).sort();
  const onlyBFonts = [...mapB.keys()].filter((key) => !mapA.has(key)).map((key) => mapB.get(key)).sort();

  const sizesOf = (brand) => brand.typography.map((token) => token.fontSizePx).filter((value) => value !== null && Number.isFinite(value));
  const sizesA = sizesOf(a);
  const sizesB = sizesOf(b);
  const rangeOf = (sizes) => (sizes.length === 0 ? null : { min: round(Math.min(...sizes), 2), max: round(Math.max(...sizes), 2), count: sizes.length });
  const rangeA = rangeOf(sizesA);
  const rangeB = rangeOf(sizesB);
  let sizeRangeSimilarity = null;
  if (rangeA && rangeB) {
    const maxDiff = Math.abs(rangeA.max - rangeB.max) / Math.max(rangeA.max, rangeB.max, 1);
    const minDiff = Math.abs(rangeA.min - rangeB.min) / Math.max(rangeA.min, rangeB.min, 1);
    sizeRangeSimilarity = round(clamp01(1 - (maxDiff + minDiff) / 2) * 100, 1);
  }

  const components = [fontJaccard * 100];
  if (sizeRangeSimilarity !== null) components.push(sizeRangeSimilarity);
  const similarity = round(components.reduce((sum, value) => sum + value, 0) / components.length, 1);

  return {
    available: true,
    similarity,
    fontSimilarity: round(fontJaccard * 100, 1),
    sizeRangeSimilarity,
    sharedFonts,
    onlyAFonts,
    onlyBFonts,
    displayFont: { a: a.displayFont, b: b.displayFont, same: normalizeFont(a.displayFont) === normalizeFont(b.displayFont) },
    bodyFont: { a: a.bodyFont, b: b.bodyFont, same: normalizeFont(a.bodyFont) === normalizeFont(b.bodyFont) },
    sizeRange: { a: rangeA, b: rangeB },
  };
}

function normalizeFont(name) {
  return typeof name === 'string' ? name.trim().toLowerCase() : '';
}

function compareNumericScale(scaleA, scaleB, label) {
  const keysA = Object.keys(scaleA);
  const keysB = Object.keys(scaleB);
  if (keysA.length === 0 || keysB.length === 0) {
    return { available: false, reason: `${label} tokens are only available for both front-matter designs` };
  }
  const keys = [...new Set([...keysA, ...keysB])].sort();
  const differences = [];
  const rows = [];
  let total = 0;
  for (const key of keys) {
    const a = scaleA[key] ?? null;
    const b = scaleB[key] ?? null;
    let similarity = 0;
    if (a && b) {
      if (a.px !== null && b.px !== null) {
        similarity = a.px === b.px ? 1 : clamp01(1 - Math.abs(a.px - b.px) / Math.max(Math.abs(a.px), Math.abs(b.px), 1));
      } else {
        similarity = a.raw.toLowerCase() === b.raw.toLowerCase() ? 1 : 0;
      }
    }
    total += similarity;
    rows.push({ key, a: a?.raw ?? null, b: b?.raw ?? null, similarity: round(similarity * 100, 1) });
    if (a?.raw !== b?.raw) {
      differences.push({
        key,
        a: a?.raw ?? null,
        b: b?.raw ?? null,
        deltaPx: a?.px !== null && b?.px !== null && a?.px !== undefined && b?.px !== undefined ? round(b.px - a.px, 2) : null,
      });
    }
  }
  return {
    available: true,
    similarity: round((total / keys.length) * 100, 1),
    sharedKeys: keysA.filter((key) => keysB.includes(key)).sort(),
    keys,
    rows,
    differences,
  };
}

export function compareComponents(a, b) {
  if (a.components.length === 0 || b.components.length === 0) {
    return { available: false, reason: 'component tokens are only available for both front-matter designs' };
  }
  const setA = new Set(a.components);
  const setB = new Set(b.components);
  const shared = a.components.filter((name) => setB.has(name)).sort();
  const onlyA = a.components.filter((name) => !setB.has(name)).sort();
  const onlyB = b.components.filter((name) => !setA.has(name)).sort();
  const union = new Set([...setA, ...setB]);
  return {
    available: true,
    similarity: round((shared.length / union.size) * 100, 1),
    shared,
    onlyA,
    onlyB,
    counts: { a: a.components.length, b: b.components.length, shared: shared.length },
  };
}

/**
 * Compare two parsed design systems.
 */
export function compareBrands(a, b) {
  const palette = comparePalettes(a, b);
  const typography = compareTypography(a, b);
  const radii = compareNumericScale(a.rounded, b.rounded, 'radius');
  const spacing = compareNumericScale(a.spacing, b.spacing, 'spacing');
  const components = compareComponents(a, b);

  const metrics = { palette, typography, radii, spacing, components };
  const breakdown = [];
  let weightedSum = 0;
  let weightTotal = 0;
  for (const [metric, weight] of Object.entries(METRIC_WEIGHTS)) {
    const result = metrics[metric];
    const available = Boolean(result.available);
    const score = available ? result.similarity : null;
    const contribution = available ? score * weight : null;
    if (available) {
      weightedSum += score * weight;
      weightTotal += weight;
    }
    breakdown.push({
      metric,
      weight,
      available,
      score,
      weightedContribution: available ? round(contribution, 2) : null,
    });
  }
  const overallSimilarity = weightTotal === 0 ? null : round(weightedSum / weightTotal, 1);

  return {
    tool: 'design-md-compare',
    version: 1,
    a: brandCard(a),
    b: brandCard(b),
    overallSimilarity,
    coverage: round(weightTotal, 2),
    paletteOnly: weightTotal > 0 && !typography.available && !radii.available && !spacing.available && !components.available,
    toneMatch: a.tone === b.tone && a.tone !== 'unknown',
    tone: { a: a.tone, b: b.tone },
    breakdown,
    palette,
    typography,
    radii,
    spacing,
    components,
  };
}

export function nearestBrands(target, brands, options = {}) {
  const limit = options.limit ?? 5;
  if (!Number.isInteger(limit) || limit < 1) throw new CompareError('limit must be a positive integer', 'USAGE');
  const results = [];
  for (const brand of brands) {
    if (brand.slug === target.slug) continue;
    const comparison = compareBrands(target, brand);
    const coverage = comparison.coverage;
    const rankScore = comparison.overallSimilarity === null ? null : round(comparison.overallSimilarity * coverage, 1);
    results.push({
      slug: brand.slug,
      name: brand.name,
      category: brand.category,
      url: brand.url,
      overallSimilarity: comparison.overallSimilarity,
      coverage,
      rankScore,
      paletteSimilarity: comparison.palette.available ? comparison.palette.similarity : null,
      sharedColors: comparison.palette.available ? comparison.palette.sharedColors : [],
      toneMatch: comparison.toneMatch,
      legacy: brand.legacy,
      fallback: brand.fallback,
    });
  }
  results.sort((x, y) => (y.rankScore ?? -1) - (x.rankScore ?? -1)
    || (y.overallSimilarity ?? -1) - (x.overallSimilarity ?? -1)
    || x.name.localeCompare(y.name));
  return { brand: brandCard(target), results: results.slice(0, limit) };
}

export function paletteMatches(color, brands, options = {}) {
  const normalized = normalizeHex(color);
  if (!normalized) throw new CompareError(`Invalid color "${color}". Expected a hex value such as #3ecf8e.`, 'USAGE');
  const limit = options.limit ?? 5;
  if (!Number.isInteger(limit) || limit < 1) throw new CompareError('limit must be a positive integer', 'USAGE');
  const results = [];
  for (const brand of brands) {
    if (brand.palette.length === 0) continue;
    let best = null;
    let close = 0;
    for (const entry of brand.palette) {
      const distance = deltaE(normalized, entry.hex);
      if (distance === null) continue;
      if (distance <= 10) close += 1;
      if (!best || distance < best.deltaE) best = { key: entry.key, hex: entry.hex, deltaE: distance };
    }
    if (!best) continue;
    results.push({
      slug: brand.slug,
      name: brand.name,
      category: brand.category,
      url: brand.url,
      closest: { key: best.key, hex: best.hex, deltaE: round(best.deltaE, 2) },
      matchScore: round(Math.max(0, 100 - best.deltaE), 1),
      closeColors: close,
      paletteSize: brand.palette.length,
      legacy: brand.legacy,
      fallback: brand.fallback,
    });
  }
  results.sort((x, y) => x.closest.deltaE - y.closest.deltaE || y.closeColors - x.closeColors || x.name.localeCompare(y.name));
  return { color: normalized, results: results.slice(0, limit) };
}

/* ----------------------------- Markdown output ----------------------------- */

function md(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function toneLabel(card) {
  const bg = card.background ? `, bg \`${card.background}\`` : '';
  return `${card.tone}${bg}`;
}

function metricRow(entry) {
  return `| ${entry.metric} | ${Math.round(entry.weight * 100)}% | ${entry.available ? entry.score : 'n/a'} | ${entry.available ? `+${entry.weightedContribution}` : '—'} |`;
}

export function renderMarkdown(comparison) {
  const { a, b } = comparison;
  const lines = [];
  lines.push(`# Design System Comparison: ${a.name} vs ${b.name}`, '');
  const overall = comparison.overallSimilarity === null ? 'n/a' : `${comparison.overallSimilarity} / 100`;
  lines.push(`**Overall similarity: ${overall}** · Tone: ${a.tone} vs ${b.tone} (${comparison.toneMatch ? 'match' : 'different'})${comparison.paletteOnly ? ' · palette-only comparison (legacy or missing token groups)' : ''}`, '');

  lines.push('## At a glance', '', `| | ${md(a.name)} | ${md(b.name)} |`, '| --- | --- | --- |');
  lines.push(`| Category | ${md(a.category)} | ${md(b.category)} |`);
  lines.push(`| Tone | ${toneLabel(a)} | ${toneLabel(b)} |`);
  lines.push(`| Primary color | \`${a.primaryColor ?? '—'}\` | \`${b.primaryColor ?? '—'}\` |`);
  lines.push(`| Palette size | ${a.paletteSize} | ${b.paletteSize} |`);
  lines.push(`| Display font | ${md(a.displayFont ?? '—')} | ${md(b.displayFont ?? '—')} |`);
  lines.push(`| Body font | ${md(a.bodyFont ?? '—')} | ${md(b.bodyFont ?? '—')} |`);
  lines.push(`| Components | ${a.componentCount} | ${b.componentCount} |`);
  const formatLabel = (card) => (card.fallback ? (card.legacy ? 'legacy markdown' : 'markdown fallback (front matter error)') : 'front matter');
  lines.push(`| Format | ${formatLabel(a)} | ${formatLabel(b)} |`);
  lines.push(`| Source | [\`${a.path}\`](${a.url}) | [\`${b.path}\`](${b.url}) |`, '');

  lines.push('## Similarity breakdown', '', '| Metric | Weight | Score | Contribution |', '| --- | --- | --- | --- |');
  for (const entry of comparison.breakdown) lines.push(metricRow(entry));
  lines.push(`| **Overall** | 100% | **${overall}** | |`, '');

  lines.push('## Palette', '');
  if (!comparison.palette.available) {
    lines.push(`Not available: ${comparison.palette.reason}.`, '');
  } else {
    const p = comparison.palette;
    lines.push(`- Palette similarity: **${p.similarity} / 100** (average nearest-neighbor ΔE: ${p.averageNearestDeltaE})`);
    lines.push(`- Exact shared colors: ${p.sharedColors.length ? p.sharedColors.map((hex) => `\`${hex}\``).join(', ') : 'none'}`);
    if (p.primary.deltaE !== null) lines.push(`- Primary colors: \`${p.primary.a}\` vs \`${p.primary.b}\` (ΔE ${p.primary.deltaE})`);
    lines.push('');
    if (p.closestPairs.length > 0) {
      lines.push('| Closest pairs | A | B | ΔE |', '| --- | --- | --- | --- |');
      for (const pair of p.closestPairs) {
        lines.push(`| ${md(pair.a.key)} → ${md(pair.b.key)} | \`${pair.a.hex}\` | \`${pair.b.hex}\` | ${pair.deltaE} |`);
      }
      lines.push('');
    }
  }

  lines.push('## Typography', '');
  if (!comparison.typography.available) {
    lines.push(`Not available: ${comparison.typography.reason}.`, '');
  } else {
    const t = comparison.typography;
    lines.push(`- Typography similarity: **${t.similarity} / 100** (font Jaccard: ${t.fontSimilarity}, size range similarity: ${t.sizeRangeSimilarity ?? 'n/a'})`);
    lines.push(`- Display font: ${md(t.displayFont.a ?? '—')} vs ${md(t.displayFont.b ?? '—')} (${t.displayFont.same ? 'same' : 'different'})`);
    lines.push(`- Body font: ${md(t.bodyFont.a ?? '—')} vs ${md(t.bodyFont.b ?? '—')} (${t.bodyFont.same ? 'same' : 'different'})`);
    lines.push(`- Shared fonts: ${t.sharedFonts.length ? t.sharedFonts.map(md).join(', ') : 'none'}`);
    const range = (r) => (r ? `${r.min}px–${r.max}px (${r.count} sizes)` : 'n/a');
    lines.push(`- Size range: ${range(t.sizeRange.a)} vs ${range(t.sizeRange.b)}`, '');
  }

  for (const [title, metric, label] of [['Radii', comparison.radii, 'radius'], ['Spacing', comparison.spacing, 'spacing']]) {
    lines.push(`## ${title}`, '');
    if (!metric.available) {
      lines.push(`Not available: ${metric.reason}.`, '');
      continue;
    }
    lines.push(`- ${title} similarity: **${metric.similarity} / 100** (${metric.sharedKeys.length} shared keys of ${metric.keys.length})`);
    if (metric.differences.length === 0) {
      lines.push(`- Every ${label} key matches.`, '');
    } else {
      lines.push('', `| ${label} token | ${md(a.name)} | ${md(b.name)} | Δpx |`, '| --- | --- | --- | --- |');
      for (const diff of metric.differences) {
        lines.push(`| ${md(diff.key)} | ${diff.a === null ? '—' : `\`${diff.a}\``} | ${diff.b === null ? '—' : `\`${diff.b}\``} | ${diff.deltaPx === null ? '—' : diff.deltaPx} |`);
      }
      lines.push('');
    }
  }

  lines.push('## Components', '');
  if (!comparison.components.available) {
    lines.push(`Not available: ${comparison.components.reason}.`, '');
  } else {
    const c = comparison.components;
    lines.push(`- Component similarity: **${c.similarity} / 100** (${c.counts.shared} shared of ${c.counts.a} vs ${c.counts.b})`);
    lines.push(`- Shared: ${c.shared.length ? c.shared.map((name) => `\`${name}\``).join(', ') : 'none'}`);
    lines.push(`- Only ${md(a.name)}: ${c.onlyA.length ? c.onlyA.map((name) => `\`${name}\``).join(', ') : 'none'}`);
    lines.push(`- Only ${md(b.name)}: ${c.onlyB.length ? c.onlyB.map((name) => `\`${name}\``).join(', ') : 'none'}`, '');
  }

  lines.push('---', `Generated by \`tools/design-md-compare\` from \`${a.path}\` and \`${b.path}\`.`, '');
  return lines.join('\n');
}

export function renderNearestMarkdown(payload) {
  const lines = [
    `# Design systems nearest to ${payload.brand.name}`,
    '',
    `Source: \`${payload.brand.path}\` · tone: ${payload.brand.tone} · ${payload.brand.paletteSize} palette colors`,
    '',
    '| # | Brand | Category | Rank score | Overall | Coverage | Palette | Shared colors | Tone match |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ];
  payload.results.forEach((row, index) => {
    lines.push(`| ${index + 1} | [${md(row.name)}](${row.url}) | ${md(row.category)} | ${row.rankScore ?? 'n/a'} | ${row.overallSimilarity ?? 'n/a'} | ${row.coverage} | ${row.paletteSimilarity ?? 'n/a'} | ${row.sharedColors.length} | ${row.toneMatch ? 'yes' : 'no'} |`);
  });
  lines.push('', 'Rank score = overall × coverage (share of the 5 metrics available on both sides), so palette-only fallbacks do not outrank full comparisons. Scores are 0–100.', '');
  return lines.join('\n');
}

export function renderPaletteMarkdown(payload) {
  const lines = [
    `# Design systems closest to ${payload.color}`,
    '',
    '| # | Brand | Closest color | Token | ΔE | Match score | Colors within ΔE 10 | Palette size |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ];
  payload.results.forEach((row, index) => {
    lines.push(`| ${index + 1} | [${md(row.name)}](${row.url}) | \`${row.closest.hex}\` | ${md(row.closest.key)} | ${row.closest.deltaE} | ${row.matchScore} | ${row.closeColors} | ${row.paletteSize} |`);
  });
  lines.push('', 'Distances use CIE76 ΔE in CIE L*a*b*; 0 is an exact match.', '');
  return lines.join('\n');
}

/* ------------------------------- HTML output ------------------------------- */

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function swatchGrid(palette, limit = null) {
  const items = limit ? palette.slice(0, limit) : palette;
  return items.map((entry) => `<div class="swatch" title="${escapeHtml(entry.key)} · ${escapeHtml(entry.hex)}">
  <span class="chip" style="background:${escapeHtml(entry.hex)}"></span>
  <code>${escapeHtml(entry.hex)}</code>
  <small>${escapeHtml(entry.key)}</small>
</div>`).join('\n');
}

function scaleColumn(title, scale) {
  const entries = Object.entries(scale);
  if (entries.length === 0) return `<div class="col"><h3>${escapeHtml(title)}</h3><p class="muted">No tokens.</p></div>`;
  const rows = entries.map(([key, value]) => {
    const px = value.px;
    const display = value.raw;
    const radius = px === null ? 4 : Math.max(0, Math.min(28, px));
    const barWidth = px === null ? 18 : Math.max(4, Math.min(100, (px / 96) * 100));
    return `<div class="scale-row">
  <code>${escapeHtml(key)}</code>
  <span class="scale-demo" style="border-radius:${radius}px;${px !== null ? `width:${Math.max(12, Math.min(110, px))}px;` : ''}"></span>
  <span class="scale-bar" style="width:${barWidth}%"></span>
  <small>${escapeHtml(display)}</small>
</div>`;
  }).join('\n');
  return `<div class="col"><h3>${escapeHtml(title)}</h3>${rows}</div>`;
}

function typographyColumn(brand) {
  const tokens = [...brand.typography].sort((x, y) => (y.fontSizePx ?? 0) - (x.fontSizePx ?? 0)).slice(0, 8);
  if (tokens.length === 0) return `<div class="col"><h3>${escapeHtml(brand.name)}</h3><p class="muted">No structured typography tokens.</p></div>`;
  const rows = tokens.map((token) => {
    const size = Math.max(13, Math.min(38, token.fontSizePx ?? 16));
    const family = token.fontFamilyRaw ?? 'inherit';
    const weight = token.fontWeightRaw ?? '400';
    const lineHeight = token.lineHeightRaw ?? '1.2';
    const tracking = token.letterSpacingRaw && token.letterSpacingRaw !== '0' ? token.letterSpacingRaw : 'normal';
    return `<div class="type-row">
  <div class="type-meta"><code>${escapeHtml(token.key)}</code><small>${escapeHtml(token.family ?? '—')} · ${escapeHtml(token.fontSizeRaw ?? '—')} · ${escapeHtml(weight)} · lh ${escapeHtml(lineHeight)}</small></div>
  <div class="type-sample" style="font-family:${escapeHtml(family)};font-size:${size}px;font-weight:${escapeHtml(weight)};line-height:${escapeHtml(lineHeight)};letter-spacing:${escapeHtml(tracking)}">${escapeHtml(FONT_SAMPLE)}</div>
</div>`;
  }).join('\n');
  return `<div class="col"><h3>${escapeHtml(brand.name)}</h3>${rows}</div>`;
}

export function renderHtml(comparison) {
  const { a, b } = comparison;
  const overall = comparison.overallSimilarity === null ? 'n/a' : String(comparison.overallSimilarity);
  const pct = comparison.overallSimilarity === null ? 0 : Math.max(0, Math.min(100, comparison.overallSimilarity));
  const accentA = /^#[0-9a-f]{6}$/i.test(a.primaryColor ?? '') ? a.primaryColor : '#161615';
  const accentB = /^#[0-9a-f]{6}$/i.test(b.primaryColor ?? '') ? b.primaryColor : '#161615';
  const title = `${a.name} vs ${b.name} — Design System Comparison`;

  const breakdownRows = comparison.breakdown.map((entry) => `<div class="bar-row">
  <span class="bar-label">${escapeHtml(entry.metric)}</span>
  <span class="bar-weight">${Math.round(entry.weight * 100)}%</span>
  <span class="bar-track"><span class="bar-fill" style="width:${entry.available ? entry.score : 0}%"></span></span>
  <span class="bar-value">${entry.available ? `${entry.score} / 100` : 'n/a'}</span>
</div>`).join('\n');

  const sharedChunks = comparison.palette.available && comparison.palette.sharedColors.length > 0
    ? `<div class="shared"><h3>Exact shared colors</h3><div class="inline-swatches">${comparison.palette.sharedColors.map((hex) => `<span class="inline-swatch"><span class="dot" style="background:${escapeHtml(hex)}"></span><code>${escapeHtml(hex)}</code></span>`).join('')}</div></div>`
    : '';

  const closestRows = comparison.palette.available && comparison.palette.closestPairs.length > 0
    ? `<table class="pairs"><thead><tr><th>${escapeHtml(a.name)} token</th><th>A color</th><th>${escapeHtml(b.name)} token</th><th>B color</th><th>ΔE</th></tr></thead><tbody>${comparison.palette.closestPairs.map((pair) => `<tr><td><code>${escapeHtml(pair.a.key)}</code></td><td><span class="dot" style="background:${escapeHtml(pair.a.hex)}"></span><code>${escapeHtml(pair.a.hex)}</code></td><td><code>${escapeHtml(pair.b.key)}</code></td><td><span class="dot" style="background:${escapeHtml(pair.b.hex)}"></span><code>${escapeHtml(pair.b.hex)}</code></td><td>${pair.deltaE}</td></tr>`).join('')}</tbody></table>`
    : '';

  const paletteBody = comparison.palette.available
    ? `<p class="lede">Palette similarity <strong>${comparison.palette.similarity} / 100</strong> · average nearest-neighbor ΔE <strong>${comparison.palette.averageNearestDeltaE}</strong> · primary pair ΔE <strong>${comparison.palette.primary.deltaE ?? 'n/a'}</strong></p>
${sharedChunks}
${closestRows}`
    : `<p class="muted">${escapeHtml(comparison.palette.reason)}</p>`;

  const typoBody = comparison.typography.available
    ? `<p class="lede">Typography similarity <strong>${comparison.typography.similarity} / 100</strong> · font Jaccard <strong>${comparison.typography.fontSimilarity}</strong> · size-range similarity <strong>${comparison.typography.sizeRangeSimilarity ?? 'n/a'}</strong></p>
<p>Shared fonts: ${comparison.typography.sharedFonts.length ? comparison.typography.sharedFonts.map((font) => `<span class="tag">${escapeHtml(font)}</span>`).join(' ') : '<span class="muted">none</span>'}</p>
<div class="cols">${typographyColumn(a)}${typographyColumn(b)}</div>`
    : `<p class="muted">${escapeHtml(comparison.typography.reason)}</p>`;

  const radiiCard = renderScaleCard('Radii', comparison.radii, a.rounded, b.rounded, a.name, b.name);
  const spacingCard = renderScaleCard('Spacing', comparison.spacing, a.spacing, b.spacing, a.name, b.name);

  const componentsBody = comparison.components.available
    ? `<p class="lede">Component similarity <strong>${comparison.components.similarity} / 100</strong> · ${comparison.components.counts.shared} shared of ${comparison.components.counts.a} vs ${comparison.components.counts.b}</p>
<div class="cols">
  <div class="col"><h3>Shared (${comparison.components.shared.length})</h3><p>${comparison.components.shared.map((name) => `<span class="tag">${escapeHtml(name)}</span>`).join(' ') || '<span class="muted">none</span>'}</p></div>
  <div class="col"><h3>Only ${escapeHtml(a.name)} (${comparison.components.onlyA.length})</h3><p>${comparison.components.onlyA.map((name) => `<span class="tag">${escapeHtml(name)}</span>`).join(' ') || '<span class="muted">none</span>'}</p></div>
</div>
<div class="col"><h3>Only ${escapeHtml(b.name)} (${comparison.components.onlyB.length})</h3><p>${comparison.components.onlyB.map((name) => `<span class="tag">${escapeHtml(name)}</span>`).join(' ') || '<span class="muted">none</span>'}</p></div>`
    : `<p class="muted">${escapeHtml(comparison.components.reason)}</p>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
  :root { --paper: #f4f2ec; --card: #fffdf8; --ink: #171614; --muted: #6b675f; --line: #ddd7cb; --accent-a: ${accentA}; --accent-b: ${accentB}; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 15px/1.55 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  main { max-width: 1120px; margin: 0 auto; padding: 40px 24px 64px; }
  .eyebrow { text-transform: uppercase; letter-spacing: .14em; font-size: 11px; color: var(--muted); margin: 0 0 10px; }
  header.hero { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between; margin-bottom: 28px; }
  h1 { font-size: clamp(30px, 4.5vw, 52px); line-height: 1.05; letter-spacing: -0.03em; margin: 0; max-width: 760px; }
  h1 .vs { color: var(--muted); font-weight: 400; font-style: italic; }
  h2 { font-size: 20px; margin: 0 0 12px; letter-spacing: -0.01em; }
  h3 { font-size: 13px; text-transform: uppercase; letter-spacing: .08em; margin: 0 0 10px; color: var(--muted); }
  .score-wrap { display: flex; align-items: center; gap: 14px; background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 14px 18px; }
  .score-ring { width: 82px; height: 82px; border-radius: 50%; background: conic-gradient(var(--ink) ${pct}%, #e6e0d4 0); display: grid; place-items: center; flex: none; }
  .score-ring span { width: 64px; height: 64px; border-radius: 50%; background: var(--card); display: grid; place-items: center; font-size: 21px; font-weight: 700; letter-spacing: -0.02em; }
  .score-copy strong { display: block; font-size: 13px; }
  .score-copy small { color: var(--muted); }
  .lede { margin: 0 0 14px; color: #3b3832; }
  .muted { color: var(--muted); }
  .grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; margin-bottom: 18px; }
  .card { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 22px; margin-bottom: 18px; }
  .brand-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
  .brand-head h2 { margin: 0; font-size: 24px; }
  .brand-card { border-top: 4px solid var(--accent-a); }
  .brand-card.b { border-top-color: var(--accent-b); }
  .meta { color: var(--muted); font-size: 13px; margin: 4px 0 14px; }
  .meta a { color: inherit; }
  .badge { display: inline-block; border: 1px solid var(--line); border-radius: 999px; padding: 2px 9px; font-size: 11px; letter-spacing: .04em; text-transform: uppercase; }
  .palette { display: grid; grid-template-columns: repeat(auto-fill, minmax(94px, 1fr)); gap: 8px; max-height: 250px; overflow: auto; padding-right: 4px; }
  .swatch { background: #faf8f3; border: 1px solid var(--line); border-radius: 10px; padding: 7px; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
  .chip { display: block; height: 38px; border-radius: 7px; border: 1px solid rgba(0,0,0,.08); }
  .swatch code, .inline-swatch code, td code { font: 12px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
  .swatch small { color: var(--muted); font-size: 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bar-row { display: grid; grid-template-columns: 110px 44px 1fr 86px; gap: 10px; align-items: center; padding: 5px 0; font-size: 13px; }
  .bar-weight { color: var(--muted); text-align: right; }
  .bar-track { height: 9px; background: #ece6da; border-radius: 999px; overflow: hidden; }
  .bar-fill { display: block; height: 100%; background: var(--ink); border-radius: 999px; }
  .bar-value { text-align: right; font-variant-numeric: tabular-nums; }
  .cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
  .col { min-width: 0; }
  .type-row { border-top: 1px solid var(--line); padding: 10px 0; }
  .type-meta { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 5px; }
  .type-meta small { color: var(--muted); font-size: 11px; }
  .type-sample { overflow-wrap: anywhere; }
  .scale-row { display: grid; grid-template-columns: 64px 118px 1fr 44px; align-items: center; gap: 8px; padding: 5px 0; font-size: 12px; border-top: 1px solid var(--line); }
  .scale-demo { display: inline-block; height: 22px; background: #e8e1d4; border: 1.5px solid var(--ink); max-width: 110px; }
  .scale-bar { height: 7px; background: var(--ink); opacity: .75; border-radius: 999px; min-width: 4px; }
  .scale-row small { color: var(--muted); text-align: right; }
  table.pairs { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 13px; }
  table.pairs th, table.pairs td { text-align: left; padding: 7px 8px; border-top: 1px solid var(--line); vertical-align: middle; }
  table.pairs th { color: var(--muted); font-weight: 600; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; }
  .dot { display: inline-block; width: 14px; height: 14px; border-radius: 4px; border: 1px solid rgba(0,0,0,.12); vertical-align: -2px; margin-right: 6px; }
  .inline-swatches { display: flex; flex-wrap: wrap; gap: 8px; }
  .inline-swatch { display: inline-flex; align-items: center; background: #faf8f3; border: 1px solid var(--line); border-radius: 999px; padding: 3px 10px 3px 5px; }
  .tag { display: inline-block; background: #f1ece1; border-radius: 6px; padding: 2px 7px; margin: 0 4px 5px 0; font-size: 12px; }
  footer { color: var(--muted); font-size: 12px; margin-top: 24px; text-align: center; }
  @media print { body { background: #fff; } .card, .score-wrap { break-inside: avoid; } }
</style>
</head>
<body>
<main>
  <header class="hero">
    <div>
      <p class="eyebrow">awesome-design-md · design system comparison</p>
      <h1>${escapeHtml(a.name)} <span class="vs">vs</span> ${escapeHtml(b.name)}</h1>
    </div>
    <div class="score-wrap">
      <div class="score-ring" aria-label="Overall similarity ${escapeHtml(overall)} out of 100"><span>${escapeHtml(overall)}</span></div>
      <div class="score-copy"><strong>Overall similarity</strong><small>${comparison.paletteOnly ? 'palette-only comparison' : 'weighted across 5 metrics'}<br>Tone: ${escapeHtml(a.tone)} vs ${escapeHtml(b.tone)} (${comparison.toneMatch ? 'match' : 'different'})</small></div>
    </div>
  </header>

  <section class="grid2">
    <article class="card brand-card">
      <div class="brand-head"><h2>${escapeHtml(a.name)}</h2><span class="badge">${escapeHtml(a.category)}</span></div>
      <p class="meta">${escapeHtml(a.tone)} · background <code>${escapeHtml(a.background ?? 'n/a')}</code> · primary <code>${escapeHtml(a.primaryColor ?? 'n/a')}</code> · ${a.paletteSize} colors · ${a.componentCount} components<br><a href="${escapeHtml(a.url)}">${escapeHtml(a.path)}</a>${a.fallback ? (a.legacy ? ' · legacy markdown' : ' · markdown fallback') : ''}</p>
      <div class="palette">
${swatchGrid(a.palette)}
      </div>
    </article>
    <article class="card brand-card b">
      <div class="brand-head"><h2>${escapeHtml(b.name)}</h2><span class="badge">${escapeHtml(b.category)}</span></div>
      <p class="meta">${escapeHtml(b.tone)} · background <code>${escapeHtml(b.background ?? 'n/a')}</code> · primary <code>${escapeHtml(b.primaryColor ?? 'n/a')}</code> · ${b.paletteSize} colors · ${b.componentCount} components<br><a href="${escapeHtml(b.url)}">${escapeHtml(b.path)}</a>${b.fallback ? (b.legacy ? ' · legacy markdown' : ' · markdown fallback') : ''}</p>
      <div class="palette">
${swatchGrid(b.palette)}
      </div>
    </article>
  </section>

  <section class="card">
    <h2>Similarity breakdown</h2>
    ${breakdownRows}
  </section>

  <section class="card">
    <h2>Palette</h2>
    ${paletteBody}
  </section>

  <section class="card">
    <h2>Typography</h2>
    ${typoBody}
  </section>

  <section class="grid2">
    ${radiiCard}
    ${spacingCard}
  </section>

  <section class="card">
    <h2>Components</h2>
    ${componentsBody}
  </section>

  <footer>Generated by tools/design-md-compare from ${escapeHtml(a.path)} and ${escapeHtml(b.path)}. Similarity scores are heuristic (0–100); palette distance uses CIE76 ΔE.</footer>
</main>
</body>
</html>
`;
}

function renderScaleCard(title, metric, scaleA, scaleB, nameA, nameB) {
  if (!metric.available) return `<div class="card"><h2>${escapeHtml(title)}</h2><p class="muted">${escapeHtml(metric.reason)}</p></div>`;
  const differences = metric.differences.length === 0
    ? '<p class="muted">Every key matches on both sides.</p>'
    : `<table class="pairs"><thead><tr><th>Token</th><th>${escapeHtml(nameA)}</th><th>${escapeHtml(nameB)}</th><th>Δpx</th></tr></thead><tbody>${metric.differences.map((diff) => `<tr><td><code>${escapeHtml(diff.key)}</code></td><td>${diff.a === null ? '—' : `<code>${escapeHtml(diff.a)}</code>`}</td><td>${diff.b === null ? '—' : `<code>${escapeHtml(diff.b)}</code>`}</td><td>${diff.deltaPx === null ? '—' : diff.deltaPx}</td></tr>`).join('')}</tbody></table>`;
  const cols = scaleA && scaleB
    ? `<div class="cols">${scaleColumn(nameA, scaleA)}${scaleColumn(nameB, scaleB)}</div>`
    : '';
  return `<div class="card"><h2>${escapeHtml(title)}</h2>
<p class="lede">${escapeHtml(title)} similarity <strong>${metric.similarity} / 100</strong> · ${metric.sharedKeys.length} shared keys of ${metric.keys.length}</p>
${cols}
${differences}</div>`;
}
