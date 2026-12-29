/**
 * The "an enquiry was sent" signal (tyashin-platform issue 253).
 *
 * Called once, after /api/contact has answered that the lead is stored. It
 * announces a `lead` event on the Tyashin platform's page event bus. The ad
 * tag plugins installed in the Tyashin admin (Meta Pixel, LinkedIn Insight
 * Tag, TikTok Pixel, Google Ads tag) listen for it and record their own
 * conversion, each only if the visitor accepted advertising cookies for it.
 * With no ad tag installed, or no consent, nothing leaves the browser.
 *
 * What it carries: a random id made here for this one submission (so a
 * network can drop a repeat) and the fixed word 'contact-form'. Never a
 * name, email, phone, company or message: this file is given none of them.
 *
 * No imports: the tests load this file directly.
 */

type Target = Pick<Window, 'dispatchEvent'>;

function randomId(): string {
  try {
    const bytes = new Uint8Array(12);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  }
}

/** Announce one sent enquiry. Returns the id used, or null outside a browser. */
export function announceLead(target: Target | undefined = typeof window === 'undefined' ? undefined : window): string | null {
  if (!target) return null;
  const id = randomId();
  try {
    target.dispatchEvent(
      new CustomEvent('tyashin:event', {
        detail: { name: 'lead', props: { id, source: 'contact-form' }, ts: Date.now() },
      }),
    );
  } catch {
    // Measurement must never break the thank-you screen.
  }
  return id;
}
