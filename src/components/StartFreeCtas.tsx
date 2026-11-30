import { calendlyHref } from '@/lib/calendly';
import { BOOK_DEMO_LABEL, START_FREE_LABEL, signupHref } from '@/lib/signup';

/**
 * StartFreeCtas — the site-wide CTA pair: "Start free" (primary, admin
 * sign-up) and "Book a demo" (secondary, Calendly). Renders two siblings and
 * no wrapper, so it drops into whatever flex row the page already has.
 */
export function StartFreeCtas({
  campaign,
  primaryClassName = 'btn btn-primary',
  secondaryClassName = 'btn btn-ghost',
}: {
  /** Page slug for utm_campaign on both links. */
  campaign: string;
  primaryClassName?: string;
  secondaryClassName?: string;
}) {
  return (
    <>
      <a href={signupHref(campaign)} className={primaryClassName}>
        {START_FREE_LABEL}
      </a>
      <a
        href={calendlyHref(campaign)}
        target="_blank"
        rel="noopener noreferrer"
        className={secondaryClassName}
      >
        {BOOK_DEMO_LABEL}
      </a>
    </>
  );
}
