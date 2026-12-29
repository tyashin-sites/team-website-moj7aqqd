// Run: npm test   (node --test; Node 22.18+ strips the TypeScript types)
import test from 'node:test';
import assert from 'node:assert/strict';
import { CSP_DIRECTIVES, CSP_MODE, CSP_POLICY, cspHeaderName } from '../src/lib/csp.ts';

const has = (directive, source) => assert.ok(
  CSP_DIRECTIVES[directive]?.includes(source),
  `${directive} must allow ${source}`,
);

test('3D viewer sources found in the 25 Nov soak stay allowed', () => {
  has('script-src', "'unsafe-eval'"); // KTX2/Basis + Draco embind in workers
  has('script-src', "'wasm-unsafe-eval'");
  has('script-src', 'data:'); // meshopt decoder
  has('script-src', 'blob:');
  has('script-src', 'https://*.thridify.com');
  has('connect-src', 'blob:'); // three.js loaders fetching blob: textures
  has('connect-src', 'https:');
  has('worker-src', 'blob:');
});

test('analytics tags stay allowed', () => {
  has('script-src', 'https://static.cloudflareinsights.com');
  has('script-src', 'https://www.googletagmanager.com');
});

test('YOM analytics can load and send (tyashin-platform issue 256)', () => {
  // Without this host yom.min.js is blocked and no visit is recorded.
  has('script-src', 'https://yom.aapastech.com');
  has('script-src', 'https://*.yourownmetrics.aapastech.com');
  // Events go to ingest.yourownmetrics.aapastech.com by fetch / sendBeacon.
  has('connect-src', 'https:');
});

test('ad tags installed as platform plugins stay allowed (issue 252)', () => {
  // Meta Pixel: without this host fbevents.js is blocked and no visit is recorded.
  has('script-src', 'https://connect.facebook.net');
  // Its beacons go out as images and fetches.
  has('img-src', 'https:');
  has('connect-src', 'https:');
});

test('LinkedIn, TikTok and Google Ads tags can load once switched on (issue 253)', () => {
  has('script-src', 'https://snap.licdn.com');
  has('script-src', 'https://analytics.tiktok.com');
  has('script-src', 'https://www.googletagmanager.com');
  has('script-src', 'https://www.googleadservices.com');
  has('script-src', 'https://googleads.g.doubleclick.net');
});

test('protective directives are kept', () => {
  has('object-src', "'none'");
  has('base-uri', "'self'");
  has('frame-ancestors', "'self'");
  has('report-uri', '/api/csp-report');
});

test('policy string is well formed', () => {
  assert.doesNotMatch(CSP_POLICY, /;;|\s;/);
  assert.match(CSP_POLICY, /^default-src 'self'; script-src /);
});

test('header name follows the mode', () => {
  assert.equal(cspHeaderName('enforce'), 'Content-Security-Policy');
  assert.equal(cspHeaderName('report-only'), 'Content-Security-Policy-Report-Only');
  assert.equal(cspHeaderName(), CSP_MODE === 'enforce'
    ? 'Content-Security-Policy' : 'Content-Security-Policy-Report-Only');
});

test('the site policy is enforcing (WCR-011, since 1 Dec 2026)', () => {
  assert.equal(CSP_MODE, 'enforce');
  assert.equal(cspHeaderName(), 'Content-Security-Policy');
});
