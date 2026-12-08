import GuideShell from '@/components/guide-shell';
import { getGuide, LAST_CHECKED } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('shopify-discount-code-not-working');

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
    q: 'Why does my Shopify discount code say "Enter a valid discount code"?',
    a: 'According to the Shopify Help Center, that message means the code does not exist or is not currently active. Check the spelling against the code in your admin, the start and end dates and times in your store’s time zone, and whether the discount was deactivated. A deactivated code can also show "Unable to find a valid discount matching the code entered".',
  },
  {
    q: 'Why does Shopify say a discount code has already been used?',
    a: 'The usage limit was reached, either one use per customer or the total limit. Shopify also holds a code against its limit while a submitted order’s payment is pending, and an unfinished checkout can keep holding it. A declined payment releases the hold. Deactivating or renaming the code does not reset its usage history; create a new code for a fresh start.',
  },
  {
    q: 'Why is my Shopify discount not applying to sale items?',
    a: 'Check what the discount applies to and its combination settings. If sale prices come from another discount, the two only combine when both discounts allow it, and Shopify otherwise applies the better one for the customer. If the code applies only to specific products or collections, items outside them are not discounted.',
  },
  {
    q: 'Why is there no discount code box at my Shopify checkout?',
    a: 'Shopify lists four reasons: the store has no active discount codes, the checkout came from a draft order invoice, the customer uses Shop Pay and has not logged in yet, or a third party app that affects checkout is hiding the field.',
  },
];

const SOURCES = [
  { label: 'Shopify Help Center: Discounts FAQ (checkout error messages, usage holds, missing code field)', url: 'https://help.shopify.com/en/manual/discounts/discounts-faq' },
  { label: 'Shopify Help Center: Managing discounts (deactivated code message, segment limits, shareable links)', url: 'https://help.shopify.com/en/manual/discounts/managing-discounts' },
  { label: 'Shopify Help Center: Discount codes (time zone, 100 specific customers or products, special characters)', url: 'https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes' },
  { label: 'Shopify Help Center: Amount off products and orders (minimums, eligibility, purchase type, usage limits)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount' },
  { label: 'Shopify Help Center: Buy X get Y discounts (get item not added automatically, POS)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y' },
  { label: 'Shopify Help Center: Free shipping discounts (countries, excluded rates)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/free-shipping' },
  { label: 'Shopify Help Center: Discount combinations (limits per order, unsupported checkouts)', url: 'https://help.shopify.com/en/manual/discounts/discount-combinations' },
  { label: 'Shopify Help Center: Sales channel discounts (codes on all channels, POS Pro for automatic discounts)', url: 'https://help.shopify.com/en/manual/discounts/sales-channel-discounts' },
  { label: 'Shopify Dev: cartDiscountCodesUpdate (discount codes are case insensitive)', url: 'https://shopify.dev/docs/api/storefront/latest/mutations/cartDiscountCodesUpdate' },
];

const CHECKS: { title: string; why: string; fix: string }[] = [
  {
    title: 'The discount is not active right now',
    why: 'Codes only work between their start and end date and time, in the time zone set in your Shopify admin, and Shopify notes a code expires at the end time on the end date. A customer in another time zone can hit the cutoff earlier or later than they expect. A deactivated code shows "Unable to find a valid discount matching the code entered".',
    fix: 'Open the discount in your admin and check its status, start and end, and your store time zone in settings.',
  },
  {
    title: 'The customer entered a different code',
    why: 'Shopify codes are not case sensitive, but every other character must match. Shopify advises avoiding special characters in code names so they are added to the checkout URL correctly, and letters like O and 0 are easy to swap.',
    fix: 'Ask for a screenshot of what was typed. Rename future codes to plain letters and numbers that cannot be confused.',
  },
  {
    title: 'The items in the cart are not covered',
    why: 'If the code applies to specific products or collections, it does not discount anything else, and the customer sees that the code is not valid for the items in their cart. For Buy X get Y, the free or discounted item is never added automatically; the customer must add it.',
    fix: 'Compare the cart with the discount’s Applies to settings. For Buy X get Y, tell customers to add the get item themselves.',
  },
  {
    title: 'The minimum is not met',
    why: 'A minimum purchase amount counts product prices only, not shipping or taxes. When the discount targets specific products, only those products count toward the minimum, and purchased gift cards are left out unless you included the gift card product.',
    fix: 'Recalculate the cart total the way Shopify does, from eligible product prices only, and make the minimum visible wherever you promote the code.',
  },
  {
    title: 'The customer is not eligible',
    why: 'Codes can be limited to specific customers, customer segments or markets. Customers are identified at checkout by a valid email address or phone number. The Shopify FAQ adds that segment discounts apply only to existing customers, because first time buyers are not in a segment until their first order completes.',
    fix: 'Ask which email the customer used at checkout. For first order offers, do not rely on a segment; use eligibility that includes new customers.',
  },
  {
    title: 'The usage limit was reached, or a checkout is holding the code',
    why: '"Has already been used" means a limit was hit. When an order is submitted, Shopify holds the code against its usage limit until payment completes or fails; a declined payment releases it, but an unfinished checkout can keep holding it. Deactivating, reactivating or renaming does not reset usage.',
    fix: 'Search orders for the code. If none matches, a stuck checkout may be holding it; for a fresh start, create a new code with the same conditions.',
  },
  {
    title: 'It cannot combine with another discount',
    why: 'Discounts combine only when the setting on each discount allows it. Customers can use at most 5 product or order codes and 1 shipping code per order. When codes cannot combine, Shopify applies the best combination for the customer, and combinations are not available on external checkouts such as Facebook, Instagram or Google. Stacking two product discounts on the same line item requires Shopify Plus.',
    fix: 'Open both discounts and check their Combinations settings. Tell customers which offers stack, on your promo page and in the email.',
  },
  {
    title: 'The purchase type does not match',
    why: 'If you sell subscriptions, a discount can apply to one time purchases, subscriptions, or both. A code set to one time purchases does not apply to a subscription in the cart.',
    fix: 'Check the Purchase type setting on the discount.',
  },
  {
    title: 'Free shipping rules exclude the order',
    why: 'Free shipping discounts can be limited to certain countries, and can exclude shipping rates above an amount you set.',
    fix: 'Check the Countries section and the excluded rate amount against the customer’s address and chosen rate.',
  },
  {
    title: 'It was used in person, or expected in person',
    why: 'Discount codes can be redeemed on all your sales channels, including Shopify POS, and you cannot restrict codes to one channel. Automatic discounts work in person only at POS Pro locations.',
    fix: 'If a code must be online only or in store only, change the offer type or eligibility rather than relying on channel settings.',
  },
  {
    title: 'The discount has hit a size limit or a zero value',
    why: 'A discount code can apply to up to 100 specific customers, products and variants, and a code can target up to 100 customer segments. Shopify also warns that discounts with a zero value might not work correctly.',
    fix: 'Use collections or segments instead of long lists of individual items, and give every discount a real value.',
  },
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="When a customer says your discount code does not work, check the discount's own settings before suspecting a bug. This checklist follows the Shopify Help Center: the messages customers see, what each one means, and the eleven settings to check, in order."
      answer={
        <>
          <p>
            <strong>Start with the exact message the customer saw.</strong> &quot;Enter a valid discount code&quot; means the
            code does not exist or is not active. &quot;Isn&apos;t valid for the items in your cart&quot; means the cart does
            not meet its terms. &quot;Has already been used&quot; means a usage limit was hit or a checkout is holding the code.
          </p>
          <p>
            Then check, in order: active dates and time zone, spelling, products covered, minimum, eligibility, usage
            limits, combinations, purchase type, shipping rules and channel. Once it works, list the code on an official
            promo codes page so customers stop arriving with dead ones.
          </p>
        </>
      }
      toc={[
        { id: 'messages', label: 'What each checkout message means' },
        { id: 'checklist', label: 'The checklist: 11 settings to check' },
        { id: 'no-field', label: 'When the discount field is missing' },
        { id: 'prevent', label: 'Prevent the next support ticket' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="messages">What each checkout message means</h2>
      <p>
        These are the messages documented in the Shopify Help Center as of {LAST_CHECKED}. Wording can vary with your
        store&apos;s language and checkout settings.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Customer sees</th>
              <th>Meaning</th>
              <th>Check first</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enter a valid discount code</td>
              <td>The code does not exist or is not currently active.</td>
              <td>Spelling, status, start and end dates</td>
            </tr>
            <tr>
              <td>Unable to find a valid discount matching the code entered</td>
              <td>Shown for a deactivated code.</td>
              <td>Discount status</td>
            </tr>
            <tr>
              <td>[CODE] discount code isn&apos;t valid for the items in your cart</td>
              <td>The code exists, but does not apply to any product in the cart.</td>
              <td>Applies to, minimums, eligibility</td>
            </tr>
            <tr>
              <td>The [CODE] discount code has already been used</td>
              <td>A usage limit was reached, or an unfinished checkout is holding the code.</td>
              <td>Usage limits, recent orders</td>
            </tr>
            <tr>
              <td>Some discount codes couldn&apos;t be used together. We applied the best combination</td>
              <td>The codes exist but cannot combine; Shopify kept the best valid combination.</td>
              <td>Combinations on each discount</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="checklist">The checklist: 11 settings to check</h2>
      <div className="ledger-entries">
        {CHECKS.map((c, i) => (
          <div className="entry" key={c.title}>
            <span className="folio">No. {String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{c.title}</h3>
              <p>{c.why}</p>
              <p className="fix">
                <strong>Fix</strong>
                {c.fix}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="no-field">When the discount field is missing</h2>
      <p>If customers cannot find anywhere to enter a code, Shopify lists four causes:</p>
      <ol>
        <li>The store has no active discount codes, so the field is not shown.</li>
        <li>The checkout came from a draft order invoice or link, where code entry is off by default.</li>
        <li>The customer is using Shop Pay and has not logged in to their Shop Pay account yet.</li>
        <li>A third party app that affects pricing or checkout is hiding the field.</li>
      </ol>

      <h2 id="prevent">Prevent the next support ticket</h2>
      <p>
        Some failed code complaints are not about your settings at all: the customer found a code on a coupon site, an
        extension or a chatbot, and you never issued it. You cannot fix those codes, but you can answer them before the
        ticket:
      </p>
      <ul className="checklist">
        <li>Put the terms next to every code you send: end date, minimum, what it covers, one use or not.</li>
        <li>Use shareable discount links in emails, so there is nothing to mistype.</li>
        <li>Give personal codes a unique value and a single use, so leaked copies fail predictably. See <a href="/guides/shopify-unique-discount-codes">unique discount codes in Shopify</a>.</li>
        <li>Publish an official promo codes page listing live codes, or saying there are none, with dead codes struck through.</li>
      </ul>
      <p>
        The <a href="/promo-code-page-generator">promo code page generator</a> builds that page for Shopify in a few minutes,
        plus an optional offers.json that the <a href="/promo-code-checker">promo code checker</a> reads, so a shopper who
        checks a code sees your answer. For the shopper side of the same problem, send customers to{' '}
        <a href="/guides/invalid-promo-code">invalid promo code: 9 reasons</a>. For leaks, see{' '}
        <a href="/guides/stop-coupon-code-leaks">how to stop coupon code leaks</a>.
      </p>
    </GuideShell>
  );
}
