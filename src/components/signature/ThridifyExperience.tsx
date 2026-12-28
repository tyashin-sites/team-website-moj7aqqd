'use client';

/**
 * ThridifyExperience — embeds a FULL live Thridify experience via the real
 * `<thridify-view>` web component (variants, hotspots, AR — the actual Thridify
 * viewer). This is how the site dogfoods its own product: every "live demo"
 * slot renders a real experience from the connected hello@thridify.com account.
 *
 * The viewer runtime (mviewer.js, prod host) registers the custom element and
 * is loaded once, client-side, on first mount. No API key is required — preview
 * IDs are public and CDN data is public (origins policy is `warn`).
 *
 * On phones and tablets only ONE experience is live at a time: the first one
 * the visitor reaches starts by itself, the others show their picture with a
 * "View in 3D" button (see lib/experience-budget.ts for why).
 */

import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import { Rotate3d } from 'lucide-react';
import { experienceBudget, LIMITED_DEVICE_QUERY } from '@/lib/experience-budget';
import { restoreAuthoredFieldOfView } from '@/lib/thridify-fit';
import {
  POSTER_BY_PREVIEW,
  THRIDIFY_VIEWER_URL,
  PID_BY_PREVIEW,
  DEFAULT_VARIANT_BY_PREVIEW,
  accountFor,
  posterFor,
  type ThridifyMode,
} from '@/lib/thridify';

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'thridify-view': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & Record<string, unknown>,
        HTMLElement
      >;
    }
  }
}

let viewerRequested = false;
function ensureViewerScript() {
  if (typeof document === 'undefined') return;
  if (viewerRequested || document.querySelector('script[data-thridify-mviewer]')) {
    viewerRequested = true;
    return;
  }
  viewerRequested = true;
  const s = document.createElement('script');
  s.src = `${THRIDIFY_VIEWER_URL}/mviewer.js`;
  s.async = true;
  s.setAttribute('data-thridify-mviewer', '');
  document.head.appendChild(s);
}

export function ThridifyExperience({
  previewId,
  accountId,
  variantId,
  label = 'product',
  className = '',
  style,
  mode = 'ready',
  poster,
  fitAuthoredView = false,
}: {
  previewId: string;
  accountId?: string;
  /** Explicit variant to open on; falls back to the experience's default. */
  variantId?: string;
  /** Short noun for the accessible label, e.g. the industry name. */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Experience Modes seam contract (§5): how eager/live this placement is.
   *  Emitted as `data-thridify-mode`; the SDK reads it and runs the governor.
   *  Defaults to `ready` (poster now, pre-warmed, instant on scroll/tap).
   *  Inert until the new SDK engine ships. */
  mode?: ThridifyMode;
  /** Poster source for the SDK's poster↔3D handoff (§2/§5). Defaults to the
   *  experience's mapped poster / placeholder. Emitted as `data-thridify-poster`
   *  (a URL, not a rendered <img>) so the SDK owns exclusive-visibility handoff
   *  and no poster bleeds under the live transparent canvas today. */
  poster?: string;
  /** Let the experience's authored field of view apply (src/lib/thridify-fit.ts). */
  fitAuthoredView?: boolean;
}) {
  // 'waiting' is the server's markup: which device this is, is not known yet.
  const [state, setState] = useState<'waiting' | 'picture' | 'live'>('waiting');
  const boxRef = useRef<HTMLDivElement>(null);
  const releaseRef = useRef<(() => void) | null>(null);

  function startLimited() {
    releaseRef.current = experienceBudget().start(() => setState('picture'));
    setState('live');
  }

  useEffect(() => {
    if (!window.matchMedia(LIMITED_DEVICE_QUERY).matches) {
      setState('live');
      return;
    }
    setState('picture');
    const box = boxRef.current;
    if (!box || mode === 'on-demand' || !experienceBudget().mayAutoStart()) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (experienceBudget().mayAutoStart()) startLimited();
      },
      { threshold: 0.25 },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [mode]);

  useEffect(() => () => releaseRef.current?.(), []);

  useEffect(() => {
    if (state !== 'live') return;
    ensureViewerScript();
    if (fitAuthoredView && boxRef.current) return restoreAuthoredFieldOfView(boxRef.current);
  }, [state, fitAuthoredView]);

  // The viewer requires the product id (pid); preview-id alone throws
  // "Product ID is required". Pass both (pid resolves the experience).
  const productId = PID_BY_PREVIEW[previewId];
  // Showcase experiences live in their own accounts (lib/thridify.ts).
  const account = accountId ?? accountFor(previewId);
  // Open on the default variant when none is specified (e.g. Store Modern Sofa
  // → Single Seater Chair instead of the full multi-seat model).
  const variant = variantId ?? DEFAULT_VARIANT_BY_PREVIEW[previewId];
  // Poster source for the SDK handoff (§5). The container comes from the caller
  // (relative + sized), so all this placement declares is mode + poster URL.
  const posterSrc = poster ?? posterFor(previewId);

  // Only a real picture of this product: the shared placeholder is a chair.
  const picture = poster ?? POSTER_BY_PREVIEW[previewId];

  return (
    <div ref={boxRef} className={className} style={{ width: '100%', height: '100%', ...style }}>
      {state === 'live' && (
        <thridify-view
          account-id={account}
          {...(productId ? { 'product-id': productId } : {})}
          preview-id={previewId}
          {...(variant ? { 'variant-id': variant } : {})}
          data-thridify-mode={mode}
          {...(posterSrc ? { 'data-thridify-poster': posterSrc } : {})}
          aria-label={`Interactive 3D ${label} — powered by Thridify`}
          style={{ display: 'block', width: '100%', height: '100%' }}
        />
      )}
      {state === 'picture' && (
        <button
          type="button"
          onClick={startLimited}
          className="group relative block w-full h-full focus-visible:outline-none"
          aria-label={`View the ${label} in 3D`}
        >
          {picture && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={picture}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <span className="absolute inset-x-0 bottom-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-contrast text-sm font-semibold px-4 py-2.5 shadow-lg transition-micro group-hover:bg-primary-deep group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2">
              <Rotate3d className="w-4 h-4" strokeWidth={1.75} aria-hidden />
              View in 3D
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
