import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { breadcrumbLd, webPageLd, type LdNode } from '@/lib/knowledge-graph';
import { JsonLd } from '@/components/JsonLd';
import { GLOSSARY, GLOSSARY_SLUGS, getTerm, termHref } from '@/lib/glossary';
import { calendlyHref } from '@/lib/calendly';
import { getGlossaryDepth } from '@/lib/glossary-depth';
import { VIEWER_PAGE, PRIORITY_PAGES_REVIEWED } from '@/lib/priority-terms';
import { DeferredExperience } from '@/components/signature/DeferredExperience';
import { EXP } from '@/lib/thridify';

/** "3d product viewer" is owned by this glossary page, so it carries the full
 *  guide (lib/priority-terms.ts) and not only a definition. */
const VIEWER_SLUG = '3d-product-viewer';

const CALENDLY = calendlyHref('glossary');

export function generateStaticParams() {
  return GLOSSARY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTerm(slug);
  if (!t || t.redirectTo) return {};
  return pageMetadata({
    title: slug === VIEWER_SLUG ? VIEWER_PAGE.title : `What is ${t.term}? — Definition`,
    description: t.short,
    keywords: [`what is ${t.term.toLowerCase()}`, ...(t.aka ?? []), '3D commerce glossary'],
    path: `/glossary/${t.slug}`,
    image: '/og/glossary.png',
  });
}

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTerm(slug);
  if (!t || t.redirectTo) notFound();
  const related = t.related.map(getTerm).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const path = `/glossary/${t.slug}`;
  const depth = getGlossaryDepth(t.slug);
  const guide = t.slug === VIEWER_SLUG ? VIEWER_PAGE : null;
  const faqs = guide ? guide.faqs : (depth?.faqs ?? []);
  const pageName = guide ? guide.title : `${t.term} — definition`;

  const termLd: LdNode = {
    '@type': 'DefinedTerm',
    '@id': `${siteUrl(path)}#term`,
    name: t.term,
    ...(t.aka?.length ? { alternateName: t.aka } : {}),
    description: t.short,
    url: siteUrl(path),
    inDefinedTermSet: `${siteUrl('/glossary')}#terms`,
  };

  return (
    <>
      <JsonLd
        nodes={[
          {
            ...webPageLd({ path, name: pageName, description: t.short }),
            ...(guide ? { dateModified: PRIORITY_PAGES_REVIEWED } : {}),
          },
          ...(guide
            ? [
                {
                  '@type': 'HowTo',
                  '@id': `${siteUrl(path)}#how-to-add`,
                  name: guide.howTo.heading,
                  step: guide.howTo.steps.map((s, i) => ({
                    '@type': 'HowToStep',
                    position: i + 1,
                    name: s.name,
                    text: s.text,
                    url: `${siteUrl(path)}#how-to-add`,
                  })),
                } as LdNode,
              ]
            : []),
          termLd,
          ...(faqs.length
            ? [
                {
                  '@type': 'FAQPage',
                  '@id': `${siteUrl(path)}#faq`,
                  mainEntity: faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                } as LdNode,
              ]
            : []),
          breadcrumbLd(path, [
            { name: 'Home', path: '/' },
            { name: 'Glossary', path: '/glossary' },
            { name: t.term, path },
          ]),
        ]}
      />
      <nav aria-label="Breadcrumb" className="container-x pt-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-foreground/70">
          <li><Link href="/" className="hover:text-primary">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/glossary" className="hover:text-primary">Glossary</Link></li>
          <li aria-hidden>/</li>
          <li className="text-foreground/80" aria-current="page">{t.term}</li>
        </ol>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 aurora opacity-50 pointer-events-none" aria-hidden />
        <div className="container-x relative section pb-8 md:pb-10">
          <p className="eyebrow">Glossary</p>
          <h1 className="tt-1 mt-5 max-w-3xl">{guide ? guide.h1 : `What is ${t.term}?`}</h1>
          {/* The quotable definition — first thing in the body for extraction. */}
          <p className="mt-6 lead max-w-3xl font-medium text-foreground">{t.short}</p>
          {t.aka?.length ? (
            <p className="mt-3 text-sm text-foreground/50">Also called: {t.aka.join(', ')}</p>
          ) : null}
          {guide ? (
            // A live viewer right under the definition. It mounts after the
            // first paint (DeferredExperience), so the text stays the LCP.
            <figure className="mt-8 max-w-3xl">
              <DeferredExperience
                previewId={EXP.velvetSofa}
                label="velvet sofa"
                fitAuthoredView
                className="aspect-[4/3] rounded-lg border border-foreground/10 bg-tint"
              />
              <figcaption className="mt-3 text-sm text-foreground/60">{guide.liveCaption}</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8 max-w-2xl">
            {t.body.map((p) => (
              <p key={p.slice(0, 40)} className="text-foreground/75 leading-relaxed mb-5">{p}</p>
            ))}
            {depth?.sections.map((sec) => (
              <section key={sec.heading} className="mt-10">
                <h2 className="font-heading text-2xl font-semibold tracking-tight">{sec.heading}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-4 text-foreground/75 leading-relaxed">{p}</p>
                ))}
              </section>
            ))}
            {guide ? (
              <>
                <section id="compare" className="mt-10 scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight">{guide.compare.heading}</h2>
                  <p className="mt-4 text-foreground/75 leading-relaxed">{guide.compare.intro}</p>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[36rem] text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-foreground/15">
                          <td className="py-3 pr-4" />
                          {guide.compare.columns.map((c) => (
                            <th key={c} scope="col" className="py-3 pr-4 font-semibold align-bottom">{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {guide.compare.rows.map((r) => (
                          <tr key={r.label} className="border-b border-foreground/10 align-top">
                            <th scope="row" className="py-3 pr-4 font-semibold">{r.label}</th>
                            {r.cells.map((cell, i) => (
                              <td key={guide.compare.columns[i]} className="py-3 pr-4 text-foreground/75">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-sm text-foreground/70">
                    More on spin photos and how they differ:{' '}
                    <Link href="/360-product-viewer" className="font-semibold text-primary hover:underline">360° product viewer</Link>.
                  </p>
                </section>

                <section id="how-to-add" className="mt-12 scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight">{guide.howTo.heading}</h2>
                  <p className="mt-4 text-foreground/75 leading-relaxed">{guide.howTo.intro}</p>
                  <ol className="mt-5 space-y-5 list-decimal pl-5 marker:font-semibold marker:text-primary">
                    {guide.howTo.steps.map((s) => (
                      <li key={s.name} className="pl-1">
                        <p className="font-semibold">{s.name}</p>
                        <p className="mt-1 text-foreground/75 leading-relaxed">{s.text}</p>
                        {s.links.length ? (
                          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                            {s.links.map((l) => (
                              <Link key={l.href} href={l.href} className="font-semibold text-primary hover:underline">{l.label}</Link>
                            ))}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </section>

                <section id="best" className="mt-12 scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight">{guide.best.heading}</h2>
                  <p className="mt-4 text-foreground/75 leading-relaxed">{guide.best.intro}</p>
                  <ul className="mt-5 divide-y divide-foreground/10 border-y border-foreground/10">
                    {guide.best.points.map((b) => (
                      <li key={b.name} className="py-4">
                        <h3 className="font-semibold">{b.name}</h3>
                        <p className="mt-1 text-foreground/75 leading-relaxed">{b.text}</p>
                      </li>
                    ))}
                  </ul>
                </section>

                <section id="whats-new" className="mt-12 scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight">{guide.whatsNew.heading}</h2>
                  <ul className="mt-5 space-y-4">
                    {guide.whatsNew.items.map((n) => (
                      <li key={n.text.slice(0, 40)}>
                        <p className="text-sm font-semibold text-primary">{n.when}</p>
                        <p className="mt-1 text-foreground/75 leading-relaxed">{n.text}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-foreground/60">Last reviewed {PRIORITY_PAGES_REVIEWED}.</p>
                </section>
              </>
            ) : null}
            <div className="card p-6 md:p-7 mt-10 border-l-4 border-l-primary">
              <p className="eyebrow">Why it matters</p>
              <p className="mt-3 text-foreground/80 leading-relaxed">{t.whyItMatters}</p>
            </div>
            {faqs.length ? (
              <section className="mt-12" aria-labelledby="term-faq">
                <h2 id="term-faq" className="font-heading text-2xl font-semibold tracking-tight">
                  {guide ? '3D product viewer FAQ' : `Questions about ${t.term}`}
                </h2>
                <dl className="mt-5 divide-y divide-foreground/10 border-y border-foreground/10">
                  {faqs.map((f) => (
                    <div key={f.q} className="py-5">
                      <dt className="font-semibold">{f.q}</dt>
                      <dd className="mt-2 text-foreground/75 leading-relaxed">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}
            {t.seeAlso?.length ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {t.seeAlso.map((l) => (
                  <Link key={l.href} href={l.href} className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 px-3 py-1 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors">
                    {l.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                  </Link>
                ))}
              </div>
            ) : null}
          </article>
          <aside className="lg:col-span-4">
            <div className="card p-6 lg:sticky lg:top-28">
              <p className="eyebrow">Related terms</p>
              <ul className="mt-4 divide-y divide-foreground/10">
                {related.map((r) => (
                  <li key={r.slug} className="py-3">
                    <Link href={termHref(r)} className="font-semibold hover:text-primary transition-colors">{r.term}</Link>
                    <p className="mt-1 text-sm text-foreground/60 line-clamp-2">{r.short}</p>
                  </li>
                ))}
              </ul>
              <Link href="/glossary" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                All {GLOSSARY.length} terms <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="on-dark relative bg-ink text-paper overflow-hidden">
        <div className="absolute inset-0 opacity-20 aurora pointer-events-none" aria-hidden />
        <div className="container-x section relative text-center">
          <p className="eyebrow eyebrow-center">See it live</p>
          <h2 className="tt-1 mt-4 max-w-2xl mx-auto">Every term here is running on this site right now.</h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a Demo</a>
            <Link href="/platform" className="btn-ghost">Explore the platform</Link>
          </div>
        </div>
      </section>
    </>
  );
}
