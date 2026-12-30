// Group facts shared by every legal page on thridify.com. Single point of
// change: the privacy policy, the Shopify app pages, the Platform Terms, the
// DPA and the grievance pages all read these, so they cannot drift.
// Source: yom-legal-pack/PUBLISH-KIT.md v2.0 ("Facts used", K1) and
// COUNSEL-DETERMINATIONS.md v2.0 section 1 (27 October 2026): India ->
// Aapastech Private Limited; EU and UK -> Aapastech OÜ; everywhere else ->
// 14818032 Canada Inc. Region = country of a business's billing address.

export const LEGAL_EMAIL = 'contact@aapastech.com';

export const INDIA_ENTITY = {
  name: 'Aapastech Private Limited',
  cin: 'U72900DL2022PTC395508',
  /** Registered office (the only address we publish for this company). */
  address: '8/3, 2nd Floor, Roop Nagar, Delhi 110007',
  country: 'India',
} as const;

/** EU and UK contracting party and controller (GDPR / UK GDPR). */
export const ESTONIA_ENTITY = {
  name: 'Aapastech OÜ',
  registryCode: '16453146',
  vat: 'EE102489493',
  address: 'Tornimäe tn 3 // 5 // 7, 10145 Tallinn',
  country: 'Estonia',
} as const;

/**
 * Who bills for Thridify. thridify.com only: this file is not shared with the Tyashin, YOM or
 * aapastech.com sites, whose own sentence (publish kit v2.1) stays as it is. The seller follows who
 * took the money: rupees go through Razorpay to the Indian company, every other currency through
 * Stripe to the Canadian one (thridify-be Controller/Orders/invoices.ts, thridify-be#863). Name kept
 * for import stability.
 */
export const BILLING_AGENCY_SENTENCE =
  'Aapastech Private Limited bills and collects payments in Indian rupees. 14818032 Canada Inc. bills and collects all other payments, including from customers in the European Union and the United Kingdom. Your invoice names the company you paid.';

/** Hindi translation of BILLING_AGENCY_SENTENCE for the Hindi privacy policy (the English prevails). */
export const BILLING_AGENCY_SENTENCE_HI =
  'भारतीय रुपये में होने वाले भुगतानों का बिल Aapastech Private Limited भेजती है और वही भुगतान लेती है। बाकी सभी भुगतानों का बिल 14818032 Canada Inc. भेजती है और वही भुगतान लेती है, यूरोपीय संघ और यूनाइटेड किंगडम के ग्राहकों के लिए भी। आपके इनवॉइस पर उसी कंपनी का नाम होता है जिसे आपने भुगतान किया है।';

export const CANADA_ENTITY = {
  name: '14818032 Canada Inc.',
  place: 'Burlington, Ontario',
  country: 'Canada',
} as const;

/** Grievance Officer (India), Privacy Officer (Canada), person in charge (Quebec), privacy contact for Aapastech OÜ. */
export const OFFICER = {
  name: 'Shikha Gupta',
  email: LEGAL_EMAIL,
  phoneIndia: '+91 96677 47082',
  phoneIndiaHref: 'tel:+919667747082',
  phoneCanada: '+1 437 800 0190',
  phoneCanadaHref: 'tel:+14378000190',
} as const;

/**
 * Effective date of the current legal pages. 2 November 2026: rights in Canada and Quebec (publish kit
 * K6-CA), Hindi privacy policy and terms, and the India entity shown with its registered office only,
 * which changed the text of every page that uses this date. (27 October 2026: three-entity model.)
 * The PMCA keeps its own date (PMCA_EFFECTIVE_DATE).
 */
export const LEGAL_UPDATE_DATE = '2 November 2026';

/**
 * Security page only. 11 November 2026: the Meta Pixel (consent-gated advertising tag) and the
 * cookie-settings link. The other legal pages did not change, so they keep LEGAL_UPDATE_DATE.
 */
export const PRIVACY_UPDATE_DATE = '11 November 2026';

/**
 * SET BOTH DATES ON THE DAY THIS IS PUBLISHED, e.g. '5 January 2027' and '5 जनवरी 2027'. Until then
 * the pages show this text as their date, and tests/terms-by-country.test.mjs fails.
 * Platform Terms and Privacy Policy, and the Hindi privacy and grievance pages: rules, laws and
 * reminders by country, and who bills for Thridify.
 */
export const COUNTRY_TERMS_UPDATE_DATE = 'DATE TO BE SET WHEN PUBLISHED';
export const COUNTRY_TERMS_UPDATE_DATE_HI = 'DATE TO BE SET WHEN PUBLISHED';
