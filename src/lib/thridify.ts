/**
 * Thridify live-experience wiring for this site.
 *
 * The site dogfoods Thridify: real experiences are embedded via the
 * `<thridify-view>` web component (see components/signature/ThridifyExperience).
 * All experiences live in the connected account hello@thridify.com; some were
 * shared in from other accounts (DNV door, Merino board, Nasher luggage,
 * realistic room) via Thridify's super-admin share (additive copy under this
 * account's namespace). Preview IDs are public identifiers — safe to ship.
 */

export const THRIDIFY_ACCOUNT_ID = '9778c64430db8927b214b554a5819391'; // hello@thridify.com
export const THRIDIFY_VIEWER_URL = 'https://viewer.thridify.com';

/** Showcase accounts (CEO, 2026-11-15): public demos, videos and page embeds
 *  use the experiences built to showcase standard in these accounts, not the
 *  older store samples. Account ids are public identifiers (they are in every
 *  model URL). */
export const ACCOUNT_MOVABLE_FURNITURE = 'ba821df5e38769800893b524e86f01be'; // movablefurniture@thridify.com: sofa configurators
export const ACCOUNT_FIXED_FURNITURE = '9bf923043d31e17975a130e25ac74c6c'; // fixedfurniture@thridify.com: Atelier kitchens

/** Curated preview IDs, one per demonstrated capability / vertical.
 *  Every id here must be a live, published experience: an embed of a deleted
 *  one shows "You are not authorized to access this product" and 404s its
 *  config and poster. The hello@ "Lounge chair" (_z8ksj) was deleted in the
 *  admin on 2026-11-23 and was replaced by the Dering Lounger (issue
 *  aapastech/tyashin-platform#105); `npm test` with THRIDIFY_LIVE_CHECK=1
 *  checks every id against models.thridify.com. */
export const EXP = {
  // --- showcase experiences (see SHOWCASE accounts above) ---
  arloSofa: 'q2zws7', // Arlo Curved Sofa: fabrics, sizes, legs, cushions (movablefurniture)
  deringLounger: 'c-tyth', // Dering Lounger: arm side, base, seat, fabrics (movablefurniture)
  veronaSofa: 'txop68', // Verona Leather Sofa: leathers, sizes, arms, base (movablefurniture)
  napaKitchen: '$z6_bw', // Napa Courtyard Kitchen: looks, door style, hood, larder animation (fixedfurniture)
  flaconBottle: 'hz98_g', // Flacon Atelier perfume bottle studio (hello)
  // The Noorvale pieces in movablefurniture (Sahn rug /p/t1gp4z, Saelin lounge chair /p/x6z7cx) are
  // NOT embedded live: their lighting file is on assets.thridify.com, which only answers the admin
  // origin, so they render empty on thridify.com. The site shows stills of them (public/posters).
  velvetSofa: 'fzxh-c', // Purple Velvet Sofa: five sofa and pillow colours, plain studio backdrop (movablefurniture)
  // --- older store samples (kept for the verticals with no showcase experience yet) ---
  modernSofa: 'k5h0f_', // Store Modern Sofa (5 finishes) — flagship configure + AR
  bicycle: '8_-uco', // Store Bicycle — detailed 360° viewer
  diningTable: 'jthf23', // Store Dining Table (5 variants) — configurator
  armChair: 'lb724x', // Store Arm chair — AR
  baxterLounge: '$_xy-3', // Store Baxter Lounge Chair — viewer
  modularKitchen: '1z0_aa', // Store ModularKitchen (4 variants) — configurator
  luxuryFurniture: '37$i57', // luxury furniture (4 variants) — delivered-asset showcase
  nasherLuggage: '$_jaes', // Nasher Miles Alexandria (54 colorways) — showstopper configurator
  door: 's2dy4-', // DNV Door — doors & windows
  merinoBoard: '17ocfi', // Merino Marine Board (5 finishes) — laminates & surfaces
  realisticRoom: 'kn7ym_', // realistic room — prefab & modular structures
  robot: '5c9$25', // RobotExpressive — industrial machinery / automation
} as const;

/** The <thridify-view> viewer requires the product id (pid); preview-id alone
 *  throws "Product ID is required". Map every embedded preview id → its pid. */
export const PID_BY_PREVIEW: Record<string, string> = {
  'q2zws7': 'OPAA-ARLO',
  'c-tyth': 'OPAA-DERING',
  'txop68': 'OPAA-VERONA',
  '$z6_bw': 'ATL-NAPA',
  'hz98_g': 'FLACON-ATELIER',
  'fzxh-c': 'S3',
  'k5h0f_': 'StoreModernSofa',
  '8_-uco': '51',
  'jthf23': 'DiningTable',
  'lb724x': 'StoreArmchair',
  '$_xy-3': '105',
  '1z0_aa': '84',
  '37$i57': 'luxuryfurniture',
  '$_jaes': 'alexandria',
  's2dy4-': '07',
  '17ocfi': 'MM001',
  'kn7ym_': '903',
  '5c9$25': 'RobotExpressive',
};

/**
 * Experience Modes seam contract (THRIDIFY-EXPERIENCE-MODES-PLAN §5, Layer C).
 * The site's ONLY job is declarative: say WHICH mode a placement uses and supply
 * a poster source + a relative, sized container. The SDK owns the governor
 * (context cap, warm window, hysteresis) and the poster↔3D handoff — NONE of
 * that logic lives here. Values are inert until the new SDK engine ships.
 */
export type ThridifyMode = 'instant' | 'ready' | 'on-demand' | 'hover';

/** Local placeholder poster used until an experience's own published poster URL
 *  (models.thridify.com/<account>/<uuid>/poster/…) is wired. */
export const PLACEHOLDER_POSTER = '/models/sheen-chair-poster.webp';

/** Preview id → poster image URL. The SDK's poster↔3D handoff (§2/§5) needs a
 *  poster source per placement; the host supplies it here. Real published
 *  posters where known, local placeholder otherwise (see PLACEHOLDER_POSTER —
 *  swap in each experience's own poster as the URLs become available). */
export const POSTER_BY_PREVIEW: Record<string, string> = {
  // Showcase experiences: clean renders from the live viewer, no controls in the
  // picture (phones show them under a "View in 3D" button; public/posters).
  'q2zws7': '/posters/arlo-curved-sofa-still.jpg',
  'c-tyth': '/posters/dering-lounger-still.jpg', // clean render at the viewer's default orbit, no UI (tyashin-platform#105)
  'txop68': '/posters/verona-leather-sofa-still.jpg',
  '$z6_bw': '/posters/napa-courtyard-kitchen-still.jpg',
  'hz98_g': '/posters/flacon-perfume-bottle-still.jpg',
  'fzxh-c': '/posters/velvet-sofa-violet.jpg',
};

/** Preview id → owning account, for experiences that live outside the site's
 *  connected account. Anything not listed resolves to THRIDIFY_ACCOUNT_ID. */
export const ACCOUNT_BY_PREVIEW: Record<string, string> = {
  'q2zws7': ACCOUNT_MOVABLE_FURNITURE,
  'c-tyth': ACCOUNT_MOVABLE_FURNITURE,
  'txop68': ACCOUNT_MOVABLE_FURNITURE,
  'fzxh-c': ACCOUNT_MOVABLE_FURNITURE,
  '$z6_bw': ACCOUNT_FIXED_FURNITURE,
};

export function accountFor(previewId: string): string {
  return ACCOUNT_BY_PREVIEW[previewId] ?? THRIDIFY_ACCOUNT_ID;
}

/** Resolve the poster source for a placement, falling back to the placeholder. */
export function posterFor(previewId: string): string {
  return POSTER_BY_PREVIEW[previewId] ?? PLACEHOLDER_POSTER;
}

/** Preview id → default variant id, for experiences that should open on a
 *  specific variant when none is otherwise specified (e.g. the Store Modern
 *  Sofa's "Single Seater Chair" default rather than the full multi-seat model). */
// NOTE: the viewer matches variant-id against the variant's vId (short id shown
// in the admin "Variant Id" column), NOT the Mongo id.
export const DEFAULT_VARIANT_BY_PREVIEW: Record<string, string> = {
  'k5h0f_': 'ssc', // Store Modern Sofa → Single Seater Chair
};

/** Industry slug → live experience preview id (undefined = keep placeholder). */
export const INDUSTRY_EXPERIENCE: Record<string, string | undefined> = {
  furniture: EXP.veronaSofa, // a sofa buyers configure: leathers, sizes, arms, base (tyashin-platform#265)
  'modular-kitchens': EXP.napaKitchen,
  'doors-and-windows': EXP.door,
  'prefab-structures': EXP.realisticRoom,
  'industrial-machinery': EXP.robot, // RobotExpressive — automation/robotics stand-in
  'laminates-surfaces': EXP.merinoBoard,
  luggage: EXP.nasherLuggage, // Nasher Miles Alexandria — 54 colourways
  // sanitaryware / electronics-audio: no published experience yet → placeholder (ASSET-DEBT #31)
};
