/**
 * Small, dependency-free color math helpers used by design-md-compare.
 * All functions accept #rgb, #rgba, #rrggbb, or #rrggbbaa and ignore alpha.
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

function linearize(channel) {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

/**
 * sRGB relative luminance (WCAG).
 */
export function relativeLuminance(value) {
  const rgb = hexToRgb(value);
  if (!rgb) return null;
  return 0.2126 * linearize(rgb.r) + 0.7152 * linearize(rgb.g) + 0.0722 * linearize(rgb.b);
}

/**
 * WCAG contrast ratio between two colors, from 1 to 21.
 */
export function contrastRatio(foreground, background) {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  if (a === null || b === null) return null;
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

const LAB_CACHE = new Map();

/**
 * Convert a hex color to CIE L*a*b* (D65).
 */
export function hexToLab(value) {
  const hex = normalizeHex(value);
  if (!hex) return null;
  if (LAB_CACHE.has(hex)) return LAB_CACHE.get(hex);
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = linearize(rgb.r);
  const g = linearize(rgb.g);
  const b = linearize(rgb.b);
  const x = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) / 0.95047;
  const y = (r * 0.2126729 + g * 0.7151522 + b * 0.0721750) / 1.0;
  const z = (r * 0.0193339 + g * 0.1191920 + b * 0.9503041) / 1.08883;
  const f = (t) => (t > 0.008856451679 ? Math.cbrt(t) : 7.787037037 * t + 16 / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);
  const lab = { l: 116 * fy - 16, a: 500 * (fx - fy), b: 200 * (fy - fz) };
  LAB_CACHE.set(hex, lab);
  return lab;
}

/**
 * CIE76 color difference (Delta E). 0 is identical, about 100 is black vs white.
 */
export function deltaE(colorA, colorB) {
  const a = hexToLab(colorA);
  const b = hexToLab(colorB);
  if (!a || !b) return null;
  return Math.hypot(a.l - b.l, a.a - b.a, a.b - b.b);
}

export function round(value, decimals = 1) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}
