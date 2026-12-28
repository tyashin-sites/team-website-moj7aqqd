import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { siteUrl } from '@/lib/seo';
import { breadcrumbLd, webPageLd, type LdNode } from '@/lib/knowledge-graph';
import { JsonLd } from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { StartFreeCtas } from '@/components/StartFreeCtas';
import { DeferredExperience } from '@/components/signature/DeferredExperience';
import { getSolution, SOLUTIONS_PATH } from '@/lib/solutions';
import { videoPoster, videoSrc, videoCaptions, getPageVideo } from '@/lib/page-videos';
import { clipLd, type SolutionPageContent, type SolutionMedia } from '@/lib/solution-pages';

/**
 * SolutionPage — the layout shared by the solution pages added with the
 * Solutions menu (photo to 3D, personalizer, price configurator, ...).
 *
 * One layout, different content: each page's words, steps, limits and FAQs
 * live in lib/solution-pages.ts and are written for that page only. The four
 * older solution pages (/3d-product-configurator and friends) keep their own
 * hand-built layouts.
 *
 * Every page ships WebPage + Service + FAQPage + BreadcrumbList JSON-LD, and
 * a VideoObject when it shows a film.
 */

function Media({ media }: { media: SolutionMedia }) {
  if (media.kind === 'experience') {
    return (
      <figure>
        <DeferredExperience
          previewId={media.previewId}
          label={media.label}
          fitAuthoredView
          className="aspect-[4/3] w-full rounded-2xl border border-border bg-surface overflow-hidden"
        />
        <figcaption className="mt-3 text-sm text-foreground/65">{media.caption}</figcaption>
      </figure>
    );
  }
  if (media.kind === 'clip') {
    return (
      <figure>
        <video
          className="w-full h-auto rounded-2xl border border-border bg-surface shadow-sm"
          style={{ aspectRatio: `${media.width} / ${media.height}` }}
          width={media.width}
          height={media.height}
          controls
          muted
          playsInline
          preload="none"
          poster={`/videos/${media.file}.jpg`}
          aria-label={media.name}
        >
          <source src={`/videos/${media.file}.mp4`} type="video/mp4" />
          <a href={`/videos/${media.file}.mp4`}>Download the video (MP4)</a>
        </video>
        <figcaption className="mt-3 text-sm text-foreground/65">{media.caption}</figcaption>
      </figure>
    );
  }
  if (media.kind === 'film') {
    const v = getPageVideo(media.pageVideoPath);
    if (!v) return null;
    const captions = videoCaptions(v);
    return (
      <figure>
        <video
          className="w-full h-auto rounded-2xl border border-border bg-surface shadow-sm"
          style={{ aspectRatio: `${v.width ?? 720} / ${v.height ?? 720}` }}
          width={v.width ?? 720}
          height={v.height ?? 720}
          controls
          playsInline
          preload="none"
          poster={videoPoster(v)}
          aria-label={v.name}
        >
          <source src={videoSrc(v)} type="video/mp4" />
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
          <a href={videoSrc(v)}>Download the video (MP4)</a>
        </video>
        <figcaption className="mt-3 text-sm text-foreground/65">{media.caption}</figcaption>
      </figure>
    );
  }
  if (media.kind === 'stills') {
    return (
      <figure>
        <div className="grid grid-cols-2 gap-3">
          {media.images.map((img, i) => (
            <div
              key={img.src}
              className={`relative overflow-hidden rounded-xl border border-border bg-surface ${
                i === 0 && media.images.length % 2 === 1 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-sm text-foreground/65">{media.caption}</figcaption>
      </figure>
    );
  }
  // 'sheet': a filled-in example, set as a document rather than a picture.
  return (
    <figure>
      <div className="rounded-2xl border border-border bg-surface p-6 md:p-7 shadow-sm">
        <p className="tt-mono text-xs uppercase tracking-[0.16em] text-foreground/55">{media.title}</p>
        <dl className="mt-4 divide-y divide-foreground/10">
          {media.rows.map((r) => (
            <div key={r.k} className="py-3 grid grid-cols-[9.5rem_1fr] gap-4 text-sm">
              <dt className="text-foreground/60">{r.k}</dt>
              <dd className="text-foreground/90">{r.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-3 text-sm text-foreground/65">{media.caption}</figcaption>
    </figure>
  );
}

export function SolutionPage({ page }: { page: SolutionPageContent }) {
  const solution = getSolution(page.path);
  const url = siteUrl(page.path);
  const campaign = page.path.replace(/^\//, '').replace(/\//g, '-');

  const faqLd: LdNode = {
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const serviceLd: LdNode = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.schemaName,
    serviceType: page.serviceType,
    description: page.description,
    provider: { '@type': 'Organization', name: 'Thridify', url: siteUrl('/') },
    url,
  };
  const videoLd: LdNode[] =
    page.media.kind === 'clip' ? [clipLd(page.path, page.media)] : [];
  // A film borrowed from another page ('film') keeps its VideoObject on that page.

  return (
    <>
      <JsonLd
        nodes={[
          webPageLd({ path: page.path, name: page.schemaName, description: page.description }),
          serviceLd,
          faqLd,
          ...videoLd,
          breadcrumbLd(page.path, [
            { name: 'Home', path: '/' },
            { name: 'Solutions', path: SOLUTIONS_PATH },
            { name: solution.label, path: page.path },
          ]),
        ]}
      />

      <nav aria-label="Breadcrumb" className="container-x pt-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-foreground/70">
          <li>
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={SOLUTIONS_PATH} className="hover:text-primary">
              Solutions
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground/80" aria-current="page">
            {solution.label}
          </li>
        </ol>
      </nav>

      {/* Hero: words left, the product in use right. */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 aurora opacity-60 pointer-events-none" aria-hidden />
        <div className="container-x relative section pb-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">
                {page.eyebrow}
                {solution.tag ? ` · ${solution.tag}` : ''}
              </p>
            </Reveal>
            <h1 className="tt-display mt-5">{page.h1}</h1>
            <p className="mt-6 lead max-w-xl">{page.lead}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <StartFreeCtas campaign={campaign} />
            </div>
            {page.availability && (
              <p className="mt-5 text-sm text-foreground/65 max-w-xl">{page.availability}</p>
            )}
          </div>
          <div className="lg:col-span-6">
            <Media media={page.media} />
          </div>
        </div>
      </section>

      {/* The definition: a paragraph that answers "what is X" by itself. */}
      <section className="section pt-0">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">In short</p>
            <h2 className="tt-2 mt-3">{page.definition.heading}</h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-lg text-foreground/80 leading-relaxed max-w-3xl">
            {page.definition.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow">{page.steps.eyebrow}</p>
            <h2 className="tt-2 mt-3">{page.steps.heading}</h2>
            {page.steps.lead && (
              <p className="mt-4 text-foreground/70 leading-relaxed">{page.steps.lead}</p>
            )}
          </div>
          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {page.steps.items.map((s, i) => (
              <li key={s.t} className="card p-6 relative">
                <span className="absolute top-5 right-6 tt-mono text-foreground/30 text-sm">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading text-lg font-semibold tracking-tight pr-10">{s.t}</h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow">{page.features.eyebrow}</p>
            <h2 className="tt-2 mt-3">{page.features.heading}</h2>
          </div>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {page.features.items.map((d) => (
              <li key={d.t} className="card p-6">
                <h3 className="font-heading text-lg font-semibold tracking-tight">{d.t}</h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{d.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who uses it, and the honest edges of it, side by side. */}
      <section className="section bg-surface">
        <div className="container-x grid lg:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow">Where it fits</p>
            <h2 className="tt-2 mt-3">{page.uses.heading}</h2>
            <ul className="mt-6 space-y-4">
              {page.uses.items.map((u) => (
                <li key={u.t} className="flex gap-3">
                  <Check className="w-5 h-5 mt-0.5 text-primary shrink-0" strokeWidth={2} aria-hidden />
                  <p className="text-foreground/80 leading-relaxed">
                    <span className="font-semibold text-foreground">{u.t}</span> {u.b}
                    {u.href && (
                      <>
                        {' '}
                        <Link href={u.href} className="text-primary font-medium hover:underline">
                          {u.linkLabel}
                        </Link>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="tt-2 mt-3">{page.notes.heading}</h2>
            <ul className="mt-6 space-y-4">
              {page.notes.items.map((n) => (
                <li key={n.slice(0, 40)} className="border-l-2 border-primary/40 pl-4 text-foreground/80 leading-relaxed">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="tt-2 mt-3">{page.faqHeading}</h2>
            <p className="mt-4 text-sm text-foreground/60">Last reviewed {page.updated}.</p>
          </div>
          <div className="lg:col-span-8 divide-y divide-foreground/10 border-t border-foreground/10">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-heading text-lg font-semibold tracking-tight">
                  {f.q}
                  <ArrowRight
                    className="w-5 h-5 text-primary shrink-0 transition-transform group-open:rotate-90"
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 text-foreground/70 leading-relaxed max-w-2xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <p className="eyebrow">Keep reading</p>
          <h2 className="tt-2 mt-3 mb-8">Related solutions</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.related.map((href) => {
              const r = getSolution(href);
              return (
                <li key={href}>
                  <Link href={href} className="card p-6 block h-full hover:border-primary/40 transition-colors">
                    <h3 className="font-heading text-base font-semibold tracking-tight">{r.label}</h3>
                    <p className="mt-2 text-sm text-foreground/70">{r.blurb}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-8">
            <Link href={SOLUTIONS_PATH} className="inline-flex items-center gap-1.5 font-semibold text-primary">
              See every solution <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      <section className="on-dark relative bg-ink text-paper overflow-hidden">
        <div className="absolute inset-0 opacity-20 aurora pointer-events-none" aria-hidden />
        <div className="container-x section relative text-center">
          <p className="eyebrow eyebrow-center">{page.cta.eyebrow}</p>
          <h2 className="tt-1 mt-4 max-w-2xl mx-auto">{page.cta.heading}</h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <StartFreeCtas campaign={`${campaign}-footer`} />
          </div>
        </div>
      </section>
    </>
  );
}
