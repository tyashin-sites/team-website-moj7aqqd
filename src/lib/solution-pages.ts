import { SITE_URL, ORG_ID } from '@/lib/schema';
import type { LdNode } from '@/lib/knowledge-graph';
import { EXP } from '@/lib/thridify';

/**
 * Content for the solution pages rendered by <SolutionPage>.
 *
 * WRITING RULES for this file (the site's No-Faking rule, applied here):
 *  - Describe what the product does today, as the admin and viewer do it.
 *    Each page was checked against the product on 28 Dec 2026.
 *  - No prices, plan names or limits, except "Enterprise" where a feature is
 *    Enterprise-only. Plan details live inside the product.
 *  - No new numbers or results. Canonical metrics only (lib/industries.ts),
 *    and none are used here.
 *  - Say where a feature stops ("notes"). A page that hides the limit loses
 *    the reader at the demo.
 *  - "Create 3D model" needs at least one photo. Never write that Thridify
 *    makes a product model from text alone.
 */

export type SolutionMedia =
  | { kind: 'experience'; previewId: string; label: string; caption: string }
  | {
      kind: 'clip';
      /** Basename in /public/videos: <file>.mp4 and <file>.jpg. Silent screen film. */
      file: string;
      name: string;
      description: string;
      caption: string;
      durationSeconds: number;
      uploadDate: string;
      width: number;
      height: number;
    }
  | { kind: 'film'; pageVideoPath: string; caption: string }
  | { kind: 'stills'; images: { src: string; alt: string }[]; caption: string }
  | { kind: 'sheet'; title: string; rows: { k: string; v: string }[]; caption: string };

export type SolutionPageContent = {
  path: string;
  /** <title>. */
  title: string;
  description: string;
  keywords: string[];
  /** Name in JSON-LD (WebPage, Service). */
  schemaName: string;
  serviceType: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /** Small print under the buttons: who can use it today. */
  availability?: string;
  media: SolutionMedia;
  definition: { heading: string; body: string[] };
  steps: { eyebrow: string; heading: string; lead?: string; items: { t: string; b: string }[] };
  features: { eyebrow: string; heading: string; items: { t: string; b: string }[] };
  uses: {
    heading: string;
    items: { t: string; b: string; href?: string; linkLabel?: string }[];
  };
  notes: { heading: string; items: string[] };
  faqHeading: string;
  faqs: { q: string; a: string }[];
  /** hrefs from lib/solutions.ts. */
  related: string[];
  cta: { eyebrow: string; heading: string };
  /** Shown as "Last reviewed". */
  updated: string;
};

const UPDATED = '2026-12-28';

/** VideoObject for a page's silent screen film. */
export function clipLd(path: string, m: Extract<SolutionMedia, { kind: 'clip' }>): LdNode {
  const page = `${SITE_URL}${path}`;
  return {
    '@type': 'VideoObject',
    '@id': `${page}#video`,
    name: m.name,
    description: m.description,
    thumbnailUrl: [`${SITE_URL}/videos/${m.file}.jpg`],
    uploadDate: m.uploadDate,
    duration: `PT${m.durationSeconds}S`,
    contentUrl: `${SITE_URL}/videos/${m.file}.mp4`,
    width: m.width,
    height: m.height,
    isFamilyFriendly: true,
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${page}#webpage` },
  };
}

const CREATE_AVAILABILITY =
  'Create 3D model is switched on account by account. Start free or book a demo and ask us to turn it on for yours.';

export const SOLUTION_PAGES: SolutionPageContent[] = [
  // ───────────────────────────────────────────────────────────── photo to 3D
  {
    path: '/photo-to-3d-model',
    title: 'Photo to 3D Model for Products',
    description:
      'Turn product photos into a 3D model. Upload your photos, answer a short brief, see the price first, then review and publish the model in Thridify.',
    keywords: [
      'photo to 3D model',
      'image to 3D model',
      'picture to 3D model',
      'convert photo to 3D model',
      '2D image to 3D model',
      '3D model from photos',
      'product photo to 3D',
    ],
    schemaName: 'Photo to 3D Model',
    serviceType: '3D model creation from product photos',
    eyebrow: 'Photo to 3D model',
    h1: 'Turn the product photos you already have into a 3D model.',
    lead: 'Upload your photos, answer a short set of questions about the product, and Thridify builds the 3D model. You see the price before the work starts and the model before anything goes live.',
    availability: CREATE_AVAILABILITY,
    media: {
      kind: 'experience',
      previewId: EXP.velvetSofa,
      label: 'velvet sofa',
      caption: 'A finished model in the Thridify viewer. Drag it to turn it around, then open Customize to change the colour.',
    },
    definition: {
      heading: 'What photo to 3D model means here',
      body: [
        'Photo to 3D model is the making of a 3D model of a real product from photographs of it. In Thridify the feature is called Create 3D model. You upload between one and twelve photos, fill in a brief about sizes, materials and options, and approve a quote. An AI assistant then builds the model, you check a preview, ask for changes in a chat, and publish the result as a product in your account.',
        'It is built for products you sell, so the aim is a model that matches what ships. That is why it asks for measurements and materials as well as pictures.',
      ],
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'From photos to a published product in five steps.',
      items: [
        {
          t: 'Add your photos',
          b: 'Show the whole product from the front, the side, the back and a three-quarter view, plus a close-up of the material and of any logo or hardware. A plain background and good light help. One photo is the minimum. Three to six give a much closer match.',
        },
        {
          t: 'Fill in the brief',
          b: 'Name the product, say what it is, and give its width, height and depth. List what each part is made of, the finishes and sizes you sell, and the parts a customer can change. You can attach a spec sheet or drawing as a PDF, a link to the product page, swatch photos and a short video.',
        },
        {
          t: 'See the price first',
          b: 'You get a quote in credits before the job starts. You pay the actual cost of the job, and credits that are not used are released when it ends.',
        },
        {
          t: 'Review it and ask for changes',
          b: 'Open the draft in a preview and look at it from every side. If something is off, say so in the chat, in plain words. A change that would cost more is quoted before it is made.',
        },
        {
          t: 'Publish',
          b: 'The model becomes a product in your Thridify account. From there it works like any other: in the 3D viewer, in AR, in a configurator and in your store through the plugin or embed.',
        },
      ],
    },
    features: {
      eyebrow: 'What you get',
      heading: 'A model made to be sold from.',
      items: [
        {
          t: 'Real sizes',
          b: 'The model is built to the width, height and depth you give, so it stands at true scale when a shopper places it in their room with AR.',
        },
        {
          t: 'Your finishes and options',
          b: 'The finishes, sizes and changeable parts you list in the brief are part of the job, so shoppers can switch between them on the finished product.',
        },
        {
          t: 'Parts that move',
          b: 'Tell it which doors open, which drawers slide or what reclines, and add a short video if you have one. Movement is part of the brief.',
        },
        {
          t: 'The sides your photos missed',
          b: 'The brief asks what the back, the sides and the underside look like, so the model is not left blank where the camera did not go.',
        },
        {
          t: 'A chat that keeps the history',
          b: 'Every question, answer and change request sits in one thread beside the preview. The assistant is an AI and says so. Check the preview before you publish.',
        },
        {
          t: 'No 3D software',
          b: 'You never open a modelling tool. Photos, a form and a chat are the whole job on your side.',
        },
      ],
    },
    uses: {
      heading: 'Who uses photo to 3D',
      items: [
        {
          t: 'Furniture and home brands',
          b: 'with a catalogue of photographed pieces and no 3D files.',
          href: '/industries/furniture',
          linkLabel: 'Furniture',
        },
        {
          t: 'Stores adding products every month',
          b: 'that cannot wait for a studio slot for each new piece.',
        },
        {
          t: 'Teams testing 3D on a few products',
          b: 'before deciding how much of the catalogue to move.',
        },
        {
          t: 'Brands with a mixed catalogue.',
          b: 'Simple pieces go through Create 3D model, and hero pieces go to the studio.',
          href: '/services/3d-modelling',
          linkLabel: '3D Modelling Service',
        },
      ],
    },
    notes: {
      heading: 'What to expect',
      items: [
        'It needs at least one photo of the real product. A written description alone is not enough to match a product you sell.',
        'An AI builds the model, and AI can get details wrong. The review step exists for that reason: look closely before you publish.',
        'Before a job starts you confirm that the product and the photos are yours to use.',
        'For a hero product, a mechanism that has to be exact or a piece that exists only as CAD, our 3D studio is the better route.',
      ],
    },
    faqHeading: 'Photo to 3D, answered.',
    faqs: [
      {
        q: 'Can I make a 3D model from a single photo?',
        a: 'Yes. One photo is the minimum Thridify needs to start. The match is much closer with three to six photos that show the front, the side, the back and a three-quarter view, plus a close-up of the material.',
      },
      {
        q: 'What kind of photos work best?',
        a: 'Photos that show the whole product on a plain background in good light, with nothing else in the frame. Cropped products and busy backgrounds make the result worse. Add a close-up of the material and of any logo or hardware.',
      },
      {
        q: 'How is the price worked out?',
        a: 'Each job is quoted in credits before it starts, based on what the product is. You pay the actual cost of the job, and credits that were held but not used are released when it ends.',
      },
      {
        q: 'Is the model made by AI or by a person?',
        a: 'By an AI assistant, which builds the model and answers in the job chat. It tells you it is an AI. If you want a model built and checked by 3D artists, use the 3D Modelling Service.',
      },
      {
        q: 'What can I do with the model afterwards?',
        a: 'It is published as a product in your Thridify account, so it runs in the 3D viewer, in app-free AR and in a configurator, and it reaches your store through the Thridify plugin or embed.',
      },
      {
        q: 'How is this different from the 3D Modelling Service?',
        a: 'Create 3D model is self-serve: you upload photos and a brief and review the result yourself. The 3D Modelling Service is done for you by the Thridify studio, from photos, drawings or CAD, and suits hero products and complex pieces.',
      },
    ],
    related: ['/text-to-3d-model', '/services/3d-modelling', '/material-library', '/360-product-viewer'],
    cta: {
      eyebrow: 'Start with one product',
      heading: 'Pick a product you have good photos of, and see it in 3D.',
    },
    updated: UPDATED,
  },

  // ────────────────────────────────────────────────────────────── text to 3D
  {
    path: '/text-to-3d-model',
    title: 'Text to 3D Model for Real Products',
    description:
      'What text to 3D can and cannot do for a product you sell. In Thridify a written brief of sizes, materials and options drives the model, with at least one photo.',
    keywords: [
      'text to 3D model',
      'text to 3D',
      'AI 3D model generator',
      'description to 3D model',
      'prompt to 3D model',
      'AI 3D model from text',
      'text to 3D for ecommerce',
    ],
    schemaName: 'Text to 3D Model',
    serviceType: '3D model creation from a written product brief',
    eyebrow: 'Text to 3D model',
    h1: 'Describe the product in plain words. Add one photo. Get the model.',
    lead: 'A prompt can invent a chair. It cannot know your chair. Thridify reads a written brief of sizes, materials, finishes and options, and uses at least one photo to make sure the model matches the product you ship.',
    availability: CREATE_AVAILABILITY,
    media: {
      kind: 'sheet',
      title: 'An example brief',
      rows: [
        { k: 'Product name', v: 'Oak 2-door sideboard' },
        { k: 'Size', v: '160 cm wide, 78 cm tall, 45 cm deep. Height includes the legs.' },
        { k: 'Made of', v: 'Body: oak veneer, matte. Handles: brass, brushed.' },
        { k: 'Finishes we sell', v: 'Natural oak, smoked oak, black.' },
        { k: 'Customer can change', v: 'Handles: brass bar or black knob.' },
        { k: 'What moves', v: 'Both doors open outwards. Handles on the inner edges.' },
        { k: 'Back and underside', v: 'Plain white back panel. Legs are the same at the back.' },
        { k: 'Shown first', v: 'Natural oak with brass handles.' },
      ],
      caption: 'The questions Create 3D model asks, filled in for a sideboard. Photos go alongside.',
    },
    definition: {
      heading: 'What text to 3D means, and where it stops',
      body: [
        'Text to 3D model is the making of a 3D model from a written description. General text-to-3D tools turn a prompt into a plausible object. That works for a game prop or a concept sketch, where any good-looking chair will do.',
        'A product page is different, because the model has to be the thing the customer receives. So Thridify does not build product models from text alone. Its Create 3D model feature takes your description as a structured brief and needs at least one photo of the real product. The words carry what a photo cannot show: exact sizes, what each part is made of, which finishes you sell and what a customer can change.',
      ],
    },
    steps: {
      eyebrow: 'What to write',
      heading: 'Six things the words settle.',
      lead: 'None of this needs 3D vocabulary. Write it the way you would explain the product to a new salesperson.',
      items: [
        {
          t: 'Size',
          b: 'Width, height and depth in centimetres or inches, with a note on how you measured. If you do not know a size, you can say so.',
        },
        {
          t: 'Materials, part by part',
          b: 'Name each part and what it is made of, and say whether it is shiny, brushed, satin or matte. For glass, say clear, frosted, tinted or patterned.',
        },
        {
          t: 'Finishes and sizes you sell',
          b: 'List every colour or finish by the name your customers see, and add a swatch photo for each if you have one. List the sizes too.',
        },
        {
          t: 'What a customer can change',
          b: 'Handles, legs, arms, tops: name the part and the choices for it. These become the options a shopper picks from.',
        },
        {
          t: 'What moves',
          b: 'Say what opens, slides, folds, reclines, lights up or turns, and in which direction.',
        },
        {
          t: 'What the camera missed',
          b: 'Describe the back, the sides and the underside, and say which version shoppers should see first.',
        },
      ],
    },
    features: {
      eyebrow: 'After the brief',
      heading: 'Words keep working once the model exists.',
      items: [
        {
          t: 'Change it by typing',
          b: 'Ask for a change in the job chat in ordinary words: "the legs are thinner than that", "the handle sits lower". You do not mark up a 3D file.',
        },
        {
          t: 'Attach what you already have',
          b: 'A spec sheet, a drawing or a product page link can stand in for a lot of typing. Add them to the brief as a PDF or a link.',
        },
        {
          t: 'A quote before any work',
          b: 'The brief is priced in credits before the job starts, and you pay the actual cost.',
        },
        {
          t: 'Questions when something is unclear',
          b: 'If the brief leaves a gap, the assistant asks you in the chat and waits for the answer.',
        },
        {
          t: 'A preview before you publish',
          b: 'You see the draft in the viewer and decide when it is right. Nothing reaches your store until you publish it.',
        },
        {
          t: 'One product at the end',
          b: 'The finished model is a normal Thridify product, ready for the viewer, AR and the configurator.',
        },
      ],
    },
    uses: {
      heading: 'When the written brief matters most',
      items: [
        {
          t: 'Made-to-order products,',
          b: 'where the photo shows one build and the catalogue has forty.',
          href: '/3d-product-configurator',
          linkLabel: 'Product Configurator',
        },
        {
          t: 'Products photographed from one side only,',
          b: 'where the back and underside have to be described.',
        },
        {
          t: 'Ranges with many finishes,',
          b: 'where the finish list and swatches matter more than another photo.',
          href: '/material-library',
          linkLabel: 'Central Material Library',
        },
        {
          t: 'Products that do not exist yet.',
          b: 'With no photo to work from, the studio can model from drawings or CAD.',
          href: '/services/3d-modelling',
          linkLabel: '3D Modelling Service',
        },
      ],
    },
    notes: {
      heading: 'The honest version',
      items: [
        'Thridify does not make a product model from a text prompt alone. At least one photo of the real product is required.',
        'If you only have text and drawings, for example before a product is manufactured, the 3D Modelling Service is the route.',
        'The assistant that reads your brief is an AI. It can misread a description, so check the preview against the real product.',
      ],
    },
    faqHeading: 'Text to 3D, answered.',
    faqs: [
      {
        q: 'Can Thridify create a 3D model from text only?',
        a: 'No. Create 3D model needs at least one photo of the real product along with the written brief. Text alone produces a plausible object, and a product page needs the actual product.',
      },
      {
        q: 'What is text to 3D good for, then?',
        a: 'For everything a photo cannot show: exact dimensions, the material of each part, the finishes and sizes you sell, the parts a customer can change and how the product moves. In Thridify those words decide most of the model.',
      },
      {
        q: 'Can I edit a 3D model by typing?',
        a: 'Yes. Once a draft exists you ask for changes in the job chat in ordinary words, and you see the result in the preview. A change that would cost more is quoted first.',
      },
      {
        q: 'Do I need to know 3D terms to write the brief?',
        a: 'No. The brief is a short form with plain questions such as "How wide, tall and deep is it?" and "What is each part made of?". Write it as you would describe the product to a colleague.',
      },
      {
        q: 'My product is not manufactured yet. Can I still get a 3D model?',
        a: 'Yes, through the 3D Modelling Service. The Thridify studio models from drawings, dimensions or CAD when no photo exists.',
      },
    ],
    related: ['/photo-to-3d-model', '/services/3d-modelling', '/3d-product-configurator', '/material-library'],
    cta: {
      eyebrow: 'Try the brief',
      heading: 'Write down one product the way you would explain it to a new hire.',
    },
    updated: UPDATED,
  },

  // ───────────────────────────────────────────────────────────── personalizer
  {
    path: '/product-personalizer',
    title: 'Product Personalizer: Text and Images on 3D',
    description:
      'A product personalizer on a live 3D model. Shoppers add their own text, image or sticker in the areas you allow and see it on the product before they order.',
    keywords: [
      'product personalizer',
      'product personalization software',
      '3D product personalizer',
      'custom text on product',
      'engraving preview',
      'monogram preview',
      'personalized products ecommerce',
    ],
    schemaName: 'Product Personalizer',
    serviceType: '3D product personalization software',
    eyebrow: 'Product personalizer',
    h1: 'Let shoppers add their name, and see it on the product.',
    lead: 'Mark the areas of a product that can be personalized. Shoppers add their own text, an image or one of your stickers there, and watch it appear on the 3D model before they order.',
    media: {
      kind: 'experience',
      previewId: EXP.flaconBottle,
      label: 'perfume bottle',
      caption: 'Try it: press Personalize, tap the bottle where you want your design, then choose Text or Image.',
    },
    definition: {
      heading: 'What a product personalizer is',
      body: [
        'A product personalizer is a tool on a product page that lets a shopper add something of their own to a product, such as a name, initials, a logo or a picture, and preview it before buying. Thridify does this on the 3D model itself. The text or image is placed on the real surface of the product and turns with it, so the shopper sees how it sits on a curve, an edge or a label.',
        'You decide where personalization is allowed and what kind. The shopper cannot place anything outside the areas you set.',
      ],
    },
    steps: {
      eyebrow: 'How you set it up',
      heading: 'You draw the limits. The shopper works inside them.',
      items: [
        {
          t: 'Pick the part',
          b: 'Choose the part of the product that can be personalized: the label of a bottle, the lid of a box, the front panel of a bag.',
        },
        {
          t: 'Name the area',
          b: 'Give each area a label the shopper will understand, such as "Engraving" or "Front label". A product can have more than one.',
        },
        {
          t: 'Choose what is allowed',
          b: 'For each area, allow text, an uploaded image, stickers from your own set, or any mix of the three.',
        },
        {
          t: 'Restrict it to a region',
          b: 'If only part of a surface can be printed or engraved, restrict the area to that region so nothing lands on a seam or a handle.',
        },
        {
          t: 'Publish',
          b: 'Turn personalization on for the product and publish. Shoppers see the option in the viewer on your product page.',
        },
      ],
    },
    features: {
      eyebrow: 'What the shopper gets',
      heading: 'They see their version, on the real shape.',
      items: [
        {
          t: 'Their own text',
          b: 'A name, a date, initials or a short message. The shopper taps the product where they want it and types.',
        },
        {
          t: 'Their own image',
          b: 'A logo or a picture uploaded from their device and placed in the area you allowed.',
        },
        {
          t: 'Your stickers',
          b: 'A set of ready-made motifs you provide, for shoppers who want a choice and have nothing to upload.',
        },
        {
          t: 'Move, resize and rotate',
          b: 'The shopper drags the design across the product to place it, and uses two sliders to make it bigger or smaller and to turn it.',
        },
        {
          t: 'Works with the configurator',
          b: 'Personalization sits beside finish, size and part options on the same product, so a shopper can pick the colour and add a name in one visit.',
        },
        {
          t: 'A preview on the real shape',
          b: 'The design sits on the surface of the 3D model and turns with it. One tap on the bin removes it, and the shopper can start again.',
        },
      ],
    },
    uses: {
      heading: 'Products it suits',
      items: [
        { t: 'Bottles and packaging,', b: 'where a name or a brand mark goes on a label or is etched into glass.' },
        {
          t: 'Luggage and bags,',
          b: 'with initials on a panel or a tag.',
          href: '/industries/luggage',
          linkLabel: 'Luggage',
        },
        { t: 'Corporate gifts,', b: 'where the buyer wants to see their logo on the item before ordering in volume.' },
        { t: 'Furniture and decor,', b: 'for an engraved plate, a monogrammed cushion or a custom sign.' },
      ],
    },
    notes: {
      heading: 'Before you switch it on',
      items: [
        'Personalization is set per product, and each area has to be marked on a part of the 3D model. A product with no marked area shows no personalization option.',
        'Set the allowed region to match what your production can really print or engrave. The preview shows what the shopper asked for, so it should not promise a placement you cannot make.',
        'You choose which inputs to allow. If uploaded images are a risk for your brand, allow text and stickers only.',
      ],
    },
    faqHeading: 'Personalization, answered.',
    faqs: [
      {
        q: 'What is a product personalizer?',
        a: 'A product personalizer lets a shopper add their own text, image or motif to a product and preview the result before buying. In Thridify the preview is on the 3D model, so the shopper sees it on the real shape of the product.',
      },
      {
        q: 'What can shoppers add to a product?',
        a: 'Text, an image they upload, or a sticker from a set you provide. You choose which of the three each area accepts.',
      },
      {
        q: 'Can I control where the text or image goes?',
        a: 'Yes. Personalization only works inside the areas you mark on the product, and you can restrict an area to one region of a surface.',
      },
      {
        q: 'What is the difference between a personalizer and a configurator?',
        a: 'A configurator lets the shopper choose between options you defined, such as finishes, sizes and parts. A personalizer lets them add something of their own, such as a name or a logo. In Thridify both run on the same 3D product.',
      },
      {
        q: 'Does the shopper need an app?',
        a: 'No. The personalizer runs in the Thridify viewer in the browser, on your product page.',
      },
    ],
    related: ['/3d-product-configurator', '/price-configurator', '/360-product-viewer', '/material-library'],
    cta: {
      eyebrow: 'See it on a product',
      heading: 'Show us the product your customers ask to have personalized.',
    },
    updated: UPDATED,
  },

  // ─────────────────────────────────────────────────────── price configurator
  {
    path: '/price-configurator',
    title: 'Price Configurator for Custom Products',
    description:
      'A price configurator on a live 3D model. Every option carries its own price, so shoppers see the figure for the exact build and send it to you as a lead.',
    keywords: [
      'price configurator',
      'product price configurator',
      'pricing configurator',
      'CPQ for ecommerce',
      'configure price quote',
      'custom product pricing',
      '3D configurator with pricing',
    ],
    schemaName: 'Price Configurator',
    serviceType: 'Product price configurator software',
    eyebrow: 'Price configurator',
    h1: 'The price moves with every option the shopper picks.',
    lead: 'Give each option its own price. As a shopper changes the finish, the size or a part on the 3D model, the price on screen follows, so the figure they see belongs to the exact product they built.',
    media: {
      kind: 'stills',
      images: [
        { src: '/posters/saelin-chair-cream.jpg', alt: '3D lounge chair with ottoman and side table in cream boucle' },
        { src: '/posters/saelin-chair-forest.jpg', alt: 'The same 3D lounge chair in forest green velvet' },
        { src: '/posters/saelin-chair-rust.jpg', alt: 'The same 3D lounge chair in rust velvet' },
        { src: '/posters/saelin-chair-ink.jpg', alt: 'The same 3D lounge chair in ink blue velvet' },
      ],
      caption: 'One lounge chair configured four ways in Thridify. Each upholstery, the ottoman and the side table are options that can carry their own price.',
    },
    definition: {
      heading: 'What a price configurator is',
      body: [
        'A price configurator is a tool that works out the price of a product from the options a buyer chooses. For made-to-order products it replaces the step where a customer picks a configuration, asks for a quote and waits. In Thridify the price configurator is part of the 3D configurator: the product has a base price, each option on each part can carry its own price, and the total updates on the product page as the shopper builds.',
        'When the shopper is done, the build reaches your team as a lead with every choice listed, ready to be turned into a quote.',
      ],
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'Set the prices once. The viewer does the sums.',
      items: [
        {
          t: 'Set a base price',
          b: 'Each product has its own price to start from.',
        },
        {
          t: 'Price the options',
          b: 'Give the options on each part their own price: the oak top, the brass legs, the leather instead of fabric.',
        },
        {
          t: 'The shopper builds',
          b: 'On your product page the shopper changes options on the 3D model. The price shown follows every change.',
        },
        {
          t: 'The build arrives as a lead',
          b: 'When they finish, the configuration lands in your admin with their contact details, the product, every option they picked and a link to share.',
        },
        {
          t: 'Send a branded quote',
          b: 'Your team builds a quote from the lead and sends it by email or WhatsApp.',
        },
      ],
    },
    features: {
      eyebrow: 'What you get',
      heading: 'A price a buyer can trust, because they watched it add up.',
      items: [
        {
          t: 'Price per option',
          b: 'Prices are attached to the options themselves, so a new finish or a new leg style brings its price with it.',
        },
        {
          t: 'Shown on the product page',
          b: 'The price sits beside the 3D model in the viewer. The shopper does not leave the page or fill in a form to see it.',
        },
        {
          t: 'Hide it where you want to',
          b: 'Some products are sold on a conversation. You can hide the price configurator for a product and still let shoppers configure it.',
        },
        {
          t: 'Managed without code',
          b: 'The people who own the catalogue set and change prices in the Studio. A price change does not need a developer.',
        },
        {
          t: 'The exact build, on record',
          b: 'Sales sees what the customer actually built, option by option, instead of a screenshot and a guess.',
        },
        {
          t: 'Tied to your store',
          b: 'On store platforms a configuration can map to a variant in your catalogue, so the configured product is the one that goes to the cart.',
        },
      ],
    },
    uses: {
      heading: 'Where priced configuration pays off',
      items: [
        {
          t: 'Sofas and upholstered furniture,',
          b: 'where fabric grade and size change the price most.',
          href: '/industries/furniture',
          linkLabel: 'Furniture',
        },
        {
          t: 'Modular kitchens and wardrobes,',
          b: 'where the total depends on units, doors and fittings.',
          href: '/industries/modular-kitchens',
          linkLabel: 'Modular kitchens',
        },
        {
          t: 'Doors and windows,',
          b: 'priced by size, glazing and hardware.',
          href: '/industries/doors-and-windows',
          linkLabel: 'Doors and windows',
        },
        {
          t: 'Dealer and showroom sales,',
          b: 'where a salesperson builds the product with the customer and quotes on the spot.',
        },
      ],
    },
    notes: {
      heading: 'What it is and is not',
      items: [
        'It prices the options you set up on a product. It is not a full CPQ system with approval chains, discount rules by account or ERP pricing tables.',
        'The quote your customer receives is built by your team from the lead. Thridify gives them the exact configuration to quote from.',
        'This page does not list what Thridify itself costs. You see plans inside the product after you sign up.',
      ],
    },
    faqHeading: 'Pricing configured products, answered.',
    faqs: [
      {
        q: 'What is a price configurator?',
        a: 'A price configurator works out the price of a product from the options a buyer chooses. In Thridify it runs with the 3D configurator: each option has its own price, and the total updates on the product page as the shopper changes the product.',
      },
      {
        q: 'How is it different from CPQ software?',
        a: 'CPQ (configure, price, quote) software is built for sales teams and covers approvals, account discounts and contracts. Thridify covers the part the buyer sees: configuring the product in 3D with a price that follows the options, then handing the exact build to your team to quote.',
      },
      {
        q: 'Can I hide prices on some products?',
        a: 'Yes. You can hide the price configurator for a product, and shoppers can still configure it and send you the build.',
      },
      {
        q: 'What happens after a shopper finishes configuring?',
        a: 'The configuration arrives in your admin as a lead, with the contact details, the product, every option picked and a link to the build. Your team makes a branded quote from it and sends it by email or WhatsApp.',
      },
      {
        q: 'Who sets the prices?',
        a: 'Your own team, in the Thridify Studio. Products, options and their prices are managed without code.',
      },
    ],
    related: ['/3d-product-configurator', '/product-personalizer', '/room-visualizer', '/ar-viewer'],
    cta: {
      eyebrow: 'Bring one product',
      heading: 'Show us the product your customers always ask you to quote.',
    },
    updated: UPDATED,
  },

  // ───────────────────────────────────────────────────────── material library
  {
    path: '/material-library',
    title: 'Central 3D Material Library',
    description:
      'One library for every material and finish in your catalogue. Build a material once, apply it across products, and start from ready-made public ones.',
    keywords: [
      '3D material library',
      'material library',
      'PBR material library',
      'texture library',
      'digital material library',
      'fabric swatch library 3D',
      'finish library for furniture',
    ],
    schemaName: 'Central Material Library',
    serviceType: '3D material and finish library',
    eyebrow: 'Central material library',
    h1: 'Build a finish once. Use it on every product.',
    lead: 'Keep every wood, fabric, leather, metal and stone in one library. Apply a material to as many products as you like, and change it in one place when the collection changes.',
    media: {
      kind: 'stills',
      images: [
        { src: '/posters/sahn-rug-madder-close.jpg', alt: 'Close view of a 3D hand-knotted rug in a red and navy medallion design, showing the pile' },
        { src: '/posters/sahn-rug-lagoon.jpg', alt: 'The same 3D rug in a teal brushstroke design, under a chair and coffee table' },
        { src: '/posters/sahn-rug-terracotta.jpg', alt: 'The same 3D rug in a terracotta lattice design' },
        { src: '/posters/sahn-rug-lagoon-close.jpg', alt: 'Close view of the teal brushstroke design on the 3D rug' },
      ],
      caption: 'One 3D rug, three of its sixteen designs. Each design is a finish from the library applied to the same model.',
    },
    definition: {
      heading: 'What a central material library is',
      body: [
        'A material library is a shared store of the surfaces your products are made of: each wood grain, fabric, leather, metal and stone, with its colour, texture and shine. Keeping it central means a material is made once and then applied to any product, so the same walnut looks the same on a table, a bed and a sideboard.',
        'In Thridify the library holds your own materials and the designs within them, and it opens onto a public library of ready-made materials you can start from.',
      ],
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'From a swatch to every product page.',
      items: [
        {
          t: 'Start from the public library',
          b: 'Pick ready-made materials such as woods, leathers, metals and marbles, and use them on your own products.',
        },
        {
          t: 'Add your own',
          b: 'Upload the textures for a material that is yours alone and set how it looks: colour, grain, roughness, shine.',
        },
        {
          t: 'Group designs under a material',
          b: 'A fabric comes in twelve colours, a laminate in two hundred designs. Keep them together as designs of one material.',
        },
        {
          t: 'Apply it to products',
          b: 'Assign a material to a part of a product and it becomes an option shoppers can choose in the configurator.',
        },
        {
          t: 'Update in one place',
          b: 'Manage large sets of textures with bulk operations. Changing a shared material does not mean editing every product by hand.',
        },
      ],
    },
    features: {
      eyebrow: 'What you get',
      heading: 'The whole collection, consistent.',
      items: [
        {
          t: 'One source for every finish',
          b: 'The team stops keeping swatches in folders and spreadsheets. The library is where a finish lives.',
        },
        {
          t: 'Ready-made materials',
          b: 'A public library of materials saves you from building common woods, metals and stones from nothing.',
        },
        {
          t: 'Your materials stay yours',
          b: 'What you upload is private to your account. You choose whether to offer a material to the public library, and Thridify reviews each one before it is listed.',
        },
        {
          t: 'Made for big catalogues',
          b: 'Bulk operations on textures, and designs grouped under materials, keep hundreds of finishes workable.',
        },
        {
          t: 'Straight into the configurator',
          b: 'A material in the library is one step from being a choice on a product page, on any product that uses it.',
        },
        {
          t: 'Fast to load',
          b: 'Textures are compressed for the web before they are served, so a product with many finishes still opens quickly on a phone.',
        },
      ],
    },
    uses: {
      heading: 'Who gets the most from it',
      items: [
        {
          t: 'Laminate, veneer and surface brands,',
          b: 'whose product is the finish itself and who need to show hundreds of designs.',
          href: '/industries/laminates-surfaces',
          linkLabel: 'Laminates and surfaces',
        },
        {
          t: 'Furniture brands,',
          b: 'with one fabric range used across every sofa and chair.',
          href: '/industries/furniture',
          linkLabel: 'Furniture',
        },
        {
          t: 'Kitchen and wardrobe makers,',
          b: 'with door finishes, worktops and handles shared across layouts.',
          href: '/industries/modular-kitchens',
          linkLabel: 'Modular kitchens',
        },
        {
          t: 'Teams with several people editing products,',
          b: 'who need everyone to use the same walnut.',
        },
      ],
    },
    notes: {
      heading: 'Good to know',
      items: [
        'A material looks right only if its textures are right. Photograph or scan swatches flat, in even light, and give the real size of the repeat.',
        'Offering a material to the public library is optional and is covered by the public material contribution agreement.',
        'Screen colour varies from device to device. A 3D finish is a close guide to the real one, and a physical sample is still the final check for a critical match.',
      ],
    },
    faqHeading: 'Materials, answered.',
    faqs: [
      {
        q: 'What is a 3D material library?',
        a: 'A 3D material library is a shared collection of digital materials, each describing a real surface such as a wood, fabric, leather, metal or stone, that can be applied to 3D models. Thridify keeps it central so one material can be used on every product that needs it.',
      },
      {
        q: 'Can I use ready-made materials?',
        a: 'Yes. Thridify has a public library of ready-made materials that you can use on your own products, alongside the materials you upload yourself.',
      },
      {
        q: 'Are my own materials visible to other brands?',
        a: 'No. Materials you upload are private to your account. A material appears in the public library only if you offer it and Thridify approves it.',
      },
      {
        q: 'How many finishes can a product have?',
        a: 'A product can offer many finishes, because each one is a material or a design applied to the same 3D model. The model is built once and the finishes come from the library.',
      },
      {
        q: 'Do I need a 3D artist to add a material?',
        a: 'No. Adding a material is an upload and a few settings in the Studio. If you would like the Thridify studio to prepare materials from your physical swatches, that is part of the 3D Modelling Service.',
      },
    ],
    related: ['/3d-product-configurator', '/photo-to-3d-model', '/3d-product-rendering', '/services/3d-modelling'],
    cta: {
      eyebrow: 'Start with your range',
      heading: 'Bring one fabric or finish range and see it on a product.',
    },
    updated: UPDATED,
  },

  // ──────────────────────────────────────────────────────────────── rendering
  {
    path: '/3d-product-rendering',
    title: '3D Product Rendering: Images and Video',
    description:
      'Product images and short videos made from your 3D models. Studio stills, transparent cut-outs, lifestyle scenes and clips for every finish, with no photoshoot.',
    keywords: [
      '3D product rendering',
      'product rendering',
      '3D product images',
      'product renders',
      'virtual product photography',
      'lifestyle product images',
      '3D product video',
    ],
    schemaName: 'Image & Video Renders',
    serviceType: '3D product rendering for images and video',
    eyebrow: 'Image and video renders',
    h1: 'Every finish, every angle, as an image or a clip. No photoshoot.',
    lead: 'Once a product is a 3D model, a new picture of it is a few clicks. Frame it, light it, pick the finish and render a still or a short video for your store, catalogue and ads.',
    media: {
      kind: 'stills',
      images: [
        { src: '/posters/velvet-sofa-violet.jpg', alt: 'Still of a 3D velvet sofa in violet, taken from the Thridify viewer' },
        { src: '/posters/velvet-sofa-blue.jpg', alt: 'The same 3D sofa in blue with white pillows, from the same camera' },
        { src: '/posters/velvet-sofa-green.jpg', alt: 'The same 3D sofa in green, from the same camera' },
        { src: '/posters/velvet-sofa-close.jpg', alt: 'Close view of the violet velvet on the 3D sofa arm and pillow' },
      ],
      caption: 'One 3D sofa, three finishes from the same camera, and a close view of the velvet. None of these was photographed.',
    },
    definition: {
      heading: 'What 3D product rendering is',
      body: [
        '3D product rendering is the making of images and video of a product from its 3D model instead of from a camera. The model stands in for the physical sample: you choose the angle, the light, the background and the finish, and the picture is produced on a computer.',
        'In Thridify the renders come from the same models that run your product pages. A finish you add to the configurator is available for a still on the same day, with no sample to build and no studio to book.',
      ],
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'From the model to a file you can post.',
      items: [
        {
          t: 'Open the product',
          b: 'Start from any 3D product in your account and pick the variant and finish you want to show.',
        },
        {
          t: 'Frame it',
          b: 'Drag the model to the angle you want. What you see in the scene is what gets rendered.',
        },
        {
          t: 'Light it and set the background',
          b: 'Choose a lighting preset, set the shadow, and pick a background colour or a transparent background for a cut-out.',
        },
        {
          t: 'Export the still',
          b: 'Export the image at 2048 by 2048 pixels. A still is your own 3D render and uses no credits. Keep the setup as a preset and the next product gets the same look in one step.',
        },
        {
          t: 'Add a scene or a clip with AI',
          b: 'Send the still to an AI render to place the product in a lifestyle setting or swap its background, or make a short product video or a turntable spin. These use AI credits and follow the AI labelling policy.',
        },
      ],
    },
    features: {
      eyebrow: 'What you can make',
      heading: 'The content a catalogue eats, from one model.',
      items: [
        {
          t: 'Studio stills',
          b: 'Clean product images on a plain colour, consistent across the whole range because every product uses the same lighting preset.',
        },
        {
          t: 'Transparent cut-outs',
          b: 'PNG images with no background, ready to drop onto a banner, a brochure or a marketplace listing.',
        },
        {
          t: 'A still for every finish',
          b: 'Switch the finish and render again. Twelve fabrics means twelve images, and none of them needed a sample.',
        },
        {
          t: 'Lifestyle scenes',
          b: 'AI-made images that place the product in a room or a setting, at sizes from quick drafts up to print.',
        },
        {
          t: 'Short videos',
          b: 'Clips of a few seconds for social posts and ads, and turntable spins that show the product all the way round.',
        },
        {
          t: 'Saved presets',
          b: 'Save a lighting and background setup under a name and reuse it, so a new collection matches the last one.',
        },
      ],
    },
    uses: {
      heading: 'Where teams use renders',
      items: [
        { t: 'Product page galleries,', b: 'with one consistent still per variant beside the 3D viewer.' },
        { t: 'Catalogues and brochures,', b: 'where every finish has to be shown and reshoots are not possible.' },
        { t: 'Ads and social posts,', b: 'that need a new image or clip each week from the same products.' },
        {
          t: 'Marketplaces and dealer portals,',
          b: 'that ask for cut-outs on a set background.',
          href: '/3d-product-visualization',
          linkLabel: '3D product visualization',
        },
      ],
    },
    notes: {
      heading: 'Worth knowing',
      items: [
        'A render is only as good as the model. An accurate model with real materials gives images you can sell from.',
        'Lifestyle scenes and videos are made with AI and use AI credits. Check each one before it is published, as you would a photograph.',
        'For large room scenes with several products together, see the Room Planner and Shop the Look.',
      ],
    },
    faqHeading: 'Product renders, answered.',
    faqs: [
      {
        q: 'What is 3D product rendering?',
        a: '3D product rendering is the production of images or video of a product from a 3D model instead of a photograph. You control the angle, lighting, background and finish, and the image is generated from the model.',
      },
      {
        q: 'Can renders replace product photography?',
        a: 'For catalogue stills, cut-outs and finish variations, yes, provided the model and its materials are accurate. Many brands still photograph a few hero images and render the rest.',
      },
      {
        q: 'Can I get an image with a transparent background?',
        a: 'Yes. You can render a product as a PNG with a transparent background, or on a background colour you pick.',
      },
      {
        q: 'Can I make product videos from a 3D model?',
        a: 'Yes. Thridify makes short product clips and turntable spins from your products using AI, paid for with AI credits.',
      },
      {
        q: 'Do I need a new render for every colour?',
        a: 'You need a new image for every colour, and it takes moments. Each finish is already on the model, so you switch the finish and render again with the same camera and lighting.',
      },
    ],
    related: ['/3d-product-visualization', '/material-library', '/shop-the-look', '/photo-to-3d-model'],
    cta: {
      eyebrow: 'See your products rendered',
      heading: 'Bring a product and the finishes you never managed to photograph.',
    },
    updated: UPDATED,
  },

  // ────────────────────────────────────────────────────────────────── sandbox
  {
    path: '/sandbox-environment',
    title: 'Sandbox Environment for 3D Experiences',
    description:
      'A sandbox account for Enterprise teams. Build and test 3D product experiences where no shopper sees them, then promote them to your live account in one click.',
    keywords: [
      'sandbox environment',
      'sandbox for ecommerce',
      'staging environment 3D configurator',
      'enterprise 3D commerce',
      'sandbox to production',
      'test environment product configurator',
    ],
    schemaName: 'Sandbox & Live',
    serviceType: 'Sandbox environment for enterprise 3D commerce',
    eyebrow: 'Sandbox and live',
    h1: 'Build it where no shopper can see it. Then promote it to live.',
    lead: 'Enterprise teams get a separate sandbox account. Change finishes, variants and hotspots there, test every one, and move the finished experience to the live account in one click.',
    availability: 'Sandbox and live is part of the Enterprise plan. Thridify turns on sandbox access for your team.',
    media: {
      kind: 'film',
      pageVideoPath: '/features',
      caption: 'A 92-second film of an experience going from a sandbox account to a live one.',
    },
    definition: {
      heading: 'What a sandbox environment is',
      body: [
        'A sandbox environment is a separate copy of a system where a team can build and test changes without touching what customers use. Software teams have worked this way for years: nothing goes to production until it has been tried somewhere safe.',
        'Thridify gives 3D product experiences the same routine. The sandbox is its own account that no shopper sees. When an experience is ready, you promote it to your live account, and it arrives exactly as you built it.',
      ],
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'Four steps from a draft to a live product.',
      items: [
        {
          t: 'Build and test in the sandbox',
          b: 'Change finishes, variants and hotspots in your sandbox account and test each one. Nothing you do there reaches your shoppers.',
        },
        {
          t: 'Connect the live account once',
          b: 'The owner of the live account approves the connection with a one-time pairing code. Either side can disconnect at any time.',
        },
        {
          t: 'Promote in one click',
          b: 'The experience lands in the live account exactly as built. The live account’s publishing rule decides whether it arrives as a draft or goes live.',
        },
        {
          t: 'Update it, or roll it back',
          b: 'Promote again and the same live experience is updated, so its link, its embed and its store connection keep working. Each update is backed up, and the latest one can be rolled back.',
        },
      ],
    },
    features: {
      eyebrow: 'What it protects',
      heading: 'Mistakes stay in the sandbox.',
      items: [
        {
          t: 'Shoppers never see work in progress',
          b: 'A wrong finish or a misplaced hotspot is found in the sandbox, by your team, before it can be published by accident.',
        },
        {
          t: 'The live owner stays in control',
          b: 'A sandbox can only promote to a live account whose owner has approved it. The pairing code is used once.',
        },
        {
          t: 'Links and embeds keep working',
          b: 'An update changes the existing live experience. You do not re-embed it or reconnect it to your store.',
        },
        {
          t: 'A way back',
          b: 'Every update is backed up. If the newest version is wrong, the live account rolls it back.',
        },
        {
          t: 'Clean data',
          b: 'Only the experience moves. Leads and analytics stay in the account they came from, so test activity does not mix with real numbers.',
        },
        {
          t: 'Disconnect whenever you want',
          b: 'Either account can end the connection at any time, so a finished project or a changed agency does not leave a door open.',
        },
      ],
    },
    uses: {
      heading: 'Teams that need it',
      items: [
        { t: 'Retailers with a large live catalogue,', b: 'where a mistake on a product page is seen by thousands of shoppers.' },
        { t: 'Brands that work with an agency or a studio,', b: 'which builds experiences that the brand reviews before release.' },
        { t: 'Teams with a release process,', b: 'that want 3D content to follow the same review step as the rest of the site.' },
        {
          t: 'Companies with security reviews,',
          b: 'that need to show how changes reach production.',
          href: '/security',
          linkLabel: 'Security',
        },
      ],
    },
    notes: {
      heading: 'The details',
      items: [
        'Sandbox and live is available on the Enterprise plan only. It is not part of the Free plan.',
        'By default, an update to an experience that is already live stays live. A new experience follows the live account’s publishing rule.',
        'The live account can roll back the latest update of an experience.',
      ],
    },
    faqHeading: 'Sandbox and live, answered.',
    faqs: [
      {
        q: 'What is a sandbox environment?',
        a: 'A sandbox environment is a separate space where a team builds and tests changes without affecting the live system. In Thridify it is a separate account where 3D experiences are built and tested before they are promoted to the live account shoppers see.',
      },
      {
        q: 'Who can use sandbox and live?',
        a: 'Teams on the Thridify Enterprise plan. Thridify switches on sandbox access for the team.',
      },
      {
        q: 'How does an experience move from sandbox to live?',
        a: 'The live account’s owner approves the connection once with a pairing code. After that, a finished experience is promoted in one click and lands in the live account exactly as it was built.',
      },
      {
        q: 'What happens to my embed when I update an experience?',
        a: 'Nothing changes for the embed. Promoting again updates the same live experience, so its link, its embed and its store connection keep working.',
      },
      {
        q: 'Can I undo an update?',
        a: 'Yes. Every update is backed up, and the live account can roll back the latest one.',
      },
      {
        q: 'Do test leads and analytics end up in my live account?',
        a: 'No. Only the experience moves. Leads and analytics stay in the account they came from.',
      },
    ],
    related: ['/3d-product-configurator', '/material-library', '/3d-product-rendering', '/room-visualizer'],
    cta: {
      eyebrow: 'For Enterprise teams',
      heading: 'See an experience go from sandbox to live on a call.',
    },
    updated: UPDATED,
  },
];

export function getSolutionPage(path: string): SolutionPageContent {
  const p = SOLUTION_PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`No solution page content for ${path}`);
  return p;
}
