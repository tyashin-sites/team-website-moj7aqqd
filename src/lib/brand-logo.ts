/**
 * Which file answers `/brand-logo/light` and `/brand-logo/dark` (pure, no imports).
 *
 * Brand kit first (tyashin-platform CLAUDE.md §15h): a logo changed in the
 * Tyashin admin replaces the mark here without a rebuild. While the kit still
 * holds the artwork this repo was optimised from, the small local WebP is served
 * instead of the 4000px original.
 */
export type LogoSlot = 'light' | 'dark';

const MEDIA =
  'https://website-api.tyashin.com/api/v1/public/media/projects/tyashin-team-s-team-3XJFXS-team-website-moj7aqqd/brand';

/** Kit URLs whose artwork `LOCAL_LOGO` was made from. Update both together. */
const OPTIMISED_FROM: Record<LogoSlot, string> = {
  light: `${MEDIA}/logo-light.png?v=1777460695805`,
  dark: `${MEDIA}/logo-dark.png?v=1777460746851`,
};

export const LOCAL_LOGO: Record<LogoSlot, string> = {
  light: '/brand/logo-light.webp',
  // White version: the kit's green wordmark is hard to read on the ink footer.
  dark: '/brand/logo-dark-white.webp',
};

export const isLogoSlot = (v: string): v is LogoSlot => v === 'light' || v === 'dark';

/** The kit's logo for this slot when it is a NEW one, else undefined (serve the local file). */
export function newKitLogo(kit: unknown, slot: LogoSlot): string | undefined {
  const logo = (kit as { logo?: Record<string, unknown> | null } | null)?.logo;
  // Dark slot: only an explicit dark logo. A light-background logo would vanish.
  const url = logo?.[slot];
  if (typeof url !== 'string' || !/^https:\/\/[^\s"'<>]+$/i.test(url)) return undefined;
  return url === OPTIMISED_FROM[slot] ? undefined : url;
}
