import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Facebook, Instagram, Youtube, MessageCircle, Globe } from 'lucide-react';
import { getBrandKit } from '@/lib/brand-kit';
import { footerContent, headerContent } from '@/lib/content';

// Map a social label to its official lucide icon. Returns a `Globe` for
// anything we don't recognise so the icon row never has an empty slot.
function socialIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes('linkedin')) return Linkedin;
  if (l.includes('facebook')) return Facebook;
  if (l.includes('instagram')) return Instagram;
  if (l.includes('youtube')) return Youtube;
  if (l.includes('whatsapp')) return MessageCircle;
  return Globe;
}

export async function Footer() {
  const brandKit = await getBrandKit();
  // Brand kit first, local file while unchanged; see app/brand-logo/[slot].
  const logoUrl = '/brand-logo/dark';
  const siteName = brandKit.siteName || headerContent.siteName;
  const f = footerContent;

  return (
    // Dark ink footer — canonical #021F17 with muted #A3BFB5 text (DESIGN-SPEC §1)
    <footer className="relative bg-ink text-paper overflow-hidden grain">
      {/* Gradient hairline where the footer meets the page — a lit seam. */}
      <div className="hairline absolute top-0 inset-x-0" aria-hidden />
      <div data-parallax="0.07" className="absolute inset-0 opacity-30 aurora pointer-events-none" aria-hidden />
      <div className="container-x relative py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Brand + tagline + socials */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2 mb-7" aria-label={siteName}>
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt={siteName}
                  width={220}
                  height={220}
                  unoptimized
                  className="h-20 md:h-24 w-auto object-contain"
                />
              ) : (
                <span className="text-4xl font-heading font-bold tracking-tight">{siteName}</span>
              )}
            </Link>
            <p className="text-base md:text-lg max-w-md text-muted-dark leading-relaxed">
              {f.tagline}
            </p>
            <div className="mt-8 flex gap-3">
              {f.socials.map((s) => {
                const Icon = socialIcon(s.label);
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-full border border-paper/20 flex items-center justify-center hover:bg-paper hover:text-ink transition-colors"
                  >
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns — explicit grid widths so the Connect column has
              breathing room for "+91-966-774-7082" without wrapping. With
              Solutions, Platform and Company filling the three columns, Connect
              sits in a row of its own beneath them. */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {f.columns.map((col) => {
              const isConnect = col.title.toLowerCase() === 'connect';
              return (
                <div key={col.title} className={isConnect ? 'sm:col-span-2 md:col-span-3' : ''}>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-dark/80 mb-5">
                    {col.title}
                  </h4>
                  <ul className={isConnect ? 'flex flex-wrap gap-x-10 gap-y-3' : 'space-y-3'}>
                    {col.links.map((link) => {
                      const isPhone = link.href.startsWith('tel:');
                      const isMail = link.href.startsWith('mailto:');
                      return (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className={
                              'text-muted-dark hover:text-paper transition-colors ' +
                              // Numbers (and the email) must never wrap mid-token.
                              (isPhone || isMail ? 'whitespace-nowrap inline-block' : '')
                            }
                          >
                            {link.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-paper/15 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-sm text-muted-dark">
          <p>{f.copyright}</p>
          {/* Legal links wrap on narrow screens (five links incl. Grievance Officer). */}
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {f.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-paper transition-colors">
                {l.label}
              </Link>
            ))}
            {/* Reopens the platform Consent Manager banner (consent.js listens for
                clicks on data-tyashin-consent-open) so a visitor can change or
                withdraw their cookie choice as easily as they gave it. */}
            <button
              type="button"
              data-tyashin-consent-open=""
              className="hover:text-paper transition-colors"
            >
              Cookie settings
            </button>
          </nav>
        </div>

        {/* Tyashin attribution — addendum §3f: the footer's last row, centred,
            in the footer's own muted tokens (never Tyashin brand colours); a
            plain follow link to tyashin.com, opened safely. */}
        <div className="mt-8 pt-6 border-t border-paper/10 text-center">
          <p className="text-xs text-muted-dark/80">
            Made with <span aria-label="love">♥</span> by{' '}
            <a
              href="https://tyashin.com"
              target="_blank"
              rel="noopener"
              className="hover:text-paper hover:underline transition-colors"
            >
              Tyashin
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
