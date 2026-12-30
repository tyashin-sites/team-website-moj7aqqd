import { LegalDocument, LegalSection } from '@/components/LegalDocument';
import { LegalLink } from '@/components/LegalEntity';
import { COUNTRY_TERMS_UPDATE_DATE } from '@/content/legal/group';
import { pageMetadata } from '@/lib/seo';

// Sections 5, 8 and 9 of the Platform Terms as they read from 2 November 2026 until
// COUNTRY_TERMS_UPDATE_DATE, word for word. They still apply to older accounts for a while
// (section 19: 30 days' notice), so this text is a record: never edit it. Linked from the note at
// the top of the Platform Terms; not for search engines, so not in site-routes.ts.

export const metadata = pageMetadata({
  title: 'Platform Terms: previous wording',
  description:
    'Sections 5, 8 and 9 of the Thridify Platform Terms as they read from 2 November 2026, for accounts opened before the change.',
  path: '/legal/platform-terms/2026-11-02',
  extra: { robots: { index: false, follow: true } },
});

export default function PreviousPlatformTermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Platform Terms: previous wording of sections 5, 8 and 9"
      breadcrumbLabel="Platform Terms, previous wording"
      effectiveDate="2 November 2026"
      note={
        <>
          This is how sections 5, 8 and 9 read until {COUNTRY_TERMS_UPDATE_DATE}. If your account
          was opened before that date, they still apply to you until 30 days after we tell you
          about the change. The other sections stayed the same. You can read them in the{' '}
          <LegalLink href="/legal/platform-terms">current Platform Terms</LegalLink>.
        </>
      }
    >
      <LegalSection title="5. Fees, billing, trials, renewals, taxes and refunds" id="fees">
        <p>
          <strong>Paying us directly.</strong> If you buy a Plan, credits or services from us
          directly, you pay at checkout through the payment processor shown there (Razorpay
          in India), in the currency shown there. The processor handles your payment details
          under its own terms.
          Your Order Form may set other payment terms, such as payment against an invoice.
          Each company bills and collects payment from its own customers: Aapastech
          Private Limited in India, Aapastech OÜ in the European Union and the United Kingdom,
          and 14818032 Canada Inc. everywhere else.
        </p>
        <p>
          <strong>Shopify Billing.</strong> If you use Thridify through our Shopify app,
          Shopify charges you for the app on your Shopify bill, under Shopify&rsquo;s terms.
          You approve each subscription and each one-time charge on Shopify&rsquo;s billing
          screen before it applies.
        </p>
        <p>
          <strong>Trials.</strong> Some Plans start with a free trial. We tell you how long it
          lasts before it starts, and we may limit trials to one per customer or store. In the
          Shopify app, the subscription you approve starts charging when the trial ends unless
          you cancel before then.
        </p>
        <p>
          <strong>Renewals.</strong> Shopify Billing subscriptions renew automatically every 30
          days or every year, as shown on Shopify&rsquo;s billing screen, until you cancel,
          change Plan or uninstall the app. Plans you buy from us directly run for the period
          you paid for and renew when you pay for the next period; we do not charge you
          automatically unless your Order Form says so. If you do not renew, the paid
          features of your Plan end when the period ends.
        </p>
        <p>
          <strong>Price changes.</strong> We may change our prices. A new price applies to you
          from your next renewal after we have given you at least 30 days&rsquo; notice. For
          Shopify Billing, a new price applies only once you approve it on Shopify.
        </p>
        <p>
          <strong>Taxes.</strong> You pay any taxes that apply to the Fees, other than taxes on
          our income. If you are in India and pay us directly, our prices include GST, and the
          invoice shows it separately. Elsewhere, the checkout, Order Form or invoice shows
          whether tax is included or added. Taxes on Shopify Billing charges are handled by
          Shopify under its terms.
        </p>
        <p>
          <strong>Late payment.</strong> If a payment fails or is overdue, we will tell you. If
          it is still unpaid 14 days later, we may suspend the paid features of your Account
          until you pay.
        </p>
        <p>
          <strong>Refunds.</strong> Fees are not refundable, except where sections 3, 15, 18 or
          19 say so or where the law requires a refund. Nothing in these terms takes away a
          refund right the law gives you. A Shopify Billing charge can only be refunded
          through Shopify.
        </p>
      </LegalSection>

      <LegalSection title="8. Rules for content you put on Thridify" id="rules">
        <p>
          You are responsible for everything you upload, publish or host through Thridify,
          including content your own visitors or staff add. You must not use Thridify, and
          must not let anyone use your account or site, to host, display, upload, change,
          publish, send, store or share anything that:
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>belongs to someone else and that you have no right to use;</li>
          <li>
            is obscene, pornographic or paedophilic, invades someone&rsquo;s privacy (including
            bodily privacy), insults or harasses anyone on the basis of gender, is racially or
            ethnically objectionable, relates to or encourages money laundering or gambling,
            or promotes enmity between groups on grounds of religion or caste with intent to
            incite violence;
          </li>
          <li>is harmful to children;</li>
          <li>infringes a patent, trademark, copyright or other proprietary right;</li>
          <li>
            deceives or misleads people about where a message came from, or knowingly spreads
            misinformation or anything false and misleading;
          </li>
          <li>impersonates another person;</li>
          <li>
            threatens the unity, integrity, defence, security or sovereignty of India,
            India&rsquo;s friendly relations with other countries, or public order, incites any
            cognisable offence, prevents the investigation of an offence, or insults another
            nation;
          </li>
          <li>
            contains a virus or other code meant to interrupt, destroy or limit any computer
            resource;
          </li>
          <li>
            is an online game that is not verified as permissible, or advertises or promotes
            one; or
          </li>
          <li>breaks any law in force.</li>
        </ol>
        <p>
          <strong>What we can do.</strong> If you break these rules, our privacy policy or
          these terms, we can suspend or end your access immediately, and remove or disable
          access to the content, or both. If the content breaks the law, you may face
          penalties under the Information Technology Act, 2000 and other laws. If the breach
          is an offence that the law requires us to report, for example under the Bharatiya
          Nagarik Suraksha Sanhita, 2023 or the Protection of Children from Sexual Offences
          Act, 2012, we will report it to the authorities. We remind all users of these rules
          at least once every three months.
        </p>
      </LegalSection>

      <LegalSection title="9. Content made with our AI tools" id="ai-content">
        <p>
          Some Thridify features create or change images, video or audio with AI. You must not
          use them to make anything unlawful, including realistic fakes of real people or
          events. Misusing them can lead to penalties under the Information Technology Act,
          2000, the Bharatiya Nyaya Sanhita, 2023, the Protection of Children from Sexual
          Offences Act, 2012, the Representation of the People Act, 1951, the Indecent
          Representation of Women (Prohibition) Act, 1986, the Sexual Harassment of Women at
          Workplace (Prevention, Prohibition and Redressal) Act, 2013 and the Immoral Traffic
          (Prevention) Act, 1956. If you misuse them we may remove the content at once,
          suspend or close your account (keeping the evidence), tell a victim who complains
          who you are where the law allows, and report offences to the authorities. Do not
          remove labels or metadata that mark content as AI-generated.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
