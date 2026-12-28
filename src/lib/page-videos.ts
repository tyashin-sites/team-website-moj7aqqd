import { SITE_URL, ORG_ID } from '@/lib/schema';
import type { LdNode } from '@/lib/knowledge-graph';

/**
 * Short product videos shown below the hero on the pages we push in search.
 *
 * Most videos are recordings of a live Thridify experience from `EXP` in
 * lib/thridify.ts being used in the public viewer. The files live in
 * /public/videos: `<file>.mp4`, or `<file>-v<cut>.mp4` once re-cut (1:1,
 * 720 px, H.264 + AAC unless `width` / `height` say otherwise), `<file>.jpg`
 * (poster, also the VideoObject thumbnail) and, when `captions` is set,
 * `<file>.en.vtt` (English captions).
 * A 16:9 film (Sandbox & live on /features) renders in its page's own
 * section; <PageVideo> also honours `width` / `height`.
 *
 * ONE source for three consumers, so they cannot drift:
 *  - <PageVideo> renders the player,
 *  - videoObjectLd() adds the VideoObject node to the page's JSON-LD graph,
 *  - /sitemap-pages.xml adds the <video:video> entry for the page.
 *
 * The silent room films live in lib/room-films.ts and share the last two.
 */
/** What VideoObject and the video sitemap need, for any video on the site. */
export interface SiteVideo {
  /** Root-relative page path the video lives on. */
  path: string;
  /** Sets the VideoObject @id apart when a page has several videos. */
  id?: string;
  /** Basename in /public/videos (no extension). */
  file: string;
  /**
   * Set (2, 3, ...) when the MP4 is replaced: browsers and the CDN keep a video
   * for days, so a new cut needs a new URL. Poster and captions keep theirs.
   */
  cut?: number;
  /** VideoObject name / sitemap title. */
  name: string;
  /** VideoObject description / sitemap description. */
  description: string;
  /** Whole seconds. */
  durationSeconds: number;
  /** ISO 8601 date the video was first published. */
  uploadDate: string;
  /** Frame size in px. Defaults to the 720 x 720 product clips. */
  width?: number;
  height?: number;
  /** The spoken words, sent as `transcript`. Absent on silent films. */
  transcript?: string;
}

export interface PageVideo extends SiteVideo {
  /** Section heading above the player. */
  heading: string;
  /** The spoken words, also shown under the player. */
  transcript: string;
  /** True when /public/videos/<file>.en.vtt holds English captions. */
  captions?: boolean;
}

const UPLOADED = '2026-11-15T00:00:00+00:00';
const SIZE = 720;

/**
 * Website videos carry NO call to action: no end card asking for a demo, no
 * phone number or email, no "DM us", nothing spoken or captioned like "Want
 * this on your store?". They end on the last feature line; the page's own
 * buttons do the asking (CEO, 28 Dec 2026). Social cuts that do carry one never
 * go here. tests/page-videos.test.mjs checks the words, not the pictures:
 * watch the last seconds of a new file before adding it.
 */
export const PAGE_VIDEOS: PageVideo[] = [
  {
    path: '/3d-product-configurator',
    file: '3d-product-configurator',
    cut: 2,
    name: '3D product configurator: one sofa, every fabric, leg and size',
    description:
      'A live Thridify 3D product configurator in use. The shopper taps a new fabric, changes the legs and switches the curved sofa between a lounge chair, a two seater and a three seater, all in the browser on the product page.',
    heading: 'Watch a 3D product configurator being used',
    durationSeconds: 18,
    uploadDate: UPLOADED,
    transcript:
      'Your shoppers want every finish before they buy. So let them build it. Tap a new fabric. The whole sofa changes. New legs, new size, all on your product page. That is a 3D product configurator. It runs in the browser. No app for your shopper.',
  },
  {
    path: '/industries/furniture',
    file: 'furniture-3d-configurator',
    cut: 2,
    name: 'Furniture 3D configurator with fabric and finish options',
    description:
      'A chaise lounger configured live in Thridify: the arm on the left or the right, wood legs or a metal plinth, and velvet, leather or boucle upholstery, all on one 3D model.',
    heading: 'Watch a furniture configurator with fabric and finish options',
    durationSeconds: 16,
    uploadDate: UPLOADED,
    transcript:
      'Furniture buyers cannot judge your fabric from a swatch. So show the whole piece. Arm on the left or right. Wood legs or a plinth. Velvet, leather, boucle. Every option you make, on one 3D model. Your buyer chooses with their own hands.',
  },
  {
    path: '/integrations/magento',
    file: 'magento-3d-product-configurator',
    cut: 2,
    name: '3D product configurator for Magento (Adobe Commerce)',
    description:
      'What a Thridify 3D product configurator looks like on a Magento product page: the shopper picks a kitchen look, changes the door style, swaps the island hood and opens the larder in the browser.',
    heading: 'Watch the 3D configurator a Magento shopper would use',
    durationSeconds: 16,
    uploadDate: UPLOADED,
    transcript:
      'Your Magento product page can do more than photos. Let shoppers pick the look. Change the door style. Swap the island hood. Then open the larder. It is a 3D product configurator, embedded on your Magento template. No app for your shoppers.',
  },
  {
    path: '/360-product-viewer',
    file: '360-product-viewer',
    cut: 2,
    name: '360 product viewer: spin, zoom and look inside',
    description:
      'A perfume bottle in the Thridify 360 product viewer. The shopper spins it a full turn, zooms into the glass, lifts the cap off and switches between bottle designs on the same model.',
    heading: 'Watch the 360 product viewer on a real product',
    durationSeconds: 15,
    uploadDate: UPLOADED,
    transcript:
      'More product photos still leave your shopper guessing. A 360 product viewer does not. They spin it around. Zoom into the glass. Lift the cap off. Every angle you have, from one 3D model. Nothing left for your shopper to guess.',
  },
  {
    path: '/ar-viewer',
    file: 'ar-viewer',
    cut: 2,
    name: 'AR viewer: from the product page to the customer’s room',
    description:
      'The AR hand-off in the Thridify viewer. One tap on the view-in-your-space button; on a laptop a QR code passes the sofa to the phone, where it opens at true scale with no app to install.',
    heading: 'Watch the AR hand-off from a product page',
    durationSeconds: 16,
    uploadDate: UPLOADED,
    transcript:
      'Will this sofa even fit in your customer’s room? Let them check it themselves. One tap on the button. On a laptop, a QR code hands it to their phone. The sofa lands at true scale, with no app to install. Your product, in their room, before they buy.',
  },
  {
    // Sandbox & live (Enterprise). A 16:9 narrated feature film, not a 1:1
    // product clip, so it renders in its own section on /features rather
    // than through <PageVideo>; the sitemap and VideoObject still come from
    // here. Source: the 17 Dec 2026 film, 720p, in the 28 Dec 2026 website cut
    // that ends on the plan name instead of a contact card.
    path: '/features',
    file: 'sandbox-to-live',
    cut: 2,
    name: 'Sandbox & live (Enterprise): build 3D experiences in a sandbox, promote them to live',
    description:
      'How Thridify Enterprise teams build and test a 3D experience in a sandbox account, connect their live account once with a pairing code, promote the experience in one click, update the same live experience later and roll an update back.',
    heading: 'Watch an experience go from sandbox to live',
    durationSeconds: 92,
    uploadDate: '2026-12-17T00:00:00+00:00',
    width: 1280,
    height: 720,
    captions: true,
    transcript:
      'No serious software team ships straight to production. Every change is built in a sandbox, tested, reviewed, and only then promoted to production. That one habit is why the apps you rely on can change every day without breaking. So why are most 3D product experiences still built straight in the live account? One wrong finish. One hotspot in the wrong place. Published by mistake, and every shopper sees it. Thridify now gives your 3D experiences the same discipline as great software. Build your experience in a sandbox account. Change finishes, variants and hotspots, and test every one, where no shopper can see it. Connect your live account once. Its owner approves the connection with a one-time pairing code. When the experience is ready, promote it. One click. It lands in your live account exactly as you built it, and stays a draft until you say go. Change it in the sandbox and promote again. The same live experience updates, so its link, its embed and its store connection keep working. And every update is backed up, so you can roll it back. Sandbox first. Then live. The way great software ships, now for your 3D experiences.',
  },
];

export function getPageVideo(path: string): PageVideo | undefined {
  return PAGE_VIDEOS.find((v) => v.path === path);
}

export const videoSrc = (v: SiteVideo) =>
  `/videos/${v.file}${v.cut ? `-v${v.cut}` : ''}.mp4`;
export const videoPoster = (v: SiteVideo) => `/videos/${v.file}.jpg`;
/** English captions (WebVTT), or null when the video has none. */
export const videoCaptions = (v: PageVideo) =>
  v.captions ? `/videos/${v.file}.en.vtt` : null;
export const VIDEO_SIZE = SIZE;

/** ISO 8601 duration, e.g. PT21S. */
export const videoDuration = (v: SiteVideo) => `PT${v.durationSeconds}S`;

/** VideoObject node for the page's JSON-LD graph. */
export function videoObjectLd(v: SiteVideo): LdNode {
  const page = `${SITE_URL}${v.path}`;
  return {
    '@type': 'VideoObject',
    '@id': `${page}#${v.id ?? 'video'}`,
    name: v.name,
    description: v.description,
    thumbnailUrl: [`${SITE_URL}${videoPoster(v)}`],
    uploadDate: v.uploadDate,
    duration: videoDuration(v),
    contentUrl: `${SITE_URL}${videoSrc(v)}`,
    width: v.width ?? SIZE,
    height: v.height ?? SIZE,
    isFamilyFriendly: true,
    ...(v.transcript ? { inLanguage: 'en', transcript: v.transcript } : {}),
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${page}#webpage` },
  };
}
