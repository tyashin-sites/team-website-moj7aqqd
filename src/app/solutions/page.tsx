import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { breadcrumbLd, webPageLd, type LdNode } from '@/lib/knowledge-graph';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { StartFreeCtas } from '@/components/StartFreeCtas';
import { SOLUTION_GROUPS, SOLUTIONS_PATH } from '@/lib/solutions';
import { clipLd } from '@/lib/solution-pages';

/**
 * /solutions: every solution page in one place, grouped by the job it does.
 * The header menu shows the same list (lib/solutions.ts); this page is where
 * the menu's "All solutions" link lands and what a crawler reads to find
 * every solution URL in one hop from the home page.
 */

const DESCRIPTION =
  'Everything Thridify does, by the job you need done: create 3D models, sell with viewers, AR and configurators, plan whole rooms, and make images and video.';

export const metadata = pageMetadata({
  title: 'Solutions: 3D, AR and Configurators',
  description: DESCRIPTION,
  keywords: [
    '3D commerce solutions',
    '3D product configurator',
    'AR viewer',
    'photo to 3D model',
    'room planner',
    'product personalizer',
    'price configurator',
  ],
  path: SOLUTIONS_PATH,
  image: '/og/default.png',
});

const HERO_CLIP = {
  kind: 'clip' as const,
  file: 'velvet-sofa-finishes',
  name: 'One 3D sofa, five finishes',
  description:
    'A velvet sofa in the Thridify 3D viewer. The camera circles it while the sofa and pillow colours change, then moves in close on the velvet.',
  caption: 'One 3D model in the Thridify viewer. Every colour here is a finish on the same sofa.',
  durationSeconds: 14,
  uploadDate: '2026-12-28T00:00:00+00:00',
  width: 960,
  height: 720,
};

const QUESTIONS = [
  {
    q: 'I have photos and no 3D models.',
    a: 'Start with Photo to 3D model, or hand the catalogue to the 3D Modelling Service.',
    links: [
      { href: '/photo-to-3d-model', label: 'Photo to 3D model' },
      { href: '/services/3d-modelling', label: '3D Modelling Service' },
    ],
  },
  {
    q: 'My products come in many finishes and sizes.',
    a: 'Put the options on one 3D model with the Product Configurator, fed by the Central Material Library.',
    links: [
      { href: '/3d-product-configurator', label: 'Product Configurator' },
      { href: '/material-library', label: 'Central Material Library' },
    ],
  },
  {
    q: 'Customers ask "will it fit?" and "what will it cost?".',
    a: 'The AR Viewer answers the first on their own floor. The Price Configurator answers the second as they build.',
    links: [
      { href: '/ar-viewer', label: 'AR Viewer' },
      { href: '/price-configurator', label: 'Price Configurator' },
    ],
  },
  {
    q: 'I sell rooms, and my site shows single products.',
    a: 'Let shoppers compose a room in the Room Planner, or publish styled rooms with Shop the Look.',
    links: [
      { href: '/room-visualizer', label: 'Room Planner' },
      { href: '/shop-the-look', label: 'Shop the Look' },
    ],
  },
];

export default function SolutionsPage() {
  const listLd: LdNode = {
    '@type': 'ItemList',
    '@id': `${siteUrl(SOLUTIONS_PATH)}#solutions`,
    name: 'Thridify solutions',
    itemListElement: SOLUTION_GROUPS.flatMap((g) => g.items).map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.label,
      description: s.summary,
      url: siteUrl(s.href),
    })),
  };

  return (
    <>
      <JsonLd
        nodes={[
          webPageLd({ path: SOLUTIONS_PATH, name: 'Thridify solutions', description: DESCRIPTION }),
          listLd,
          clipLd(SOLUTIONS_PATH, HERO_CLIP),
          breadcrumbLd(SOLUTIONS_PATH, [
            { name: 'Home', path: '/' },
            { name: 'Solutions', path: SOLUTIONS_PATH },
          ]),
        ]}
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 aurora opacity-60 pointer-events-none" aria-hidden />
        <div className="container-x relative section pb-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">Solutions</p>
          </Reveal>
          <h1 className="tt-display mt-5 max-w-4xl">Everything Thridify does, by the job you need done.</h1>
          <p className="mt-6 lead max-w-2xl">
            Thridify takes a product from a photo to a 3D model, puts it on your product page to be
            turned, configured, priced and placed in a room, and makes your marketing images from
            the same model. Pick where you want to start.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <StartFreeCtas campaign="solutions" />
          </div>
          </div>
          {/* One 3D model, filmed in the Thridify viewer: the finish changes, then the camera moves in. */}
          <figure className="lg:col-span-5">
            <video
              className="w-full h-auto rounded-2xl border border-border bg-surface shadow-sm"
              style={{ aspectRatio: '4 / 3' }}
              width={960}
              height={720}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={`/videos/${HERO_CLIP.file}.jpg`}
              aria-label={HERO_CLIP.name}
            >
              <source src={`/videos/${HERO_CLIP.file}.mp4`} type="video/mp4" />
            </video>
            <figcaption className="mt-3 text-sm text-foreground/65">{HERO_CLIP.caption}</figcaption>
          </figure>
        </div>
      </section>

      {SOLUTION_GROUPS.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          className={`section scroll-mt-20 ${gi === 0 ? 'pt-0' : ''} ${gi % 2 === 1 ? 'bg-surface' : ''}`}
        >
          <div className="container-x">
            <div className="max-w-3xl mb-10">
              <p className="eyebrow">
                {String(gi + 1).padStart(2, '0')} · {group.title}
              </p>
              <h2 className="tt-2 mt-3">{group.lead}</h2>
            </div>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.items.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="card p-6 flex flex-col h-full hover:border-primary/40 transition-colors group"
                  >
                    <h3 className="font-heading text-xl font-semibold tracking-tight flex items-center gap-2">
                      {s.label}
                      {s.tag && (
                        <span className="rounded-full border border-primary/30 px-2 py-px text-[11px] font-semibold uppercase tracking-wide text-primary">
                          {s.tag}
                        </span>
                      )}
                    </h3>
                    <p className="mt-3 text-sm text-foreground/70 leading-relaxed flex-1">{s.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Read more
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container-x">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow">Not sure where to start</p>
            <h2 className="tt-2 mt-3">Find your situation.</h2>
          </div>
          <ul className="grid md:grid-cols-2 gap-5">
            {QUESTIONS.map((x) => (
              <li key={x.q} className="card p-6">
                <h3 className="font-heading text-lg font-semibold tracking-tight">&ldquo;{x.q}&rdquo;</h3>
                <p className="mt-3 text-foreground/75 leading-relaxed">{x.a}</p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  {x.links.map((l) => (
                    <Link key={l.href} href={l.href} className="text-primary hover:underline">
                      {l.label}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-foreground/75 max-w-3xl leading-relaxed">
            Looking for a specific capability, such as hotspots, lighting presets or analytics? The{' '}
            <Link href="/features" className="text-primary font-medium hover:underline">
              features page
            </Link>{' '}
            lists every one. To see how Thridify fits your trade, go to{' '}
            <Link href="/industries" className="text-primary font-medium hover:underline">
              industries
            </Link>
            , and for your store platform, to{' '}
            <Link href="/integrations" className="text-primary font-medium hover:underline">
              integrations
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="on-dark relative bg-ink text-paper overflow-hidden">
        <div className="absolute inset-0 opacity-20 aurora pointer-events-none" aria-hidden />
        <div className="container-x section relative text-center">
          <p className="eyebrow eyebrow-center">See it on your products</p>
          <h2 className="tt-1 mt-4 max-w-2xl mx-auto">Start free, or have us walk you through it in thirty minutes.</h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <StartFreeCtas campaign="solutions-footer" />
          </div>
        </div>
      </section>
    </>
  );
}
