/**
 * ScrollStory beats — the narrative data for the pinned 3D story.
 *
 * Four beats mirror the pipeline (Configure → Live price → Lead in your admin →
 * Branded quote). Each beat owns a camera move (from → to, scrubbed with the
 * scroll), an optional state change on the product (finish swap, price,
 * part callouts) and the copy + widget shown beside the product.
 *
 * Camera poses are backend-agnostic: theta/phi in degrees, radius as a
 * percentage of the framed distance (100% = the viewer's own fit). The
 * poster is rendered at START_POSE, so the model reveals with no pop.
 *
 * Prices, lead and quote values are illustrative demo values for the
 * interaction — not product claims (same rule as HeroObject).
 */

export type CameraPose = {
  /** Azimuth, degrees. 0 = front of the product; 90 = its right side. */
  theta: number;
  /** Polar angle, degrees. 90 = eye level; smaller = looking down. */
  phi: number;
  /** Distance, % of the framed distance. */
  radius: number;
};

export type BeatId = 'configure' | 'price' | 'quote' | 'bom';

export type Beat = {
  id: BeatId;
  step: string;
  title: string;
  /** ≤ 10 words — same budget as the PipelineStrip nodes. */
  copy: string;
  /** ≤ 16 words — one supporting line. */
  detail: string;
  camera: { from: CameraPose; to: CameraPose };
  /** Product state once this beat is reached (end state of the beat). */
  state: SceneState;
};

export type SceneState = {
  /** glTF material-variant name (KHR_materials_variants). */
  variant: string;
  /** Live price shown in the price widget, USD. */
  price: number;
  /** Whether the part callouts (hotspots) are shown. */
  callouts: boolean;
};

export const START_POSE: CameraPose = { theta: 0, phi: 75, radius: 105 };

/** Finishes offered in the Configure beat. `variant` = glTF variant name;
 *  each variant also re-stains the frame (walnut → black ash). */
export const FINISHES = [
  { name: 'Mango velvet', frame: 'Walnut', swatch: '#F13400', variant: 'Mango Velvet', price: 1269 },
  { name: 'Peacock velvet', frame: 'Black ash', swatch: '#1F5C6B', variant: 'Peacock Velvet', price: 1349 },
] as const;

export const INITIAL_STATE: SceneState = {
  variant: FINISHES[0].variant,
  price: FINISHES[0].price,
  callouts: false,
};

const P1: CameraPose = { theta: -34, phi: 70, radius: 96 };
const P2: CameraPose = { theta: 28, phi: 68, radius: 100 };
const P3: CameraPose = { theta: 52, phi: 60, radius: 112 };
const P4: CameraPose = { theta: 128, phi: 72, radius: 90 };

export const BEATS: Beat[] = [
  {
    id: 'configure',
    step: '01',
    title: 'Configure',
    copy: 'Buyers build their exact product.',
    detail: 'Finish, frame and hardware — every option live, in 3D, in the browser.',
    camera: { from: START_POSE, to: P1 },
    state: { variant: FINISHES[1].variant, price: FINISHES[0].price, callouts: false },
  },
  {
    id: 'price',
    step: '02',
    title: 'Live price',
    copy: 'Every change reprices instantly.',
    detail: 'No spreadsheet, no callback. The number moves with the buyer.',
    camera: { from: P1, to: P2 },
    state: { variant: FINISHES[1].variant, price: FINISHES[1].price, callouts: false },
  },
  {
    id: 'quote',
    step: '03',
    title: 'Lead in your admin',
    copy: 'Every configuration lands as a lead.',
    detail: 'Contact, product and the exact build arrive in your admin, with a link to share.',
    camera: { from: P2, to: P3 },
    state: { variant: FINISHES[1].variant, price: FINISHES[1].price, callouts: false },
  },
  {
    id: 'bom',
    step: '04',
    title: 'Branded quote',
    copy: 'Send a branded quote in a click.',
    detail: 'Built from the lead with your line items, taxes, notes and logo. Sent by email or WhatsApp.',
    camera: { from: P3, to: P4 },
    state: { variant: FINISHES[1].variant, price: FINISHES[1].price, callouts: true },
  },
];

/** Lead card (beat 03). What lands in admin when the shopper finishes:
 *  contact, product, the full configuration and a share link. No price or
 *  lead time is claimed on the lead (thridify-be#589). */
export const LEAD = {
  ref: 'L-2481',
  status: 'new lead',
  lines: [
    ['Contact', 'Name · email · phone'],
    ['Product', 'Lounge chair'],
    ['Build', 'Peacock velvet / black ash'],
  ],
  last: ['Share link', 'Included'],
} as const;

/** Branded quote the brand builds from the lead and sends (beat 04). */
export const QUOTE = { ref: 'Q-2481', channel: '→ email · WhatsApp' } as const;

/** Quote line items (beat 04): the buyer's chosen options, as the brand
 *  lists them on the quote. `code` is the option group and maps 1:1 to the
 *  callouts on the model. Not a bill of materials: there is no BOM, part
 *  code or factory export (thridify-be#589), so the site does not claim one. */
export const BOM = [
  { code: 'Fabric', part: 'Peacock velvet', qty: '+$80' },
  { code: 'Frame', part: 'Black ash', qty: 'incl.' },
  { code: 'Hardware', part: 'Brushed steel', qty: 'incl.' },
  { code: 'Size', part: 'Standard', qty: 'incl.' },
] as const;

/** Part callouts anchored on the model (beat 04). Positions are in model
 *  space (metres); normals face the product's right side, which the camera
 *  orbits during the BOM beat, so every callout stays facing the camera. */
export const CALLOUTS = [
  { id: 'fabric', code: 'Fabric', label: 'Peacock velvet', position: '0.18 0.43 0.17', normal: '1 0.3 0.5' },
  { id: 'frame', code: 'Frame', label: 'Black ash', position: '0.25 0.56 -0.275', normal: '0.6 0 -0.8' },
  { id: 'hardware', code: 'Hardware', label: 'Brushed steel', position: '0.26 0.22 0.10', normal: '1 -0.1 0.3' },
] as const;
