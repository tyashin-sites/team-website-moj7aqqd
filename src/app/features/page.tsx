import Link from "next/link";
import {
  LayoutPanelTop,
  Rotate3d,
  Plug,
  BarChart3,
  ShieldCheck,
  Check,
  ArrowRight,
  FlaskConical,
  KeyRound,
  MousePointerClick,
  History,
  type LucideIcon,
} from "lucide-react";
import { PILLARS, type Pillar } from "@/lib/features";
import { ALL_FAQS } from "@/lib/faq";
import {
  getPageVideo,
  videoCaptions,
  videoObjectLd,
  videoPoster,
  videoSrc,
} from "@/lib/page-videos";
import { SectionIndex } from "@/components/SectionIndex";
import { SITE_URL, ORG_ID } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { calendlyHref } from '@/lib/calendly';
import { StartFreeCtas } from '@/components/StartFreeCtas';

const CALENDLY = calendlyHref('features');

// Sandbox & live (Enterprise, live since 15 Dec 2026). The film, its sitemap
// entry and its VideoObject all come from lib/page-videos.ts.
const SANDBOX_VIDEO = getPageVideo("/features");
const SANDBOX_DEMO = calendlyHref("features-sandbox-and-live");
const SANDBOX_STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: FlaskConical,
    title: "Build and test in a sandbox",
    body: "Change finishes, variants and hotspots in your sandbox account and test every one. Nothing you do there reaches your shoppers.",
  },
  {
    icon: KeyRound,
    title: "Connect your live account once",
    body: "Your live account's owner approves the connection with a one-time pairing code. Either side can disconnect at any time.",
  },
  {
    icon: MousePointerClick,
    title: "Promote in one click",
    body: "The experience lands in your live account exactly as you built it. Your live account's publishing rule decides whether it arrives as a draft or goes live.",
  },
  {
    icon: History,
    title: "Update it, or roll it back",
    body: "Promote again to update the same live experience. Its link, embed and store connection keep working. Each update is backed up, and the latest can be rolled back.",
  },
];

// lucide export-name → component (features.ts stays server-safe).
const PILLAR_ICON: Record<Pillar["icon"], LucideIcon> = {
  LayoutPanelTop,
  Rotate3d,
  Plug,
  BarChart3,
  ShieldCheck,
};

// Per-pillar keyword lead (long-tail SEO) + related internal links. Kept in
// the page (not features.ts) so the catalog stays copy-lean; the keyword
// phrases target the queries merchants actually Google.
const PILLAR_SEO: Record<
  Pillar["id"],
  { keyword: string; lead: string; links: { label: string; href: string }[] }
> = {
  studio: {
    keyword: "3D configurator material library",
    lead: "Build a 3D configurator with a full material library — wood, leather, metal, marble — and publish it yourself, no 3D team or code required.",
    links: [
      { label: "Photo to 3D model", href: "/photo-to-3d-model" },
      { label: "Central Material Library", href: "/material-library" },
      { label: "Image & video renders", href: "/3d-product-rendering" },
      { label: "3D Modelling Service", href: "/services/3d-modelling" },
    ],
  },
  experience: {
    keyword: "AR furniture viewer & 3D product viewer",
    lead: "An AR furniture viewer and interactive 3D product viewer on every PDP — sofas, tables, chairs and beds shoppers can spin, configure and place in their own room.",
    links: [
      { label: "Product Configurator", href: "/3d-product-configurator" },
      { label: "Product Personalizer", href: "/product-personalizer" },
      { label: "Price Configurator", href: "/price-configurator" },
      { label: "Room Planner", href: "/room-visualizer" },
      { label: "Shop the Look", href: "/shop-the-look" },
      { label: "Modular kitchens", href: "/industries/modular-kitchens" },
    ],
  },
  distribute: {
    keyword: "embeddable 3D product viewer & one-click plugins",
    lead: "One-click plugins for major commerce platforms, a lightweight embeddable 3D viewer and AR for any storefront, plus API and MCP tooling for custom and enterprise stacks.",
    links: [
      { label: "See all integrations", href: "/integrations" },
      { label: "Custom integration", href: "/integrations/custom-integration" },
    ],
  },
  measure: {
    keyword: "3D commerce analytics",
    lead: "3D commerce analytics show which finishes and colours shoppers explore and which drive the sale — with an event bridge for shopper interactions.",
    links: [{ label: "The platform", href: "/platform" }],
  },
  operate: {
    keyword: "enterprise 3D commerce & data compliance",
    lead: "Sandbox & live on the Enterprise plan, multi-user teams, secure token handling, GDPR-ready endpoints and campaign vouchers — enterprise 3D commerce operations for brand teams.",
    links: [
      { label: "Sandbox & live (Enterprise)", href: "#sandbox-and-live" },
      { label: "Sandbox environment", href: "/sandbox-environment" },
      { label: "Security & practices", href: "/security" },
      { label: "Custom integration", href: "/integrations/custom-integration" },
    ],
  },
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Does Thridify work with my commerce platform?",
    a: "Yes. Thridify is platform-agnostic: it installs as a one-click plugin on major commerce platforms and as a lightweight embed on any other storefront — product and collection pages, no re-platforming. See the integrations hub for your platform.",
  },
  {
    q: "Can I customize materials and finishes?",
    a: "Yes. A material library (wood, leather, metal, marble) and a texture library with bulk operations let you build variants for colour, finish and texture, and modularize configurable furniture parts — all no-code.",
  },
  {
    q: "Does it work without an app?",
    a: "Yes. AR runs in the browser on any modern smartphone, so shoppers place furniture at true scale in their real room in one tap — no app download.",
  },
  {
    q: "Can I see which finishes convert?",
    a: "Yes. Variant-level view analytics show which finishes and colours win attention, alongside 3D interaction analytics and an event bridge for opens, closes and variant interactions.",
  },
  {
    q: "Do I need a 3D team or code to publish?",
    a: "No. The Studio is a no-code draft-to-live workflow: create, edit and update 3D products, manage variants and materials, and control brand assets yourself. If you need models built, our human-delivered 3D Modelling Service produces AR-ready assets for you.",
  },
  // One source with /faq, so the two FAQPage graphs can never disagree.
  ...ALL_FAQS.filter((f) => f.id === "sandbox-and-live").map(({ q, a }) => ({ q, a })),
  {
    q: "Can I add 3D to any storefront?",
    a: "Yes. An embeddable widget, a CDN-light integration and API token access add the 3D viewer, configurator and AR to WooCommerce, Wix, BigCommerce, Adobe Commerce, commercetools, Squarespace, PrestaShop, Drupal or any custom storefront.",
  },
];

export const metadata = pageMetadata({
  title: "Features — Everything Thridify Does",
  description:
    "The full Thridify capability reference: no-code 3D publishing, an interactive 3D viewer and app-free AR, one-click plugins plus embeddable distribution for any storefront, variant-level analytics and enterprise-ready operations.",
  keywords: [
    "3D configurator material library",
    "one-click 3D commerce plugins",
    "ar furniture viewer",
    "3d commerce analytics",
    "no-code 3D product publishing",
    "embeddable 3D product viewer",
  ],
  path: "/features",
  image: "/og/features.png",
  ogTitle: "Thridify Features — the full 3D & AR commerce capability set",
  ogDescription:
    "Studio, Experience, Distribute, Measure and Operate — every Thridify capability, grouped into five pillars.",
});

export default function FeaturesPage() {
  const canonicalUrl = `${SITE_URL}/features`;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Thridify 3D & AR Commerce Platform",
    serviceType: "3D and AR product visualization for ecommerce",
    description: metadata.description,
    url: canonicalUrl,
    provider: { "@id": ORG_ID },
    areaServed: ["IN", "CA", "US", "GB", "EU"],
    audience: {
      "@type": "BusinessAudience",
      name: "Furniture and retail brands",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Thridify capabilities",
      itemListElement: PILLARS.map((p) => ({
        "@type": "OfferCatalog",
        name: p.label,
        description: p.title,
      })),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Features",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd
        nodes={[
          serviceLd,
          faqLd,
          breadcrumbLd,
          ...(SANDBOX_VIDEO ? [videoObjectLd(SANDBOX_VIDEO)] : []),
        ]}
      />

      {/* Breadcrumb (visible) */}
      <nav aria-label="Breadcrumb" className="container-x pt-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-foreground/70">
          <li>
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground/80" aria-current="page">
            Features
          </li>
        </ol>
      </nav>
      <SectionIndex
        items={[
          ...PILLARS.map((p) => ({ id: p.id, label: p.label })),
          { id: "sandbox-and-live", label: "Sandbox & live" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      {/* HERO — pain-led H1 (6 words ≤12); lead 37 words (≤40). */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 aurora opacity-60 pointer-events-none"
          aria-hidden
        />
        <div className="container-x relative section pt-12">
          <p className="eyebrow">Capability reference</p>
          <h1 className="tt-display max-w-4xl">
            Everything Thridify does for your product pages
          </h1>
          <p className="mt-8 lead max-w-2xl">
            Flat photos stall the sale and drive returns. Thridify turns every
            product page into an interactive 3D showroom — publish it yourself,
            distribute it anywhere, and measure what converts. Here is the full
            capability reference, grouped into five pillars.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <StartFreeCtas campaign={'features'} />
          </div>

          {/* Pillar jump chips — scannable index of the five pillars. */}
          <ul className="mt-12 flex flex-wrap gap-3">
            {PILLARS.map((p) => {
              const Icon = PILLAR_ICON[p.icon];
              return (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-surface/50 px-4 py-2 text-sm font-semibold hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    <Icon
                      className="w-4 h-4 text-primary"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    {p.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="#sandbox-and-live"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/12 bg-surface/50 px-4 py-2 text-sm font-semibold hover:border-primary/40 hover:text-primary transition-colors"
              >
                <MousePointerClick
                  className="w-4 h-4 text-primary"
                  strokeWidth={1.75}
                  aria-hidden
                />
                Sandbox &amp; live
                <span className="text-xs font-medium text-foreground/70">
                  · Enterprise
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* FIVE PILLAR SECTIONS — icon chip + benefit H2 + keyword lead + 2-col
          scannable feature list (never a single 37-item wall). */}
      {PILLARS.map((p, i) => {
        const Icon = PILLAR_ICON[p.icon];
        const seo = PILLAR_SEO[p.id];
        const dark = i % 2 === 1;
        return (
          <section
            key={p.id}
            id={p.id}
            className={`section scroll-mt-20 ${dark ? "on-dark bg-ink text-paper" : ""}`}
          >
            <div className="container-x">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      dark
                        ? "bg-primary-soft/10 text-primary-soft"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.5} aria-hidden />
                  </span>
                  {/* On dark, `.on-dark .eyebrow` re-tints to --brand-primary-soft
                      teal (globals.css) — no per-page pink override (§1 one-pink). */}
                  <p className="eyebrow mb-0">
                    {String(i + 1).padStart(2, "0")} · {p.label}
                  </p>
                </div>
                <h2 className={`tt-2 ${dark ? "text-paper" : ""}`}>
                  {p.title}
                </h2>
                <p
                  className={`mt-3 font-medium ${dark ? "text-muted-dark" : "text-foreground/70"}`}
                >
                  {p.tagline}
                </p>
                <p
                  className={`mt-4 text-sm leading-relaxed ${dark ? "text-muted-dark" : "text-foreground/70"}`}
                >
                  {seo.lead}
                </p>
              </div>

              <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 shrink-0 mt-0.5 ${dark ? "text-primary-soft" : "text-primary"}`}
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span
                      className={`text-sm leading-relaxed ${dark ? "text-paper/90" : "text-foreground/85"}`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                {seo.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all ${
                      dark ? "text-primary-soft" : "text-primary"
                    }`}
                  >
                    {l.label} <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* SANDBOX & LIVE (Enterprise) — part of Operate, given its own band
          because it is the one capability with a film. Dark, so the light
          Operate section above and the light FAQ below keep the alternation. */}
      <section
        id="sandbox-and-live"
        className="section scroll-mt-20 on-dark bg-ink text-paper"
      >
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary-soft/10 text-primary-soft">
                  <ShieldCheck className="w-6 h-6" strokeWidth={1.5} aria-hidden />
                </span>
                <p className="eyebrow mb-0">Operate · Sandbox &amp; live</p>
                <span className="rounded-full border border-paper/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-paper/90">
                  Enterprise plan
                </span>
              </div>
              <h2 className="tt-2 text-paper text-balance">
                Build in a sandbox. Promote to live in one click.
              </h2>
              <p className="mt-4 text-muted-dark leading-relaxed">
                Enterprise teams build and test 3D experiences in a separate
                sandbox account that no shopper can see. When one is ready,
                promote it to your live account in one click, and update it
                later without breaking a link.
              </p>
              <p className="mt-4 text-sm text-paper/80">
                Available on the Enterprise plan. Thridify switches on sandbox
                access for your team.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={SANDBOX_DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Book an Enterprise demo
                </a>
              </div>
            </div>

            {SANDBOX_VIDEO && (
              <div className="lg:col-span-7">
                <video
                  className="w-full h-auto rounded-2xl border border-paper/10 bg-ink shadow-sm"
                  style={{ aspectRatio: "16 / 9" }}
                  width={SANDBOX_VIDEO.width}
                  height={SANDBOX_VIDEO.height}
                  controls
                  playsInline
                  preload="none"
                  poster={videoPoster(SANDBOX_VIDEO)}
                  aria-label={SANDBOX_VIDEO.name}
                >
                  <source src={videoSrc(SANDBOX_VIDEO)} type="video/mp4" />
                  {videoCaptions(SANDBOX_VIDEO) && (
                    <track
                      kind="captions"
                      src={videoCaptions(SANDBOX_VIDEO)!}
                      srcLang="en"
                      label="English"
                    />
                  )}
                  <a href={videoSrc(SANDBOX_VIDEO)}>Download the video (MP4)</a>
                </video>
                <details className="mt-4 text-sm text-muted-dark">
                  <summary className="cursor-pointer font-medium text-paper/85">
                    {SANDBOX_VIDEO.heading} · {SANDBOX_VIDEO.durationSeconds}{" "}
                    seconds · read the words
                  </summary>
                  <p className="mt-3 leading-relaxed">
                    {SANDBOX_VIDEO.transcript}
                  </p>
                </details>
              </div>
            )}
          </div>

          <ol className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SANDBOX_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="glass-card p-6">
                  <div className="flex items-center gap-3">
                    <Icon
                      className="w-5 h-5 text-primary-soft"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span
                      className="text-xs font-semibold text-muted-dark"
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight text-paper">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-sm text-muted-dark max-w-2xl">
            Only the experience moves. Leads and analytics stay in the account
            they came from.
          </p>
        </div>
      </section>

      {/* FAQ — questions merchants Google (FAQPage schema above). */}
      <section id="faq" className="section scroll-mt-20">
        <div className="container-x grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="tt-2">Thridify features, answered</h2>
            <p className="mt-4 text-foreground/70">
              The questions furniture and retail brands ask most.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-foreground/10 border-t border-foreground/10">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-heading text-lg font-semibold tracking-tight">
                  {f.q}
                  <ArrowRight
                    className="w-5 h-5 text-primary shrink-0 transition-transform group-open:rotate-90"
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 text-foreground/70 leading-relaxed max-w-2xl">
                  {f.a}
                </p>
              </details>
            ))}
            <div className="py-5">
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
              >
                Browse all FAQs
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND — Book a Demo (Calendly) primary + Try the live demo secondary. */}
      <section className="on-dark relative bg-ink text-paper overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 aurora pointer-events-none"
          aria-hidden
        />
        <div className="container-x section relative text-center">
          <h2 className="tt-1 text-paper max-w-3xl mx-auto">
            See every capability on your own catalog.
          </h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <StartFreeCtas campaign={'features'} primaryClassName="btn btn-primary px-8 py-4 text-base" secondaryClassName="btn btn-ghost px-8 py-4 text-base" />
          </div>
          <p className="mt-6 text-sm text-muted-dark">
            Or explore{" "}
            <Link
              href="/platform"
              className="text-primary-soft font-semibold hover:underline"
            >
              the platform
            </Link>{" "}
            and{" "}
            <Link
              href="/integrations"
              className="text-primary-soft font-semibold hover:underline"
            >
              all integrations
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
