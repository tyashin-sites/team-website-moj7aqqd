// Run: npm test. Three search terms, each owned by ONE page (aapastech/tyashin-platform#265).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  TERM_LINKS,
  VIEWER_PAGE,
  FURNITURE_GUIDE,
  SHOPIFY_GUIDE,
  PRIORITY_PAGES_REVIEWED,
} from '../src/lib/priority-terms.ts';

const url = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => readFileSync(url(p), 'utf8');
const SUFFIX = ' | Thridify';

test('titles are the ones asked for and fit a search result', () => {
  assert.equal(`${VIEWER_PAGE.title}${SUFFIX}`, '3D Product Viewer: What It Is and How to Add One | Thridify');
  assert.equal(VIEWER_PAGE.h1, '3D product viewer');
  assert.equal(`${SHOPIFY_GUIDE.title}${SUFFIX}`, '3D Product Configurator for Shopify, with AR | Thridify');
  const title360 = read('src/app/360-product-viewer/page.tsx').match(/^ {2}title: '([^']+)'/m)[1];
  assert.equal(`${title360}${SUFFIX}`, '360° Product Viewer for Websites | Thridify');
  for (const t of [VIEWER_PAGE.title, SHOPIFY_GUIDE.title, title360]) assert.ok(`${t}${SUFFIX}`.length <= 60, t);
});

test('the viewer page has its sections in the order asked for', () => {
  const page = read('src/app/glossary/[slug]/page.tsx');
  const order = ['guide.compare.heading', 'guide.howTo.heading', 'guide.best.heading', 'guide.whatsNew.heading', '3D product viewer FAQ'];
  const at = order.map((h) => page.indexOf(`{${h}}`) >= 0 ? page.indexOf(`{${h}}`) : page.indexOf(h));
  assert.ok(at.every((i) => i > 0), 'every section is rendered');
  assert.deepEqual([...at].sort((a, b) => a - b), at, 'sections are in order');
  // The live viewer sits in the hero, right under the definition, before the article.
  assert.ok(page.indexOf('<DeferredExperience') > page.indexOf('{t.short}'));
  assert.ok(page.indexOf('<DeferredExperience') < page.indexOf('<article'));
  assert.equal(VIEWER_PAGE.compare.heading, '3D product viewer vs 360 spin photos vs video');
  assert.equal(VIEWER_PAGE.howTo.heading, 'How to add a 3D product viewer to your website');
  assert.equal(VIEWER_PAGE.best.heading, 'What makes the best 3D product viewer');
  for (const r of VIEWER_PAGE.compare.rows) assert.equal(r.cells.length, VIEWER_PAGE.compare.columns.length, r.label);
  const links = VIEWER_PAGE.howTo.steps.flatMap((s) => s.links.map((l) => l.href));
  for (const href of ['/integrations/shopify', '/integrations/woocommerce', '/integrations/wix', '/integrations/wordpress']) {
    assert.ok(links.includes(href), `steps link to ${href}`);
  }
});

test('each term has one page: no second page, and the others link with the exact anchor', () => {
  assert.ok(!existsSync(url('src/app/3d-furniture-configurator')), 'no /3d-furniture-configurator page');
  assert.ok(!read('src/lib/site-routes.ts').includes('/3d-furniture-configurator'));
  const uses = (file, key) => {
    const s = read(file);
    return s.includes(`TERM_LINKS.${key}.href`) && s.includes(`TERM_LINKS.${key}.anchor`);
  };
  assert.deepEqual(TERM_LINKS.furniture, { href: '/industries/furniture', anchor: '3D furniture configurator' });
  assert.deepEqual(TERM_LINKS.shopify, { href: '/integrations/shopify', anchor: '3D product configurator for Shopify' });
  assert.deepEqual(TERM_LINKS.viewer, { href: '/glossary/3d-product-viewer', anchor: '3D product viewer' });
  for (const f of ['src/app/page.tsx', 'src/app/3d-product-configurator/page.tsx', 'src/app/room-visualizer/page.tsx', 'src/app/integrations/shopify/page.tsx']) {
    assert.ok(uses(f, 'furniture'), `${f} links to the furniture page`);
  }
  assert.match(read('src/app/ar-viewer/page.tsx'), /href: '\/industries\/furniture', t: '3D furniture configurator'/);
  for (const f of ['src/app/page.tsx', 'src/app/3d-product-configurator/page.tsx', 'src/app/integrations/page.tsx', 'src/app/industries/[slug]/page.tsx']) {
    assert.ok(uses(f, 'shopify'), `${f} links to the Shopify page`);
  }
  assert.ok(uses('src/app/360-product-viewer/page.tsx', 'viewer'), '/360-product-viewer links to the glossary page');
});

test('the furniture page shows a sofa configurator and carries the two new sections', () => {
  const t = read('src/lib/thridify.ts');
  assert.match(t, /furniture: EXP\.veronaSofa/);
  assert.equal(FURNITURE_GUIDE.choose.heading, 'How to choose the best 3D furniture configurator');
  assert.equal(FURNITURE_GUIDE.whatsNew.heading, 'What’s new in furniture configurators');
  assert.ok(FURNITURE_GUIDE.choose.rows.length >= 6);
  for (const n of FURNITURE_GUIDE.whatsNew.items) assert.ok(existsSync(url(`src/app${n.link.href}/page.tsx`)), n.link.href);
  assert.equal(SHOPIFY_GUIDE.choose.heading, 'How to choose the best 3D product configurator for Shopify');
});

test('no prices, figures, reviews or bill of materials in the new copy', () => {
  const copy = JSON.stringify([VIEWER_PAGE, FURNITURE_GUIDE, SHOPIFY_GUIDE]);
  assert.doesNotMatch(copy, /[$₹€£]\s?\d|\d\s?%|\bper month\b|\bstars?\b|\bBOM\b|bill of materials/i);
});

test('changed pages carry a real lastmod, and only those', () => {
  const routes = read('src/lib/site-routes.ts');
  const block = routes.slice(routes.indexOf('export const LAST_MODIFIED'), routes.indexOf('};', routes.indexOf('export const LAST_MODIFIED')));
  const entries = [...block.matchAll(/"(\/[^"]+)": "(\d{4}-\d{2}-\d{2})"/g)];
  const paths = entries.map((m) => m[1]);
  for (const p of ['/glossary/3d-product-viewer', '/360-product-viewer', '/industries/furniture', '/integrations/shopify']) {
    assert.ok(paths.includes(p), `${p} has a lastmod`);
  }
  for (const [, , date] of entries) assert.ok(!Number.isNaN(Date.parse(date)) && date <= new Date().toISOString().slice(0, 10), date);
  assert.match(PRIORITY_PAGES_REVIEWED, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(read('src/app/sitemap-pages.xml/route.ts'), /route\.lastModified \? \[`    <lastmod>/);
});
