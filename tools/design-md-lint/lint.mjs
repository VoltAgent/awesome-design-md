import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { extractFrontMatter } from './frontmatter.mjs';

export const REQUIRED_FRONT_MATTER_KEYS = [
  'version',
  'name',
  'description',
  'colors',
  'typography',
  'rounded',
  'spacing',
  'components',
];

export const KNOWN_FRONT_MATTER_KEYS = new Set([
  ...REQUIRED_FRONT_MATTER_KEYS,
  'analyzedBy',
  'license',
  'source',
]);

export const REQUIRED_SECTIONS = [
  { id: 'overview', label: 'Overview', aliases: ['overview', 'visual theme & atmosphere', 'visual theme and atmosphere', 'theme & atmosphere'] },
  { id: 'colors', label: 'Colors', aliases: ['colors', 'color palette & roles', 'color palette', 'colors & surfaces'] },
  { id: 'typography', label: 'Typography', aliases: ['typography', 'typography rules'] },
  { id: 'layout', label: 'Layout', aliases: ['layout', 'layout principles', 'layout & spacing'] },
  { id: 'components', label: 'Components', aliases: ['components', 'component stylings', 'component styles'] },
  { id: 'dos-donts', label: "Do's and Don'ts", aliases: ["do's and don'ts", 'dos and don\'ts', "do's & don'ts", 'dos & don\'ts', 'dos and donts'] },
];

const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const FUNCTION_COLOR_RE = /^(?:rgba?|hsla?)\(\s*[^)]+\)$/i;
const NAMED_COLOR_RE = /^(?:transparent|currentcolor)$/i;
const COLOR_KEY_RE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const FONT_SIZE_RE = /^(?:0|(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|pt|%|vw|vh|vmin|vmax|ch|ex)|(?:clamp|calc|var|min|max)\(.+\))$/i;
const TOKEN_REF_RE = /\{([a-z][a-z0-9-]*)\.([a-z0-9-]+)\}/gi;
const PLACEHOLDER_RE = /\b(?:TODO|FIXME|TBD|XXX)\b|lorem ipsum/gi;

export const RULES = {
  'front-matter-missing': { severity: 'warning', description: 'DESIGN.md has no YAML front matter block.' },
  'front-matter-unclosed': { severity: 'error', description: 'Front matter opens with --- but never closes.' },
  'front-matter-parse-error': { severity: 'error', description: 'Front matter is not valid YAML.' },
  'front-matter-required-key': { severity: 'error', description: 'A required top-level front matter key is missing.' },
  'front-matter-field-empty': { severity: 'error', description: 'A required front matter field is empty.' },
  'front-matter-unknown-key': { severity: 'warning', description: 'Top-level front matter key is not part of the known schema.' },
  'front-matter-license-missing': { severity: 'warning', description: 'analyzedBy is present but the matching license line is missing.' },
  'token-group-invalid': { severity: 'error', description: 'colors, typography, rounded, spacing, or components is not a mapping.' },
  'color-invalid': { severity: 'error', description: 'A color token is not a valid hex, rgb/rgba, hsl/hsla, transparent, or currentColor value.' },
  'color-key-invalid': { severity: 'warning', description: 'A color token key is not lowercase kebab-case.' },
  'typography-missing-field': { severity: 'warning', description: 'A typography token is missing fontFamily or fontSize.' },
  'typography-invalid-size': { severity: 'warning', description: 'A typography fontSize is not a CSS length.' },
  'token-reference-unresolved': { severity: 'error', description: 'A component references {group.key} that does not exist.' },
  'section-missing': { severity: 'warning', description: 'A required ## section is missing.' },
  'section-empty': { severity: 'warning', description: 'A ## section has no content.' },
  'section-duplicate': { severity: 'warning', description: 'A canonical ## section appears more than once.' },
  'body-invalid-hex': { severity: 'error', description: 'A backticked hex color in the body is malformed.' },
  'stray-placeholder': { severity: 'warning', description: 'The document contains TODO, FIXME, TBD, XXX, or lorem ipsum.' },
  'content-too-short': { severity: 'warning', description: 'The markdown body is shorter than 1000 characters.' },
};

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function asString(value) {
  if (value === null || value === undefined) return '';
  return typeof value === 'string' ? value : String(value);
}

function makeFinding(rule, file, line, message, subject) {
  return {
    rule,
    severity: RULES[rule].severity,
    file,
    line,
    message,
    subject,
    id: `${file}|${rule}|${subject}`,
  };
}

function normalizeHeading(title) {
  return title
    .replace(/`/g, '')
    .replace(/[*_]/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/^\s*\d+[.)]\s*/, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function extractHeadings(body, bodyStartLine) {
  const lines = body.split('\n');
  const headings = [];
  for (let i = 0; i < lines.length; i += 1) {
    const match = /^##\s+(.+?)\s*#*\s*$/.exec(lines[i]);
    if (!match) continue;
    headings.push({
      title: match[1].trim(),
      normalized: normalizeHeading(match[1]),
      line: bodyStartLine + i,
      index: i,
      lines: [],
    });
  }
  headings.forEach((heading, position) => {
    const nextIndex = position + 1 < headings.length ? headings[position + 1].index : lines.length;
    heading.lines = lines.slice(heading.index + 1, nextIndex);
  });
  return headings;
}

function lintSections(body, bodyStartLine, file) {
  const findings = [];
  const headings = extractHeadings(body, bodyStartLine);

  for (const heading of headings) {
    const hasContent = heading.lines.some((line) => line.trim() !== '');
    if (!hasContent) {
      findings.push(makeFinding('section-empty', file, heading.line, `Section "## ${heading.title}" is empty`, `section:${heading.normalized}`));
    }
  }

  for (const required of REQUIRED_SECTIONS) {
    const matches = headings.filter((heading) => required.aliases.includes(heading.normalized));
    if (matches.length === 0) {
      findings.push(makeFinding('section-missing', file, null, `Missing required section "## ${required.label}"`, `section:${required.id}`));
    } else if (matches.length > 1) {
      findings.push(makeFinding('section-duplicate', file, matches[1].line, `Section "## ${required.label}" appears ${matches.length} times`, `section:${required.id}`));
    }
  }

  return findings;
}

function lintColors(colors, file) {
  const findings = [];
  if (!isPlainObject(colors)) return findings;
  for (const [key, rawValue] of Object.entries(colors)) {
    const value = asString(rawValue).trim();
    if (!COLOR_KEY_RE.test(key)) {
      findings.push(makeFinding('color-key-invalid', file, null, `Color key "${key}" is not lowercase kebab-case`, `colors.${key}`));
    }
    if (!HEX_COLOR_RE.test(value) && !FUNCTION_COLOR_RE.test(value) && !NAMED_COLOR_RE.test(value)) {
      findings.push(makeFinding('color-invalid', file, null, `Color "${key}" has invalid value "${value}"`, `colors.${key}`));
    }
  }
  return findings;
}

function lintTypography(typography, file) {
  const findings = [];
  if (!isPlainObject(typography)) return findings;
  for (const [key, token] of Object.entries(typography)) {
    if (!isPlainObject(token)) {
      findings.push(makeFinding('typography-missing-field', file, null, `Typography token "${key}" is not a mapping with fontFamily and fontSize`, `typography.${key}`));
      continue;
    }
    const missing = ['fontFamily', 'fontSize'].filter((field) => asString(token[field]).trim() === '');
    if (missing.length > 0) {
      findings.push(makeFinding('typography-missing-field', file, null, `Typography token "${key}" is missing ${missing.join(' and ')}`, `typography.${key}`));
    }
    if (token.fontSize !== undefined && token.fontSize !== null && asString(token.fontSize).trim() !== '') {
      const size = asString(token.fontSize).trim();
      if (!FONT_SIZE_RE.test(size)) {
        findings.push(makeFinding('typography-invalid-size', file, null, `Typography token "${key}" has invalid fontSize "${size}"`, `typography.${key}.fontSize`));
      }
    }
  }
  return findings;
}

function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (isPlainObject(value)) Object.values(value).forEach((item) => collectStrings(item, out));
  return out;
}

function lintTokenReferences(data, file) {
  const findings = [];
  if (!isPlainObject(data.components)) return findings;
  const seen = new Set();
  for (const text of collectStrings(data.components)) {
    TOKEN_REF_RE.lastIndex = 0;
    let match;
    while ((match = TOKEN_REF_RE.exec(text)) !== null) {
      const group = match[1];
      const key = match[2];
      const target = data[group];
      const exists = isPlainObject(target) && Object.prototype.hasOwnProperty.call(target, key);
      const id = `${group}.${key}`;
      if (!exists && !seen.has(id)) {
        seen.add(id);
        findings.push(makeFinding('token-reference-unresolved', file, null, `Component token references unresolved {${id}}`, `ref:${id}`));
      }
    }
  }
  return findings;
}

function lintBody(body, bodyStartLine, file) {
  const findings = [];
  const lines = body.split('\n');
  const seenPlaceholders = new Set();
  let inFence = false;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const lineNo = bodyStartLine + i;
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    PLACEHOLDER_RE.lastIndex = 0;
    let placeholder;
    while ((placeholder = PLACEHOLDER_RE.exec(line)) !== null) {
      const term = placeholder[0].toLowerCase();
      if (!seenPlaceholders.has(term)) {
        seenPlaceholders.add(term);
        findings.push(makeFinding('stray-placeholder', file, lineNo, `Found placeholder text "${placeholder[0]}"`, `placeholder:${term}`));
      }
    }

    const codeSpanRe = /`([^`\n]+)`/g;
    let span;
    while ((span = codeSpanRe.exec(line)) !== null) {
      const candidate = span[1].trim();
      if (!/^#[0-9a-zA-Z]{2,10}$/.test(candidate)) continue;
      const looksLikeColor = /\d/.test(candidate) || /^#[a-fA-F]+$/.test(candidate);
      if (looksLikeColor && !HEX_COLOR_RE.test(candidate)) {
        findings.push(makeFinding('body-invalid-hex', file, lineNo, `Malformed hex color "${candidate}"`, `hex:${candidate.toLowerCase()}`));
      }
    }
  }

  if (body.trim().length < 1000) {
    findings.push(makeFinding('content-too-short', file, bodyStartLine, `Markdown body is only ${body.trim().length} characters`, 'content-length'));
  }
  return findings;
}

/**
 * Lint a single DESIGN.md source string.
 *
 * @param {string} source
 * @param {{ file?: string }} [options]
 * @returns {Array<{rule: string, severity: string, file: string, line: number|null, message: string, subject: string, id: string}>}
 */
export function lintDesignSource(source, options = {}) {
  const file = options.file ?? 'DESIGN.md';
  const findings = [];
  const front = extractFrontMatter(source);

  if (front.status === 'missing') {
    findings.push(makeFinding('front-matter-missing', file, 1, 'No YAML front matter block; see CONTRIBUTING.md and the tools README', 'front-matter'));
  } else if (front.status === 'unclosed') {
    findings.push(makeFinding('front-matter-unclosed', file, 1, 'Front matter starts with --- but has no closing --- line', 'front-matter'));
  } else if (front.status === 'error') {
    findings.push(makeFinding(
      'front-matter-parse-error',
      file,
      front.error.line,
      `Front matter parse error: ${front.error.message}`,
      'front-matter-parse',
    ));
  }

  if (front.status === 'ok') {
    const data = front.data;
    for (const key of REQUIRED_FRONT_MATTER_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(data, key)) {
        findings.push(makeFinding('front-matter-required-key', file, 2, `Missing required front matter key "${key}"`, `key:${key}`));
        continue;
      }
      const value = data[key];
      const empty = value === null || (typeof value === 'string' && value.trim() === '') || (isPlainObject(value) && Object.keys(value).length === 0);
      if (empty) {
        findings.push(makeFinding('front-matter-field-empty', file, 2, `Required front matter key "${key}" is empty`, `key:${key}`));
      }
    }
    for (const key of Object.keys(data)) {
      if (!KNOWN_FRONT_MATTER_KEYS.has(key)) {
        findings.push(makeFinding('front-matter-unknown-key', file, 2, `Unknown front matter key "${key}"`, `key:${key}`));
      }
    }
    if (asString(data.analyzedBy).trim() !== '' && asString(data.license).trim() === '') {
      findings.push(makeFinding('front-matter-license-missing', file, 2, 'analyzedBy is set but license is missing; keep the license line when sharing analyzed files', 'license'));
    }
    for (const group of ['colors', 'typography', 'rounded', 'spacing', 'components']) {
      if (Object.prototype.hasOwnProperty.call(data, group) && data[group] !== null && !isPlainObject(data[group])) {
        findings.push(makeFinding('token-group-invalid', file, 2, `"${group}" must be a mapping of tokens`, `group:${group}`));
      }
    }
    findings.push(...lintColors(data.colors, file));
    findings.push(...lintTypography(data.typography, file));
    findings.push(...lintTokenReferences(data, file));
  }

  if (front.status === 'ok' || front.status === 'error') {
    findings.push(...lintSections(front.body, front.bodyStartLine, file));
    findings.push(...lintBody(front.body, front.bodyStartLine, file));
  } else if (front.status === 'missing') {
    findings.push(...lintSections(source, 1, file));
    findings.push(...lintBody(source, 1, file));
  }

  return sortFindings(findings);
}

export function sortFindings(findings) {
  return [...findings].sort((a, b) => {
    return a.file.localeCompare(b.file)
      || (a.line ?? 0) - (b.line ?? 0)
      || a.rule.localeCompare(b.rule)
      || a.id.localeCompare(b.id);
  });
}

export function lintFile(filePath, options = {}) {
  const source = readFileSync(filePath, 'utf8');
  return lintDesignSource(source, { file: options.file ?? filePath });
}

/**
 * Discover design-md/<slug>/DESIGN.md files under a repository root.
 *
 * @param {string} rootDir
 * @returns {string[]} sorted absolute DESIGN.md paths
 */
export function discoverDesignFiles(rootDir) {
  const designDir = join(rootDir, 'design-md');
  let entries;
  try {
    entries = readdirSync(designDir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const candidate = join(designDir, entry.name, 'DESIGN.md');
    try {
      if (statSync(candidate).isFile()) files.push(candidate);
    } catch {
      // Brand directory without DESIGN.md is reported by tools/design-md-collection.
    }
  }
  return files.sort();
}

export function lintRepo(rootDir, options = {}) {
  const files = discoverDesignFiles(rootDir);
  const base = options.fileBase ?? rootDir;
  const findings = [];
  for (const file of files) {
    const relative = file.slice(base.length).replace(/\\/g, '/').replace(/^\/+/, '');
    findings.push(...lintDesignSource(readFileSync(file, 'utf8'), { file: relative }));
  }
  return sortFindings(findings);
}

export function buildBaseline(findings) {
  const entries = [...new Map(findings.map((finding) => [finding.id, {
    id: finding.id,
    rule: finding.rule,
    severity: finding.severity,
    file: finding.file,
    subject: finding.subject,
  }])).values()].sort((a, b) => a.id.localeCompare(b.id));
  return {
    version: 1,
    tool: 'design-md-lint',
    note: 'Known pre-existing findings on main. Fix them and regenerate with --update-baseline; new findings fail the linter.',
    findings: entries,
  };
}

export function parseBaseline(value) {
  if (!isPlainObject(value) || !Array.isArray(value.findings)) {
    throw new Error('Baseline must be an object with a "findings" array');
  }
  const ids = new Set();
  for (const entry of value.findings) {
    const id = typeof entry === 'string' ? entry : entry?.id;
    if (typeof id !== 'string' || id === '') throw new Error('Every baseline finding needs a string "id"');
    ids.add(id);
  }
  return ids;
}

/**
 * Split findings into active (not baselined), baselined, and stale baseline ids.
 */
export function applyBaseline(findings, baselineIds) {
  const active = [];
  const baselined = [];
  const seen = new Set();
  for (const finding of findings) {
    if (baselineIds.has(finding.id)) {
      baselined.push(finding);
      seen.add(finding.id);
    } else {
      active.push(finding);
    }
  }
  const stale = [...baselineIds].filter((id) => !seen.has(id)).sort();
  return { active, baselined, stale };
}

export function summarize(findings) {
  const summary = { total: findings.length, errors: 0, warnings: 0, byRule: {} };
  for (const finding of findings) {
    if (finding.severity === 'error') summary.errors += 1;
    else summary.warnings += 1;
    summary.byRule[finding.rule] = (summary.byRule[finding.rule] ?? 0) + 1;
  }
  return summary;
}
