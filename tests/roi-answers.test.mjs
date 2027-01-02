// Run: npm test. aapastech/tyashin-platform#266: the ROI guide and the
// modelling service page answer the questions people type, without promises.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const roi = read('src/app/resources/roi-of-3d-and-ar-commerce/page.tsx');
const modelling = read('src/app/services/3d-modelling/page.tsx');
const calculator = read('src/components/ReturnsCalculator.tsx');

const answers = [...roi.split('const ANSWERS = [')[1].split('];')[0].matchAll(/q: '([^']+)',\s+a: '([^']+)'/g)].map(
  (m) => ({ q: m[1], a: m[2] }),
);

test('ROI guide title is the searched phrase and fits with the brand suffix', () => {
  const title = roi.match(/^ {2}title: '([^']+)'/m)[1];
  assert.equal(`${title} | Thridify`, 'ROI of 3D Product Configurators and AR | Thridify');
  assert.ok(`${title} | Thridify`.length <= 60);
});

test('three questions, each with a direct answer of 40 to 60 words', () => {
  assert.deepEqual(
    answers.map((x) => x.q),
    [
      'Does a 3D product configurator increase sales?',
      'Does a 3D product configurator reduce the product return rate?',
      'How do you get ROI from a 3D product configurator?',
    ],
  );
  for (const { q, a } of answers) {
    const words = a.trim().split(/\s+/).length;
    assert.ok(words >= 40 && words <= 60, `${q}: ${words} words`);
  }
});

test('the questions are H2s and are in the FAQ markup', () => {
  for (const i of [0, 1, 2]) assert.ok(roi.includes(`<h2 className="tt-2">{ANSWERS[${i}].q}</h2>`));
  assert.match(roi, /mainEntity: \[\.\.\.ANSWERS, \.\.\.FAQS\]/);
});

test('answers say whose figures they are and what 3D does not fix', () => {
  const [sales, returns] = answers.map((x) => x.a);
  assert.match(sales, /^It can, when buyers hesitate over options\./);
  assert.match(sales, /one fashion brand, not for configurators/);
  assert.match(sales, /calculator/);
  assert.match(returns, /wrong size, finish or fit/);
  assert.match(returns, /does not reduce returns caused by damage or late delivery/);
  assert.ok(roi.includes("'/blog/how-3d-product-configurators-reduce-ecommerce-returns'"));
});

test('calculator sliders start at 10% and 10%', () => {
  assert.match(calculator, /DEFAULT_RETURNS_REDUCTION = 10;/);
  assert.match(calculator, /DEFAULT_CONVERSION_UPLIFT = 10;/);
  assert.doesNotMatch(calculator, /useState\((40|50)\)/);
});

test('modelling page has the low-cost section, a link to the price article and no prices', () => {
  assert.ok(modelling.includes('<h2 className="tt-2">Low cost 3D modelling services: what to check before you choose</h2>'));
  assert.ok(modelling.includes('/blog/3d-modelling-price-what-product-brands-really-pay-and-why-quotes-differ-so-much'));
  const section = modelling.split('const LOW_COST_CHECKS')[1].split('const WEDGE_STEPS')[0];
  for (const word of ['GLB', 'USDZ', 'dimensions', 'materials', 'revision', 'Ownership', 'photos', 'Group', 'finishes']) {
    assert.ok(section.includes(word), word);
  }
  assert.doesNotMatch(section + modelling.split('LOW COST')[1].split('THE WEDGE')[0], /[$€£₹]\s?\d|\bfree\b/i);
});

test('the four marketing-made blog covers are not duplicated in /og (issue 266 scope change)', () => {
  const covers = JSON.parse(read('scripts/blog-covers.json')).map((c) => c.file);
  for (const f of [
    'blog-3d-modelling-with-ai.png',
    'blog-3d-modelling-with-opus-5-6.png',
    'blog-3d-renders-with-ai.png',
    'blog-kitchen-renders-with-ai.png',
  ]) {
    assert.ok(!covers.includes(f), f);
    assert.ok(!existsSync(new URL(`../public/og/${f}`, import.meta.url)), `public/og/${f}`);
  }
});
