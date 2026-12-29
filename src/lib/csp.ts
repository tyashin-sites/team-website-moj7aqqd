/**
 * WCR-011: the site's Content-Security-Policy, in one place.
 *
 * History: Report-Only from 10 Nov 2026 (PR 30, VP decision 9 Nov: 7-day
 * soak, then enforce if the 3D viewer reports no violations). The soak did
 * NOT come back clean. Checked 25 Nov 2026 (tyashin-platform issue 107) in a
 * WebGL browser on /, /platform, /3d-product-configurator, /ar-viewer,
 * /room-visualizer plus `wrangler tail` of /api/csp-report, the first policy
 * would have broken, once enforced:
 *   - 3D textures: the KTX2 / Basis transcoder (viewer.thridify.com/basis/
 *     basis_transcoder.js, Emscripten embind) builds functions from strings
 *     → needs 'unsafe-eval'; three.js loaders fetch blob: URLs → connect-src
 *     blob:; mviewer.js imports the meshopt decoder from a data: URL →
 *     script-src data:.
 *   - Cloudflare Web Analytics (static.cloudflareinsights.com/beacon.min.js).
 * Those sources were added (PR 49, 25 Nov) and the policy soaked again in
 * Report-Only until 1 Dec 2026: no violations in the browser or in
 * `wrangler tail` of /api/csp-report, so it is now enforcing.
 *
 * If the 3D viewer, configurator, AR, chat or analytics breaks: set CSP_MODE
 * back to 'report-only' first, then find the missing source in the
 * `csp_violation` log lines.
 *
 * 29 Dec 2026 (tyashin-platform issue 252): the policy blocked the Meta Pixel
 * the day its plugin was installed, because connect.facebook.net was not
 * listed. A third-party tag added in the Tyashin admin (Plugins) needs its
 * script host added here too, or it fails silently for every visitor. The
 * platform's own list is `SCRIPT_HOSTS` in tyashin-platform
 * aapastech-backend/src/lib/site-csp.ts; keep the ad and analytics hosts in step.
 *
 * 29 Dec 2026 (tyashin-platform issue 256): the same thing happened to YOM
 * analytics the day it was switched on: yom.aapastech.com was not listed, so
 * the SDK never ran and no visit was recorded. Added, with a test.
 *
 * Not ours: a second `content-security-policy-report-only` header with
 * `connect-src 'none'` and a report-uri on csp-reporting.cloudflare.com is
 * Cloudflare's script monitor (zone setting). Ignore its console noise.
 *
 * Platform-served paths (/blog, /robots.txt, /sitemap.xml, checkout…) don't
 * pass through this middleware and carry no CSP from here.
 */

export type CspMode = 'report-only' | 'enforce';

/** Soak any new directive in 'report-only' before enforcing it. */
export const CSP_MODE: CspMode = 'enforce';

export const CSP_DIRECTIVES: Record<string, string[]> = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    // Basis/KTX2 + Draco transcoders (Emscripten embind) run in blob: workers
    // that inherit this policy and build functions from strings.
    "'unsafe-eval'",
    "'wasm-unsafe-eval'",
    'blob:',
    // mviewer.js imports its meshopt decoder from a data: URL.
    'data:',
    'https://thridify.com',
    'https://*.thridify.com',
    'https://website-api.tyashin.com',
    'https://www.googletagmanager.com',
    'https://www.gstatic.com',
    'https://ajax.googleapis.com',
    'https://static.cloudflareinsights.com',
    // YOM analytics (platform yom-analytics plugin, tyashin-platform issue
    // 256): the SDK is served from yom.aapastech.com. Its events go to
    // ingest.yourownmetrics.aapastech.com, which connect-src already covers.
    // Without this host the SDK is blocked and the site records no visits,
    // while the admin still says it is collecting.
    'https://yom.aapastech.com',
    'https://*.yourownmetrics.aapastech.com',
    // Meta Pixel (platform facebook-pixel plugin): fbevents.js and its
    // signals/config script. The plugin only adds the tag after the visitor
    // accepts advertising cookies, so this host is never requested before that.
    // Its beacons (www.facebook.com/tr) are covered by img-src / connect-src.
    'https://connect.facebook.net',
    // LinkedIn Insight Tag, TikTok Pixel and Google Ads conversion scripts
    // (platform plugins linkedin-insight, tiktok-pixel, google-tag with an AW-
    // ID; issue 253). Same rule: each loads only after the visitor accepts
    // advertising cookies for it, so none of these hosts is requested before.
    'https://snap.licdn.com',
    'https://analytics.tiktok.com',
    'https://www.googleadservices.com',
    'https://googleads.g.doubleclick.net',
  ],
  'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
  'font-src': ["'self'", 'data:', 'https://fonts.gstatic.com'],
  'img-src': ["'self'", 'data:', 'blob:', 'https:'],
  'media-src': ["'self'", 'blob:', 'https:'],
  // three.js loaders fetch blob:/data: URLs for embedded GLB textures.
  'connect-src': ["'self'", 'https:', 'wss:', 'blob:', 'data:'],
  'worker-src': ["'self'", 'blob:'],
  'frame-src': ["'self'", 'https:'],
  'frame-ancestors': ["'self'"],
  'form-action': ["'self'", 'https://website-api.tyashin.com'],
  'base-uri': ["'self'"],
  'object-src': ["'none'"],
  'report-uri': ['/api/csp-report'],
};

export const CSP_POLICY = Object.entries(CSP_DIRECTIVES)
  .map(([name, sources]) => `${name} ${sources.join(' ')}`)
  .join('; ');

export function cspHeaderName(mode: CspMode = CSP_MODE): string {
  return mode === 'enforce' ? 'Content-Security-Policy' : 'Content-Security-Policy-Report-Only';
}
