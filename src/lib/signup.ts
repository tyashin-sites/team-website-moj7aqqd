/**
 * Sign-up links — where code builds the self-serve URL and its tags.
 * content/site.json carries the same tagged URLs as literals for the
 * content-driven CTAs; keep the two in step.
 *
 * "Start free" is the site's primary CTA: it opens the Thridify admin sign-up.
 * After onboarding the new account lands in the experience library and picks
 * ready-made experiences to start from. "Book a demo" (src/lib/calendly.ts)
 * is the secondary CTA.
 */

export const SIGNUP_BASE = 'https://admin.thridify.com/signup';
export const START_FREE_LABEL = 'Start free';
export const BOOK_DEMO_LABEL = 'Book a demo';

export function isSignupHref(href: string): boolean {
  return href.startsWith(SIGNUP_BASE);
}

/** Sign-up href tagged with the site defaults for `campaign` (a page slug). */
export function signupHref(campaign: string): string {
  const u = new URL(SIGNUP_BASE);
  u.searchParams.set('utm_source', 'website');
  u.searchParams.set('utm_medium', 'cta');
  u.searchParams.set('utm_campaign', campaign);
  return u.toString();
}
