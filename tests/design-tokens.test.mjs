import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync('src/app/globals.css', 'utf8');
const root = css.match(/:root\s*\{([\s\S]*?)\n\}/)[1];
const tokens = Object.fromEntries([...root.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));

function hex(name) {
  let value = tokens[name];
  while (value?.startsWith('var(--')) value = tokens[value.slice(6, -1)];
  assert.match(value ?? '', /^#[0-9a-f]{6}$/i, `--${name} must resolve to a six-digit hex`);
  return value.toLowerCase();
}

function luminance(color) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(color.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(hex(a)), luminance(hex(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Decorative tokens (rules and hairlines) are deliberately absent.
// A new text role on a new ground belongs in this list.
test('text tokens meet WCAG AA 4.5:1 on the grounds they are used on', () => {
  const pairs = [
    ['foreground', 'background'], ['foreground', 'surface'],
    ['gray-600', 'background'], ['gray-600', 'surface'], ['gray-600', 'gray-50'],
    ['gray-700', 'background'], ['gray-900', 'gray-100'],
    ['brand-cream', 'accent-hover'], ['brand-cream', 'accent-active'],
    ['error', 'background'], ['error', 'surface'],
    ['success', 'background'], ['warning', 'background'], ['info', 'background'],
    ['brand-cream', 'brand-teal'], ['brand-cream-muted', 'brand-teal'],
  ];
  for (const [text, ground] of pairs) {
    const ratio = contrast(text, ground);
    assert.ok(ratio >= 4.5, `--${text} on --${ground} is ${ratio.toFixed(2)}:1`);
  }
});

test('control edges and focus ring meet 3:1 non-text contrast', () => {
  const pairs = [
    ['gray-500', 'surface'], ['gray-500', 'background'], ['gray-600', 'gray-100'],
    ['accent', 'background'], ['accent', 'gray-50'], ['brand-cream', 'brand-teal'],
  ];
  for (const [edge, ground] of pairs) {
    const ratio = contrast(edge, ground);
    assert.ok(ratio >= 3, `--${edge} on --${ground} is ${ratio.toFixed(2)}:1`);
  }
});

test('favicon and sharing cards use the same ink and paper as the site tokens', () => {
  assert.ok(fs.readFileSync('src/app/icon.svg', 'utf8').toLowerCase().includes(`fill="${hex('gray-900')}"`));
  for (const file of ['src/app/opengraph-image.tsx', 'src/app/en/opengraph-image.tsx']) {
    const source = fs.readFileSync(file, 'utf8').toLowerCase();
    assert.ok(source.includes(`color: '${hex('foreground')}'`), `${file} ink`);
    assert.ok(source.includes(`background: '${hex('background')}'`), `${file} paper`);
  }
});
