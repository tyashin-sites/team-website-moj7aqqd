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

test('every component that loads or mounts model-viewer asks first', () => {
  const src = new URL('../src/', import.meta.url);
  const files = readdirSync(src, { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  const users = files.filter((f) => {
    const code = readFileSync(new URL(f, src), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
    return /<model-viewer\b|import\(['"]@google\/model-viewer/.test(code);
  });
  assert.ok(users.length >= 4, `expected the known users, got ${users}`);
  for (const f of users) {
    assert.match(readFileSync(new URL(f, src), 'utf8'), /canRenderWebGL\(\)/, `${f} must check canRenderWebGL()`);
  }
});
