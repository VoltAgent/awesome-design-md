import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { extractFrontMatter } from './frontmatter.mjs';

export const INDEX_VERSION = 1;

const GENERIC_FAMILIES = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui',
  'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'emoji', 'math', 'fangsong',
  'inherit', 'initial', 'unset', 'revert',
]);

const BACKGROUND_KEYS = ['background', 'bg', 'surface-base', 'paper', 'page', 'surface', 'surface-soft', 'surface-card'];
const LIGHT_BG_KEYS = ['canvas-light', 'canvas-cream', 'surface-canvas-light', 'canvas-cool'];
const DARK_BG_KEYS = ['canvas-dark', 'canvas-night', 'surface-canvas-dark'];

const DARK_TONE_RE = /\b(dark-first|dark mode|dark canvas|dark theme|dark dashboard|dark background|dark ui|dark interface|dark chrome|dark shell|dark cinematic|dark surface|dark pages?|near-black canvas|near-black background|black canvas|black background|void-black|pitch-black|midnight|deep navy|deep-black|pure black|near-black stage)\b/gi;
const LIGHT_TONE_RE = /\b(light-first|light mode|light canvas|light theme|white canvas|white background|cream canvas|cream background|paper-white|paper white|ivory paper|off-white paper|bright white|white page|white shell|light surface|cream paper|warm ivory|warm cream|parchment|stark white)\b/gi;

export function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Normalize a hex color to lowercase #rrggbb (alpha is dropped). Returns null for non-hex input.
 */
export function normalizeHex(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim().replace(/^["']|["']$/g, '').toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(text) || /^#[0-9a-f]{4}$/.test(text)) {
    return `#${text[1]}${text[1]}${text[2]}${text[2]}${text[3]}${text[3]}`;
  }
  if (/^#[0-9a-f]{6}$/.test(text)) return text;
  if (/^#[0-9a-f]{8}$/.test(text)) return text.slice(0, 7);
  return null;
}

export function hexToRgb(value) {
  const hex = normalizeHex(value);
  if (!hex) return null;
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

export function relativeLuminance(value) {
  const rgb = hexToRgb(value);
  if (!rgb) return null;
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

export function toneFromText(text) {
  if (!text) return { tone: 'unknown', darkHits: 0, lightHits: 0 };
  const darkHits = (text.match(DARK_TONE_RE) ?? []).length;
  const lightHits = (text.match(LIGHT_TONE_RE) ?? []).length;
  if (darkHits > lightHits) return { tone: 'dark', darkHits, lightHits };
  if (lightHits > darkHits) return { tone: 'light', darkHits, lightHits };
  return { tone: 'unknown', darkHits, lightHits };
}

function cleanFontFamily(raw) {
  if (typeof raw !== 'string') return [];
  const families = [];
  for (const part of raw.split(',')) {
    let name = part.trim().replace(/^["']|["']$/g, '').trim();
    if (!name) continue;
    const lowered = name.toLowerCase();
    if (GENERIC_FAMILIES.has(lowered)) continue;
    if (lowered.startsWith('-apple-system') || lowered === 'blinkmacsystemfont') continue;
    families.push(name);
  }
  return families;
}

function slugToName(slug) {
  return slug
    .split(/[-_.]/)
    .filter(Boolean)
    .map((part) => (part.length <= 2 ? part.toUpperCase() : `${part[0].toUpperCase()}${part.slice(1)}`))
    .join(' ');
}

export function extractSlugFromUrl(url) {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  const remote = /^https?:\/\/getdesign\.md\/([^/#?]+)(?:\/design-md)?\/?$/i.exec(trimmed);
  if (remote) return decodeURIComponent(remote[1]).toLowerCase();
  const local = /design-md\/([^/]+)\/DESIGN\.md$/i.exec(trimmed);
  if (local) return local[1].toLowerCase();
  return null;
}

/**
 * Parse the "## Collection" section of the root README.
 */
export function parseReadmeCollection(markdown) {
  const lines = String(markdown ?? '').split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Collection\s*$/.test(line.trim()));
  const result = { entries: [], categories: [], bySlug: new Map() };
  if (start === -1) return result;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  let category = 'Uncategorized';
  for (let i = start + 1; i < end; i += 1) {
    const line = lines[i];
    const heading = /^###\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) {
      category = heading[1].trim();
      result.categories.push({ name: category, line: i + 1 });
      continue;
    }
    const entry = /^-\s+\[\*\*(.+?)\*\*\]\((.+?)\)\s+-\s+(.+?)\s*$/.exec(line);
    if (!entry) continue;
    const [, name, url, description] = entry;
    const slug = extractSlugFromUrl(url);
    const record = { name: name.trim(), url: url.trim(), description: description.trim(), category, slug, line: i + 1 };
    result.entries.push(record);
    if (slug && !result.bySlug.has(slug)) result.bySlug.set(slug, record);
  }
  return result;
}

function extractHeadings(body) {
  const headings = [];
  for (const line of body.split(/\r?\n/)) {
    const match = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) headings.push(match[1].trim());
  }
  return headings;
}

function firstParagraph(text) {
  const blocks = text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  for (const block of blocks) {
    if (block.startsWith('#') || block.startsWith('---') || block.startsWith('|') || block.startsWith('- ') || block.startsWith('```')) continue;
    return block.replace(/\s+/g, ' ');
  }
  return '';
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
    for (const family of cleanFontFamily(candidate.split(/\bfallbacks?\b/i)[0])) {
      if (!fonts.includes(family)) fonts.push(family);
    }
  }
  return fonts;
}

function legacyDescription(body) {
  const match = /^##\s+.*(?:Visual Theme|Overview).*$/im.exec(body);
  if (!match) return firstParagraph(body.replace(/^#\s+.*$/m, ''));
  const rest = body.slice(match.index + match[0].length);
  const next = rest.search(/^##\s+/m);
  return firstParagraph(next === -1 ? rest : rest.slice(0, next));
}

function extractPaletteFromText(text) {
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
  return { palette: order, dominant };
}

function resolveModernTone(colors, toneText) {
  const hexOf = (key) => (Object.prototype.hasOwnProperty.call(colors, key) ? normalizeHex(colors[key]) : null);
  const canvas = hexOf('canvas');
  if (canvas) {
    return { background: canvas, tone: relativeLuminance(canvas) >= 0.45 ? 'light' : 'dark', source: 'canvas' };
  }
  const lightKey = LIGHT_BG_KEYS.find((key) => hexOf(key));
  const darkKey = DARK_BG_KEYS.find((key) => hexOf(key));
  if (lightKey || darkKey) {
    const fromText = toneFromText(toneText).tone;
    let tone = fromText;
    if (tone === 'unknown') {
      if (lightKey && !darkKey) tone = 'light';
      else if (darkKey && !lightKey) tone = 'dark';
    }
    if (tone === 'dark' && darkKey) return { background: hexOf(darkKey), tone, source: 'text+dual-canvas' };
    if (tone === 'light' && lightKey) return { background: hexOf(lightKey), tone, source: 'text+dual-canvas' };
    const fallbackKey = darkKey ?? lightKey;
    const bg = hexOf(fallbackKey);
    return { background: bg, tone: tone === 'unknown' ? (relativeLuminance(bg) >= 0.45 ? 'light' : 'dark') : tone, source: 'dual-canvas' };
  }
  for (const key of BACKGROUND_KEYS) {
    const bg = hexOf(key);
    if (bg) return { background: bg, tone: relativeLuminance(bg) >= 0.45 ? 'light' : 'dark', source: key };
  }
  return { background: null, tone: toneFromText(toneText).tone, source: 'text' };
}

function buildModernBrand({ slug, source, front, readmeEntry }) {
  const data = front.data;
  const body = front.body;
  const colors = isPlainObject(data.colors) ? data.colors : {};
  const palette = [];
  for (const value of Object.values(colors)) {
    const hex = normalizeHex(value);
    if (hex && !palette.includes(hex)) palette.push(hex);
  }
  if (palette.length === 0) {
    const extracted = extractPaletteFromText(body);
    palette.push(...extracted.palette);
  }

  const fonts = [];
  const typography = isPlainObject(data.typography) ? data.typography : {};
  let displayFont = null;
  let displaySize = -1;
  let bodyFont = null;
  let bodyFontExact = null;
  for (const [key, token] of Object.entries(typography)) {
    if (!isPlainObject(token)) continue;
    const families = cleanFontFamily(token.fontFamily);
    for (const family of families) {
      if (!fonts.includes(family)) fonts.push(family);
    }
    const size = Number.parseFloat(String(token.fontSize ?? ''));
    if (families.length > 0 && Number.isFinite(size) && size > displaySize) {
      displaySize = size;
      displayFont = families[0];
    }
    if (families.length > 0) {
      if (key.toLowerCase() === 'body') bodyFontExact = families[0];
      else if (!bodyFont && /^body(?:$|-|_)/i.test(key)) bodyFont = families[0];
    }
  }
  bodyFont = bodyFontExact ?? bodyFont ?? fonts.find((family) => family !== displayFont) ?? fonts[0] ?? null;

  const readmeDescription = readmeEntry?.description ?? '';
  const toneText = `${readmeDescription} ${String(data.description ?? '')} ${body.slice(0, 4000)}`;
  const toneInfo = resolveModernTone(colors, toneText);
  const description = readmeDescription || String(data.description ?? '').trim();

  const rawLines = source.split(/\r?\n/);
  const words = body.trim() === '' ? 0 : body.trim().split(/\s+/).length;

  return {
    slug,
    name: readmeEntry?.name ?? slugToName(slug),
    category: readmeEntry?.category ?? 'Uncategorized',
    url: readmeEntry?.url ?? `https://getdesign.md/${slug}/design-md`,
    path: `design-md/${slug}/DESIGN.md`,
    listedInReadme: Boolean(readmeEntry),
    hasFrontMatter: true,
    frontMatterStatus: 'ok',
    legacy: false,
    frontMatterName: data.name !== undefined ? String(data.name) : null,
    description,
    frontMatterDescription: data.description !== undefined ? String(data.description) : null,
    tone: toneInfo.tone,
    background: toneInfo.background,
    primaryColor: normalizeHex(colors.primary) ?? palette[0] ?? null,
    colors,
    palette,
    paletteSize: palette.length,
    fonts,
    displayFont,
    bodyFont,
    headings: extractHeadings(body),
    tokenCounts: {
      colors: Object.keys(colors).length,
      typography: Object.keys(typography).length,
      rounded: isPlainObject(data.rounded) ? Object.keys(data.rounded).length : 0,
      spacing: isPlainObject(data.spacing) ? Object.keys(data.spacing).length : 0,
      components: isPlainObject(data.components) ? Object.keys(data.components).length : 0,
    },
    lineCount: rawLines.length,
    wordCount: words,
  };
}

function buildLegacyBrand({ slug, source, readmeEntry, frontMatterStatus, parseError }) {
  const headings = extractHeadings(source);
  const description = legacyDescription(source);
  const { palette, dominant } = extractPaletteFromText(source);
  const fonts = legacyFonts(source);
  const readmeDescription = readmeEntry?.description ?? '';
  const toneText = `${readmeDescription} ${description} ${source.slice(0, 4000)}`;
  let tone = toneFromText(toneText).tone;
  let background = dominant;
  if (tone === 'unknown' && dominant) {
    const lum = relativeLuminance(dominant);
    if (lum !== null) tone = lum >= 0.45 ? 'light' : 'dark';
  }
  if (tone === 'unknown') tone = 'unknown';
  if (tone === 'light' && dominant) {
    // Keep dominant color as background estimate only when it is light.
    const lum = relativeLuminance(dominant);
    if (lum !== null && lum < 0.45) background = null;
  } else if (tone === 'dark' && dominant) {
    const lum = relativeLuminance(dominant);
    if (lum !== null && lum >= 0.45) background = null;
  }
  const words = source.trim() === '' ? 0 : source.trim().split(/\s+/).length;

  return {
    slug,
    name: readmeEntry?.name ?? slugToName(slug),
    category: readmeEntry?.category ?? 'Uncategorized',
    url: readmeEntry?.url ?? `https://getdesign.md/${slug}/design-md`,
    path: `design-md/${slug}/DESIGN.md`,
    listedInReadme: Boolean(readmeEntry),
    hasFrontMatter: false,
    frontMatterStatus,
    frontMatterError: parseError ?? null,
    legacy: true,
    frontMatterName: null,
    description: readmeDescription || description,
    frontMatterDescription: null,
    tone,
    background,
    primaryColor: dominant,
    colors: {},
    palette,
    paletteSize: palette.length,
    fonts,
    displayFont: fonts[0] ?? null,
    bodyFont: fonts[1] ?? fonts[0] ?? null,
    headings,
    tokenCounts: { colors: palette.length, typography: 0, rounded: 0, spacing: 0, components: 0 },
    lineCount: source.split(/\r?\n/).length,
    wordCount: words,
  };
}

/**
 * Build a searchable index for every design-md/<slug>/DESIGN.md under rootDir.
 */
export function buildIndex(rootDir) {
  const designDir = join(rootDir, 'design-md');
  if (!existsSync(designDir)) throw new Error(`No design-md directory found under ${rootDir}`);
  const readmePath = join(rootDir, 'README.md');
  const readme = existsSync(readmePath) ? parseReadmeCollection(readFileSync(readmePath, 'utf8')) : { bySlug: new Map(), entries: [], categories: [] };

  const dirs = readdirSync(designDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const brands = [];
  for (const slug of dirs) {
    const file = join(designDir, slug, 'DESIGN.md');
    let stats;
    try {
      stats = statSync(file);
    } catch {
      continue;
    }
    if (!stats.isFile()) continue;
    const source = readFileSync(file, 'utf8');
    const readmeEntry = readme.bySlug.get(slug) ?? null;
    const front = extractFrontMatter(source);
    if (front.status === 'ok') {
      brands.push(buildModernBrand({ slug, source, front, readmeEntry }));
    } else {
      const parseError = front.status === 'error' ? `line ${front.error.line}: ${front.error.message}` : null;
      brands.push(buildLegacyBrand({ slug, source, readmeEntry, frontMatterStatus: front.status, parseError }));
    }
  }

  return {
    version: INDEX_VERSION,
    generator: 'design-md-search',
    brandCount: brands.length,
    listedCount: brands.filter((brand) => brand.listedInReadme).length,
    unlistedCount: brands.filter((brand) => !brand.listedInReadme).length,
    frontMatterCount: brands.filter((brand) => brand.hasFrontMatter).length,
    categories: readme.categories.map((category) => category.name),
    brands,
  };
}

export function loadIndex(indexPath, rootDir) {
  if (indexPath) {
    const parsed = JSON.parse(readFileSync(indexPath, 'utf8'));
    if (!isPlainObject(parsed) || !Array.isArray(parsed.brands)) {
      throw new Error(`Invalid index file: ${indexPath}`);
    }
    return parsed;
  }
  return buildIndex(rootDir);
}
