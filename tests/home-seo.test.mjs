// Run: npm test. The homepage must name its category in the title, h1 and description.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const page = read('src/app/page.tsx');
const hero = JSON.parse(read('content/site.json')).pages.home.hero;

test('title and description name the category, fit the search limits and skip pricing', () => {
  const title = page.match(/^ {2}title: '([^']+)'/m)[1];
  const description = page.match(/^ {2}description:\s+'([^']+)'/m)[1];
  assert.match(title, /3D Product Configurator/);
  assert.match(description, /3D product configurator/);
  assert.ok(title.length <= 60 && description.length <= 160);
  assert.doesNotMatch(`${title} ${description}`, /\b(free|plan|pricing)\b(?<!app-free)/i);
  assert.ok(read('src/app/layout.tsx').includes(`default: '${title}'`), 'layout default title matches');
});

test('one h1 holds both the category eyebrow and the animated headline', () => {
  const h1s = [...page.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
  assert.equal(h1s.length, 1);
  assert.match(h1s[0][0], /data-hero="eyebrow"[\s\S]*home\.hero\.eyebrow[\s\S]*data-hero="title"[\s\S]*home\.hero\.title/);
  assert.match(hero.eyebrow, /3D & AR Commerce Platform/i);
});
