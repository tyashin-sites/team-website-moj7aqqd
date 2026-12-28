// Run: npm test. Phones run one live 3D experience at a time (tyashin-platform#250).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createExperienceBudget } from '../src/lib/experience-budget.ts';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
};

test('one starts by itself, then no other does', () => {
  const b = createExperienceBudget(memory());
  assert.equal(b.mayAutoStart(), true);
  const release = b.start(() => {});
  assert.equal(b.mayAutoStart(), false);
  release(); // its memory is not given back, so the page's one automatic start stays spent
  assert.equal(b.mayAutoStart(), false);
});

test('starting another stops the one that was live, once', () => {
  const b = createExperienceBudget(memory());
  const stopped = [];
  const releaseA = b.start(() => stopped.push('a'));
  b.start(() => stopped.push('b'));
  assert.deepEqual(stopped, ['a']);
  releaseA(); // a late release must not free the slot b holds
  b.start(() => stopped.push('c'));
  assert.deepEqual(stopped, ['a', 'b']);
});

test('after the tab died with 3D live, no later load of the tab starts by itself', () => {
  const tab = memory();
  createExperienceBudget(tab).start(() => {});
  assert.equal(createExperienceBudget(tab).mayAutoStart(), false);
  assert.equal(createExperienceBudget(tab).mayAutoStart(), false);
});

test('a normal reload, or a tab evicted in the background, is not a death', () => {
  const tab = memory();
  const b = createExperienceBudget(tab);
  b.start(() => {});
  b.pageHidden();
  assert.equal(createExperienceBudget(tab).mayAutoStart(), true);
  b.pageShown(); // back on screen with 3D still live: watched again
  assert.equal(createExperienceBudget(tab).mayAutoStart(), false);
});

test('blocked storage does not break the limit', () => {
  const no = () => {
    throw new Error('blocked');
  };
  for (const store of [null, { getItem: no, setItem: no, removeItem: no }]) {
    const b = createExperienceBudget(store);
    assert.equal(b.mayAutoStart(), true);
    let stopped = 0;
    b.start(() => stopped++);
    b.start(() => {});
    assert.equal(stopped, 1);
    assert.equal(b.mayAutoStart(), false);
  }
});

test('ThridifyExperience is the only place that renders the live viewer', () => {
  const src = (p) => readFileSync(new URL(`../src/components/signature/${p}.tsx`, import.meta.url), 'utf8');
  assert.match(src('ThridifyExperience'), /experienceBudget\(\)/);
  for (const p of ['HeroObject', 'CapabilityDemo', 'DeferredExperience']) assert.doesNotMatch(src(p), /<thridify-view\s/);
});
