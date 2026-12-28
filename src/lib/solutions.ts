/**
 * SOLUTIONS — the one list of what a visitor can do with Thridify, grouped by
 * the job they came to get done.
 *
 * Solutions vs features (the split the whole site follows):
 *  - A SOLUTION is a page about one job, named the way a buyer searches for
 *    it ("AR viewer", "price configurator"). Each has its own URL and is
 *    listed here.
 *  - A FEATURE is a capability inside the product. Features are listed by
 *    pillar in lib/features.ts and shown on /features, which links back to
 *    the solution page that uses them.
 *
 * Read by: the header Solutions menu, the mobile menu, the /solutions hub,
 * the footer check in tests and /llms.txt. A page that is not listed here is
 * not in the menu, so add it here first.
 *
 * Plain data, no imports, so client components can read it.
 */

export type Solution = {
  /** Root-relative path of the page. */
  href: string;
  /** Menu label. */
  label: string;
  /** One line under the label in the menu and on the hub (max ~70 chars). */
  blurb: string;
  /** Longer line for /solutions and llms.txt. */
  summary: string;
  /** Shown as a small tag beside the label. */
  tag?: string;
};

export type SolutionGroup = {
  id: 'create' | 'sell' | 'rooms' | 'scale';
  /** Column heading in the menu. */
  title: string;
  /** What the group is for, shown on the hub. */
  lead: string;
  items: Solution[];
};

export const SOLUTION_GROUPS: SolutionGroup[] = [
  {
    id: 'create',
    title: 'Get into 3D',
    lead: 'Turn the catalogue you have into 3D models and materials you can publish.',
    items: [
      {
        href: '/photo-to-3d-model',
        label: 'Photo to 3D model',
        blurb: 'Upload product photos, get a 3D model to review.',
        summary:
          'Create 3D model: upload photos of a product, answer a short brief, and Thridify builds a 3D model you review and publish.',
      },
      {
        href: '/text-to-3d-model',
        label: 'Text to 3D model',
        blurb: 'Sizes, materials and options, written in plain words.',
        summary:
          'How a written brief (dimensions, materials, finishes, options) drives the 3D model, and why a product model also needs at least one photo.',
      },
      {
        href: '/services/3d-modelling',
        label: '3D Modelling Service',
        blurb: 'Our 3D studio models your catalogue for you.',
        summary:
          'Done-for-you 3D modelling by the Thridify studio: photoreal, AR-ready glTF/GLB and USDZ assets from your photos, drawings or CAD.',
      },
      {
        href: '/material-library',
        label: 'Central Material Library',
        blurb: 'One library of materials and finishes for every product.',
        summary:
          'A central library of materials and finish designs, your own plus a public library of ready-made ones, applied across every product.',
      },
    ],
  },
  {
    id: 'sell',
    title: 'Sell on the product page',
    lead: 'What the shopper sees and uses on your product page.',
    items: [
      {
        href: '/360-product-viewer',
        label: '360° Viewer',
        blurb: 'Spin, zoom and look closely, from any angle.',
        summary:
          'A 360° and 3D product viewer: free orbit, zoom and hotspots on a real 3D model, in the product page gallery.',
      },
      {
        href: '/ar-viewer',
        label: 'AR Viewer',
        blurb: 'The product in the shopper’s room, with no app.',
        summary:
          'App-free AR: shoppers place the product in their own room at true scale from the browser.',
      },
      {
        href: '/3d-product-configurator',
        label: 'Product Configurator',
        blurb: 'Finish, size, parts and modules, changed live in 3D.',
        summary:
          'A no-code 3D product configurator: shoppers change finish, size and modules on a live 3D model and send the exact build as a lead.',
      },
      {
        href: '/product-personalizer',
        label: 'Product Personalizer',
        blurb: 'Shoppers add their own text, image or sticker.',
        summary:
          'Product personalization on the 3D model: shoppers add their own text, image or sticker in the areas you allow and see it on the product.',
      },
      {
        href: '/price-configurator',
        label: 'Price Configurator',
        blurb: 'The price follows every option the shopper picks.',
        summary:
          'A price that follows the configuration: every option carries its own price, so the shopper sees the figure for the exact build.',
      },
    ],
  },
  {
    id: 'rooms',
    title: 'Sell the whole room',
    lead: 'Several products together, in a space the shopper recognises.',
    items: [
      {
        href: '/room-visualizer',
        label: 'Room Planner',
        blurb: 'Build a room from your catalogue, at true scale.',
        summary:
          'The 3D Room Visualizer and planner: shoppers and sales teams compose a whole room from the catalogue at true scale, then view it in AR.',
      },
      {
        href: '/shop-the-look',
        label: 'Shop the Look',
        blurb: 'Styled rooms where every product can be bought.',
        summary:
          'Shop the Look: brand-curated 3D rooms where each product is shoppable, hosted on your account.',
      },
    ],
  },
  {
    id: 'scale',
    title: 'Content and teams',
    lead: 'Marketing content from the same 3D models, and a safe way for large teams to ship.',
    items: [
      {
        href: '/3d-product-rendering',
        label: 'Image & Video Renders',
        blurb: 'Product images and short videos from your 3D models.',
        summary:
          'Product images and short videos made from your 3D models: studio stills, transparent cut-outs, lifestyle scenes and short clips, without a photoshoot.',
      },
      {
        href: '/3d-product-visualization',
        label: '3D Product Visualization',
        blurb: 'One model for the viewer, AR, renders and video.',
        summary:
          '3D product visualization: what one accurate model gives you across the product page, AR, stills and video.',
      },
      {
        href: '/sandbox-environment',
        label: 'Sandbox & Live',
        blurb: 'Build and test in a sandbox, promote to live in one click.',
        summary:
          'A sandbox account for Enterprise teams: build and test 3D experiences where no shopper sees them, then promote them to the live account in one click.',
        tag: 'Enterprise',
      },
    ],
  },
];

export const ALL_SOLUTIONS: Solution[] = SOLUTION_GROUPS.flatMap((g) => g.items);

export function getSolution(href: string): Solution {
  const s = ALL_SOLUTIONS.find((x) => x.href === href);
  if (!s) throw new Error(`Unknown solution: ${href}`);
  return s;
}

/** Path of the hub page and the nav item that opens the menu. */
export const SOLUTIONS_PATH = '/solutions';

/** Links under the menu columns. */
export const SOLUTIONS_MENU_FOOTER = [
  { href: SOLUTIONS_PATH, label: 'All solutions' },
  { href: '/platform', label: 'Platform overview' },
  { href: '/features', label: 'Every feature' },
  { href: '/integrations', label: 'Integrations' },
];
