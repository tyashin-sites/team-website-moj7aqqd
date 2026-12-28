// Run: npm test. Solutions menu: every entry has a page, a sitemap line and a footer link.
// Reads the source as text: the modules import through the `@/` alias, which node cannot resolve.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const url = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => readFileSync(url(p), 'utf8');
const menu = read('src/lib/solutions.ts');
const hrefs = [...menu.slice(menu.indexOf('SOLUTION_GROUPS')).matchAll(/href: '(\/[^']+)'/g)].map((m) => m[1]);
const pages = read('src/lib/solution-pages.ts');

test('every solution in the menu has a page and a sitemap entry', () => {
  assert.ok(hrefs.length >= 14, `found ${hrefs.length} solutions`);
  assert.equal(new Set(hrefs).size, hrefs.length, 'no solution listed twice');
  const routes = read('src/lib/site-routes.ts');
  for (const href of hrefs) {
    assert.ok(existsSync(url(`src/app${href}/page.tsx`)), `${href} has a page`);
    assert.ok(routes.includes(`path: "${href}"`), `${href} is in site-routes.ts`);
  }
  assert.ok(routes.includes('path: "/solutions"'), '/solutions is in site-routes.ts');
});

test('the footer links to every solution', () => {
  const footer = JSON.parse(read('content/site.json')).footer.columns.flatMap((c) => c.links.map((l) => l.href));
  for (const href of ['/solutions', ...hrefs]) assert.ok(footer.includes(href), `${href} in footer`);
});

test('each page in solution-pages.ts is in the menu and relates only to real solutions', () => {
  const paths = [...pages.matchAll(/^    path: '(\/[^']+)'/gm)].map((m) => m[1]);
  assert.equal(paths.length, 7);
  for (const p of paths) assert.ok(hrefs.includes(p), `${p} is in the menu`);
  for (const m of pages.matchAll(/related: \[([^\]]+)\]/g)) {
    for (const r of m[1].matchAll(/'(\/[^']+)'/g)) assert.ok(hrefs.includes(r[1]), `related ${r[1]}`);
  }
});

test('solution copy keeps to the content rules', () => {
  // Never claim a product model from text alone; no pricing figures; no em dashes.
  assert.doesNotMatch(pages, /[$₹€£]\s?\d/, 'no prices');
  assert.doesNotMatch(pages, /—/, 'no em dashes');
  assert.match(pages, /does not build product models from text alone/);
  for (const banned of [/seamless/i, /cutting-edge/i, /revolutioni/i, /game-chang/i, /unlock/i, /elevate/i]) {
    assert.doesNotMatch(pages, banned);
  }
});
