// Run: npm test   (node --test; Node 22.18+ strips the TypeScript types)
// tyashin-platform issue 253: the ad source kept on an enquiry and the
// "enquiry sent" signal the ad tags turn into a conversion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CLICK_ID_KEYS, hasClickId, pickClickIds } from '../src/lib/click-ids.ts';
import { announceLead } from '../src/lib/lead-event.ts';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the four ad click ids are kept: Google, Meta, LinkedIn, TikTok', () => {
  assert.deepEqual([...CLICK_ID_KEYS].sort(), ['fbclid', 'gclid', 'li_fat_id', 'ttclid']);
});

test('click ids are read from a landing URL', () => {
  const q = new URL('https://thridify.com/?utm_source=tiktok&ttclid=T1&li_fat_id=L1&x=1').searchParams;
  assert.deepEqual(pickClickIds(q), { li_fat_id: 'L1', ttclid: 'T1' });
  assert.equal(hasClickId(pickClickIds(q)), true);
  assert.equal(hasClickId(pickClickIds(new URLSearchParams('utm_source=x'))), false);
});

test('click ids from an untrusted object are clipped and type-checked', () => {
  const ids = pickClickIds({ fbclid: ` ${'a'.repeat(500)} `, gclid: 42, ttclid: '', li_fat_id: { a: 1 }, evil: 'x' });
  assert.deepEqual(Object.keys(ids), ['fbclid']);
  assert.equal(ids.fbclid.length, 200);
  assert.deepEqual(pickClickIds(null), {});
});

test('the browser side and the server side both use the one list', () => {
  for (const file of ['src/lib/attribution.ts', 'src/app/api/contact/route.ts']) {
    const src = read(file);
    assert.match(src, /pickClickIds\(/, `${file} must read click ids through pickClickIds`);
    assert.doesNotMatch(src, /o\.gclid|o\.fbclid/, `${file} must not keep its own list`);
  }
});

test('a sent enquiry is announced once, with a random id and nothing typed by the visitor', () => {
  const seen = [];
  const id = announceLead({ dispatchEvent: (e) => seen.push(e) });
  assert.equal(seen.length, 1);
  assert.equal(seen[0].type, 'tyashin:event');
  assert.equal(seen[0].detail.name, 'lead');
  assert.deepEqual(Object.keys(seen[0].detail.props).sort(), ['id', 'source']);
  assert.equal(seen[0].detail.props.id, id);
  assert.match(id, /^[A-Za-z0-9_-]{1,64}$/); // the shape the platform tags accept as an event id
  assert.equal(seen[0].detail.props.source, 'contact-form');
  assert.notEqual(announceLead({ dispatchEvent() {} }), id);
});

test('a failing listener never breaks the thank-you screen', () => {
  assert.doesNotThrow(() => announceLead({ dispatchEvent() { throw new Error('boom'); } }));
});

test('the contact form announces the lead only after the server confirmed it', () => {
  const src = read('src/components/ConciergeForm.tsx');
  const ok = src.indexOf("if (!res.ok || !data.ok) throw");
  const announce = src.indexOf('announceLead()');
  const fetchAt = src.indexOf("fetch('/api/contact'");
  assert.ok(fetchAt > 0 && ok > fetchAt && announce > ok, 'announceLead() must come after the success check');
  assert.equal(src.split('announceLead()').length - 1, 1, 'announced in exactly one place');
});

// tyashin-platform issue 258: the privacy pages state the vendors' own cookie
// names and times (business.safety.google/adscookies; TikTok "Using cookies
// with TikTok Pixel"), in English and Hindi.
test('privacy pages name the Google IDE and TikTok ttcsid / ttclid cookies', async () => {
  const { readFile } = await import('node:fs/promises');
  for (const file of ['src/app/privacy/page.tsx', 'src/app/privacy/hi/page.tsx']) {
    const cookies = (await readFile(new URL(`../${file}`, import.meta.url), 'utf8')).replace(/\s+/g, ' ');
    for (const name of ['<code>IDE</code>', '<code>doubleclick.net</code>', '<code>ttcsid_</code>', '<code>tiktok.com</code>']) {
      assert.ok(cookies.includes(name), `${file} names ${name}`);
    }
    assert.match(cookies, /13 (months|महीने)[^.।]*24 (months|महीने)/, `${file} gives both IDE times`);
    assert.match(cookies, /TikTok (ad|विज्ञापन)[^.।]*<code>ttclid<\/code>|<code>ttclid<\/code> when you arrive from a TikTok ad/, `${file} names ttclid as a cookie`);
  }
});
