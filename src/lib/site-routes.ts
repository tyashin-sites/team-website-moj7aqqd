import { INDUSTRY_SLUGS } from "@/lib/industries";
import { INTEGRATION_SLUGS } from "@/lib/integrations";
import { COMPETITOR_SLUGS } from "@/lib/comparisons";
import { GLOSSARY_SLUGS } from "@/lib/glossary";

/**
 * SINGLE SOURCE OF TRUTH for the site's indexable URL tree.
 *
 * Why this file exists: the Tyashin platform serves `/sitemap.xml` as a
 * sitemap-INDEX and had NO knowledge of this site's Next.js route tree, so it
 * only ever listed 4 URLs. This module enumerates EVERY indexable page the
 * site actually serves, derived from the SAME data modules each dynamic
 * route's `generateStaticParams` uses, so the sitemap and the prerendered
 * pages can never drift.
 *
 * BOTH consumers read from here:
 *  - `src/app/sitemap-pages.xml/route.ts` renders every route below as XML.
 *  - each `[slug]/page.tsx` `generateStaticParams` calls the `*StaticParams()`
 *    helpers below, which are DERIVED FROM the very list emitted to the
 *    sitemap — so a page that isn't in the sitemap literally cannot be
 *    prerendered, and vice versa.
 *
 * EXCLUDED on purpose (not indexable — do not add them here):
 *  - `/gallery` — component gallery, `robots: { index: false }` + robots.txt
 *    Disallow. It is not part of the public site.
 *  - `/black-friday` — temporary campaign page (16–25 Nov 2026), `noindex,
 *    nofollow`, reached only from campaign posts and emails. Never list it.
 *  - `/blog/[slug]` — blog POSTS are platform-owned data and belong in the
 *    platform's own content sitemap, NOT this page sitemap. `/blog` (the
 *    index) is platform-served too and the platform's content sitemap lists
 *    it, so it is left out here (WCR-023: it was the one URL in both).
 *  - route-group-only / utility routes (`/api/*`, `robots.txt`, `llms.txt`,
 *    this sitemap route itself).
 *
 * Do NOT create `app/sitemap.ts` (path `/sitemap.xml`) — the platform owns
 * that path and index-references this one.
 */

export type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface SiteRoute {
  /** Root-relative path, always starting with `/`, no trailing slash (except `/`). */
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
  /** Date (YYYY-MM-DD) of the page's last real content change, when known. */
  lastModified?: string;
}

/**
 * Pages with a known content-change date. Set a date here only when the
 * page's content really changed; a build date on every page would tell Google
 * that everything changed on every deploy.
 */
export const LAST_MODIFIED: Record<string, string> = {
  // aapastech/tyashin-platform#265 (lib/priority-terms.ts)
  "/glossary/3d-product-viewer": "2027-01-02",
  "/360-product-viewer": "2027-01-02",
  "/industries/furniture": "2027-01-02",
  "/integrations/shopify": "2027-01-02",
  // aapastech/tyashin-platform#266
  "/resources/roi-of-3d-and-ar-commerce": "2027-01-02",
  "/services/3d-modelling": "2027-01-02",
};

/**
 * Every STATIC indexable page in `src/app/**\/page.tsx`.
 * Keep in lockstep with the app tree: a `page.tsx` that renders an indexable
 * page and is missing here is the exact bug this file fixes.
 */
const STATIC_ROUTES: SiteRoute[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/platform", priority: 0.9, changeFrequency: "weekly" },
  // Solution pages — one page per head term, because `/platform` (five
  // pillars) and `/features` (everything) are about the company, not about
  // the query. Top-level slugs on purpose: exact match, no parent segment.
  { path: "/solutions", priority: 0.9, changeFrequency: "weekly" },
  { path: "/3d-product-configurator", priority: 0.95, changeFrequency: "weekly" },
  // Solution pages added with the Solutions menu (lib/solutions.ts,
  // lib/solution-pages.ts). tests/solutions.test.mjs fails if a menu entry
  // has no page or no line here.
  { path: "/photo-to-3d-model", priority: 0.9, changeFrequency: "weekly" },
  { path: "/text-to-3d-model", priority: 0.85, changeFrequency: "weekly" },
  { path: "/product-personalizer", priority: 0.9, changeFrequency: "weekly" },
  { path: "/price-configurator", priority: 0.9, changeFrequency: "weekly" },
  { path: "/material-library", priority: 0.85, changeFrequency: "weekly" },
  { path: "/3d-product-rendering", priority: 0.9, changeFrequency: "weekly" },
  { path: "/sandbox-environment", priority: 0.8, changeFrequency: "monthly" },
  { path: "/3d-product-visualization", priority: 0.9, changeFrequency: "weekly" },
  { path: "/360-product-viewer", priority: 0.9, changeFrequency: "weekly" },
  { path: "/ar-viewer", priority: 0.9, changeFrequency: "weekly" },
  { path: "/room-visualizer", priority: 0.95, changeFrequency: "weekly" },
  { path: "/shop-the-look", priority: 0.9, changeFrequency: "weekly" },
  { path: "/services/3d-modelling", priority: 0.9, changeFrequency: "monthly" },
  { path: "/features", priority: 0.85, changeFrequency: "monthly" },
  { path: "/what-is-thridify", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources/roi-of-3d-and-ar-commerce", priority: 0.8, changeFrequency: "monthly" },
  { path: "/resources/3d-configurator-cost", priority: 0.8, changeFrequency: "monthly" },
  { path: "/glossary", priority: 0.7, changeFrequency: "monthly" },
  { path: "/get-a-website", priority: 0.7, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/integrations", priority: 0.8, changeFrequency: "monthly" },
  { path: "/device-compatibility", priority: 0.6, changeFrequency: "monthly" },
  { path: "/3d-ar-platform-guide", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  { path: "/security", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy/hi", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms/hi", priority: 0.2, changeFrequency: "yearly" },
  { path: "/app-privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/shopify-dpa", priority: 0.2, changeFrequency: "yearly" },
  { path: "/legal/public-material-contribution-agreement", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/platform-terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/dpa", priority: 0.2, changeFrequency: "yearly" },
  { path: "/grievance", priority: 0.3, changeFrequency: "yearly" },
  { path: "/grievance/hi", priority: 0.2, changeFrequency: "yearly" },
];

const GLOSSARY_ROUTES: SiteRoute[] = GLOSSARY_SLUGS.map((slug) => ({
  path: `/glossary/${slug}`,
  priority: 0.6,
  changeFrequency: "monthly" as const,
}));

const INDUSTRY_ROUTES: SiteRoute[] = INDUSTRY_SLUGS.map((slug) => ({
  path: `/industries/${slug}`,
  priority: 0.8,
  changeFrequency: "monthly" as const,
}));

const INTEGRATION_ROUTES: SiteRoute[] = INTEGRATION_SLUGS.map((slug) => ({
  path: `/integrations/${slug}`,
  // Shopify and WooCommerce are the canonical pages for the live Shopify App
  // Store app and the WordPress.org plugin.
  priority: slug === "shopify" || slug === "woocommerce" ? 0.9 : 0.8,
  changeFrequency:
    slug === "shopify" || slug === "woocommerce" ? ("weekly" as const) : ("monthly" as const),
}));

const COMPARE_ROUTES: SiteRoute[] = COMPETITOR_SLUGS.map((slug) => ({
  path: `/compare/${slug}`,
  priority: 0.7,
  changeFrequency: "monthly" as const,
}));

/**
 * The complete, ordered list of indexable site paths. This is THE list the
 * page sitemap emits and from which the dynamic-route static params are
 * derived.
 */
export function getSiteRoutes(): SiteRoute[] {
  return [
    ...STATIC_ROUTES,
    ...INDUSTRY_ROUTES,
    ...GLOSSARY_ROUTES,
    ...INTEGRATION_ROUTES,
    ...COMPARE_ROUTES,
  ].map((route) =>
    LAST_MODIFIED[route.path] ? { ...route, lastModified: LAST_MODIFIED[route.path] } : route,
  );
}

/**
 * Derive `generateStaticParams()` output for a `[slug]` segment DIRECTLY from
 * the emitted site routes, so the prerendered param set and the sitemap can
 * never diverge. `prefix` is the parent path, e.g. `/industries`.
 */
function slugParamsForPrefix(prefix: string): Array<{ slug: string }> {
  const withSlash = `${prefix}/`;
  return getSiteRoutes()
    .filter((r) => r.path.startsWith(withSlash))
    .map((r) => ({ slug: r.path.slice(withSlash.length) }));
}

/** `/industries/[slug]` → the 6 canonical verticals, from the sitemap list. */
export const industryStaticParams = (): Array<{ slug: string }> =>
  slugParamsForPrefix("/industries");

/** `/integrations/[slug]` → the 12 integrations, from the sitemap list. */
export const integrationStaticParams = (): Array<{ slug: string }> =>
  slugParamsForPrefix("/integrations");

/** `/compare/[slug]` → the competitor comparisons, from the sitemap list. */
export const compareStaticParams = (): Array<{ slug: string }> =>
  slugParamsForPrefix("/compare");
