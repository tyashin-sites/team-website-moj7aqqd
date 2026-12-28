// Run: npm test. The section marker must never sit on top of page text (tyashin-platform#230).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');
const breakpoint = (cls, display) => {
  const m = css.match(new RegExp(`@media \\(min-width: (\\d+)px\\) \\{\\s*\\.${cls} \\{\\s*display: ${display};`));
  assert.ok(m, `.${cls} has a "display: ${display}" breakpoint`);
  return Number(m[1]);
};

test('the side rail only shows where its longest label clears the text column', () => {
  const LONGEST_LABEL_RIGHT = 197; // "3D Configurator" on /platform, measured in Chrome
  const SCROLLBAR = 17; // Windows: counts in the media query, not in the layout
  const width = breakpoint('section-index', 'block');
  const textLeft = (width - SCROLLBAR - 1280) / 2 + 40; // .container-x: 80rem, 2.5rem padding
  assert.ok(textLeft > LONGEST_LABEL_RIGHT, `text starts at ${textLeft}px`);
});

test('the strip takes over exactly where the rail stops', () => {
  assert.equal(breakpoint('section-index-bar', 'none'), breakpoint('section-index', 'block'));
});

test('section jumps clear the header and the strip', () => {
  const m = css.match(/body:has\(\.section-index-bar\)[^{]*\{\s*scroll-margin-top: ([\d.]+)rem/);
  assert.ok(m);
  assert.ok(Number(m[1]) * 16 >= 72 + 44);
});
