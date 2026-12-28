'use client';

/**
 * SolutionsMenu — the desktop "Solutions" item in the header and its panel.
 *
 * The panel lists every solution page by the job it does (lib/solutions.ts),
 * so a first-time visitor can see the whole product from one place.
 *
 * Behaviour: opens on hover (with a short close delay so the pointer can
 * cross the gap), on click and on Enter/Space/ArrowDown; Escape closes and
 * returns focus to the button; a click outside or a route change closes it.
 * The links are in the HTML from the server render (the panel is only hidden
 * with `visibility`), so crawlers and screen readers get every link.
 *
 * The panel is position:absolute inside the header. Absolute is safe there;
 * position:fixed is not (the header's backdrop-filter would become its
 * containing block, see MobileNav).
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { SOLUTION_GROUPS, SOLUTIONS_MENU_FOOTER, SOLUTIONS_PATH } from '@/lib/solutions';

const CLOSE_DELAY_MS = 140;

export function SolutionsMenu({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // True while the menu is open only because the pointer is over it: the
  // first click then keeps it open instead of toggling it shut.
  const openedByHover = useRef(false);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);
  const closeSoon = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  }, [cancelClose]);

  // A new page closes the menu.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const isCurrent =
    pathname === SOLUTIONS_PATH ||
    SOLUTION_GROUPS.some((g) => g.items.some((i) => i.href === pathname));

  return (
    <div
      ref={rootRef}
      className="static"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        cancelClose();
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') closeSoon();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="solutions-menu"
        aria-current={isCurrent ? 'page' : undefined}
        onClick={() => {
          const keepOpen = openedByHover.current;
          openedByHover.current = false;
          setOpen((v) => (keepOpen ? true : !v));
        }}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown') return;
          e.preventDefault();
          setOpen(true);
          requestAnimationFrame(() =>
            rootRef.current?.querySelector<HTMLAnchorElement>('#solutions-menu a')?.focus(),
          );
        }}
        className="nav-link inline-flex items-center gap-1 text-[15px] font-medium text-foreground/75 hover:text-foreground transition-colors"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.75}
          aria-hidden
        />
      </button>

      <div
        id="solutions-menu"
        className={`solutions-menu absolute left-0 right-0 top-full ${open ? 'is-open' : ''}`}
      >
        <div className="container-x">
          <div className="rounded-b-2xl border border-t-0 border-foreground/10 bg-background shadow-[0_24px_60px_rgba(2,31,23,0.14)] overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 p-7 lg:p-8 max-h-[calc(100vh-160px)] overflow-y-auto">
              {SOLUTION_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/55 mb-3">
                    {group.title}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={pathname === item.href ? 'page' : undefined}
                          className="group block rounded-lg -mx-2 px-2 py-2 hover:bg-foreground/[0.045] focus-visible:bg-foreground/[0.045] transition-colors"
                        >
                          <span className="flex items-center gap-2 text-[15px] font-semibold text-foreground group-hover:text-primary">
                            {item.label}
                            {item.tag && (
                              <span className="rounded-full border border-primary/30 px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-primary">
                                {item.tag}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-foreground/65">
                            {item.blurb}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-foreground/10 bg-surface px-7 lg:px-8 py-4">
              {SOLUTIONS_MENU_FOOTER.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`inline-flex items-center gap-1.5 text-sm ${
                    i === 0 ? 'font-semibold text-primary' : 'font-medium text-foreground/75 hover:text-foreground'
                  }`}
                >
                  {l.label}
                  {i === 0 && <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden />}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
