import GuideShell from '@/components/guide-shell';
import { getGuide } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('stop-coupon-code-leaks');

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
    q: 'What is coupon code leakage?',
    a: 'Coupon code leakage is when a code meant for a specific group, such as new subscribers, an influencer’s audience or a single customer, spreads to people it was never meant for, usually through coupon sites, deal forums, extensions and chatbot answers. The result is discounts on orders that would have happened anyway, plus failed codes that frustrate shoppers.',
  },
  {
    q: 'Can I stop Honey or other extensions from applying my codes?',
    a: 'No store can control which extensions its customers install. What you can control is what a leaked code is worth: make personal codes unique and single use, give public codes end dates, and retire old codes. Since June 2025 the Chrome Web Store affiliate ads policy requires user action before an extension applies an affiliate link, code or cookie, but that is about affiliate credit, not about which discount codes get tried.',
  },
  {
    q: 'Should I remove the discount code field from checkout?',
    a: 'On Shopify, the code field appears whenever the store has active discount codes, and a third party app can hide it. Baymard Institute recommends making the field less prominent, for example behind a link, and applying eligible discounts automatically. Removing codes entirely in favor of automatic discounts and links also removes the field’s pull, at the cost of flexibility.',
  },
  {
    q: 'Will publishing an official promo codes page make leaks worse?',
    a: 'Not if you list only codes meant for everyone. The page is where you name your public codes, state when there are none, and mark leaked or expired codes as no longer working. Private codes, such as welcome or win back codes, stay off the page and should be unique per customer.',
  },
];

const SOURCES = [
  { label: 'Shopify Help Center: Amount off discounts (one use per customer by email or phone, total use limits)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount' },
  { label: 'Shopify Help Center: Discount codes (store limit of 20,000,000 unique codes, recreated discounts, time zone)', url: 'https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes' },
  { label: 'Shopify Help Center: Automatic discounts (no code, up to 25 active or scheduled)', url: 'https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts' },
  { label: 'Shopify Help Center: Managing discounts (shareable discount links)', url: 'https://help.shopify.com/en/manual/discounts/managing-discounts' },
  { label: 'Shopify Help Center: Discounts FAQ (usage history, segments and first time customers, hidden code field)', url: 'https://help.shopify.com/en/manual/discounts/discounts-faq' },
  { label: 'Shopify Help Center: Sales channel discounts (codes cannot be limited to one channel)', url: 'https://help.shopify.com/en/manual/discounts/sales-channel-discounts' },
  { label: 'Klaviyo Help Center: How to create unique coupon codes for Shopify', url: 'https://help.klaviyo.com/hc/en-us/articles/115006155388' },
  { label: 'Chrome Web Store program policies: Affiliate ads', url: 'https://developer.chrome.com/docs/webstore/program-policies/affiliate-ads' },
  { label: 'Baymard Institute: Checkout flow average form fields (coupon field behavior and recommendations)', url: 'https://baymard.com/blog/checkout-flow-average-form-fields' },
  { label: 'Search Engine Journal: Your promo code field may be sending revenue to affiliates (Loren Baker, August 25, 2026)', url: 'https://www.searchenginejournal.com/promo-code-search-affiliate-revenue-leak/586554/' },
  { label: 'My Wife Quit Her Job: Are coupon code searches costing our online store money? (Steve Chou)', url: 'https://mywifequitherjob.com/are-coupon-code-searches-costing-our-online-store-money/' },
  { label: 'Shopify Community: Facing issues with Honey coupon extensions (merchant describes a coupon site listing sales never run)', url: 'https://community.shopify.com/t/facing-issues-with-honey-coupon-extensions-any-solutions/23420' },
];

const PLAYBOOK: { title: string; why: string; how: string }[] = [
  {
    title: 'Make every personal code unique and single use',
    why: 'A welcome, birthday or win back code that is the same for everyone is one repost away from being public. A unique code that works once is worth nothing to the next person who copies it.',
    how: 'In Shopify, set the discount to one use per customer, which Shopify tracks by email address or phone number. For one code per person, use an email tool that generates unique codes, such as Klaviyo, or a bulk code app. See the step by step in the Shopify unique codes guide.',
  },
  {
    title: 'Give every code an end date and a total limit',
    why: 'A code with no end date never expires, and a leaked one keeps working until you notice. A total limit caps the damage even when a code spreads.',
    how: 'Set active dates (Shopify uses the time zone in your admin settings) and a limit on total uses. Short windows suit public sale codes; creator codes can match the campaign.',
  },
  {
    title: 'Limit who can use it',
    why: 'Eligibility rules turn a leaked code into a refused code for people outside the group.',
    how: 'Restrict codes to specific customers, customer segments or markets. One catch from the Shopify FAQ: segment discounts apply only to existing customers, because first time buyers are not in a segment until their first order completes.',
  },
  {
    title: 'Prefer links and automatic discounts to typed codes',
    why: 'A discount that applies itself has no code to copy into a coupon site. Shopify discount links apply the discount automatically at checkout, and automatic discounts need no code at all.',
    how: 'Send a shareable link in emails instead of a code to type. Use automatic discounts for sitewide sales; Shopify allows up to 25 active or scheduled at once, including app discounts. Links can still be forwarded, so pair them with limits.',
  },
  {
    title: 'Stop using guessable names for private offers',
    why: 'WELCOME10, SAVE15 and FREESHIP are among the first things anyone tries. If a private offer uses one of them, it will be found.',
    how: 'Reserve readable names for public codes you are happy to see shared. Anything private should be a unique generated code.',
  },
  {
    title: 'Retire codes properly',
    why: 'Old codes are the ones coupon sites keep listing. Shopify notes that deactivating or renaming a code does not reset its usage history, and that recreating a deleted one use per customer discount lets past users use it once more.',
    how: 'Deactivate codes when a campaign ends rather than deleting and recreating them, and give each new campaign a new code.',
  },
  {
    title: 'Publish the official answer',
    why: 'Shoppers search your brand plus promo code whether or not a code exists. In an August 2026 Search Engine Journal session recap, Loren Baker recommends a brand owned savings page, including an honest statement when no public code is available.',
    how: 'List your live public codes with terms, say plainly when there are none, and strike through leaked or expired codes by name. The promo code page generator builds the page and an optional offers.json.',
  },
  {
    title: 'Read your affiliate program terms',
    why: 'If you run an affiliate program, coupon sites and extensions may be members of it, earning commission on orders your own customers were already placing.',
    how: 'Check whether your network lets you exclude coupon and extension partners or require them to stand down when another affiliate referred the shopper, and review which partners are credited with sales.',
  },
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="A code meant for one audience ends up on a coupon site, an extension tries it on every cart, and you pay for discounts on orders that were already happening. You cannot stop codes from being shared, but you can make a shared code worthless. Here is the playbook, mostly using settings Shopify already has."
      answer={
        <>
          <p>
            <strong>Make personal codes unique and single use, give every code an end date and a limit, and prefer links and
            automatic discounts to codes people can copy.</strong> Retire old codes instead of recreating them, and publish
            an official promo codes page so shoppers can see which codes are real.
          </p>
          <p>
            A blocking app is worth considering only after these basics, and only if your data shows a specific leak you
            cannot close with settings. Then build the page with the{' '}
            <a href="/promo-code-page-generator">promo code page generator</a>.
          </p>
        </>
      }
      toc={[
        { id: 'how-leak', label: 'How codes leak' },
        { id: 'cost', label: 'What a leaked or failed code costs' },
        { id: 'playbook', label: 'The playbook: 8 fixes' },
        { id: 'apps', label: 'When a blocking app is worth it' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="how-leak">How codes leak</h2>
      <p>
        Every leak starts with a code that is the same for many people and works more than once. From there it travels:
      </p>
      <ul>
        <li>
          <strong>Customers and creators share it.</strong> A creator code posted in a video description or a welcome code
          screenshotted on a forum is public from that moment.
        </li>
        <li>
          <strong>Coupon sites and extensions collect it.</strong> Once a code is public anywhere, assume it will appear on
          coupon sites and in the lists extensions try at checkout.
        </li>
        <li>
          <strong>Someone guesses it.</strong> Common names like WELCOME10 get tried as a matter of course.
        </li>
        <li>
          <strong>It never ends.</strong> A code without an end date, or one that was recreated after deletion, keeps
          working long after the campaign.
        </li>
      </ul>
      <p>
        Leaks run the other way too. Merchants describe coupon sites listing sales they never ran. In a Shopify Community
        thread, one store owner describes a coupon site handing out codes that did not work on the store, and customers
        complaining as a result.
      </p>

      <h2 id="cost">What a leaked or failed code costs</h2>
      <p>
        A leaked code that works gives away margin on orders that would likely have happened anyway, and it can credit an
        affiliate for a sale your own marketing produced. A listed code that fails costs something different: the
        shopper&apos;s trust at the last step. Store owner Steve Chou wrote that, tracking his own shop for a little over a
        year, carts where a coupon code failed were abandoned at a double digit rate.
      </p>
      <div className="note caution">
        <p>
          <strong>Illustrative math, not a benchmark:</strong> a 15 percent welcome code that leaks onto a coupon site and is
          used on 200 orders averaging 60 dollars gives away 1,800 dollars. Replace those numbers with your own from your
          discount reports before deciding how much effort a fix deserves.
        </p>
      </div>

      <h2 id="playbook">The playbook: 8 fixes</h2>
      <p>
        These are roughly in the order we would do them. The settings named are from the Shopify Help Center; other
        platforms have their own versions.
      </p>
      <div className="ledger-entries">
        {PLAYBOOK.map((p, i) => (
          <div className="entry" key={p.title}>
            <span className="folio">No. {String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.why}</p>
              <p className="fix">
                <strong>How</strong>
                {p.how}
              </p>
            </div>
          </div>
        ))}
      </div>
      <p>
        For the exact Shopify steps, see{' '}
        <a href="/guides/shopify-unique-discount-codes">how to create unique and single use discount codes in Shopify</a>.
        If customers say a code is not working, run through the{' '}
        <a href="/guides/shopify-discount-code-not-working">Shopify discount troubleshooting checklist</a>.
      </p>

      <h2 id="apps">When a blocking app is worth it</h2>
      <p>
        Apps exist that say they detect or block codes applied by extensions, or hide the discount field. Shopify&apos;s
        discounts FAQ confirms that a third party app affecting checkout can hide the code field. Before installing one,
        weigh the trade offs:
      </p>
      <ul className="checklist">
        <li>Can you name the leak? A specific code showing up on orders it was not meant for is a case for an app; a general worry is not.</li>
        <li>Have you made personal codes unique, added end dates, and retired old codes? Those close most leaks for free.</li>
        <li>Could it block real customers? Hiding the field also hides it from someone holding a code you sent them.</li>
        <li>What does it add to checkout? Any script at checkout is something to test for speed and errors.</li>
        <li>Can you measure the result? Compare discount use and conversion before and after, with your own numbers.</li>
      </ul>
      <p>
        Whatever you decide, the shoppers who arrive with a leaked or fake code deserve a clear answer. A promo codes page
        that lists your real codes and strikes through dead ones gives them one. Shoppers can also check a code against
        your published list with the <a href="/promo-code-checker">promo code checker</a>. For the shopper&apos;s view of
        coupon listings, see <a href="/guides/fake-coupon-codes">fake coupon codes</a>.
      </p>
    </GuideShell>
  );
}
