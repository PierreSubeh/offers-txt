import GuideShell from '@/components/guide-shell';
import { getGuide, LAST_CHECKED } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('shopify-unique-discount-codes');

export const metadata = pageMetadata({
  path: `/guides/${guide.slug}`,
  title: guide.title,
  description: guide.description,
  type: 'article',
  published: guide.published,
  modified: guide.modified,
});

const FAQ = [
  {
    q: 'How do I make a Shopify discount code single use?',
    a: 'For a code only one person should ever use, set "Limit number of times this discount can be used in total" to 1. For a code anyone may use once, choose "Limit to one use per customer", which Shopify tracks by email address or phone number. Note the difference: one use per customer still lets every new customer use the same code once.',
  },
  {
    q: 'Can Shopify generate unique discount codes in bulk?',
    a: 'The Shopify Help Center pages we checked in December 2026 describe creating one code at a time, with a Generate code button for a random name. To create many unique codes, merchants use an app from the Shopify App Store, an email tool that generates a code per recipient, or the Admin API, which adds up to 250 codes to a discount per request. A store can hold up to 20,000,000 unique codes in total.',
  },
  {
    q: 'How do I send a unique discount code to each customer?',
    a: 'Shopify Messaging can send a discount you created in the admin, and its automations include welcome and birthday discount emails. The Shopify docs we checked do not describe generating a different code per recipient. Email tools such as Klaviyo document generating a unique Shopify code for each person when a message sends.',
  },
  {
    q: 'Do Shopify discount codes care about capital letters?',
    a: 'No. Shopify’s Storefront API documentation states that discount codes are case insensitive. Shopify does advise avoiding special characters in code names, so that the code is added to the checkout URL correctly.',
  },
];

const SOURCES = [
  { label: 'Shopify Help Center: Discount types', url: 'https://help.shopify.com/en/manual/discounts/discount-types' },
  { label: 'Shopify Help Center: Amount off products and orders (create a code, Generate code, usage limits)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount' },
  { label: 'Shopify Help Center: Discount codes (20,000,000 code limit, recreated discounts, special characters)', url: 'https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes' },
  { label: 'Shopify Help Center: Managing discounts (shareable discount links)', url: 'https://help.shopify.com/en/manual/discounts/managing-discounts' },
  { label: 'Shopify Help Center: Discount combinations (up to 5 product or order codes per order)', url: 'https://help.shopify.com/en/manual/discounts/discount-combinations' },
  { label: 'Shopify Help Center: Discounts FAQ (usage history is not reset by deactivating or renaming)', url: 'https://help.shopify.com/en/manual/discounts/discounts-faq' },
  { label: 'Shopify Help Center: Shopify Messaging email templates (discounts must be created in the admin first)', url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/templates' },
  { label: 'Shopify Help Center: Shopify Messaging automations (welcome and birthday discount messages)', url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create' },
  { label: 'Shopify Dev: discountRedeemCodeBulkAdd mutation (up to 250 codes per request)', url: 'https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd' },
  { label: 'Shopify Dev: DiscountCodeBasicInput (usage limit counted per code; one use per customer matching)', url: 'https://shopify.dev/docs/api/admin-graphql/latest/input-objects/DiscountCodeBasicInput' },
  { label: 'Shopify Dev: cartDiscountCodesUpdate (discount codes are case insensitive)', url: 'https://shopify.dev/docs/api/storefront/latest/mutations/cartDiscountCodesUpdate' },
  { label: 'Shopify App Store: Bulk Discount Code Bot by Seguno (third party app listing)', url: 'https://apps.shopify.com/bulk-discount-generator' },
  { label: 'Klaviyo Help Center: How to create unique coupon codes for Shopify', url: 'https://help.klaviyo.com/hc/en-us/articles/115006155388' },
];

const STEPS: string[] = [
  'In the Shopify admin, go to Discounts and click Create discount.',
  'Choose the type: Amount off products, Amount off orders, Buy X get Y, or Free shipping.',
  'Under Method, select Discount code.',
  'Type a code name, or click Generate code for a random one. Avoid special characters.',
  'Set the discount value and what it applies to, then any minimum purchase requirement.',
  'Under Eligibility, choose all customers, specific customers, customer segments, or markets.',
  'Under Maximum discount uses, choose a total limit, one use per customer, or both.',
  'Under Combinations, tick only the discount classes this code may combine with.',
  'Set the start date and an end date. Dates follow the time zone in your Shopify admin.',
  'Click Save.',
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="A single code shared by everyone is the easiest code to leak. Shopify gives you two ways to tighten it: usage limits on one code, and many unique codes that each work once. Here is how each works, based on the Shopify Help Center, and when to use which."
      answer={
        <>
          <p>
            <strong>For one code, use Maximum discount uses.</strong> &quot;Limit to one use per customer&quot; lets each
            customer use the code once, tracked by email or phone. A total limit of 1 means only the first person can use it.
          </p>
          <p>
            <strong>For a code per customer, you need many unique codes.</strong> The Help Center pages we checked describe
            creating codes one at a time, so merchants generate unique codes in bulk with an app, an email tool such as
            Klaviyo, or the Admin API (up to 250 codes per request). Each store can hold up to 20,000,000 unique codes.
          </p>
        </>
      }
      toc={[
        { id: 'create', label: 'Create a discount code in Shopify' },
        { id: 'limits', label: 'Single use, one per customer, and unique codes' },
        { id: 'bulk', label: 'Generate many unique codes' },
        { id: 'send', label: 'Send unique codes by email' },
        { id: 'after', label: 'After launch: links, combinations and retiring codes' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="create">Create a discount code in Shopify</h2>
      <p>
        Shopify has three built in discount types: amount off (of products or of the whole order), Buy X get Y, and free
        shipping. Each can be a discount code or an automatic discount. The steps below follow the Shopify Help Center
        article on amount off discounts as of {LAST_CHECKED}; menu names can change, so check the linked article if a label
        differs.
      </p>
      <ol>
        {STEPS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <div className="note">
        <p>
          <strong>Choose carefully up front.</strong> Shopify does not let you change a discount&apos;s type or method after it
          is created. If you picked the wrong one, create a new discount.
        </p>
      </div>

      <h2 id="limits">Single use, one per customer, and unique codes</h2>
      <p>
        These three are often confused, and the difference decides whether a leaked code costs you anything.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Setup</th>
              <th>Who can use it</th>
              <th>If it leaks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>One code, one use per customer</td>
              <td>Every customer, once each. Shopify matches customers by email address or phone number.</td>
              <td>Anyone new can still use it once. Fine for public codes, weak for private ones.</td>
            </tr>
            <tr>
              <td>One code, total limit of 1</td>
              <td>Only the first person to complete an order with it.</td>
              <td>Whoever gets there first wins, possibly not the customer you meant.</td>
            </tr>
            <tr>
              <td>Unique codes, each limited to 1 use</td>
              <td>Each recipient, with their own code.</td>
              <td>A copied code has usually been used already. This is the setup that stops leaks.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        On the total limit: the Help Center notes that a total limit on its own still allows one customer to use the code
        more than once, so combine it with one use per customer where that matters. Shopify&apos;s API documentation says the
        usage limit is counted for each code, so when a discount holds many codes, a limit of 1 makes each code single use.
      </p>
      <p>
        Two caveats from Shopify&apos;s docs. Deactivating, reactivating or renaming a code does not reset its usage history.
        And if you delete a one use per customer discount and create it again, customers who used the old one can use the
        new one once more, because the limit belongs to each discount.
      </p>

      <h2 id="bulk">Generate many unique codes</h2>
      <p>
        The Shopify Help Center pages we checked in {LAST_CHECKED} describe creating a code by typing a name or clicking
        Generate code, one at a time. For dozens or thousands of codes, there are three routes:
      </p>
      <div className="ledger-entries">
        <div className="entry">
          <span className="folio">No. 01</span>
          <div>
            <h3>An app from the Shopify App Store</h3>
            <p>
              Several third party apps in the Shopify App Store generate sets of unique codes for your discounts, and some
              export them as a CSV. Bulk Discount Code Bot, for example, is listed by the developer Seguno, not by Shopify. Compare pricing,
              code limits and reviews before choosing one.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 02</span>
          <div>
            <h3>Your email or SMS tool</h3>
            <p>
              Some email tools create the codes for you at send time. Klaviyo&apos;s help center describes connecting Shopify
              and generating a unique code for each recipient, made of an optional prefix and random characters. This is
              usually the simplest route for welcome and win back codes.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 03</span>
          <div>
            <h3>The Shopify Admin API</h3>
            <p>
              Developers can add codes to an existing discount with the <code className="inline">discountRedeemCodeBulkAdd</code>{' '}
              mutation. Shopify documents a maximum of 250 codes per request, processed asynchronously, and describes it
              as a way to automate distributing codes through email or other channels.
            </p>
          </div>
        </div>
      </div>
      <p>
        Whichever route you use, the store wide ceiling applies: Shopify sets a cumulative limit of 20,000,000 unique
        discount codes per store, and apps cannot raise it. Clean out codes from finished campaigns now and then.
      </p>

      <h2 id="send">Send unique codes by email</h2>
      <p>
        Shopify Messaging, formerly Shopify Email, sends discounts you have already created in the admin, and its automations
        include welcome discount emails for new subscribers and a birthday message with a discount code. The Shopify docs we
        checked do not describe generating a different code for every recipient, so a code sent this way is typically the
        same for everyone who receives it. Set one use per customer and an end date on it.
      </p>
      <p>
        For a truly unique code per person, use a tool that generates codes at send time, such as Klaviyo&apos;s unique Shopify
        coupons, or generate a set with an app and merge one code into each message. Keep the generated discount&apos;s total
        limit at 1 per code.
      </p>

      <h2 id="after">After launch: links, combinations and retiring codes</h2>
      <ul>
        <li>
          <strong>Shareable links.</strong> From a discount&apos;s page, Promote, then Get a shareable link creates a link that
          applies the discount automatically at checkout. Each link carries a single discount, and the discount must be
          active.
        </li>
        <li>
          <strong>Combinations.</strong> Customers can use up to 5 product or order discount codes and 1 shipping code on an
          order, and only when each discount&apos;s combination setting allows it. If you do not want a unique welcome code
          stacking on a sale code, leave that combination unticked.
        </li>
        <li>
          <strong>Retiring.</strong> When a campaign ends, deactivate its codes and list the public ones as no longer working
          on your official promo codes page. The <a href="/promo-code-page-generator">promo code page generator</a> builds
          that page, and the optional offers.json that the <a href="/promo-code-checker">promo code checker</a> reads.
        </li>
      </ul>
      <p>
        For the wider strategy, see <a href="/guides/stop-coupon-code-leaks">how to stop coupon code leaks</a>. If a code
        you set up is being refused, work through the{' '}
        <a href="/guides/shopify-discount-code-not-working">Shopify discount code troubleshooting checklist</a>.
      </p>
    </GuideShell>
  );
}
