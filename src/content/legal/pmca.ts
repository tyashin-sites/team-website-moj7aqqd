// GENERATED from THRIDIFY-PUBLIC-MATERIAL-CONTRIBUTION-AGREEMENT-DRAFT.md (v0.2,
// approved 2026-10-19): Part A (PMCA), Part B (PML-1.0), Part C (PEL-1.0) and Part D (PSL-1.0) only; the draft
// banner and notes for counsel are excluded. Edit the source and regenerate,
// and bump the version labels for any change in meaning (accepted versions are
// recorded per submission).
// PMCA-1.1 (2 November 2026): clause 11.1 names the controller of contributors'
// personal data by region (India, EU and UK, everywhere else). It is a
// clarification: PMCA-1.0 acceptances stay valid and nobody has to accept again.
// PEL-1.0 (20 November 2026): Part C adds the Approved Experiences schedule
// for the Public Experience Library. Experience submissions record PEL-1.0;
// material acceptances (PMCA-1.1) are unaffected.
// PSL-1.0: Part D is the whole agreement for 3D spaces in the public space
// library. It stands on its own and says the same as PSL_TERMS in thridify-fe
// (src/modules/spaceLibrary/SpaceTerms.tsx). A change of meaning needs a new
// version in both places and in thridify-be PSL_LICENCE_VERSION.
// Keep PMCA_VERSION equal to the app's CONTRIBUTION_AGREEMENT_VERSION and
// PEL_VERSION equal to thridify-be PEL_LICENCE_VERSION.

export type TLegalBlock = { type: 'p'; text: string } | { type: 'ul'; items: string[] };
export type TLegalSection = { title: string; blocks: TLegalBlock[] };
export type TLegalPart = { title: string; sections: TLegalSection[] };

export const PMCA_VERSION = 'PMCA-1.1';
export const PML_VERSION = 'PML-1.0';
/** Part C, the Approved Experiences schedule (Public Experience Library). */
export const PEL_VERSION = 'PEL-1.0';
/** Part D, the terms for 3D spaces (public space library). */
export const PSL_VERSION = 'PSL-1.0';
export const PEL_EFFECTIVE_DATE = '20 November 2026';
export const PMCA_EFFECTIVE_DATE = '2 November 2026';

export const PMCA_DOCUMENT: TLegalPart[] = [
  {
    "title": "PART A — PUBLIC MATERIAL CONTRIBUTION AGREEMENT (PMCA-1.1)",
    "sections": [
      {
        "title": "Parties",
        "blocks": [
          {
            "type": "p",
            "text": "This Public Material Contribution Agreement (the **\"Agreement\"**) is made between:"
          },
          {
            "type": "p",
            "text": "**(1) Aapastech Private Limited**, a company incorporated under the Companies Act, 2013, CIN U72900DL2022PTC395508, registered office at 8/3, 2nd Floor, Roop Nagar, Delhi 110007, India, which owns and operates the Thridify platform (**\"Aapastech\"**, \"we\", \"us\"); and"
          },
          {
            "type": "p",
            "text": "**(2) the company, firm or person named as the contributor** when a submission is made (the **\"Contributor\"**, \"you\"). It is accepted on the Contributor's behalf by the individual who confirms they have authority to bind it (the **\"Signatory\"**)."
          }
        ]
      },
      {
        "title": "1. Definitions",
        "blocks": [
          {
            "type": "p",
            "text": "1.1 **\"Platform\"** means the Thridify software, websites, APIs, web components, plugins, viewers, applications and services operated by Aapastech or its Affiliates, now or in future."
          },
          {
            "type": "p",
            "text": "1.2 **\"Contributed Material\"** means each material, texture, image, map (including base colour, normal, roughness, metalness, occlusion, displacement, emissive, alpha and transmission maps), thumbnail, design icon, video texture, parameter, factor, transform, name, description, SKU, category and associated metadata that you submit."
          },
          {
            "type": "p",
            "text": "1.3 **\"Approved Material\"** means a Contributed Material that Aapastech has approved for the Public Library. Each approval is recorded in the Platform's audit log."
          },
          {
            "type": "p",
            "text": "1.4 **\"Public Library\"** means the collection of Approved Materials that Aapastech makes available to Users under Part B."
          },
          {
            "type": "p",
            "text": "1.5 **\"Processed Forms\"** means technical versions of a Contributed Material that the Platform makes: compressed, resized, re-encoded or transcoded copies (including KTX2, lite, WebP and AVIF versions), thumbnails, tiles, mip-maps, and renders of it applied to 3D models."
          },
          {
            "type": "p",
            "text": "1.6 **\"Users\"** means holders of a Platform account, together with their customers, website visitors and shoppers who view or interact with experiences built on the Platform."
          },
          {
            "type": "p",
            "text": "1.7 **\"Affiliate\"** means an entity that controls, is controlled by, or is under common control with Aapastech, including 14818032 Canada Inc."
          },
          {
            "type": "p",
            "text": "1.8 **\"Brand Assets\"** means your trade marks, trade names, logos and get-up."
          }
        ]
      },
      {
        "title": "2. Ownership stays with you",
        "blocks": [
          {
            "type": "p",
            "text": "2.1 **Nothing in this Agreement transfers ownership of anything.** You keep all copyright, design rights, Brand Assets and other intellectual property in your Contributed Materials. You remain free to use them, and to license them to anyone else, in any way you choose."
          },
          {
            "type": "p",
            "text": "2.2 Aapastech owns the Platform, the Public Library as a curated collection, the Processed Forms it creates (to the extent they are new works), and the records and metadata it generates."
          }
        ]
      },
      {
        "title": "3. Permission you give us",
        "blocks": [
          {
            "type": "p",
            "text": "3.1 **Licence.** For each Approved Material, you grant Aapastech and its Affiliates a **worldwide, royalty-free, non-exclusive, perpetual and irrevocable licence**, with the right to sublicense through multiple tiers, to:"
          },
          {
            "type": "ul",
            "items": [
              "(a) host, store, copy, cache and back it up;",
              "(b) make Processed Forms of it, and adjust its technical presentation (colour management, tiling, scale, rotation, offset, UV mapping, brightness normalisation) so it renders correctly on 3D models;",
              "(c) publish, display, perform, distribute and make it available to Users through the Public Library and through any experience, website, plugin, export or render made with the Platform;",
              "(d) let Users use it, copy it into their own accounts, and change its metadata and parameters under Part B;",
              "(e) organise, rename for consistency, categorise, tag, version, retire, unpublish, remove, restore or replace it in the Public Library at Aapastech's discretion;",
              "(f) show it, attributed to you, in Aapastech's marketing describing the Public Library."
            ]
          },
          {
            "type": "p",
            "text": "3.2 **Why the licence is irrevocable.** Approved Materials are copied into Users' products and published experiences. If permission could be withdrawn, those products would break, so the licence cannot be revoked. Clause 8 explains how you can ask for a material to stop being offered for new use."
          },
          {
            "type": "p",
            "text": "3.3 **Promise not to sue, as a separate agreement.** In addition to the licence in clause 3.1, and as a separate contractual promise that stands even if that licence were found ineffective for any reason, you agree that you and your Affiliates, successors and assignees will never bring any claim against Aapastech, its Affiliates or any User for doing anything the licence in clause 3.1 or Part B permits."
          },
          {
            "type": "p",
            "text": "3.4 **Accepting electronically.** You agree that accepting this Agreement on the Platform is your signature and your written consent to the licence and promises in it. That acceptance consists of typing the Signatory's name, giving the company's legal name and confirming your authority. You will not challenge this Agreement, or any licence under it, on the ground that it was formed or signed electronically."
          }
        ]
      },
      {
        "title": "4. Credit and the integrity of your work",
        "blocks": [
          {
            "type": "p",
            "text": "4.1 **Credit.** Aapastech will show each Approved Material under the name of your library, or another credit you reasonably request, wherever the Public Library lists it. Users' own products may show the material without credit."
          },
          {
            "type": "p",
            "text": "4.2 **Changes you consent to.** You consent to the processing and adjustments described in clause 3.1(b) and to Users' changes permitted by Part B. You accept that these changes do not distort, mutilate or harm your honour or reputation."
          },
          {
            "type": "p",
            "text": "4.3 **Moral rights.** To the extent the law allows, you agree not to assert moral rights (including any right under section 57 of the Indian Copyright Act, 1957) against Aapastech, its Affiliates or Users for any use permitted by this Agreement. Where your employees or contractors created the material, you will obtain the same agreement from them. This clause limits only how such rights are enforced. It does not claim to remove any right that cannot legally be waived."
          }
        ]
      },
      {
        "title": "5. Brand Assets",
        "blocks": [
          {
            "type": "p",
            "text": "5.1 You grant Aapastech and its Affiliates a non-exclusive, worldwide, royalty-free licence, for as long as an Approved Material remains in the Public Library or in use, to use your name, library name and product identifiers (including SKUs) as you supplied them. This licence covers only identifying you as the contributor, and naming, labelling, searching and filtering your Approved Materials."
          },
          {
            "type": "p",
            "text": "5.2 Users may show your name and SKUs alongside a material only to identify it. This does not suggest that you endorse them."
          },
          {
            "type": "p",
            "text": "5.3 You must not include logos, watermarks, or third-party marks or artwork inside texture images. Aapastech may reject or remove any material that does."
          }
        ]
      },
      {
        "title": "6. Physical products are excluded",
        "blocks": [
          {
            "type": "p",
            "text": "6.1 This Agreement is about **digital depiction only.** Nothing in it gives Aapastech or any User any right to manufacture, sell or copy any physical product, pattern, finish or surface design shown in an Approved Material. The promise in clause 3.3 does not apply to any such physical activity."
          }
        ]
      },
      {
        "title": "7. What you confirm",
        "blocks": [
          {
            "type": "p",
            "text": "You confirm, on the date you submit and again on the date each material is approved, that:"
          },
          {
            "type": "ul",
            "items": [
              "7.1 you own, or are authorised to license, everything in each Contributed Material as set out in this Agreement;",
              "7.2 the Signatory has authority to bind you;",
              "7.3 no Contributed Material infringes anyone's intellectual property, privacy or publicity rights;",
              "7.4 no Contributed Material contains personal data, identifiable people, confidential information, malware, hidden content, or unlawful, obscene, defamatory or offensive material;",
              "7.5 your rights in the materials are not subject to any exclusive licence or other conflicting licence;",
              "7.6 the metadata you supply (names, SKUs, specifications) is accurate. Any prices are indicative only, and are not an offer by you to any User;",
              "7.7 you are not subject to sanctions administered by India, Canada, the European Union, the United Kingdom, the United States or the United Nations."
            ]
          }
        ]
      },
      {
        "title": "8. Withdrawal, retirement and takedown",
        "blocks": [
          {
            "type": "p",
            "text": "8.1 **Withdrawal request.** You may ask Aapastech to withdraw an Approved Material. Aapastech will then **retire** it within a reasonable time: it stops being offered for new use or copying. Existing uses, copies and published experiences may continue under the licence. Aapastech has no duty to recall them."
          },
          {
            "type": "p",
            "text": "8.2 **Where you lose the right.** If you tell us in writing that you no longer have the right to license a material (for example, a third party has made a valid claim), Aapastech will retire it and may, at its discretion, also remove it from the Platform. You remain responsible under clause 10 for any claim that results."
          },
          {
            "type": "p",
            "text": "8.3 **Aapastech's discretion.** Aapastech may approve, reject, retire, replace, remove or restore any material, and may suspend or discontinue the Public Library, at any time and for any reason. It owes you no obligation to publish, keep or promote any material."
          },
          {
            "type": "p",
            "text": "8.4 **Infringement notices (India).** Notices go to the Grievance Officer: **Shikha Gupta, contact@aapastech.com**. Aapastech will act on them under the Information Technology Act, 2000 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021."
          },
          {
            "type": "p",
            "text": "8.5 **Infringement notices (United States).** Notices under 17 U.S.C. §512 go to Aapastech's designated agent, **Shikha Gupta, contact@aapastech.com**. A notice must include the elements required by §512(c)(3), and counter-notices must meet §512(g)(3). Aapastech will remove or disable access to the material identified, notify the affected parties, and may restore it as §512(g) allows. Aapastech ends the access of repeat infringers where appropriate."
          }
        ]
      },
      {
        "title": "9. Liability",
        "blocks": [
          {
            "type": "p",
            "text": "9.1 **No warranty from us.** Aapastech provides the Platform and the Public Library \"as is\" and \"as available\". To the fullest extent the law allows, it gives no warranty of any kind: about availability, accuracy, approval, retention, attribution, promotion, or anything Users do."
          },
          {
            "type": "p",
            "text": "9.2 **What we are never liable for.** Aapastech is not liable for any of the following, however caused, even if it was told they might happen:"
          },
          {
            "type": "ul",
            "items": [
              "indirect, incidental, special, consequential, exemplary or punitive loss;",
              "lost profits, revenue, goodwill, data, business or opportunity;",
              "harm to reputation;",
              "anything a User or any other third party does with an Approved Material, including how a User describes a copy;",
              "any decision to approve, reject, retire, remove or restore a material."
            ]
          },
          {
            "type": "p",
            "text": "9.3 **Cap.** Aapastech's total liability arising out of or relating to this Agreement is limited to the greater of:"
          },
          {
            "type": "ul",
            "items": [
              "(a) the fees you paid Aapastech for the Platform in the 12 months before the event giving rise to the claim; and",
              "(b) INR 10,000."
            ]
          },
          {
            "type": "p",
            "text": "9.4 **Exceptions.** Nothing in this Agreement limits liability for fraud, or any other liability that cannot be limited by law. Nothing in it shortens any limitation period set by law."
          },
          {
            "type": "p",
            "text": "9.5 **Events outside our control.** Aapastech is not liable for any delay or failure caused by events beyond its reasonable control. These include outages at its hosting, storage or network providers."
          }
        ]
      },
      {
        "title": "10. Indemnity",
        "blocks": [
          {
            "type": "p",
            "text": "10.1 You will defend, indemnify and hold harmless Aapastech, its Affiliates, and their directors, officers, employees and Users against all claims, losses, liabilities, fines, costs and expenses (including reasonable legal fees) arising from:"
          },
          {
            "type": "ul",
            "items": [
              "(a) a breach of clause 7 or of this Agreement;",
              "(b) a claim that a Contributed Material, used as this Agreement permits, infringes or violates anyone's rights;",
              "(c) claims by your personnel or licensors relating to the Contributed Materials."
            ]
          },
          {
            "type": "p",
            "text": "10.2 Aapastech may take control of the defence and any settlement, at your cost. You may not settle a claim in a way that places an obligation on someone you are indemnifying without their written consent."
          }
        ]
      },
      {
        "title": "11. Data and records",
        "blocks": [
          {
            "type": "p",
            "text": "11.1 Aapastech processes the Signatory's and your personnel's personal data (name, email, role, IP address, user agent, timestamps). It does so to run submissions, moderation, credit and audit records, to send notices, and to protect its legal position. Processing follows the Privacy Policy (https://thridify.com/privacy-policy) and the Digital Personal Data Protection Act, 2023 where it applies. The controller of that personal data depends on where you are based: Aapastech Private Limited (the data fiduciary under that Act) for contributors in India; Aapastech OÜ (registry code 16453146; Tornimäe tn 3 // 5 // 7, 10145 Tallinn, Estonia) for contributors in the European Union or the United Kingdom, under the GDPR or the UK GDPR; and 14818032 Canada Inc. for contributors everywhere else. Where the controller is not Aapastech, Aapastech processes the data on the controller's behalf. Privacy questions go to contact@aapastech.com."
          },
          {
            "type": "p",
            "text": "11.2 You agree that Aapastech's electronic records are admissible evidence of this Agreement and of how it was carried out. These records include acceptance details, audit logs, content hashes, IP addresses and timestamps (Information Technology Act, 2000; Bharatiya Sakshya Adhiniyam, 2023)."
          }
        ]
      },
      {
        "title": "12. Term, changes and survival",
        "blocks": [
          {
            "type": "p",
            "text": "12.1 This Agreement takes effect when you first accept it and applies to every submission you make until Aapastech publishes a new version. A new version applies only to submissions made after you accept it."
          },
          {
            "type": "p",
            "text": "12.2 Clauses 2 to 13 continue to apply after the closure or deletion of your account, and after any material is retired or removed."
          }
        ]
      },
      {
        "title": "13. General",
        "blocks": [
          {
            "type": "p",
            "text": "13.1 **Governing law.** The laws of India govern this Agreement."
          },
          {
            "type": "p",
            "text": "13.2 **Disputes.** Any dispute arising out of or in connection with this Agreement will be finally settled by arbitration:"
          },
          {
            "type": "ul",
            "items": [
              "administered by the Delhi International Arbitration Centre (DIAC) under its rules;",
              "before a sole arbitrator appointed under those rules;",
              "seated in New Delhi;",
              "conducted in English."
            ]
          },
          {
            "type": "p",
            "text": "Either party may seek urgent interim relief from any competent court. Subject to arbitration, the courts at New Delhi have exclusive jurisdiction."
          },
          {
            "type": "p",
            "text": "13.3 **Transfer of this Agreement.** Aapastech may assign or transfer this Agreement to an Affiliate, an acquirer or a successor without your consent. You may not assign it without Aapastech's written consent."
          },
          {
            "type": "p",
            "text": "13.4 **Entire agreement.** This Agreement, Part B and the Platform Terms of Service (https://thridify.com/terms-of-service) are the entire agreement on this subject. If they conflict, this Agreement prevails for Contributed Materials."
          },
          {
            "type": "p",
            "text": "13.5 **Severability.** If a provision is invalid, it applies to the smallest extent needed to make it enforceable, and the rest of the Agreement continues."
          },
          {
            "type": "p",
            "text": "13.6 **No waiver or partnership.** A delay in exercising a right is not a waiver of it. This Agreement creates no partnership, joint venture, agency or employment."
          },
          {
            "type": "p",
            "text": "13.7 **Notices.** Aapastech may give notice by email to the account owner or through the Platform. You must send notices to contact@aapastech.com."
          },
          {
            "type": "p",
            "text": "13.8 **Injunctions.** A breach of clauses 3 to 7 may cause harm for which an injunction is an appropriate remedy."
          }
        ]
      }
    ]
  },
  {
    "title": "PART B — THRIDIFY PUBLIC MATERIAL LICENCE (PML-1.0)",
    "sections": [
      {
        "title": "B-1 Grant",
        "blocks": [
          {
            "type": "p",
            "text": "Aapastech grants each User a non-exclusive, worldwide, royalty-free licence to use, reproduce, display, adapt and distribute Approved Materials, and copies of them, for commercial or non-commercial purposes. The licence is perpetual, subject to B-5, and can be transferred only together with the User's business. It covers use within the User's products, product experiences, configurators, renders, images, videos, AR and 3D content, websites, marketplaces and marketing, including content made with, published from, or exported from the Platform."
          }
        ]
      },
      {
        "title": "B-2 Restrictions",
        "blocks": [
          {
            "type": "p",
            "text": "Users must not:"
          },
          {
            "type": "ul",
            "items": [
              "(1) sell, license or distribute Approved Materials as standalone texture, material or asset files, packs or libraries, or in any form that substitutes for the Public Library;",
              "(2) use them to train or evaluate machine-learning models for a competing texture, material or 3D-asset product;",
              "(3) claim to have created them;",
              "(4) remove or falsify credit metadata supplied by the Platform;",
              "(5) present a product as made or endorsed by the contributing brand when it is not, including by keeping the brand's name or SKU on a copy used for a different product;",
              "(6) use them unlawfully or in a defamatory, obscene or misleading way."
            ]
          }
        ]
      },
      {
        "title": "B-3 Physical products excluded",
        "blocks": [
          {
            "type": "p",
            "text": "This licence covers digital depiction only. It gives no right to manufacture, sell or reproduce any physical product, pattern or finish."
          }
        ]
      },
      {
        "title": "B-4 Copies",
        "blocks": [
          {
            "type": "p",
            "text": "A User who copies an Approved Material may change its metadata and parameters and add their own files. The underlying files remain covered by this licence. Files the User adds remain the User's."
          }
        ]
      },
      {
        "title": "B-5 No warranty, liability, retirement or termination",
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Approved Materials are provided \"as is\", with no warranty, including about non-infringement, accuracy of names, SKUs, prices or specifications, or colour fidelity. Users must check a material matches any real product they sell.",
              "Part A clause 9 applies to Users in the same way.",
              "Aapastech may retire or remove a material at any time. Retirement does not end the licence for existing uses.",
              "Aapastech may end this licence for a User who breaches B-2."
            ]
          }
        ]
      },
      {
        "title": "B-6 Indemnity",
        "blocks": [
          {
            "type": "p",
            "text": "Each User indemnifies Aapastech against claims arising from that User's breach of this licence."
          }
        ]
      },
      {
        "title": "B-7 Law",
        "blocks": [
          {
            "type": "p",
            "text": "Part A clauses 13.1 and 13.2 apply."
          }
        ]
      }
    ]
  },
  {
    "title": "PART C — SCHEDULE: APPROVED EXPERIENCES (PEL-1.0)",
    "sections": [
      {
        "title": "About this schedule",
        "blocks": [
          {
            "type": "p",
            "text": "This schedule applies when you submit a 3D product experience to Thridify's Public Experience Library. It adds to Part A. Where this schedule and Part A differ about experiences, this schedule wins. You accept it separately, by typing your name when you submit an experience, and the Platform records that acceptance with the submission under version **PEL-1.0**. Clause 3.4 of Part A applies to that acceptance."
          }
        ]
      },
      {
        "title": "C-1 Definitions",
        "blocks": [
          {
            "type": "p",
            "text": "C-1.1 **\"Contributed Experience\"** means each 3D product experience you submit, with everything in it: 3D models and meshes in any format, textures, materials and maps, variants, options and configuration rules, hotspots and their text and links, lighting, camera, backdrop and scene settings, thumbnails and posters, and names, descriptions, categories and other metadata."
          },
          {
            "type": "p",
            "text": "C-1.2 **\"Approved Experience\"** means a Contributed Experience that Aapastech has approved for the Public Experience Library. Each approval, and the version it created, is recorded in the Platform's audit log."
          },
          {
            "type": "p",
            "text": "C-1.3 **\"Snapshot\"** means the frozen copy of a Contributed Experience that the Platform makes at the moment you submit it. Aapastech reviews and publishes the Snapshot, not the working product in your account."
          },
          {
            "type": "p",
            "text": "C-1.4 **\"Import\"** means a User's own copy of an Approved Experience, made in that User's account."
          },
          {
            "type": "p",
            "text": "C-1.5 **\"Public Experience Library\"** means the collection of Approved Experiences that Aapastech makes available to Users under clause C-6."
          }
        ]
      },
      {
        "title": "C-2 How Part A applies to experiences",
        "blocks": [
          {
            "type": "p",
            "text": "Part A applies to Contributed Experiences and Approved Experiences as if they were Contributed Materials and Approved Materials, with these changes:"
          },
          {
            "type": "ul",
            "items": [
              "(a) **Processed Forms** (clause 1.5) also include optimised, compressed or simplified models, conversions to other formats (including USDZ for AR), lower-detail versions, still renders, turntables and videos, and AI-generated lifestyle images made from the experience. AI-generated images are labelled as such wherever the Platform requires.",
              "(b) **Use by Users** (clause 3.1(d)): Users may import Approved Experiences into their accounts, and use, change and publish their Imports, as clause C-6 allows.",
              "(c) **Showing your work** (clause 3.1(f)): Aapastech may also show Approved Experiences, renders of them and your library's public profile (name, bio, website and picture) on creator pages, in the Public Experience Library, and to new Users choosing experiences when they sign up.",
              "(d) **Your own marks** (clause 5.3): your own Brand Assets may appear where they are part of the product you depict, such as a badge on a chair. Third-party marks, logos and artwork may not appear anywhere in the experience.",
              "(e) **Physical products** (clause 6) applies in full. Importing or publishing an experience gives no one any right to make, sell or copy the product it shows."
            ]
          }
        ]
      },
      {
        "title": "C-3 Snapshots and versions",
        "blocks": [
          {
            "type": "p",
            "text": "C-3.1 Once you submit, later changes to your working product do not change the Snapshot. To update an Approved Experience, submit it again. If Aapastech approves the new Snapshot, it becomes the next version and the previous version is retired."
          },
          {
            "type": "p",
            "text": "C-3.2 If a Snapshot is rejected, or you withdraw it before it is approved, Aapastech deletes it."
          }
        ]
      },
      {
        "title": "C-4 Imports are independent copies",
        "blocks": [
          {
            "type": "p",
            "text": "C-4.1 Each Import is a separate copy that the User controls in their own account. If an Approved Experience is retired or removed under clause 8 of Part A, nobody can import it any more, but Imports already made are not changed or deleted and the licence in clause C-6 continues for them. Aapastech has no duty to recall Imports."
          },
          {
            "type": "p",
            "text": "C-4.2 This is why the licence in clause 3.1 of Part A cannot be revoked for experiences either: a User's live product page would break if it could."
          }
        ]
      },
      {
        "title": "C-5 What you also confirm",
        "blocks": [
          {
            "type": "p",
            "text": "In addition to clause 7 of Part A, you confirm, on the date you submit and again on the date each experience is approved, that:"
          },
          {
            "type": "ul",
            "items": [
              "C-5.1 you hold the rights in every part of the experience, including models and textures made for you by employees or contractors, and including any third-party models, textures or environment images, whose licence allows everything this Agreement permits (assets licensed for editorial use only, or without a right to redistribute, may not be included);",
              "C-5.2 hotspot text and links are accurate and lawful, and no link leads to unlawful or harmful content. Aapastech may remove any link;",
              "C-5.3 the experience contains no hidden content, scripts, tracking code or anything designed to collect data from people who view it."
            ]
          }
        ]
      },
      {
        "title": "C-6 Licence to Users (Thridify Public Experience Licence, PEL-1.0)",
        "blocks": [
          {
            "type": "p",
            "text": "C-6.1 **Grant.** Aapastech grants each User a non-exclusive, worldwide, royalty-free licence to import Approved Experiences and to use, copy, display, change, adapt and publish their Imports, for commercial or non-commercial purposes. The licence covers the User's own commerce and marketing: product pages, online stores, marketplaces, configurators, AR and 3D viewers, renders, images, video, social media and advertising, including through the Platform's embeds, plugins and exports. It is perpetual, subject to clause C-6.6, and can be transferred only together with the User's business."
          },
          {
            "type": "p",
            "text": "C-6.2 **Changes.** A User may change anything in their Import: names, prices, SKUs, descriptions, variants, materials, hotspots, scenes and files. Files the User adds remain the User's. The parts that came from the Contributed Experience remain covered by this licence."
          },
          {
            "type": "p",
            "text": "C-6.3 **What Users must not do.** Users must not:"
          },
          {
            "type": "ul",
            "items": [
              "(1) sell, license, give away or distribute the model files, textures or the experience **on their own**, for example as downloads, asset packs, listings on 3D-model marketplaces, or in any form that substitutes for the Public Experience Library. Reselling the model files by themselves is never allowed;",
              "(2) use an Import to train or evaluate machine-learning models for a product that competes with the Platform or offers 3D assets;",
              "(3) claim to have created the original experience;",
              "(4) present a product as made, sold or endorsed by the contributor when it is not. A User who uses an Import to show a product that is not the contributor's must remove the contributor's names, marks and SKUs from it;",
              "(5) use an Import to show shoppers a product the User does not actually offer, or in any other unlawful, defamatory, obscene or misleading way."
            ]
          },
          {
            "type": "p",
            "text": "C-6.4 **Physical products excluded.** This licence covers digital depiction only. It gives no right to make, sell or copy any physical product, design, pattern or finish."
          },
          {
            "type": "p",
            "text": "C-6.5 **No warranty.** Approved Experiences are provided \"as is\", with no warranty, including about non-infringement, dimensions, accuracy of names, SKUs, prices or specifications, or colour fidelity. Users must check that an Import matches any real product they sell. Part A clause 9 applies to Users in the same way."
          },
          {
            "type": "p",
            "text": "C-6.6 **Ending the licence.** Aapastech may end this licence for a User who breaches clause C-6.3. That User must then unpublish and delete the Imports concerned."
          },
          {
            "type": "p",
            "text": "C-6.7 **Indemnity and law.** Each User indemnifies Aapastech against claims arising from that User's breach of this licence. Part A clauses 13.1 and 13.2 apply."
          }
        ]
      },
      {
        "title": "C-7 Order, featured and sponsored placement",
        "blocks": [
          {
            "type": "p",
            "text": "C-7.1 Aapastech decides how the Public Experience Library is ordered and which experiences are featured. You have no right to any position."
          },
          {
            "type": "p",
            "text": "C-7.2 Aapastech may later offer paid sponsored placement under a separate written agreement. Nothing in this schedule obliges you to buy placement or Aapastech to provide it. Sponsored items will always be labelled as sponsored."
          }
        ]
      },
      {
        "title": "C-8 Changes to this schedule",
        "blocks": [
          {
            "type": "p",
            "text": "A new version of this schedule applies only to experiences submitted after you accept it. Snapshots and Imports made under an earlier version stay under that version."
          }
        ]
      }
    ]
  },
  {
    "title": "PART D — 3D SPACES (PSL-1.0)",
    "sections": [
      {
        "title": "About these terms",
        "blocks": [
          {
            "type": "p",
            "text": "These terms apply when you submit a 3D space, such as a room, a shop or a garden, to the public library of 3D spaces on Thridify. You accept them in the app by typing your full name when you submit, and we record your acceptance with the submission under version **PSL-1.0**. They apply to that space from then on. They stand on their own: Parts A, B and C are about materials and experiences and do not apply to spaces."
          },
          {
            "type": "p",
            "text": "**\"We\"** and **\"Thridify\"** mean Aapastech Private Limited, the company named in Part A, which runs Thridify. **\"You\"** means the account that submits the space."
          }
        ]
      },
      {
        "title": "D-1 The space stays yours",
        "blocks": [
          {
            "type": "p",
            "text": "You keep ownership of your 3D space and everything in it. Nothing is transferred to us or to anyone else, and you may go on using the space, selling it or licensing it elsewhere."
          }
        ]
      },
      {
        "title": "D-2 What you allow us to do",
        "blocks": [
          {
            "type": "p",
            "text": "You give us a permanent, worldwide, non-exclusive, royalty-free licence to store, review, publish, retire and remove the space, together with the pictures made from it, and to let any Thridify account use it as described in D-3. The licence is permanent because other people's product pages will depend on it."
          }
        ]
      },
      {
        "title": "D-3 What other accounts may do",
        "blocks": [
          {
            "type": "p",
            "text": "An account may:"
          },
          {
            "type": "ul",
            "items": [
              "show its products in your space;",
              "add a copy of the space to its own spaces, and change that copy;",
              "use the space and its copy on its website, in its store and on its sales channels, including in pictures and videos of its products."
            ]
          },
          {
            "type": "p",
            "text": "If an account shares a product shown in your space in the experience library, the space goes along with that product, and the accounts that add the product may use the space in the same way."
          },
          {
            "type": "p",
            "text": "Nobody may sell or give away the files of the space on their own, for example as a download, in an asset pack or on a 3D model marketplace."
          }
        ]
      },
      {
        "title": "D-4 The copy we take",
        "blocks": [
          {
            "type": "p",
            "text": "When you submit, we take a frozen copy of the version you published. That copy is what we review and what the library shows. If you change your own space later, the library does not change; submit the space again to update it. When we approve the new version it takes the place of the old one. Nothing else in your account is shared."
          },
          {
            "type": "p",
            "text": "If we turn a submission down, or you withdraw it before we decide, we delete the frozen copy."
          }
        ]
      },
      {
        "title": "D-5 Review",
        "blocks": [
          {
            "type": "p",
            "text": "We review every submission before it appears. We may correct its title, description and room types. We may turn it down, and we may take it out of the library later. We choose the order in which spaces are listed and which ones are featured."
          },
          {
            "type": "p",
            "text": "The library lists the space under the library name you give when you submit. Nobody pays, or gets paid, for a space in the library."
          }
        ]
      },
      {
        "title": "D-6 Taking a space out",
        "blocks": [
          {
            "type": "p",
            "text": "You can take your space out of the library at any time in the app. From then on nobody can add it. Products already shown in it keep working, and so do copies that accounts have already added, because their product pages would break otherwise."
          },
          {
            "type": "p",
            "text": "If the law or someone's rights require it, we may remove the space from those products and copies too."
          }
        ]
      },
      {
        "title": "D-7 What you confirm",
        "blocks": [
          {
            "type": "p",
            "text": "When you submit, you confirm that:"
          },
          {
            "type": "ul",
            "items": [
              "you made the space, or you have permission for every part of it, including models, textures and photos that others made;",
              "it shows no logos or trademarks of others, no artwork you may not share, no people and no personal data;",
              "if the space was made from photos, scans or files that you provided, you own them or have permission to use them here, and if they show someone's home, the owner agreed to it."
            ]
          },
          {
            "type": "p",
            "text": "If you think a space in the library uses your work, or shows your home, without your permission, write to contact@aapastech.com with a link to the space. We will look into it and take the space down if you are right."
          }
        ]
      },
      {
        "title": "D-8 What a space is not",
        "blocks": [
          {
            "type": "p",
            "text": "The furniture and decoration in a space are there to set the scene. They are not products for sale. A space says nothing about how a real room is built, so do not plan or build from it."
          }
        ]
      },
      {
        "title": "D-9 Other terms, and changes to these",
        "blocks": [
          {
            "type": "p",
            "text": "The Thridify Platform Terms (https://thridify.com/legal/platform-terms), which the app calls the Terms of Service, apply as well. If they say something different about a space you submitted, these terms count."
          },
          {
            "type": "p",
            "text": "If we change these terms, the new version applies only to spaces submitted after you accept it. A space you submitted earlier stays under the version you accepted then."
          }
        ]
      }
    ]
  }
];
