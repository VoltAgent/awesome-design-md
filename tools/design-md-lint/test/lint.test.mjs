import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  applyBaseline,
  buildBaseline,
  lintDesignSource,
  lintRepo,
  parseBaseline,
  sortFindings,
} from '../lint.mjs';
import { DEFAULT_BODY, DEFAULT_FM, FILLER, makeSource } from './fixtures.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const FILE = 'design-md/demo/DESIGN.md';

function rules(findings) {
  return findings.map((finding) => finding.rule).sort();
}

test('a complete, well-formed DESIGN.md produces no findings', () => {
  assert.deepEqual(lintDesignSource(makeSource(), { file: FILE }), []);
});

test('missing front matter is a single warning when the markdown is otherwise complete', () => {
  const findings = lintDesignSource(DEFAULT_BODY, { file: FILE });
  assert.deepEqual(rules(findings), ['front-matter-missing']);
  assert.equal(findings[0].severity, 'warning');
  assert.equal(findings[0].line, 1);
});

test('unclosed front matter is an error', () => {
  const findings = lintDesignSource('---\nname: Demo\n# Heading\n', { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'front-matter-unclosed' && finding.severity === 'error' && finding.line === 1));
});

test('unquoted colons in front matter report the file-relative line', () => {
  const fm = DEFAULT_FM.replace('description: "A compact demo system used by tests."', 'description: A brand: with an unquoted colon');
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  const parseError = findings.find((finding) => finding.rule === 'front-matter-parse-error');
  assert.ok(parseError);
  assert.equal(parseError.severity, 'error');
  assert.equal(parseError.line, 4);
  assert.match(parseError.message, /Unquoted value contains ": "/);
});

test('required keys and empty required fields are reported', () => {
  const fm = DEFAULT_FM
    .replace('name: Demo Design Analysis', 'name: ""')
    .replace(/\ncomponents:[\s\S]*$/, '');
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'front-matter-required-key' && finding.subject === 'key:components'));
  assert.ok(findings.some((finding) => finding.rule === 'front-matter-field-empty' && finding.subject === 'key:name'));
});

test('unknown keys and a missing license next to analyzedBy are reported', () => {
  const fm = DEFAULT_FM
    .replace('license: "getdesign.md License - https://getdesign.md/license"\n', 'customField: surprise\n');
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'front-matter-unknown-key' && finding.subject === 'key:customField'));
  assert.ok(findings.some((finding) => finding.rule === 'front-matter-license-missing' && finding.subject === 'license'));
});

test('color validation accepts hex, rgb/rgba, hsl and CSS keywords but flags bad values and keys', () => {
  const good = DEFAULT_FM.replace(
    '  overlay: "rgba(0,0,0,0.5)"',
    '  overlay: "rgba(0,0,0,0.5)"\n  tint: "#abcd"\n  hue: "hsl(210 50% 40%)"\n  clear: transparent\n  inherit: currentColor',
  );
  assert.deepEqual(lintDesignSource(makeSource({ fm: good }), { file: FILE }), []);

  const bad = DEFAULT_FM.replace(
    '  overlay: "rgba(0,0,0,0.5)"',
    '  overlay: "rgba(0,0,0,0.5)"\n  broken: "not-a-color"\n  Bad_Key: "#ffffff"',
  );
  const findings = lintDesignSource(makeSource({ fm: bad }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'color-invalid' && finding.subject === 'colors.broken' && finding.severity === 'error'));
  assert.ok(findings.some((finding) => finding.rule === 'color-key-invalid' && finding.subject === 'colors.Bad_Key' && finding.severity === 'warning'));
});

test('typography tokens require fontFamily and fontSize with valid CSS lengths', () => {
  const fm = DEFAULT_FM.replace(
    'rounded:',
    '  missing: {}\n  huge:\n    fontFamily: Demo Sans\n    fontSize: huge\n  flat: 16px\nrounded:',
  );
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'typography-missing-field' && finding.subject === 'typography.missing'));
  assert.ok(findings.some((finding) => finding.rule === 'typography-missing-field' && finding.subject === 'typography.flat'));
  assert.ok(findings.some((finding) => finding.rule === 'typography-invalid-size' && finding.subject === 'typography.huge.fontSize'));
});

test('unresolved component token references are errors while valid references pass', () => {
  const fm = DEFAULT_FM.replace(
    '    padding: "{spacing.md}"',
    '    padding: "{spacing.md}"\n    borderColor: "{colors.ghost}"\n    gap: "{spacing.nope}"',
  );
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  const unresolved = findings.filter((finding) => finding.rule === 'token-reference-unresolved');
  assert.deepEqual(unresolved.map((finding) => finding.subject).sort(), ['ref:colors.ghost', 'ref:spacing.nope']);
  assert.ok(unresolved.every((finding) => finding.severity === 'error'));
});

test('token groups must be mappings', () => {
  const fm = DEFAULT_FM.replace('rounded:\n  md: 10px', 'rounded: [4, 8]');
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'token-group-invalid' && finding.subject === 'group:rounded'));
  assert.ok(findings.some((finding) => finding.rule === 'token-reference-unresolved' && finding.subject === 'ref:rounded.md'));
});

test('missing, empty, and duplicate sections are reported', () => {
  const body = DEFAULT_BODY
    .replace(/## Components\n\nButtons are ink pills with a 10px radius\.\n/, '')
    .replace('## Layout\n\nEight-point spacing grid.', '## Layout\n\n## Colors\n\nDuplicate palette section.');
  const findings = lintDesignSource(makeSource({ body }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'section-missing' && finding.subject === 'section:components'));
  assert.ok(findings.some((finding) => finding.rule === 'section-empty' && finding.subject === 'section:layout'));
  assert.ok(findings.some((finding) => finding.rule === 'section-duplicate' && finding.subject === 'section:colors'));
});

test('legacy numbered section headings satisfy the section rules', () => {
  const body = `# Demo

## 1. Visual Theme & Atmosphere

${FILLER}

## 2. Color Palette & Roles

Hex values.

## 3. Typography Rules

Type scale.

## 4. Layout Principles

Grid.

## 5. Component Stylings

Buttons.

## 6. Do's and Don'ts

- Do ship it.
`;
  const findings = lintDesignSource(makeSource({ body }), { file: FILE });
  assert.deepEqual(findings, []);
});

test('malformed backticked hex colors, placeholders, and short bodies are reported', () => {
  const body = `${DEFAULT_BODY}
Bad color \`#12345\` and good color \`#abcdef\`.

TODO: replace this paragraph.
`;
  const findings = lintDesignSource(makeSource({ body }), { file: FILE });
  assert.ok(findings.some((finding) => finding.rule === 'body-invalid-hex' && finding.subject === 'hex:#12345' && finding.line > 1));
  assert.ok(findings.some((finding) => finding.rule === 'stray-placeholder' && finding.subject === 'placeholder:todo'));
  assert.ok(!findings.some((finding) => finding.rule === 'body-invalid-hex' && finding.subject === 'hex:#abcdef'));

  const short = makeSource({ body: '## Overview\n\nx\n\n## Colors\n\nx\n\n## Typography\n\nx\n\n## Layout\n\nx\n\n## Components\n\nx\n\n## Do\'s and Don\'ts\n\nx\n' });
  assert.ok(lintDesignSource(short, { file: FILE }).some((finding) => finding.rule === 'content-too-short'));
});

test('fenced code blocks are ignored by body text rules', () => {
  const body = `${DEFAULT_BODY}
\`\`\`md
TODO: example placeholder inside a code fence
\`\`\`
`;
  const findings = lintDesignSource(makeSource({ body }), { file: FILE });
  assert.ok(!findings.some((finding) => finding.rule === 'stray-placeholder'));
});

test('findings are sorted deterministically and carry stable ids', () => {
  const fm = DEFAULT_FM.replace('  overlay: "rgba(0,0,0,0.5)"', '  overlay: "rgba(0,0,0,0.5)"\n  broken: nope');
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  assert.deepEqual(findings, sortFindings(findings));
  assert.equal(findings[0].id, `${FILE}|color-invalid|colors.broken`);
});

test('baseline helpers suppress known findings and surface stale entries', () => {
  const fm = DEFAULT_FM.replace('  overlay: "rgba(0,0,0,0.5)"', '  overlay: "rgba(0,0,0,0.5)"\n  broken: nope');
  const findings = lintDesignSource(makeSource({ fm }), { file: FILE });
  const baseline = buildBaseline([...findings, ...findings]);
  assert.equal(baseline.findings.length, findings.length);

  const ids = parseBaseline(baseline);
  const clean = applyBaseline(findings, ids);
  assert.equal(clean.active.length, 0);
  assert.equal(clean.baselined.length, findings.length);
  assert.deepEqual(clean.stale, []);

  const newFindings = [...findings, { ...findings[0], id: 'new-finding-id' }];
  const partial = applyBaseline(newFindings, new Set([ids.values().next().value, 'stale-id']));
  assert.equal(partial.active.length, findings.length);
  assert.deepEqual(partial.stale, ['stale-id']);
  assert.throws(() => parseBaseline({ nope: [] }), /findings/);
});

test('repository passes lint against its checked-in baseline', () => {
  const baseline = parseBaseline(JSON.parse(readFileSync(resolve(REPO_ROOT, 'tools/design-md-lint/baseline.json'), 'utf8')));
  const findings = lintRepo(REPO_ROOT);
  assert.ok(findings.length > 0, 'expected baseline-covered findings on the current collection');
  assert.ok(findings.every((finding) => finding.file.startsWith('design-md/') && finding.file.endsWith('/DESIGN.md')));
  const result = applyBaseline(findings, baseline);
  assert.deepEqual(result.active, [], `new findings: ${result.active.map((finding) => finding.id).join(', ')}`);
  assert.equal(result.baselined.length + result.stale.length, baseline.size);
});
