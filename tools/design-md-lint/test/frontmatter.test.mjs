import test from 'node:test';
import assert from 'node:assert/strict';
import { extractFrontMatter, parseYamlSubset, YamlSubsetError } from '../frontmatter.mjs';

test('parses nested mappings, quoted scalars, and inline comments', () => {
  const raw = [
    'version: alpha',
    'name: "Demo: Design Analysis"',
    'description: \'It\'\'s a demo\'',
    'colors:',
    '  primary: "#112233" # brand',
    '  on-primary: "#ffffff"',
    'rounded:',
    '  md: 10px',
    '  full: 9999px',
    'components:',
    '  button-primary:',
    '    backgroundColor: "{colors.primary}"',
    '    fontWeight: 600',
  ].join('\n');
  const data = parseYamlSubset(raw);
  assert.deepEqual(data, {
    version: 'alpha',
    name: 'Demo: Design Analysis',
    description: "It's a demo",
    colors: { primary: '#112233', 'on-primary': '#ffffff' },
    rounded: { md: '10px', full: '9999px' },
    components: { 'button-primary': { backgroundColor: '{colors.primary}', fontWeight: 600 } },
  });
});

test('parses literal and folded block scalars with chomping', () => {
  const data = parseYamlSubset([
    'description: |',
    '  Line one.',
    '  Line two.',
    'folded: >-',
    '  Folded',
    '  sentence.',
    'keep: |+',
    '  Kept',
    '',
    'empty: |',
    'colors:',
    '  primary: "#000000"',
  ].join('\n'));
  assert.equal(data.description, 'Line one.\nLine two.\n');
  assert.equal(data.folded, 'Folded sentence.');
  assert.equal(data.keep, 'Kept\n\n');
  assert.equal(data.empty, '');
  assert.deepEqual(data.colors, { primary: '#000000' });
});

test('parses flow collections and ignores full-line comments', () => {
  const data = parseYamlSubset([
    '# third-party analysis header',
    'tags: [alpha, "beta gamma", 3]',
    'meta: {author: "getdesign.md", year: 2026}',
  ].join('\n'));
  assert.deepEqual(data, { tags: ['alpha', 'beta gamma', 3], meta: { author: 'getdesign.md', year: 2026 } });
});

test('rejects duplicate keys', () => {
  assert.throws(
    () => parseYamlSubset('colors:\n  primary: "#000000"\n  primary: "#ffffff"\n'),
    (error) => error instanceof YamlSubsetError && /Duplicate key "primary"/.test(error.message) && error.line === 3,
  );
});

test('rejects unquoted colons and invalid mapping keys', () => {
  assert.throws(
    () => parseYamlSubset('description: A brand with a colon: right here\n'),
    (error) => error instanceof YamlSubsetError && /Unquoted value contains ": "/.test(error.message) && error.line === 1,
  );
  assert.throws(
    () => parseYamlSubset('name: Demo\n属于: stray text\n'),
    (error) => error instanceof YamlSubsetError && /Invalid mapping key/.test(error.message) && error.line === 2,
  );
});

test('rejects stray continuation lines at the top level', () => {
  assert.throws(
    () => parseYamlSubset('name: Demo\nA paragraph without a key\ncolors:\n  primary: "#000000"\n'),
    (error) => error instanceof YamlSubsetError && /Expected "key: value"/.test(error.message) && error.line === 2,
  );
});

test('rejects tabs in indentation and unterminated quotes', () => {
  assert.throws(
    () => parseYamlSubset('colors:\n\tprimary: "#000000"\n'),
    (error) => error instanceof YamlSubsetError && /Tabs are not allowed/.test(error.message),
  );
  assert.throws(
    () => parseYamlSubset('name: "unterminated\n'),
    (error) => error instanceof YamlSubsetError && /Unterminated double-quoted string/.test(error.message),
  );
});

test('extractFrontMatter reports missing and unclosed front matter', () => {
  assert.deepEqual(extractFrontMatter('# Design System\n\n## Overview\n'), { status: 'missing' });
  assert.deepEqual(extractFrontMatter('---\nname: Demo\n'), { status: 'unclosed', line: 1 });
});

test('extractFrontMatter returns body metadata and file-relative error lines', () => {
  const ok = extractFrontMatter('---\nname: Demo\n---\n# Heading\n\nBody\n');
  assert.equal(ok.status, 'ok');
  assert.equal(ok.data.name, 'Demo');
  assert.equal(ok.bodyStartLine, 4);
  assert.equal(ok.body, '# Heading\n\nBody\n');

  const bad = extractFrontMatter('---\nversion: alpha\ndescription: Bad: colon here\n---\n# Heading\n');
  assert.equal(bad.status, 'error');
  assert.equal(bad.error.line, 3);
  assert.match(bad.error.message, /Unquoted value/);
  assert.equal(bad.bodyStartLine, 5);
});
