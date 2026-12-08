import GuideShell from '@/components/guide-shell';
import { getGuide, LAST_CHECKED } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('honey-alternatives');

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
    q: 'What is the best alternative to Honey?',
    a: 'It depends on what you wanted from Honey. For codes that actually work, the store’s own email list, texts and official promo page are the most dependable source, because the store issued those codes. For cash back, a portal such as Rakuten pays you part of the commission stores pay it. For price drops, Chrome and Edge have built in price tracking in some countries. Capital One Shopping is the closest like for like extension.',
  },
  {
    q: 'Is Capital One Shopping better than Honey?',
    a: 'They work in a similar way: both are free extensions that look for codes and offers at checkout and earn commissions from merchants. Capital One Shopping faced a similar creator lawsuit over affiliate commissions, which ended in a court approved settlement in September 2026 with no admission of wrongdoing. Neither can see a store’s rules, so neither can promise a code works.',
  },
  {
    q: 'Are there coupon extensions that do not use affiliate links?',
    a: 'Most free shopping extensions are funded by affiliate commissions or similar payments from merchants, and the reputable ones say so in their listing or terms. Read the "how we make money" section of any extension before installing it. If an extension does not explain how it earns money, treat that as a warning sign.',
  },
  {
    q: 'Does offers.txt have an extension?',
    a: 'No. offers.txt is not a shopping extension, has no affiliate links, and earns nothing from any tool mentioned in this guide. It publishes free guides, a promo code checker that reads a store’s own published code list, and a generator that helps stores publish one.',
  },
];

const SOURCES = [
  { label: 'Capital One Shopping: home page (how it makes money)', url: 'https://capitaloneshopping.com/' },
  { label: 'Capital One Shopping: Terms of Service (merchant commissions)', url: 'https://capitaloneshopping.com/our-terms/terms-of-service' },
  { label: 'Capital One Shopping: Privacy Policy (browser extension data, effective July 31, 2026)', url: 'https://capitaloneshopping.com/our-terms/privacy-policy' },
  { label: 'Claims Journal (Reuters): Capital One settles creators’ lawsuit over shopping extension (September 19, 2025)', url: 'https://www.claimsjournal.com/news/national/2025/09/19/333051.htm' },
  { label: 'U.S. District Court, E.D. Va.: Final approval order, In re Capital One Financial Corp. Affiliate Marketing Litigation (September 22, 2026)', url: 'https://www.cohenmilstein.com/wp-content/uploads/2025/03/Order-Final-Approval-In-re-Capital-One-Sept.-22-2026.pdf' },
  { label: 'Rakuten Help: How does Rakuten work?', url: 'https://www.rakuten.com/help/article/how-does-rakuten-work-360002117047' },
  { label: 'Google Chrome Help: Track prices and find deals in Chrome (countries and requirements)', url: 'https://support.google.com/chrome/answer/11625545?hl=en&co=GENIE.Platform%3DDesktop' },
  { label: 'Microsoft Support: Changes to shopping in Microsoft Edge', url: 'https://support.microsoft.com/en-us/edge/changes-to-shopping-in-edge' },
  { label: 'Microsoft Edge Blog: Shop smarter with Copilot in Edge (November 25, 2025)', url: 'https://blogs.windows.com/msedgedev/2025/11/25/shop-smarter-with-copilot-in-edge-this-holiday-season/' },
  { label: 'Coupons in the News: Microsoft discontinues the Coupons feature in Edge (May 28, 2025)', url: 'https://couponsinthenews.com/2025/05/28/embattled-coupon-finder-is-abruptly-discontinued/' },
  { label: 'Chrome Web Store program policies: Affiliate ads', url: 'https://developer.chrome.com/docs/webstore/program-policies/affiliate-ads' },
  { label: 'Shopify Help Center: Shopify Messaging automations (welcome and birthday discount emails)', url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create' },
];

const OPTIONS: { name: string; gives: string; money: string; codes: string; watch: string }[] = [
  {
    name: 'Store emails, texts and official promo page',
    gives: 'Welcome codes, birthday codes, sale announcements, and a plain answer when there is no code.',
    money: 'Nothing changes hands. The store is marketing to you directly.',
    codes: 'Yes. The store issued them.',
    watch: 'More email. Use a separate inbox or unsubscribe after the order.',
  },
  {
    name: 'Capital One Shopping',
    gives: 'An extension that applies coupon codes at checkout, price alerts, and rewards.',
    money: 'Earns a commission from merchants on eligible purchases and passes some back as rewards.',
    codes: 'Sometimes. It cannot see the store’s rules, so a code it tries may fail.',
    watch: 'Its privacy policy says the extension may collect pages you view.',
  },
  {
    name: 'Rakuten',
    gives: 'Cash back on purchases made after clicking through Rakuten to a store.',
    money: 'Stores pay Rakuten a commission and Rakuten shares part of it with you.',
    codes: 'Not the point. Cash back is separate from promo codes.',
    watch: 'Cash back is paid later, and only on qualifying orders.',
  },
  {
    name: 'Browser built in tools',
    gives: 'Price history and price tracking in Chrome; price comparison, price history and cashback in Copilot in Edge.',
    money: 'Part of the browser you already use.',
    codes: 'Chrome can show a discount badge on some product pages. Availability varies by country.',
    watch: 'Chrome needs sign in, sync and some browsing data sharing turned on. Edge features are US only.',
  },
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="If the Honey controversy made you rethink coupon extensions, the replacement depends on what you actually wanted: real codes, cash back, or a lower price. Here is an honest comparison of the main options, including how each one makes money."
      answer={
        <>
          <p>
            <strong>For codes that work, the best alternative is not an extension.</strong> The store&apos;s own email list,
            texts and official promo page give you codes the store actually issued. For cash back, a portal such as
            Rakuten pays you part of the commission the store pays it. For lower prices, Chrome and Edge have built in price
            tracking in some countries. Capital One Shopping is the closest extension to Honey, and it works the same way:
            merchant commissions.
          </p>
          <p>
            offers.txt is not a shopping extension and earns nothing from any tool on this page. The comparison below uses
            each company&apos;s own description of how it makes money.
          </p>
        </>
      }
      toc={[
        { id: 'compare', label: 'The options compared' },
        { id: 'store', label: 'The store itself: newsletters and official pages' },
        { id: 'capital-one', label: 'Capital One Shopping' },
        { id: 'rakuten', label: 'Rakuten and cash back portals' },
        { id: 'browsers', label: 'Tools built into Chrome and Edge' },
        { id: 'checklist', label: 'Checklist before installing any shopping extension' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="compare">The options compared</h2>
      <p>
        Every free shopping tool is paid for by someone. Usually it is the store, through an affiliate commission when the
        tool is credited with your purchase. That is not wrong in itself, but it tells you whose interests the tool
        serves, and it is why no tool can promise a code works: only the store can see its own rules.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>What you get</th>
              <th>How it makes money</th>
              <th>Codes from the store?</th>
              <th>Watch out for</th>
            </tr>
          </thead>
          <tbody>
            {OPTIONS.map((o) => (
              <tr key={o.name}>
                <td>
                  <strong>{o.name}</strong>
                </td>
                <td>{o.gives}</td>
                <td>{o.money}</td>
                <td>{o.codes}</td>
                <td>{o.watch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="store">The store itself: newsletters and official pages</h2>
      <p>
        Most of the codes that reliably work come from the store. Shopify, which powers many smaller brands, includes
        ready made email automations that send a discount when someone subscribes and a discount code on a customer&apos;s
        birthday. Signing up before you buy is often the single most effective way to get a first order code.
      </p>
      <ul>
        <li>
          <strong>Join the email or text list</strong> before checkout, and look for the welcome offer on the signup form.
        </li>
        <li>
          <strong>Look for an official promo codes page</strong>, often linked in the footer or help center. A good one
          lists current codes with terms, or says plainly that there are none.
        </li>
        <li>
          <strong>Check your account</strong> for loyalty points or rewards, which some stores apply without a code.
        </li>
      </ul>
      <p>
        The trade off is more marketing email. A separate inbox for store signups keeps it manageable. More sources are in{' '}
        <a href="/guides/how-to-get-promo-codes">how to get promo codes that actually work</a>.
      </p>

      <h2 id="capital-one">Capital One Shopping</h2>
      <p>
        Capital One Shopping is a free browser extension and app from Capital One. Its site says it gets you better offers
        and automatically applies coupon codes at checkout, and that it earns a commission when you make eligible purchases
        from merchants. Its terms of service say the same thing: the merchant pays it a commission.
      </p>
      <p>
        Two things are worth knowing before installing it. First, its privacy policy, effective July 31, 2026, says that if
        you use the browser extensions it may collect pages you view or have viewed. Second, it faced a lawsuit similar to
        the Honey case. Creators alleged the extension took affiliate commissions that belonged to them. Capital One said
        Capital One Shopping follows industry rules, and settled without admitting fault. A federal court in Virginia gave
        final approval to the settlement on September 22, 2026. Reuters reported that shoppers would see no changes to the
        extension as a result.
      </p>
      <div className="note">
        <p>
          <strong>Like any extension</strong>, Capital One Shopping can only try codes it has collected. It cannot see
          whether a code is limited to new customers, excludes your items, or was ever issued by the store.
        </p>
      </div>

      <h2 id="rakuten">Rakuten and cash back portals</h2>
      <p>
        Rakuten works differently from a coupon extension. You start at Rakuten, click through to a store, and buy as
        usual. Rakuten&apos;s help center says stores pay Rakuten a commission for referring shoppers, and Rakuten shares part
        of it with you as cash back, paid quarterly once you pass a small minimum.
      </p>
      <p>
        Cash back is not a promo code, so it does not fail at checkout the way a scraped code can. It does have its own
        rules: some orders and products do not qualify, and the cash back arrives later. Whether it combines with a code
        the store sent you depends on the portal&apos;s terms for that store, so read them before you rely on both.
      </p>

      <h2 id="browsers">Tools built into Chrome and Edge</h2>
      <p>
        <strong>Google Chrome</strong> shows price history and price ranges for some products, lets you track prices and get
        alerts on price drops, and can show a discount badge with a code on eligible product pages. Google&apos;s help page
        says these features need you to live in Australia, Canada, India, Japan or the US, sign in to Chrome, sync tabs and
        history, and turn on a setting that shares browsing data to improve searches.
      </p>
      <p>
        <strong>Microsoft Edge</strong> has moved its shopping features into Copilot. Microsoft says it is discontinuing the
        standalone shopping tools in Edge, and its November 2025 Edge blog lists cashback, price comparison, price history,
        product insights and price tracking inside Copilot in Edge, in the US only. Edge used to include a coupon finder;
        according to Coupons in the News, Microsoft discontinued that Coupons feature on May 31, 2025.
      </p>

      <h2 id="checklist">Checklist before installing any shopping extension</h2>
      <ul className="checklist">
        <li>The listing or terms explain how it makes money, in plain words.</li>
        <li>You know what it can read. Many shopping extensions ask to read and change data on all websites.</li>
        <li>Its privacy policy says what it collects from your browsing, and whether it shares that data.</li>
        <li>It asks before applying anything. Chrome Web Store policy now requires user action before an extension applies an affiliate link, code or cookie.</li>
        <li>It shows where a code came from and when it last worked, instead of just labeling it verified.</li>
        <li>You can uninstall it in one click if it slows down checkout or changes the code field.</li>
      </ul>
      <p>
        Whatever you use, a code only works if the store issued it and your cart meets its terms. If you hold a code and
        want the store&apos;s answer, try the <a href="/promo-code-checker">promo code checker</a>. It reads the store&apos;s
        own published code list when one exists, and says so plainly when it does not. For background on the controversy
        itself, see <a href="/guides/honey-extension-controversy">what happened with Honey</a>, and for how coupon listings
        are made, <a href="/guides/fake-coupon-codes">fake coupon codes</a>. This comparison was last checked in{' '}
        {LAST_CHECKED}.
      </p>
    </GuideShell>
  );
}
