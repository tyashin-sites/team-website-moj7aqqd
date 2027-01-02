/**
 * Content for the three search terms each owned by ONE page
 * (aapastech/tyashin-platform#265):
 *
 *   "3d product viewer"               -> /glossary/3d-product-viewer
 *   "3d furniture configurator"       -> /industries/furniture
 *   "3d product configurator shopify" -> /integrations/shopify
 *
 * The "best ..." and "what's new ..." versions of each term are SECTIONS on
 * the owning page, never pages of their own: near-identical pages would
 * compete with each other. Do not add /3d-furniture-configurator.
 *
 * Rules: only what the product does today, no customers, figures, reviews or
 * plan prices, no competitor claims. Dated lines need a public source (named
 * in the comment beside them).
 *
 * No imports on purpose: tests/priority-terms.test.mjs runs this directly.
 */

/** The date the three pages were last rewritten. Also their sitemap lastmod. */
export const PRIORITY_PAGES_REVIEWED = '2027-01-02';

/** Owning page and the exact link text other pages use for it. */
export const TERM_LINKS = {
  viewer: { href: '/glossary/3d-product-viewer', anchor: '3D product viewer' },
  furniture: { href: '/industries/furniture', anchor: '3D furniture configurator' },
  shopify: { href: '/integrations/shopify', anchor: '3D product configurator for Shopify' },
} as const;

export type GuideLink = { label: string; href: string };
export type ChecklistRow = { check: string; why: string; test: string };
export type NewsItem = { when: string; text: string; link?: GuideLink };
export type Faq = { q: string; a: string };

// ── /glossary/3d-product-viewer ────────────────────────────────────────────

export const VIEWER_PAGE = {
  title: '3D Product Viewer: What It Is and How to Add One',
  h1: '3D product viewer',
  liveCaption: 'This is a live 3D product viewer. Drag to turn the sofa, pinch or scroll to zoom, and open Customize to change its colour.',

  compare: {
    heading: '3D product viewer vs 360 spin photos vs video',
    intro:
      'All three show a product from more than one side. They differ in what the shopper can do and in what you can reuse later.',
    columns: ['3D product viewer', '360 spin photos', 'Video'],
    rows: [
      { label: 'What it is', cells: ['One 3D model drawn live in the browser', 'A set of photos taken around the product', 'A recorded clip'] },
      { label: 'What the shopper controls', cells: ['Any angle and any zoom', 'One ring of angles, at one height', 'Play and pause'] },
      { label: 'Look underneath or inside', cells: ['Yes', 'Only if it was photographed', 'Only if it was filmed'] },
      { label: 'Change colour or finish', cells: ['Yes, on the same model', 'A new photo set for each finish', 'A new clip for each finish'] },
      { label: 'View in the room with AR', cells: ['Yes, from the same model', 'No', 'No'] },
      { label: 'Notes pinned to a part', cells: ['Yes, hotspots stay on the part as it turns', 'No', 'No'] },
      { label: 'What you need to make it', cells: ['A 3D model of the product', 'A turntable photo shoot', 'A video shoot or a render'] },
      { label: 'Best when', cells: ['Shoppers need to inspect, compare finishes or check fit', 'The product has one finish and you already have the photos', 'You want to tell a story, not let people inspect'] },
    ],
  },

  howTo: {
    heading: 'How to add a 3D product viewer to your website',
    intro: 'The steps are the same on every platform. Only step 3 changes.',
    steps: [
      {
        name: 'Get a 3D model of the product',
        text: 'You need a GLB file for the browser and Android, and a USDZ file for AR on iPhone. Use files you already have, or have them made from photos and dimensions.',
        links: [{ label: '3D modelling service', href: '/services/3d-modelling' }],
      },
      {
        name: 'Upload it and check it',
        text: 'Upload the model to Thridify. Check one known dimension against your spec sheet, and check the colour against a real sample.',
        links: [],
      },
      {
        name: 'Add the viewer to your store',
        text: 'Follow the page for your platform. Any other website takes a short embed snippet.',
        links: [
          { label: 'Shopify', href: '/integrations/shopify' },
          { label: 'WooCommerce', href: '/integrations/woocommerce' },
          { label: 'Wix', href: '/integrations/wix' },
          { label: 'WordPress', href: '/integrations/wordpress' },
        ],
      },
      {
        name: 'Put it where the photos are',
        text: 'Place the viewer in the main product gallery. A viewer behind a separate tab or far down the page gets little use.',
        links: [],
      },
      {
        name: 'Test it on a phone',
        text: 'Open the page on a phone using mobile data, not Wi-Fi. Turn the product, zoom in, then try AR on one iPhone and one Android phone.',
        links: [{ label: 'Device compatibility', href: '/device-compatibility' }],
      },
    ],
  },

  best: {
    heading: 'What makes the best 3D product viewer',
    intro: 'Vendors describe viewers in similar words. These five checks separate them, and you can run each one yourself.',
    points: [
      {
        name: 'It loads fast on mobile data',
        text: 'A picture of the product should show at once, with the 3D model arriving behind it. Ask how the model and its textures are compressed. Thridify compresses shapes with Draco and textures with KTX2.',
      },
      {
        name: 'It supports GLB and USDZ',
        text: 'GLB runs in browsers and in AR on Android. USDZ runs AR on iPhone and iPad. Both should come from one source model, so they never differ. Thridify exports both.',
      },
      {
        name: 'AR opens without an app',
        text: 'The shopper taps one button and the product stands in their room at true size. Nothing is installed. On a laptop, a QR code carries the same product to their phone.',
      },
      {
        name: 'It has hotspots',
        text: 'A hotspot is a note fixed to one part of the model, such as a hinge or a seam. It stays on that part as the product turns.',
      },
      {
        name: 'It changes finishes',
        text: 'Colours and materials switch on the same model. A product in ten finishes is one model, not ten.',
      },
    ],
  },

  whatsNew: {
    heading: 'What’s new in 3D product viewers',
    items: [
      {
        // Apple, Safari 26.0 release notes (released 15 September 2025); web.dev
        // "WebGPU is now supported in major browsers".
        when: 'September 2025',
        text: 'Safari 26 turned on WebGPU on iPhone, iPad and Mac. WebGPU is a newer way for a browser to draw 3D, and all the major browsers now have it. Most product viewers, Thridify’s included, still draw with WebGL, which every browser supports.',
      },
      {
        // webkit.org, "A step into the spatial web: the HTML model element in
        // Apple Vision Pro" (visionOS 26).
        when: '2025',
        text: 'Safari on Apple Vision Pro can show a USDZ file with the HTML model element, as an object with real depth. Other browsers show a flat fallback, so a normal viewer is still needed on every page.',
      },
      {
        // thridify-fe 12.66.3, released 28 December 2026.
        when: 'December 2026',
        text: 'In Thridify’s viewer, if 3D cannot start on a device, the product picture now stays in place. The shopper never sees an empty box.',
      },
    ] as NewsItem[],
  },

  faqs: [
    {
      q: 'What is a 3D product viewer?',
      a: 'A 3D product viewer is an interactive 3D model on a product page. The shopper turns it, zooms in and looks at it from any angle, in the browser, with nothing to install.',
    },
    {
      q: 'Is a 3D product viewer the same as a 360 viewer?',
      a: 'People use both names for the same idea. The technical difference is that 360 spin photos replay pictures along one ring, while a 3D product viewer draws a real model, so the camera can go anywhere and the same model can open in AR.',
    },
    {
      q: 'What file format does a 3D product viewer use?',
      a: 'GLB, the single-file form of glTF, is the standard for browsers and for AR on Android. AR on iPhone and iPad uses USDZ.',
    },
    {
      q: 'Will a 3D product viewer slow down my page?',
      a: 'Not if it is set up well. A picture should load first and the model after it, and the model should be compressed. Test on a phone using mobile data before you go live.',
    },
    {
      q: 'Do shoppers need an app?',
      a: 'No. The viewer runs in the browser. AR uses the viewer built into the phone: AR Quick Look on iPhone and Scene Viewer on Android.',
    },
    {
      q: 'Can I add a 3D product viewer to Shopify, WooCommerce, Wix or WordPress?',
      a: 'Yes. Thridify has a Shopify app and a WooCommerce plugin, and works on Wix, WordPress and other websites with an embed.',
    },
  ] as Faq[],
} as const;

// ── /industries/furniture ──────────────────────────────────────────────────

export const FURNITURE_GUIDE = {
  choose: {
    heading: 'How to choose the best 3D furniture configurator',
    intro:
      'The best 3D furniture configurator for you is the one that passes these checks on your own products. Ask any vendor to show each one on a piece from your range.',
    rows: [
      {
        check: 'Fabric and finish look like the swatch',
        why: 'Buyers choose furniture by colour and texture. A finish that looks wrong on screen comes back as a return.',
        test: 'Hold a real swatch next to the screen, in daylight.',
      },
      {
        check: 'Options match your store variants',
        why: 'The cart has to hold the exact build on screen.',
        test: 'Build one product, add it to the cart and read the order line.',
      },
      {
        check: 'The price follows each choice',
        why: 'A buyer who sees the price late often leaves.',
        test: 'Change the size, then the fabric, and watch the price.',
      },
      {
        check: 'Sizes and modules can change',
        why: 'Sofas and storage are sold in sizes and sections, not only in colours.',
        test: 'Switch a sofa between its sizes and check that each looks right.',
      },
      {
        check: 'AR opens without an app, at true size',
        why: '"Will it fit?" is the question that stops most furniture orders.',
        test: 'Place a sofa in a room and measure it against a tape.',
      },
      {
        check: 'It loads on a phone using mobile data',
        why: 'Most shoppers browse on a phone, away from Wi-Fi.',
        test: 'Open the page on mobile data and time the first view.',
      },
      {
        check: 'It works on the store you already run',
        why: 'Moving to a new store platform for one feature is rarely worth it.',
        test: 'Ask for a live store on your platform that you can open yourself.',
      },
      {
        check: 'You own the 3D files',
        why: 'You will reuse the models for pictures, marketplaces and catalogues.',
        test: 'Ask for the GLB and USDZ files of one product.',
      },
    ] as ChecklistRow[],
  },
  whatsNew: {
    heading: 'What’s new in furniture configurators',
    intro: 'Four changes are worth knowing about when you compare tools today.',
    items: [
      {
        when: 'Models',
        text: 'A first 3D model can start from product photos. You upload photos, answer a short brief, and review the model before it is published.',
        link: { label: 'Photo to 3D model', href: '/photo-to-3d-model' },
      },
      {
        when: 'Rooms',
        text: 'Configurators no longer stop at one product. A buyer can build a whole room from the catalogue at true scale, or open a styled room where each piece can be bought.',
        link: { label: '3D room visualizer', href: '/room-visualizer' },
      },
      {
        when: 'Price',
        text: 'Each option can carry its own price, so the buyer sees the figure for the exact build while they choose.',
        link: { label: 'Price configurator', href: '/price-configurator' },
      },
      {
        when: 'Materials',
        text: 'Fabrics, leathers and wood finishes sit in one shared library. A new finish is added once and used on every product.',
        link: { label: 'Material library', href: '/material-library' },
      },
    ] as NewsItem[],
  },
} as const;

// ── /integrations/shopify ──────────────────────────────────────────────────

export const SHOPIFY_GUIDE = {
  title: '3D Product Configurator for Shopify, with AR',
  choose: {
    heading: 'How to choose the best 3D product configurator for Shopify',
    intro:
      'Shopify apps in this category look alike on their listings. Install the free plan of each one you are considering and run these checks on one real product.',
    rows: [
      {
        check: 'It installs without theme code',
        why: 'Edited theme files break when the theme updates.',
        test: 'Look for an app embed or theme blocks in the theme editor.',
      },
      {
        check: 'It finds your products by itself',
        why: 'Renaming a catalogue to suit an app is slow and easy to get wrong.',
        test: 'Check that it matches by SKU, handle, product ID or title.',
      },
      {
        check: 'Options change the model live',
        why: 'That is what makes it a configurator and not only a viewer.',
        test: 'Switch a finish and a variant on the product page.',
      },
      {
        check: 'AR works on iPhone and Android',
        why: 'Your shoppers use both.',
        test: 'Tap the AR button on one of each. Nothing should need installing.',
      },
      {
        check: 'Pages without 3D stay light',
        why: 'Store speed affects every product, not only the 3D ones.',
        test: 'Open a product with no 3D model and check what the app loads.',
      },
      {
        check: 'It shows which orders followed a 3D view',
        why: 'You need to know whether 3D is paying for itself.',
        test: 'Look for a report that compares orders with and without a 3D or AR view.',
      },
      {
        check: 'It works with your theme',
        why: 'Galleries differ from theme to theme.',
        test: 'Try it on a copy of your live theme before you publish.',
      },
    ] as ChecklistRow[],
  },
  whatsNew: {
    heading: 'What’s new in the app',
    /** The App Store listing shows a launch date and no release notes (read
     *  2 January 2027). Add a line here only with a date the listing or a
     *  published release note shows. */
    items: [
      {
        when: '30 October 2026',
        text: 'Thridify 3D-AR-Configurator launched on the Shopify App Store.',
      },
    ] as NewsItem[],
    today: 'On the listing today: the 3D viewer, AR on iPhone and Android, the live configurator, 3D badges on collection cards, and the report of orders that followed a 3D or AR view.',
  },
} as const;
