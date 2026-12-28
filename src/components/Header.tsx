import Link from 'next/link';
import Image from 'next/image';
import { getBrandKit } from '@/lib/brand-kit';
import { headerContent } from '@/lib/content';
import { MobileNav } from './MobileNav';
import { HeaderCta } from './HeaderCta';
import { SolutionsMenu } from './SolutionsMenu';
import { SOLUTIONS_PATH } from '@/lib/solutions';
import { HeaderFX } from './motion/HeaderFX';

export async function Header() {
  const brandKit = await getBrandKit();
  // Brand kit first: the route answers with the kit's logo when it changes, and
  // with the small local WebP while it is the artwork that file was made from
  // (the kit's own PNG is 4000px, 231KB). Never point next/image's optimizer at
  // the remote PNG: it returns 400 on OpenNext/Cloudflare.
  const logoUrl = '/brand-logo/light';
  const siteName = brandKit.siteName || headerContent.siteName;
  const { nav, cta, demoCta } = headerContent;

  return (
    // 72px bar + blur per DESIGN-SPEC §7; logo 40px tall
    <header className="site-header sticky top-0 z-50 bg-background/85 backdrop-blur-xl border-b border-foreground/8">
      <HeaderFX />
      <div className="header-bar container-x flex items-center justify-between">
        <Link href="/" className="header-logo flex items-center gap-2.5 shrink-0" aria-label={siteName}>
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName}
              width={220}
              height={220}
              loading="eager"
              unoptimized
              className="h-10 w-auto object-contain"
            />
          ) : (
            <span className="text-2xl font-heading font-bold tracking-tight">{siteName}</span>
          )}
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-10 mx-auto">
          {nav.map((item) =>
            // The Solutions item opens the menu of every solution page.
            item.href === SOLUTIONS_PATH ? (
              <SolutionsMenu key={item.href} label={item.label} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link text-[15px] font-medium text-foreground/75 hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {demoCta && (
            <a
              href={demoCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex nav-link text-[15px] font-medium text-foreground/75 hover:text-foreground transition-colors"
            >
              {demoCta.label}
            </a>
          )}
          <HeaderCta href={cta.href} label={cta.label} />
          <MobileNav nav={nav} ctaText={cta.label} ctaHref={cta.href} demoCta={demoCta} />
        </div>
      </div>
    </header>
  );
}
