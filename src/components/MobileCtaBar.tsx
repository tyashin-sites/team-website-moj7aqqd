'use client';

/**
 * MobileCtaBar — DESIGN-SPEC §9: sticky bottom "Start free" bar on mobile,
 * appearing once the visitor has scrolled 50% of the page. Mobile-only
 * (hidden md+), single CTA: the admin sign-up (the one primary CTA sitewide).
 * Slide-up is a CSS transition — killed by the reduced-motion block.
 */

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { START_FREE_LABEL, signupHref } from '@/lib/signup';
import { blackFridayCta } from '@/lib/black-friday';

const SIGNUP_URL = signupHref('mobile-cta-bar');

export function MobileCtaBar() {
  const [show, setShow] = useState(false);
  // Campaign page: same bar, campaign link and label.
  const campaign = blackFridayCta(usePathname());

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setShow(scrollable > 0 && window.scrollY / scrollable >= 0.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Let the scroll-to-top ring clear the bar once it is in (globals.css
  // `body.has-cta-bar .scroll-top`).
  useEffect(() => {
    document.body.classList.toggle('has-cta-bar', show);
    return () => document.body.classList.remove('has-cta-bar');
  }, [show]);

  return (
    <div
      className={`mobile-cta-bar md:hidden fixed bottom-0 inset-x-0 z-40 transition-transform duration-300 ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!show}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="bg-ink/95 backdrop-blur border-t border-paper/15 px-4 py-3">
        <a
          href={campaign?.href ?? SIGNUP_URL}
          {...(campaign ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          tabIndex={show ? 0 : -1}
          className="btn btn-primary w-full justify-center py-3.5 text-base"
        >
          {campaign?.label ?? START_FREE_LABEL}
        </a>
      </div>
    </div>
  );
}
