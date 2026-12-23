import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { extractFrontMatter } from './frontmatter.mjs';

export const RULES = {
  'readme/missing': { severity: 'error', description: 'README.md does not exist at the repository root.' },
  'readme/collection-section-missing': { severity: 'error', description: 'README.md has no "## Collection" section.' },
  'readme/badge-missing': { severity: 'warning', description: 'No "DESIGN.md count" badge found in README.md.' },
  'readme/badge-count-mismatch': { severity: 'warning', description: 'Badge count differs from the number of DESIGN.md files.' },
  'design-md/missing-directory': { severity: 'error', description: 'design-md/ directory does not exist.' },
  'design-md/missing-design-file': { severity: 'error', description: 'A directory under design-md/ has no DESIGN.md.' },
  'design-md/slug-format': { severity: 'warning', description: 'Brand directory name is not lowercase kebab/dot form.' },
  'collection/entry-format': { severity: 'warning', description: 'Bullet line in the Collection section does not match the expected entry format.' },
  'collection/entry-before-category': { severity: 'warning', description: 'Collection entry appears before any ### category heading.' },
  'collection/invalid-url': { severity: 'error', description: 'Collection entry URL is not a getdesign.md brand link.' },
  'collection/url-format': { severity: 'warning', description: 'Collection entry URL does not use the /<slug>/design-md form.' },
  'collection/duplicate-slug': { severity: 'error', description: 'The same brand slug is listed more than once.' },
  'collection/duplicate-name': { severity: 'warning', description: 'The same display name is listed more than once.' },
  'collection/empty-category': { severity: 'error', description: 'A ### category heading has no entries.' },
  'collection/orphan-entry': { severity: 'error', description: 'A README entry points at a slug with no design-md/<slug>/DESIGN.md.' },
  'collection/missing-entry': { severity: 'error', description: 'A design-md/<slug>/DESIGN.md exists but is not listed in the README Collection.' },
};

const ENTRY_RE = /^-\s+\[\*\*(.+?)\*\*\]\((.+?)\)\s+-\s+(.+?)\s*$/;
const SLUG_RE = /^[a-z0-9][a-z0-9.-]*$/;

function makeFinding(rule, file, line, message, subject) {
  return {
    rule,
    severity: RULES[rule].severity,
    file,
    line,
    message,
    subject,
    id: `${rule}:${subject}`,
  };
}

export function sortFindings(findings) {
  return [...findings].sort((a, b) => a.file.localeCompare(b.file)
    || (a.line ?? 0) - (b.line ?? 0)
    || a.rule.localeCompare(b.rule)
    || a.id.localeCompare(b.id));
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

/**
 * Parse a collection entry URL into a slug and validity flags.
 */
export function parseEntryUrl(url) {
  const trimmed = String(url ?? '').trim();
  const canonical = /^https:\/\/getdesign\.md\/([^/\s?#]+)\/design-md\/?$/.exec(trimmed);
  if (canonical) return { slug: decodeURIComponent(canonical[1]).toLowerCase(), valid: true, formatIssue: false };
  const short = /^https?:\/\/getdesign\.md\/([^/\s?#]+)\/?$/.exec(trimmed);
  if (short) return { slug: decodeURIComponent(short[1]).toLowerCase(), valid: false, formatIssue: true };
  return { slug: null, valid: false, formatIssue: false };
}

/**
 * Parse the "## Collection" section of the root README.
 */
export function parseCollection(readmeText) {
  const lines = String(readmeText ?? '').split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s+Collection\s*$/.test(line.trim()));
  if (start === -1) {
    return { found: false, startLine: null, endLine: null, categories: [], entries: [], malformed: [] };
  }
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  const categories = [];
  const entries = [];
  const malformed = [];
  let current = null;
  for (let i = start + 1; i < end; i += 1) {
    const line = lines[i];
    const heading = /^###\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) {
      current = { name: heading[1].trim(), line: i + 1, entries: [] };
      categories.push(current);
      continue;
    }
    const match = ENTRY_RE.exec(line);
    if (match) {
      const [, name, url, description] = match;
      const urlInfo = parseEntryUrl(url);
      const entry = {
        name: name.trim(),
        url: url.trim(),
        description: description.trim(),
        category: current ? current.name : null,
        line: i + 1,
        slug: urlInfo.slug,
        urlValid: urlInfo.valid,
        urlFormatIssue: urlInfo.formatIssue,
      };
      entries.push(entry);
      if (current) current.entries.push(entry);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      malformed.push({ line: i + 1, text: line.trim() });
    }
  }
  return { found: true, startLine: start + 1, endLine: end + 1, categories, entries, malformed };
}

function stripMarkdown(text) {
  return String(text ?? '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]*)\*\*/g, '$1')
    .replace(/\*([^*]*)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstSentence(text) {
  const cleaned = stripMarkdown(text);
  if (!cleaned) return '';
  const match = /^(.+?[.!?])(?:\s|$)/.exec(cleaned);
  return (match ? match[1] : cleaned).trim();
}

function truncateAtWord(text, maxLength) {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.-]+$/, '')}…`;
}

function firstBodyParagraph(source) {
  const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  const blocks = body.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  for (const block of blocks) {
    if (block.startsWith('#') || block.startsWith('|') || block.startsWith('- ') || block.startsWith('```')) continue;
    return block;
  }
  return '';
}

/**
 * Build a draft README entry for a brand that is missing from the collection.
 */
export function buildSuggestion(rootDir, slug) {
  const file = join(rootDir, 'design-md', slug, 'DESIGN.md');
  let descriptionSource = '';
  if (existsSync(file)) {
    const source = readFileSync(file, 'utf8');
    const front = extractFrontMatter(source);
    if (front.status === 'ok' && front.data.description !== undefined && front.data.description !== null) {
      descriptionSource = String(front.data.description);
    } else {
      descriptionSource = firstBodyParagraph(source);
    }
  }
  let description = firstSentence(descriptionSource);
  if (!description) description = 'Design system analysis';
  description = description.replace(/\.$/, '');
  description = truncateAtWord(description, 120);
  const name = slugToName(slug);
  return {
    slug,
    name,
    description,
    line: `- [**${name}**](https://getdesign.md/${slug}/design-md) - ${description}`,
  };
}

function scanDesignDirectories(rootDir) {
  const designDir = join(rootDir, 'design-md');
  if (!existsSync(designDir)) return { exists: false, directories: [], designFiles: 0, missingFiles: [] };
  let entries;
  try {
    entries = readdirSync(designDir, { withFileTypes: true });
  } catch {
    return { exists: false, directories: [], designFiles: 0, missingFiles: [] };
  }
  const directories = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  const missingFiles = [];
  for (const slug of directories) {
    const file = join(designDir, slug, 'DESIGN.md');
    let ok = false;
    try {
      ok = statSync(file).isFile();
    } catch {
      ok = false;
    }
    if (!ok) missingFiles.push(slug);
  }
  return { exists: true, directories, designFiles: directories.length - missingFiles.length, missingFiles };
}

/**
 * Check one repository root: README Collection vs design-md/ directories and badge.
 */
export function checkRepository(rootDir) {
  const findings = [];
  const readmePath = join(rootDir, 'README.md');
  let readmeText = null;
  if (!existsSync(readmePath)) {
    findings.push(makeFinding('readme/missing', 'README.md', null, 'README.md is missing at the repository root', 'README.md'));
  } else {
    readmeText = readFileSync(readmePath, 'utf8');
  }

  let collection = { found: false, startLine: null, endLine: null, categories: [], entries: [], malformed: [] };
  if (readmeText !== null) {
    collection = parseCollection(readmeText);
    if (!collection.found) {
      findings.push(makeFinding('readme/collection-section-missing', 'README.md', null, 'No "## Collection" section found in README.md', 'collection'));
    }
  }

  const scan = scanDesignDirectories(rootDir);
  if (!scan.exists) {
    findings.push(makeFinding('design-md/missing-directory', 'design-md', null, 'design-md/ directory is missing', 'design-md'));
  }
  if (scan.exists) {
    for (const slug of scan.directories) {
      if (!SLUG_RE.test(slug)) {
        findings.push(makeFinding('design-md/slug-format', `design-md/${slug}`, null, `Directory slug "${slug}" is not lowercase kebab/dot form`, `slug:${slug}`));
      }
    }
    for (const slug of scan.missingFiles) {
      findings.push(makeFinding('design-md/missing-design-file', `design-md/${slug}`, null, `design-md/${slug}/ has no DESIGN.md`, `slug:${slug}`));
    }
  }
  const dirSet = new Set(scan.directories);

  let badge = null;
  if (readmeText !== null) {
    const badgeMatch = /DESIGN\.md%20count-(\d+)/.exec(readmeText);
    if (!badgeMatch) {
      findings.push(makeFinding('readme/badge-missing', 'README.md', null, 'No "DESIGN.md count" badge found (expected DESIGN.md%20count-<n>)', 'badge'));
    } else {
      badge = Number(badgeMatch[1]);
      if (badge !== scan.designFiles) {
        findings.push(makeFinding(
          'readme/badge-count-mismatch',
          'README.md',
          null,
          `Badge reports ${badge} DESIGN.md files but design-md/ contains ${scan.designFiles}`,
          'badge',
        ));
      }
    }
  }

  const suggestions = [];
  if (collection.found) {
    for (const malformed of collection.malformed) {
      findings.push(makeFinding(
        'collection/entry-format',
        'README.md',
        malformed.line,
        `Bullet line does not match "- [**Name**](url) - Description": ${malformed.text.slice(0, 80)}`,
        `malformed:${malformed.text.slice(0, 48)}`,
      ));
    }

    const seenSlugs = new Set();
    const seenNames = new Set();
    for (const entry of collection.entries) {
      if (!entry.category) {
        findings.push(makeFinding(
          'collection/entry-before-category',
          'README.md',
          entry.line,
          `Entry "${entry.name}" appears before any ### category heading`,
          `entry:${entry.name.toLowerCase()}`,
        ));
      }
      if (!entry.urlValid) {
        const subject = entry.slug ? `slug:${entry.slug}` : `entry:${entry.name.toLowerCase()}`;
        if (entry.urlFormatIssue && entry.slug) {
          findings.push(makeFinding(
            'collection/url-format',
            'README.md',
            entry.line,
            `URL "${entry.url}" should be "https://getdesign.md/${entry.slug}/design-md"`,
            subject,
          ));
        } else {
          findings.push(makeFinding(
            'collection/invalid-url',
            'README.md',
            entry.line,
            `Entry "${entry.name}" has unsupported URL "${entry.url}"`,
            subject,
          ));
        }
      }
      if (entry.slug) {
        if (seenSlugs.has(entry.slug)) {
          findings.push(makeFinding(
            'collection/duplicate-slug',
            'README.md',
            entry.line,
            `Slug "${entry.slug}" is listed more than once (first at line ${collection.entries.find((other) => other.slug === entry.slug).line})`,
            `slug:${entry.slug}`,
          ));
        } else {
          seenSlugs.add(entry.slug);
        }
        if (scan.exists && !dirSet.has(entry.slug)) {
          findings.push(makeFinding(
            'collection/orphan-entry',
            'README.md',
            entry.line,
            `README lists "${entry.name}" (slug "${entry.slug}") but design-md/${entry.slug}/DESIGN.md does not exist`,
            `slug:${entry.slug}`,
          ));
        }
      }
      const nameKey = entry.name.toLowerCase();
      if (seenNames.has(nameKey)) {
        findings.push(makeFinding(
          'collection/duplicate-name',
          'README.md',
          entry.line,
          `Display name "${entry.name}" is listed more than once`,
          `name:${nameKey}`,
        ));
      } else {
        seenNames.add(nameKey);
      }
    }

    for (const category of collection.categories) {
      if (category.entries.length === 0) {
        findings.push(makeFinding(
          'collection/empty-category',
          'README.md',
          category.line,
          `Category "### ${category.name}" has no entries`,
          `category:${category.name.toLowerCase()}`,
        ));
      }
    }

    if (scan.exists) {
      for (const slug of scan.directories) {
        if (seenSlugs.has(slug)) continue;
        const suggestion = buildSuggestion(rootDir, slug);
        suggestions.push(suggestion);
        findings.push(makeFinding(
          'collection/missing-entry',
          `design-md/${slug}`,
          null,
          `design-md/${slug}/DESIGN.md exists but "${slug}" is not listed in the README Collection`,
          `slug:${slug}`,
        ));
      }
    }
  }

  return {
    root: rootDir,
    collection: {
      found: collection.found,
      startLine: collection.startLine,
      endLine: collection.endLine,
      entries: collection.entries.length,
      categories: collection.categories.length,
    },
    directories: scan.directories.length,
    designFiles: scan.designFiles,
    badge,
    findings: sortFindings(findings),
    suggestions: suggestions.sort((a, b) => a.slug.localeCompare(b.slug)),
  };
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
    tool: 'design-md-collection',
    note: 'Known pre-existing findings on main. Fix them and regenerate with --update-baseline; new findings fail the checker.',
    findings: entries,
  };
}

export function parseBaseline(value) {
  if (value === null || typeof value !== 'object' || !Array.isArray(value.findings)) {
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
