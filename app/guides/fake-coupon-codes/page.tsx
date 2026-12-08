import GuideShell from '@/components/guide-shell';
import { getGuide } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('fake-coupon-codes');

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
    q: 'Are coupon sites legit?',
    a: 'Most large coupon sites are real businesses that earn commissions from stores when shoppers click through and buy. That makes them legitimate companies, but it does not make every code they list valid. They cannot see a store’s rules, and some list codes the store never issued or that stopped working long ago.',
  },
  {
    q: 'Is RetailMeNot legit?',
    a: 'RetailMeNot is a real company, owned by Ziff Davis, which describes it in its annual report as its flagship savings destination. Whether a particular code listed there works depends entirely on the store. In 2015 Mary Kay sued RetailMeNot alleging its listings misled shoppers; RetailMeNot called the claims without merit, and the parties settled on confidential terms later that year.',
  },
  {
    q: 'Why do coupon sites show codes that do not work?',
    a: 'Codes are collected from many places and kept online while they still draw clicks. Many were single use, limited to new customers or one region, or have expired. Some were never issued by the store at all. No coupon site can see the store’s checkout rules, so even a code that worked yesterday can fail for you today.',
  },
  {
    q: 'How often are coupon site codes fake?',
    a: 'We could not find an independent study that measures it. The figures that circulate online come from coupon companies themselves, which have a stake in the answer, so we do not repeat them. The practical answer is to treat any code that appears only on third party lists as unconfirmed.',
  },
];

const SOURCES = [
  { label: 'Ziff Davis, Form 10-K for fiscal year 2025 (RetailMeNot; commissions when customers click through to buy)', url: 'https://www.sec.gov/Archives/edgar/data/1084048/000108404826000005/zd-20251231.htm' },
  { label: 'Capital One Shopping: home page (earns a commission on eligible purchases)', url: 'https://capitaloneshopping.com/' },
  { label: 'Rakuten Help: How does Rakuten work? (stores pay Rakuten a commission)', url: 'https://www.rakuten.com/help/article/how-does-rakuten-work-360002117047' },
  { label: 'Google Search Central Blog: March 2024 core update and new spam policies (site reputation abuse, coupon FAQ)', url: 'https://developers.google.com/search/blog/2024/03/core-update-spam-policies' },
  { label: 'Google Search Central Blog: Updating our site reputation abuse policy (November 19, 2024)', url: 'https://developers.google.com/search/blog/2024/11/site-reputation-abuse' },
  { label: 'Google Search Central: Spam policies for Google web search (site reputation policy examples)', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
  { label: 'Search Engine Roundtable: Google enforcing site reputation abuse policy with manual actions (May 7, 2024)', url: 'https://www.seroundtable.com/google-enforcing-site-reputation-abuse-policy-37346.html' },
  { label: 'MarTech (Marketing Land): Mary Kay Cosmetics sues RetailMeNot (2015)', url: 'https://martech.org/mary-kay-cosmetics-sues-retailmenot-for-fraud-trademark-infringement/' },
  { label: 'Coupons in the News: RetailMeNot and Mary Kay settle coupon code fight (September 29, 2015)', url: 'https://couponsinthenews.com/2015/09/29/retailmenot-and-mary-kay-settle-coupon-code-fight/' },
  { label: 'Shopify Community: Facing issues with Honey coupon extensions (merchant describes codes it never offered)', url: 'https://community.shopify.com/t/facing-issues-with-honey-coupon-extensions-any-solutions/23420' },
  { label: 'My Wife Quit Her Job: Are coupon code searches costing our online store money? (Steve Chou)', url: 'https://mywifequitherjob.com/are-coupon-code-searches-costing-our-online-store-money/' },
  { label: 'Baymard Institute: Checkout flow average form fields (users leaving to search for promo codes)', url: 'https://baymard.com/blog/checkout-flow-average-form-fields' },
  { label: 'FTC Consumer Advice: How to recognize and report spam text messages', url: 'https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages' },
];

const FLAGS: string[] = [
  'The code appears only on coupon sites, extensions or chatbot answers, never on the store’s own site, emails or social accounts.',
  'The store’s own site says it has no public codes right now.',
  'The discount is far bigger than anything the store has run before, such as 50 percent off sitewide at a store that rarely discounts.',
  'There is no end date, no terms, and no mention of which items the code covers.',
  'The listing says verified or 100 percent success but shows no date the code last worked.',
  'The same code is listed for several unrelated stores.',
  'The page makes you click a button to reveal the code, and the store opens in a new tab as you do. That click is usually how the site gets credit for your purchase.',
  'You are asked for payment details, an app install, or a survey to unlock the code.',
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="Coupon sites rank for almost every store name plus promo code, and many of the codes they show fail at checkout. Here is how those sites make money, why so many listed codes do not work, what is on the record about the industry, and how to spot a code that will not work before you try it."
      answer={
        <>
          <p>
            <strong>Most coupon sites earn a commission when you click through to a store and buy.</strong> They are paid
            for the referral, so a listing can earn money whether or not its code works. They also cannot see the
            store&apos;s rules, which is why codes that are expired, single use, region locked or never issued keep showing
            up.
          </p>
          <p>
            A code is only as good as its source. If the store never mentions it, treat it as unconfirmed. The{' '}
            <a href="/promo-code-checker">promo code checker</a> shows what the store itself says, when the store publishes
            an official code list.
          </p>
        </>
      }
      toc={[
        { id: 'money', label: 'How coupon sites make money' },
        { id: 'why-fail', label: 'Why so many listed codes fail' },
        { id: 'record', label: 'What is on the record about coupon sites' },
        { id: 'spot', label: 'How to spot a coupon code that will not work' },
        { id: 'instead', label: 'What to do instead' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="money">How coupon sites make money</h2>
      <p>
        The business model is affiliate marketing. A store pays a commission to the site that referred a shopper who then
        buys. Ziff Davis, which owns RetailMeNot, describes RetailMeNot in its annual report as its flagship savings
        destination, and describes earning a commission when customers click through to make a purchase. Extensions and
        cash back portals work the same way: Capital One Shopping and Rakuten both say stores pay them commissions.
      </p>
      <p>
        That is why the reveal code button on many coupon sites opens the store in a new tab. The click records the
        referral. In a typical affiliate arrangement the commission depends on the referral and the sale, not on whether
        the code you copied worked. So the site has a reason to list as many codes as possible for every store, and little
        reason to remove one quickly when it stops working.
      </p>
      <div className="note">
        <p>
          <strong>This is not a claim that coupon sites are scams.</strong> Many list real sales and real codes, and some say
          they test codes and show when each one last worked. The point is that their income does not depend on the code
          being valid for you, and no third party can see a store&apos;s rules.
        </p>
      </div>

      <h2 id="why-fail">Why so many listed codes fail</h2>
      <div className="ledger-entries">
        <div className="entry">
          <span className="folio">No. 01</span>
          <div>
            <h3>The code was personal</h3>
            <p>
              Welcome codes, birthday codes and win back codes are often generated one per customer and limited to one use.
              Once one is posted publicly, it fails for everyone after the first person.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 02</span>
          <div>
            <h3>The code expired</h3>
            <p>
              Promotions end, but listings stay. A code from last season&apos;s sale can sit on a coupon page for years,
              still drawing clicks.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 03</span>
          <div>
            <h3>The terms do not fit your cart</h3>
            <p>
              A real code can still exclude sale items, require a minimum spend, or apply only to one country or to first
              orders. The listing rarely carries those terms.
            </p>
          </div>
        </div>
        <div className="entry">
          <span className="folio">No. 04</span>
          <div>
            <h3>The store never issued it</h3>
            <p>
              Merchants describe coupon sites listing discounts they never offered. In a Shopify Community thread, a store
              owner describes a coupon site advertising sales the store had never run and handing out codes that did not
              work on its site. A code that was never real cannot be fixed by retyping it.
            </p>
          </div>
        </div>
      </div>
      <p>
        How often each of these happens is not something we could measure honestly. We found no independent study of coupon
        site accuracy; the numbers that circulate come from coupon companies themselves. The safe assumption is that a code
        found only on third party lists is unconfirmed until the store says otherwise.
      </p>

      <h2 id="record">What is on the record about coupon sites</h2>
      <h3>Stores have pushed back</h3>
      <p>
        In March 2015 Mary Kay sued RetailMeNot in federal court in Dallas, alleging its listings of Mary Kay sales and
        codes misled shoppers into thinking the two companies had a relationship, and that RetailMeNot was slow to remove
        expired or unauthorized offers. RetailMeNot said the allegations were without merit and that it would contest the
        suit. In September 2015 the parties jointly agreed to dismiss the case, saying the dispute had been settled; the
        terms were not disclosed.
      </p>
      <p>
        Smaller merchants describe the same problem from their side. Store owner Steve Chou wrote that, after tracking his
        own shop for a little over a year, carts where a coupon code failed were abandoned at a double digit rate. His
        response was a page on his own site explaining that codes on deal sites were not his.
      </p>
      <h3>Google changed how coupon sections on big sites are treated</h3>
      <p>
        In March 2024 Google announced a site reputation abuse spam policy, effective May 5, 2024, aimed at third party
        pages published on established sites with little first party involvement, to borrow those sites&apos; ranking
        strength. Google&apos;s announcement includes a section on coupon areas, saying a publication that is actively
        involved in producing its coupon area does not need to block it from Search. When enforcement started in May 2024,
        Search Engine Roundtable reported manual actions against coupon sections on several major news sites. In November
        2024 Google clarified that the policy applies regardless of first party oversight. Google&apos;s current spam policy
        page gives an integrated, clearly disclosed deals section as an example where it is unlikely to take action.
      </p>
      <p>
        None of this tells you whether a given code works. It does explain why so many search results for a store name
        plus promo code come from sites that have no relationship with the store.
      </p>

      <h2 id="spot">How to spot a coupon code that will not work</h2>
      <ul className="checklist">
        {FLAGS.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p>
        If any code arrives with a request for card details or personal information, stop. The FTC warns that spam
        messages often promise coupons or gift cards that are not real as a way to get personal information.
      </p>

      <h2 id="instead">What to do instead</h2>
      <ol>
        <li>
          <strong>Go to the store first.</strong> Its email list, account and official promo page are where real codes come
          from. The full list is in <a href="/guides/how-to-get-promo-codes">how to get promo codes that actually work</a>.
        </li>
        <li>
          <strong>Check the code you have.</strong> The <a href="/promo-code-checker">promo code checker</a> reads the
          store&apos;s official code list when the store publishes one, and otherwise tells you plainly that nobody can
          verify the code for you.
        </li>
        <li>
          <strong>If it fails, read the message.</strong> <a href="/guides/invalid-promo-code">Invalid promo code: 9
          reasons</a> explains what each checkout message means.
        </li>
      </ol>
      <p>
        Coupon extensions raise the same questions in a different form. See{' '}
        <a href="/guides/honey-extension-controversy">what happened with Honey</a> for the controversy over how one
        extension earned its commissions.
      </p>
      <div className="note">
        <p>
          <strong>Run a store?</strong> Baymard Institute&apos;s checkout testing saw some participants leave a site to search
          for promo codes. Publishing your own answer, with your real codes or a plain &quot;no public codes right now&quot;,
          gives those shoppers something better than a coupon site. Build it with the{' '}
          <a href="/promo-code-page-generator">promo code page generator</a>.
        </p>
      </div>
    </GuideShell>
  );
}
