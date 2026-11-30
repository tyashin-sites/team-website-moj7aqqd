
import { calendlyHref } from '@/lib/calendly';
import { BOOK_DEMO_LABEL, START_FREE_LABEL, signupHref } from '@/lib/signup';
/**
 * CTABand — DESIGN-SPEC §7.7. Dark ink section, subtle teal→pink aurora
 * at ~20% opacity, headline ≤10 words. Primary "Start free" (admin
 * sign-up) with "Book a demo" (Calendly) beside it.
 */


export function CTABand({
  headline = 'See your own product in 3D — live.',
  ctaLabel = START_FREE_LABEL,
  campaign = 'cta-band',
  demoOnly = false,
}: {
  headline?: string;
  ctaLabel?: string;
  /** utm_campaign for both links, e.g. "home-cta-band". */
  campaign?: string;
  /** Demo-themed bands (headline is about the call): one Book a demo button. */
  demoOnly?: boolean;
}) {
  const SIGNUP_URL = signupHref(campaign);
  const CALENDLY_URL = calendlyHref(campaign);
  return (
    <section className="on-dark relative bg-ink text-paper overflow-hidden grain">
      <div data-parallax="0.08" className="absolute inset-0 opacity-20 aurora pointer-events-none" aria-hidden />
      <div className="container-x section relative text-center">
        {/* Ornamental gradient hairline above the closing headline — draws
            itself outward as it enters the viewport (ScrollFX). */}
        <div data-fx="draw" className="hairline w-40 mx-auto mb-12 origin-center" aria-hidden />
        <h2 data-fx="words" className="tt-1 text-paper max-w-3xl mx-auto">{headline}</h2>
        {demoOnly ? (
          <div data-fx="rise" className="mt-4 flex justify-center">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-8 py-4 text-base"
            >
              {BOOK_DEMO_LABEL}
            </a>
          </div>
        ) : (
          <>
            <div data-fx="rise" className="mt-4 flex flex-wrap justify-center gap-4">
              <a href={SIGNUP_URL} className="btn btn-primary px-8 py-4 text-base">
                {ctaLabel}
              </a>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost px-8 py-4 text-base"
              >
                {BOOK_DEMO_LABEL}
              </a>
            </div>
            <p data-fx="rise" className="mt-5 text-sm text-paper/70">
              Free plan, no card needed. Start from a ready-made 3D experience.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
