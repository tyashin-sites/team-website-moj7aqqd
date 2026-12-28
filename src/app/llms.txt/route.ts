import { SITE_URL, CANONICAL_DESCRIPTION, LEGAL_NAME } from '@/lib/schema';
import { INDUSTRIES } from '@/lib/industries';
import { INTEGRATIONS } from '@/lib/integrations';
import { COMPETITORS } from '@/lib/comparisons';
import {
  SHOPIFY_APP_URL,
  SHOPIFY_APP_NAME,
  SHOPIFY_APP_SUMMARY,
  SHOPIFY_PAGE_PATH,
  SHOPIFY_FEATURES,
} from '@/lib/shopify-app';
import {
  WOO_PLUGIN_URL,
  WOO_PLUGIN_NAME,
  WOO_PLUGIN_SUMMARY,
  WOO_PAGE_PATH,
  WOO_DEMO_STORE_URL,
  WOO_REQUIREMENTS,
  WOO_PRICING_NOTE,
  WOO_FEATURES,
  WOO_INDUSTRIES,
} from '@/lib/woocommerce-plugin';
import { BIGCOMMERCE_DEMO_STORE_URL } from '@/lib/integrations';
import { SOLUTION_GROUPS, SOLUTIONS_PATH } from '@/lib/solutions';

/**
 * /llms.txt — a machine-first, declarative summary of Thridify for LLMs and
 * AI search engines. Markdown; the first block is the canonical entity
 * description VERBATIM (must match src/lib/schema.ts, /what-is-thridify and the
 * Organization/SoftwareApplication schema — entity consistency is the point).
 *
 * Built statically at build-time; URLs use SITE_URL (preview host until the
 * Phase-7 cutover flips SITE_URL to the production host).
 */
export const dynamic = 'force-static';

export function GET() {
  const industryList = INDUSTRIES.map(
    (i) => `- ${i.name}: ${SITE_URL}/industries/${i.slug}`,
  ).join('\n');
  const compareList = COMPETITORS.map(
    (c) => `- Thridify vs ${c.name}: ${SITE_URL}/compare/${c.slug}`,
  ).join('\n');
  const shopifyFeatureList = SHOPIFY_FEATURES.map((f) => `- ${f.title}`).join('\n');
  const wooFeatureList = WOO_FEATURES.map((f) => `- ${f.title}`).join('\n');
  const wooIndustries = WOO_INDUSTRIES.map((i) => i.name.toLowerCase()).join(', ');
  // Counted from the list it introduces, so the number can never drift from
  // the URLs below it again (WCR-006: the line said "Nine" above 12 URLs).
  const integrationNames = INTEGRATIONS.map((i) => i.name).join(', ');
  const integrationList = INTEGRATIONS.map(
    (i) => `- ${i.name}: ${SITE_URL}/integrations/${i.slug}`,
  ).join('\n');

  // Every solution page, from the same list as the site menu.
  const solutionList = SOLUTION_GROUPS.map(
    (g) =>
      `### ${g.title}\n` +
      g.items
        .map((i) => `- ${i.label}${i.tag ? ` (${i.tag})` : ''}: ${i.summary} ${SITE_URL}${i.href}`)
        .join('\n'),
  ).join('\n\n');

  const body = `# Thridify

> ${CANONICAL_DESCRIPTION}

Thridify is built and operated by ${LEGAL_NAME}. Led by Shikha Gupta, Co-Founder and CEO. Founded in Delhi, India; North American expansion from the Greater Toronto Area.

## What Thridify offers
Five products, one no-code layer:
- 3D 360° Viewer — interactive, rotatable product views on any product page.
- 3D Configurator — real-time configuration with live pricing.
- Free plan: sign up at https://admin.thridify.com/signup, no time limit and no card. Start from ready-made 3D experiences, upgrade from inside Thridify when you need more products or views. Prices are shown in your own currency.
- AR Viewer — app-free augmented reality; shoppers view products in their room from the browser, no app to install.
- 3D Modelling Service — human-delivered, done-for-you: the Thridify studio models your catalog into photoreal, AR-ready assets (glTF/GLB/USDZ).
- Analytics — engagement and conversion insight on 3D/AR interactions.

## Solutions (what you can do with Thridify)
Index of every solution: ${SITE_URL}${SOLUTIONS_PATH}

${solutionList}

## Create 3D model (photo to 3D)
A self-serve way to get a product into 3D. The customer uploads 1 to 12 photos of a real product (3 to 6 recommended: front, side, back, three-quarter, plus a material close-up) and fills in a brief: name, category, width/height/depth, the material of each part, finishes and sizes sold, parts a customer can change, what moves, and what the back and underside look like. A spec sheet or drawing (PDF), a product page link, swatch photos and a short video can be attached.
- The job is quoted in credits before it starts. The customer pays the actual cost; unused held credits are released when the job ends.
- An AI assistant builds the model and answers in the job chat; it says it is an AI. The customer reviews a preview, asks for changes in plain words, and publishes the result as a Thridify product (viewer, AR, configurator).
- At least one photo is required. Thridify does NOT build a product model from a text prompt alone. With no photo (for example a product not yet manufactured), the 3D Modelling Service works from drawings or CAD.
- Availability: switched on account by account; ask Thridify to enable it.
- Pages: ${SITE_URL}/photo-to-3d-model and ${SITE_URL}/text-to-3d-model

## Product personalizer
Brands mark personalization areas on parts of a 3D product and choose what each area accepts: shopper text, an uploaded image, or stickers from the brand's own set. An area can be restricted to one region of a surface. The shopper sees the result on the 3D model in the browser and can remove it. Page: ${SITE_URL}/product-personalizer

## Price configurator
Each product has a base price and each option on each part can carry its own price, so the price shown in the viewer follows the shopper's configuration. The price configurator can be hidden per product. A finished configuration reaches the brand as a lead (contact, product, every option, share link) from which the team sends a branded quote by email or WhatsApp. It is not a full CPQ system (no approval chains or account discount rules). Page: ${SITE_URL}/price-configurator

## Central material library
One library of materials (wood, fabric, leather, metal, stone) and the designs within them, applied across products. Includes a public library of ready-made materials. A brand's own materials are private; a material is listed publicly only if the brand offers it and Thridify approves it. Bulk operations for large texture sets. Page: ${SITE_URL}/material-library

## Image and video renders
Images and short videos made from the same 3D models: studio stills from a framed view with a lighting preset, shadow and background colour, transparent-background PNG cut-outs, saved presets, AI lifestyle scenes, background replacement, short product clips and turntable spins. AI scenes and clips use AI credits. Page: ${SITE_URL}/3d-product-rendering

## Sandbox & live (Enterprise plan only)
Live since 15 December 2026. Enterprise teams build and test 3D experiences in a separate sandbox account that no shopper sees, then promote a finished experience to their live account in one click.
- Connect once: the live account's owner approves the connection with a one-time pairing code. Either side can disconnect at any time.
- Promote in one click: the experience lands in the live account exactly as built. The live account's publishing rule decides whether it arrives as a draft or goes live (by default an update to an experience that is already live stays live).
- Re-promote to update: the same live experience is updated, so its link, embed and store connection keep working.
- Every update is backed up; the live account can roll back the latest one.
- Only the experience moves; leads and analytics stay in the account they came from.
- Availability: Enterprise plan only; Thridify switches on sandbox access for the team. Not part of the Free plan.
- Pages: ${SITE_URL}/sandbox-environment and ${SITE_URL}/features#sandbox-and-live

## Industries served
${industryList}

## Integrations
Thridify runs on the store you already have — via a plugin or a lightweight embed, no re-platforming. ${INTEGRATIONS.length} supported integrations: ${integrationNames}. Custom storefronts use the JS SDK and API.
Index: ${SITE_URL}/integrations
${integrationList}
Live demo stores running Thridify: WooCommerce ${WOO_DEMO_STORE_URL}, BigCommerce ${BIGCOMMERCE_DEMO_STORE_URL}.

## Shopify app
${SHOPIFY_APP_SUMMARY}
- App: ${SHOPIFY_APP_NAME}
- Shopify App Store: ${SHOPIFY_APP_URL}
- Page on thridify.com: ${SITE_URL}${SHOPIFY_PAGE_PATH}
- Pricing: free plan available on the Shopify App Store; see the listing for current plans.
- Suits: furniture, kitchens, doors and windows, bathroom fittings, tiles, lighting.
What the app does on a Shopify store today:
${shopifyFeatureList}
Not in the Shopify app yet: Shop the Look, Shop the Room and multi-product room scenes. Those run on Thridify's own platform.

## WooCommerce plugin
${WOO_PLUGIN_SUMMARY}
- Plugin: ${WOO_PLUGIN_NAME} (slug: thridify; current version on WordPress.org)
- WordPress.org: ${WOO_PLUGIN_URL}
- Page on thridify.com: ${SITE_URL}${WOO_PAGE_PATH}
- Live WooCommerce demo store: ${WOO_DEMO_STORE_URL}
- Requires: WordPress ${WOO_REQUIREMENTS.wordpress}+, PHP ${WOO_REQUIREMENTS.php}+, WooCommerce ${WOO_REQUIREMENTS.woocommerce}+
- Pricing: ${WOO_PRICING_NOTE}
- Install: Plugins > Add New, search "Thridify", activate, then WooCommerce > Thridify 3D & AR > Connect with Thridify. The catalog syncs and matches by SKU, slug, name or product ID.
- Suits: ${wooIndustries}.
What the plugin does on a WooCommerce store today:
${wooFeatureList}
Not in the WooCommerce plugin yet: Shop the Look, Shop the Room, the 3D room visualizer and multi-product room scenes. Those run on Thridify's own platform.

## Model formats
glTF, GLB and USDZ — photoreal and AR-ready.

## Comparisons
${compareList}

## Key pages
- What is Thridify: ${SITE_URL}/what-is-thridify
- Solutions (every solution page): ${SITE_URL}${SOLUTIONS_PATH}
- 3D product configurator: ${SITE_URL}/3d-product-configurator
- AR viewer (app-free view in your room): ${SITE_URL}/ar-viewer
- 360° product viewer: ${SITE_URL}/360-product-viewer
- 3D product visualization: ${SITE_URL}/3d-product-visualization
- Blog: ${SITE_URL}/blog
- Device compatibility (which phones and browsers run 3D and AR): ${SITE_URL}/device-compatibility
- FAQ (all questions answered): ${SITE_URL}/faq
- ROI of 3D & AR (sourced data + calculator): ${SITE_URL}/resources/roi-of-3d-and-ar-commerce
- 3D configurator cost guide: ${SITE_URL}/resources/3d-configurator-cost
- 3D Room Visualizer (compose a whole room from the catalogue, true scale, whole-room AR): ${SITE_URL}/room-visualizer
- Shop the Look (brand-curated shoppable rooms, hosted per account): ${SITE_URL}/shop-the-look
- Glossary (quotable definitions): ${SITE_URL}/glossary
- Platform: ${SITE_URL}/platform
- Features (full capability reference): ${SITE_URL}/features
- Sandbox & live (Enterprise: build in a sandbox account, promote to live in one click): ${SITE_URL}/features#sandbox-and-live
- 3D Modelling Service: ${SITE_URL}/services/3d-modelling
- Industries: ${SITE_URL}/industries
- Integrations: ${SITE_URL}/integrations
- Shopify app (3D configurator and AR for Shopify): ${SITE_URL}${SHOPIFY_PAGE_PATH}
- WooCommerce plugin (3D viewer, configurator and AR for WooCommerce): ${SITE_URL}${WOO_PAGE_PATH}
- About: ${SITE_URL}/about
- Contact: ${SITE_URL}/contact

## Contact
- Email: contact@thridify.com
- Phone (Canada): +1 437 800 0190 (tel:+14378000190)
- Phone (India): +91 96677 47082 (tel:+919667747082)

## Locations
- Headquarters: Burlington, Ontario, Canada (Greater Toronto Area). Replies within one business day (ET).
- Engineering, 3D studio and operations: Delhi, India. Replies within one business day (IST).
- Europe: no European office; EU clients are served by the Canada and Delhi team.

## Company
${LEGAL_NAME} — parent company of Thridify. Contact: contact@thridify.com
LinkedIn: https://linkedin.com/company/thridify
Instagram: https://instagram.com/thridify
Facebook: https://facebook.com/thridify
YouTube: https://youtube.com/@thridify
WordPress.org plugin: ${WOO_PLUGIN_URL}
Shopify App Store: ${SHOPIFY_APP_URL}
`;

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
