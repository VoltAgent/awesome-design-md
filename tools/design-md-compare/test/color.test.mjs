import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contrastRatio,
  deltaE,
  hexToLab,
  hexToRgb,
  normalizeHex,
  relativeLuminance,
  round,
} from '../color.mjs';

test('normalizeHex expands short forms, drops alpha, lowercases, and rejects junk', () => {
  assert.equal(normalizeHex('#ABC'), '#aabbcc');
  assert.equal(normalizeHex('#abcd'), '#aabbcc');
  assert.equal(normalizeHex('"#112233"'), '#112233');
  assert.equal(normalizeHex('#11223380'), '#112233');
  assert.equal(normalizeHex('rgba(0,0,0,0.5)'), null);
  assert.equal(normalizeHex('red'), null);
  assert.equal(normalizeHex(undefined), null);
});

test('hexToRgb converts channels', () => {
  assert.deepEqual(hexToRgb('#ffffff'), { r: 255, g: 255, b: 255 });
  assert.deepEqual(hexToRgb('#0b0e11'), { r: 11, g: 14, b: 17 });
  assert.equal(hexToRgb('nope'), null);
});

test('hexToLab matches reference values for white, black, and mid grey', () => {
  const white = hexToLab('#ffffff');
  assert.ok(Math.abs(white.l - 100) < 0.01);
  assert.ok(Math.abs(white.a) < 0.01);
  assert.ok(Math.abs(white.b) < 0.01);

  const black = hexToLab('#000000');
  assert.ok(Math.abs(black.l) < 0.01);
  assert.ok(Math.abs(black.a) < 0.01);
  assert.ok(Math.abs(black.b) < 0.01);

  const grey = hexToLab('#777777');
  assert.ok(grey.l > 45 && grey.l < 52);
  assert.ok(Math.abs(grey.a) < 0.05);
  assert.equal(hexToLab('nope'), null);
});

test('deltaE is zero for identical colors, symmetric, and ~100 for black vs white', () => {
  assert.equal(deltaE('#112233', '#112233'), 0);
  assert.ok(Math.abs(deltaE('#000000', '#ffffff') - 100) < 0.2);
  const forward = deltaE('#e60023', '#10b981');
  const backward = deltaE('#10b981', '#e60023');
  assert.ok(Math.abs(forward - backward) < 1e-9);
  assert.ok(forward > 50);
  assert.ok(deltaE('#112233', '#123456') < 15);
  assert.equal(deltaE('nope', '#ffffff'), null);
});

test('relativeLuminance and contrastRatio follow WCAG math', () => {
  assert.equal(relativeLuminance('#000000'), 0);
  assert.ok(Math.abs(relativeLuminance('#ffffff') - 1) < 1e-9);
  const grey = relativeLuminance('#777777');
  assert.ok(grey > 0.17 && grey < 0.2);

  assert.ok(Math.abs(contrastRatio('#000000', '#ffffff') - 21) < 1e-6);
  assert.equal(contrastRatio('#112233', '#112233'), 1);
  assert.equal(contrastRatio('nope', '#ffffff'), null);
  assert.equal(contrastRatio('#ffffff', 'nope'), null);
});

test('round rounds to the requested number of decimals', () => {
  assert.equal(round(1.2345, 2), 1.23);
  assert.equal(round(93.94, 1), 93.9);
  assert.equal(round(100, 1), 100);
});
