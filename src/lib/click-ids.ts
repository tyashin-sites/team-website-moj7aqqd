/**
 * Ad click ids — the parameter an ad network adds to the landing URL when a
 * visitor arrives from one of its ads (tyashin-platform issue 253):
 *
 *   fbclid     Facebook / Instagram (Meta)
 *   gclid      Google Ads (Search, YouTube, Display)
 *   li_fat_id  LinkedIn
 *   ttclid     TikTok
 *
 * One list, read by the browser side (src/lib/attribution.ts) and re-checked
 * by the server side (src/app/api/contact/route.ts), so the two can never
 * disagree about which ids an enquiry keeps. No imports: the tests load this
 * file directly.
 */

export const CLICK_ID_KEYS = ['gclid', 'fbclid', 'li_fat_id', 'ttclid'] as const;

export type ClickIdKey = (typeof CLICK_ID_KEYS)[number];
export type ClickIds = Partial<Record<ClickIdKey, string>>;

const MAX = 200;

/**
 * The click ids present in `from` (a URL's query, or an untrusted object),
 * each trimmed and clipped. Anything that is not a non-empty string is left out.
 */
export function pickClickIds(from: URLSearchParams | Record<string, unknown> | null | undefined): ClickIds {
  const out: ClickIds = {};
  if (!from) return out;
  for (const k of CLICK_ID_KEYS) {
    const raw = from instanceof URLSearchParams ? from.get(k) : (from as Record<string, unknown>)[k];
    if (typeof raw !== 'string') continue;
    const v = raw.trim().slice(0, MAX);
    if (v) out[k] = v;
  }
  return out;
}

export function hasClickId(ids: ClickIds): boolean {
  return CLICK_ID_KEYS.some((k) => !!ids[k]);
}
