import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = async (file) =>
  (await readFile(new URL(`../src/${file}`, import.meta.url), 'utf8')).replace(/\s+/g, ' ');
const section = (page, from, to) => page.slice(page.indexOf(`title="${from}`), page.indexOf(`title="${to}`));

const group = await read('content/legal/group.ts');
const terms = await read('app/legal/platform-terms/page.tsx');
const rules = section(terms, '8. ', '9. ');
const ai = section(terms, '9. ', '10. ');

test('the effective date of the country terms is set before they are published', () => {
  assert.doesNotMatch(
    group,
    /DATE TO BE SET/,
    'Set COUNTRY_TERMS_UPDATE_DATE and COUNTRY_TERMS_UPDATE_DATE_HI in src/content/legal/group.ts to the day of publishing',
  );
});

test('Indian laws are named for customers in India only', () => {
  for (const [name, text] of [['8', rules], ['9', ai]]) {
    const items = text.split('<li>').filter((li) => /Bharatiya|Information Technology Act|Immoral Traffic/.test(li));
    assert.equal(items.length, 1, `section ${name}`);
    assert.match(items[0], /^ <strong>India:<\/strong>/);
  }
});

test('every region of the rules notices has its own law in sections 8 and 9', () => {
  for (const text of [rules, ai])
    for (const region of ['India', 'European Union', 'United Kingdom', 'Canada', 'The United States and every other country'])
      assert.ok(text.includes(`<strong>${region}:</strong>`), region);
  for (const law of ['Digital Services Act', 'Online Safety Act 2023', 'Copyright Act']) assert.ok(rules.includes(law), law);
  for (const law of ['EU AI Act', 'Sexual Offences Act 2003', 'Criminal Code', 'TAKE IT DOWN Act']) assert.ok(ai.includes(law), law);
});

test('the three-month reminder is promised in India only', async () => {
  assert.match(rules, /remind users in India of these rules at least once every three months\. Everywhere else, we show them once a year/);
  assert.match(await read('app/grievance/hi/page.tsx'), /हर तीन महीने में कम से कम एक बार भारत के सभी उपयोगकर्ताओं को/);
});

test('billing follows the currency paid, and both payment processors are named', async () => {
  assert.doesNotMatch(group, /bills and collects payment from its own customers/);
  assert.match(group, /Aapastech Private Limited bills and collects payments in Indian rupees\. 14818032 Canada Inc\. bills and collects all other payments/);
  for (const page of [terms, await read('app/privacy/page.tsx'), await read('app/privacy/hi/page.tsx')]) {
    assert.match(page, /Razorpay/);
    assert.match(page, /Stripe/);
    assert.match(page, /BILLING_AGENCY_SENTENCE/);
  }
});
