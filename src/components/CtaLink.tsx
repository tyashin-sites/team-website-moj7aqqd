import Link from 'next/link';
import type { ReactNode } from 'react';
import { isCalendlyHref } from '@/lib/calendly';

/**
 * CtaLink — one anchor for every CTA destination, so content-driven CTAs
 * (content/site.json) can point anywhere without the page caring:
 *   - internal paths and #anchors → next/link
 *   - Calendly → new tab (the visitor keeps the page behind the booking)
 *   - anything else (the admin sign-up) → same tab
 */
export function CtaLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  if (isCalendlyHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
