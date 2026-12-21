// Run: npm test
// The WooCommerce plugin version must not be hard-coded on thridify.com:
// it went stale (1.0.3 vs 1.0.5 live) in llms.txt and JSON-LD (tyashin-platform#182).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const files = [
  'src/lib/woocommerce-plugin.ts',
  'src/app/llms.txt/route.ts',
  'src/app/integrations/woocommerce/page.tsx',
];

test('no hard-coded WooCommerce plugin version constant', () => {
  for (const f of files) {
    const src = readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
    assert.ok(!src.includes('WOO_PLUGIN_VERSION'), `${f} still uses WOO_PLUGIN_VERSION`);
    assert.ok(!/softwareVersion/.test(src), `${f} states a softwareVersion`);
  }
});

test('llms.txt WooCommerce block names no version number', () => {
  const src = readFileSync(new URL('../src/app/llms.txt/route.ts', import.meta.url), 'utf8');
  const line = src.split('\n').find((l) => l.includes('Plugin: ${WOO_PLUGIN_NAME}'));
  assert.ok(line, 'plugin line missing from llms.txt');
  assert.ok(!/\d+\.\d+\.\d+/.test(line), `version number in: ${line}`);
});
