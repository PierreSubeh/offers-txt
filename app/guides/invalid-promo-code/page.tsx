import GuideShell from '@/components/guide-shell';
import { getGuide } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('invalid-promo-code');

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
    q: 'Why is my coupon code not working if it has not expired?',
    a: 'An unexpired code can still fail because the items in your cart are excluded, your order is below the minimum, the code is for new customers or one use only, another discount is already applied, or the code belongs to a different country or sales channel. The checkout message usually points to which one.',
  },
  {
    q: 'What does promo code not valid mean?',
    a: 'It means the store checkout did not accept the code as typed. On Shopify stores, "Enter a valid discount code" means the code does not exist or is not active, while a message saying the code is not valid for the items in your cart means the code exists but your cart does not qualify.',
  },
  {
    q: 'Why do promo codes never work for me?',
    a: 'Codes found through coupon websites, extensions and chatbots can be expired, meant for other customers, or never issued by the store, and nobody outside the store can see its rules. Codes from the store’s own emails, account or website come with terms you can read, so they are the most dependable.',
  },
  {
    q: 'Will a store honor a code that failed?',
    a: 'That is entirely up to the store. Contacting support with the code, where you got it, and a screenshot of the error is the only way to find out. A store is more likely to help with a code it actually issued.',
  },
];

const SOURCES = [
  { label: 'Amazon Help: Redeem a promotional code (entering codes exactly, one time use, exclusions)', url: 'https://www.amazon.com/gp/help/customer/display.html?nodeId=GPAU9BCECRXQBFQR' },
  { label: 'Target Help: About promotions (one code per offer, excluded brands and gift cards)', url: 'https://www.target.com/help/articles/promotions-coupons/about-promotions' },
  { label: 'Nike Help: Promo code terms (combining rules, excluded products)', url: 'https://www.nike.com/help/a/promo-code-terms' },
  { label: 'Nike Help: How do I apply a promo code? (spelling, expiry, excluded items)', url: 'https://www.nike.com/help/a/promo-apply' },
  { label: "Macy's Customer Service: Trouble with a promotional code during checkout", url: 'https://www.macys.com/customer-service/articles/what-do-i-do-if-im-having-trouble-with-a-promotional-code-during-checkout' },
  { label: 'Sephora: Samples and promotions (minimum purchase excludes tax, shipping and gift cards)', url: 'https://www.sephora.com/beauty/samples-promotion' },
  { label: 'Best Buy Help: Offers and digital coupons (in store only offers, single transaction)', url: 'https://www.bestbuy.com/site/help-topics/offers-and-digital-coupons/pcmcat204400050009.c?id=pcmcat204400050009' },
  { label: 'Shopify Help Center: Discounts FAQ (checkout error messages, codes held by open checkouts)', url: 'https://help.shopify.com/en/manual/discounts/discounts-faq' },
  { label: 'Shopify Help Center: Managing discounts (eligibility, minimum requirements, usage limits)', url: 'https://help.shopify.com/en/manual/discounts/managing-discounts' },
  { label: 'Shopify Community: Facing issues with Honey coupon extensions (merchant describes coupon site codes that do not work)', url: 'https://community.shopify.com/t/facing-issues-with-honey-coupon-extensions-any-solutions/23420' },
];

const REASONS: { title: string; why: string; fix: string }[] = [
  {
    title: 'The code has expired, or has not started yet',
    why: 'Most promotions run for a set period, and codes keep circulating long after they end. Retailer help pages list expiry as one of the first things to check. Some codes also have a start date, so a code shared early is refused until the sale begins.',
    fix: 'Find where the code came from and read the end date. If you cannot find a date anywhere, treat the code as unconfirmed.',
  },
  {
    title: 'The store never issued the code',
    why: 'Coupon sites, extensions and chatbots can show codes that were guessed, copied from another store, or invented. Merchants have described coupon sites advertising discounts they never offered and handing out codes that do not work on their site. No amount of retyping fixes a code that was never real.',
    fix: 'Look for the code on the store’s own website, emails or social accounts. If it appears only on third party lists, assume it will not work.',
  },
  {
    title: 'A small typing or copy error',
    why: 'Amazon asks shoppers to enter a code exactly as shown, without spaces, and Nike suggests checking the spelling first. Copying from an email can pick up a hidden space, and a letter O and a zero look alike in many fonts.',
    fix: 'Type the code by hand instead of pasting it, then check every character that could be confused.',
  },
  {
    title: 'Items in your cart are excluded',
    why: 'Codes often exclude sale items, particular brands, new releases or gift cards. Target publishes a long list of brands and categories its promotions do not cover, and Nike notes that certain products are excluded from promo codes.',
    fix: 'Remove sale or excluded items and apply the code again. If the discount appears, an exclusion was the cause.',
  },
  {
    title: 'The order is below the minimum spend',
    why: 'Many codes only work above a set order value or item count. Sephora, for example, counts its minimums before tax and shipping and leaves out gift cards, so a cart that looks close enough at the final total can still fall short.',
    fix: 'Compare the minimum in the terms with your subtotal before tax and shipping, and after any other discounts.',
  },
  {
    title: 'The code is for other customers',
    why: 'Stores can limit a code to first orders, to specific customers, or to groups such as email subscribers. Shopify lets merchants restrict a discount to specific customers or customer segments, and a code sent to one email address may only work when you sign in with it.',
    fix: 'Sign in with the account or email address the code was sent to. If you have ordered before, a welcome code will likely not apply.',
  },
  {
    title: 'The code was already used',
    why: 'Single use and one per customer codes stop working after the first order. Amazon says a promotional code is restored if you cancel the order, but not when an order is returned for a refund. On Shopify stores, a code can stay tied to a checkout that was started but never paid.',
    fix: 'Check your past orders for the code. If an earlier order was cancelled or never completed, ask support to release the code.',
  },
  {
    title: 'It cannot be combined with another discount',
    why: 'Macy’s allows one promotional code per order, and Nike says percent off codes cannot be combined with each other. If a sale price or automatic discount is already applied, a code may be refused, or the store may keep only the better deal.',
    fix: 'Compare your total with and without the code. The discount you already have may be larger than the one the code gives.',
  },
  {
    title: 'Wrong country, store site or sales channel',
    why: 'Stores with regional sites often issue codes for one country or currency only. Best Buy notes that some offers only work in stores.',
    fix: 'Check that you are on the store site for the region the code was issued for, and that the offer covers online orders.',
  },
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="A code that says invalid is rarely a glitch. It is usually the store's checkout applying a rule you cannot see. Here are nine common rules behind failed codes, how to tell which one you hit, and what to do next."
      answer={
        <>
          <p>
            <strong>Most promo codes fail for one of nine reasons:</strong> the code expired, was never issued by the store,
            was mistyped, excludes items in your cart, needs a minimum spend, is for other customers, was already used,
            cannot combine with another discount, or belongs to another region or channel.
          </p>
          <p>
            Read the exact checkout message, then try the fix for that reason below. If the store publishes an official code
            list, the <a href="/promo-code-checker">promo code checker</a> shows what the store itself says about the code.
          </p>
        </>
      }
      toc={[
        { id: 'reasons', label: 'The 9 reasons a promo code is invalid' },
        { id: 'messages', label: 'What the checkout message is telling you' },
        { id: 'never-work', label: 'Why promo codes never seem to work' },
        { id: 'next', label: 'What to do when a code still fails' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="reasons">The 9 reasons a promo code is invalid</h2>
      <p>
        These come from the published help pages of large retailers and from the Shopify Help Center, which documents how
        discount codes behave on stores built with Shopify. Work through them in order: the first three apply to any code
        you found online, the rest are about the terms of a code that is real.
      </p>
      <div className="ledger-entries">
        {REASONS.map((r, i) => (
          <div className="entry" key={r.title}>
            <span className="folio">No. {String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{r.title}</h3>
              <p>{r.why}</p>
              <p className="fix">
                <strong>Do this</strong>
                {r.fix}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="messages">What the checkout message is telling you</h2>
      <p>
        Checkout errors are short, but they are specific. The wording differs between stores. The examples below are the
        messages the Shopify Help Center documents for stores built on Shopify, which is where many smaller brands sell.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Message you see</th>
              <th>What it usually means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enter a valid discount code</td>
              <td>The code does not exist on this store, or is not active. Expired, mistyped, or never issued.</td>
            </tr>
            <tr>
              <td>Code isn&apos;t valid for the items in your cart</td>
              <td>The code is real, but your cart or account does not meet its terms: exclusions, minimums, eligibility.</td>
            </tr>
            <tr>
              <td>Code has already been used</td>
              <td>A usage limit was reached, either for you or for everyone.</td>
            </tr>
            <tr>
              <td>Some discount codes couldn&apos;t be used together</td>
              <td>The store does not allow these discounts to combine, and applied the best combination it could.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If the code was accepted but the price did not change, look for a sale price or automatic discount that already
        applies to the same items. That is a combining problem, not a broken code.
      </p>

      <h2 id="never-work">Why promo codes never seem to work</h2>
      <p>
        If it feels like codes almost never work, look at where they came from. Codes the store sends you, in a welcome
        email, a receipt, your account or a text message, were created for you and come with terms you can read. Codes
        found by searching the brand name plus promo code come from a very different pipeline: listings collected from many
        places, kept online for as long as they draw clicks, and rarely removed when they stop working.
      </p>
      <p>
        That is not a claim that every coupon site is unreliable. Some say they test codes and show when a code last worked. But no
        third party can see a store&apos;s rules, so even a code that worked for someone yesterday can fail for you today
        because of your cart, your account, or a limit that was reached overnight. The full picture of how those listings
        are made is in <a href="/guides/fake-coupon-codes">fake coupon codes: how coupon sites work</a>, and chatbot answers
        have their own problem, covered in <a href="/guides/chatgpt-coupon-codes">why AI makes up promo codes</a>.
      </p>

      <h2 id="next">What to do when a code still fails</h2>
      <ol>
        <li>
          <strong>Pause coupon extensions</strong> and reload the checkout. Extensions can try other codes and leave a
          different one in the field.
        </li>
        <li>
          <strong>Run the code through the <a href="/promo-code-checker">promo code checker</a>.</strong> If the store
          publishes an official code list, you see whether it lists the code as live, no longer working, or not at all. If
          it does not, the checker says so plainly and walks you through the likely cause.
        </li>
        <li>
          <strong>Look for the store&apos;s own promo codes page</strong>, often linked in the footer, and its email signup
          offer. Those are the codes most likely to work. More legit options are in{' '}
          <a href="/guides/how-to-get-promo-codes">how to get promo codes that actually work</a>.
        </li>
        <li>
          <strong>Contact support</strong> with the code, where you found it, and a screenshot of the message. Only the store
          can say for certain whether a code is real.
        </li>
      </ol>
      <div className="note caution">
        <p>
          <strong>Before you abandon the cart:</strong> compare the price you have with the discount you were hoping for.
          A failed 10 percent code on a 40 dollar order is 4 dollars. Hunting through expired listings rarely finds a working
          code that the store did not already offer you.
        </p>
      </div>
    </GuideShell>
  );
}
