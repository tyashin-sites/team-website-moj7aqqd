// Run: npm test. No <model-viewer> without WebGL (tyashin-platform#251).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { probeWebGL } from '../src/lib/webgl-support.ts';

const docWith = (getContext) => ({ createElement: () => ({ getContext }) });

test('no context, or a browser that throws, means no WebGL', () => {
  assert.equal(probeWebGL(docWith(() => null)), false);
  assert.equal(probeWebGL(docWith(() => { throw new Error('blocked'); })), false);
});

test('WebGL 1 alone is not enough: model-viewer needs WebGL 2', () => {
  assert.equal(probeWebGL(docWith((type) => (type === 'webgl' ? {} : null))), false);
});

test('a working context is reported and given straight back', () => {
  let lost = 0;
  const gl = { getExtension: () => ({ loseContext: () => { lost += 1; } }) };
  assert.equal(probeWebGL(docWith(() => gl)), true);
  assert.equal(lost, 1);
  assert.equal(probeWebGL(docWith(() => ({ getExtension: () => null }))), true);
});

const src = new URL('../src/', import.meta.url);
const code = (f) => readFileSync(new URL(f, src), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
const files = readdirSync(src, { recursive: true }).filter((f) => /\.tsx?$/.test(f));

test('the library is loaded in one place, after the WebGL check', () => {
  const importers = files.filter((f) => /['"]@google\/model-viewer['"]/.test(code(f)));
  assert.deepEqual(importers, ['lib/model-viewer-loader.ts']);
  const loader = code(importers[0]);
  const check = loader.indexOf('if (!canRenderWebGL()) return false');
  assert.ok(check > 0 && check < loader.indexOf('import('));
});

test('every component that mounts model-viewer goes through that loader', () => {
  const mounts = files.filter((f) => /<model-viewer\b/.test(code(f)));
  assert.equal(mounts.length, 3, `known: story, hero, capability demo; got ${mounts}`);
  for (const f of mounts) assert.match(code(f), /loadModelViewer\(\)/, `${f} must use loadModelViewer()`);
});
