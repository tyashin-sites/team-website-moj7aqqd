import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { isLogoSlot, LOCAL_LOGO, newKitLogo } from '../src/lib/brand-logo.ts';

const NEW = 'https://website-api.tyashin.com/api/v1/public/media/projects/x/brand/logo-light.png?v=2';

test('a new brand-kit logo wins', () => {
  assert.equal(newKitLogo({ logo: { light: NEW } }, 'light'), NEW);
});

test('dark slot never falls back to the light logo', () => {
  assert.equal(newKitLogo({ logo: { light: NEW } }, 'dark'), undefined);
});

test('no kit, no logo or an unsafe URL serves the local file', () => {
  for (const kit of [undefined, null, {}, { logo: null }, { logo: { light: 'javascript:alert(1)' } }]) {
    assert.equal(newKitLogo(kit, 'light'), undefined);
  }
});

test('local files exist and only light/dark are slots', () => {
  for (const p of Object.values(LOCAL_LOGO)) assert.ok(existsSync(new URL(`../public${p}`, import.meta.url)), p);
  assert.ok(isLogoSlot('light') && isLogoSlot('dark') && !isLogoSlot('monogram'));
});

test('header and footer use the live logo route', () => {
  const read = (f) => readFileSync(new URL(`../src/components/${f}.tsx`, import.meta.url), 'utf8');
  assert.match(read('Header'), /\/brand-logo\/light/);
  assert.match(read('Footer'), /\/brand-logo\/dark/);
});
