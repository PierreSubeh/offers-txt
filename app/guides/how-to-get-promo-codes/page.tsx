import GuideShell from '@/components/guide-shell';
import { getGuide } from '@/lib/guides';
import { pageMetadata } from '@/lib/seo';

const guide = getGuide('how-to-get-promo-codes');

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
    q: 'How do you get promo codes?',
    a: 'The codes most likely to work come from the store itself: the welcome offer when you join its email or text list, codes in your account or loyalty program, birthday emails, announcements on its official site or social accounts, and verified discounts for students, military members and other groups. Codes found on coupon sites, extensions and chatbots are much less dependable, because the store may never have issued them.',
  },
  {
    q: 'Are promo codes on Reddit real?',
    a: 'Some are. Reddit threads often share personal referral links, one time welcome codes or codes from a store email, which can work for the first person who uses them and then stop. Treat a code from Reddit like any other secondhand code: check whether the store mentions it anywhere, read any terms, and expect single use codes to be already spent.',
  },
  {
    q: 'Is it OK to use a promo code someone else shared?',
    a: 'It depends on the store’s terms. Public sale codes are meant for anyone. Codes sent to one person, such as a welcome or win back code, can be limited to that customer’s account or email address, and the store may refuse or cancel an order that breaks its terms.',
  },
  {
    q: 'Why does a store have no promo code at all?',
    a: 'Many stores do not run public codes. Some prefer automatic sales, loyalty points or free shipping thresholds, and some keep prices fixed. If a store’s own site says there are no public codes right now, a code you find elsewhere for that store is very unlikely to be real.',
  },
];

const SOURCES = [
  { label: 'Shopify Help Center: Shopify Messaging automations (welcome discount series, birthday discount code)', url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create' },
  { label: 'Klaviyo Help Center: How to add coupon codes to sign up forms', url: 'https://help.klaviyo.com/hc/en-us/articles/6038674938523' },
  { label: 'Klaviyo Help Center: How to create unique coupon codes for Shopify (one code per recipient)', url: 'https://help.klaviyo.com/hc/en-us/articles/115006155388' },
  { label: 'Shopify Help Center: Managing discounts (shareable links that apply a discount automatically)', url: 'https://help.shopify.com/en/manual/discounts/managing-discounts' },
  { label: 'Shopify Help Center: Amount off discounts (one use per customer, eligibility, minimums)', url: 'https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount' },
  { label: 'UNiDAYS: free student discount membership', url: 'https://www.myunidays.com/IE/en-US' },
  { label: 'Student Beans: how it works', url: 'https://www.studentbeans.com/us/how-it-works' },
  { label: 'ID.me Help: Verify your military status for discounts', url: 'https://help.id.me/hc/en-us/articles/204456674-Verify-your-Military-status-with-ID-me-for-discounts' },
  { label: 'ID.me Shop: discounts for military, nurses, teachers and more (affiliate disclosure)', url: 'https://shop.id.me/military' },
  { label: 'Rakuten Help: How does Rakuten work?', url: 'https://www.rakuten.com/help/article/how-does-rakuten-work-360002117047' },
  { label: 'Google Chrome Help: Track prices and find deals in Chrome', url: 'https://support.google.com/chrome/answer/11625545?hl=en&co=GENIE.Platform%3DDesktop' },
  { label: 'OpenAI Help Center: Does ChatGPT tell the truth?', url: 'https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth' },
  { label: 'FTC Consumer Advice: How to recognize and report spam text messages (fake coupon offers)', url: 'https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages' },
];

const WAYS: { title: string; why: string; tip: string }[] = [
  {
    title: 'Join the store’s email or text list',
    why: 'This is where most first order codes come from. Email tools used by online stores can show a code on the signup form itself, and Shopify includes automations that email a discount when someone subscribes. Some tools create a different code for every subscriber, which is one reason a friend’s welcome code may not work for you.',
    tip: 'Sign up before you reach checkout, with the email address you will order with. A separate inbox for store signups keeps the follow up mail out of the way.',
  },
  {
    title: 'Look for the store’s official promo or offers page',
    why: 'Some stores publish a page listing their current codes and ways to save, often linked in the footer, the help center, or the FAQ. A good one also says plainly when there is no public code, which saves you the search.',
    tip: 'Search the store’s own site rather than the web. If the official page says there are no public codes, believe it over a coupon site.',
  },
  {
    title: 'Check your account, loyalty program and birthday mail',
    why: 'Stores reward existing customers with points, member pricing and birthday offers. Shopify’s built in automations include a message that sends a discount code on a customer’s birthday. These codes are usually tied to your account.',
    tip: 'Sign in before checkout. Codes limited to one customer often only work when you are signed in with the address they were sent to.',
  },
  {
    title: 'Use a link the store sent you',
    why: 'Store emails can carry a link that applies the discount for you. On Shopify stores, a discount link applies the discount automatically at checkout and keeps it saved in your cart and browser, so there is nothing to type or mistype.',
    tip: 'Open the link in the browser you will check out in, then confirm the discount line appears in the order summary before you pay.',
  },
  {
    title: 'Get verified for a group discount',
    why: 'Students, military members, teachers, nurses and other groups get discounts through verification services. UNiDAYS and Student Beans offer free student discount memberships, and ID.me verifies military status and other groups for retailer discounts.',
    tip: 'Start from the store’s own discount page, which names the service it uses. Note that some of these services earn money when you buy through their links, as ID.me’s shop discloses.',
  },
  {
    title: 'Watch for codes from the brand’s own partners',
    why: 'Brands give creators and partner sites their own codes. These are real when the brand runs the partnership, but they can be limited, expire with a campaign, or be personal to one creator’s audience.',
    tip: 'A code is most trustworthy when the creator links to the brand’s site and the terms are stated. If the brand never mentions the partnership, treat the code as unconfirmed.',
  },
  {
    title: 'Ask the store',
    why: 'Customer support can tell you whether a code is real, whether a sale is coming, and sometimes whether a code you missed can still be applied. Only the store knows its own rules.',
    tip: 'Ask briefly and politely, with the order or cart details. Do not expect a code, but expect a straight answer.',
  },
  {
    title: 'Save without a code',
    why: 'Price tracking and cash back often save as much as a code. Chrome can show price history and alert you to price drops in some countries, and cash back portals such as Rakuten pay you part of the commission the store pays them.',
    tip: 'Set a price alert, buy during the store’s announced sale, and read any cash back terms before you rely on them.',
  },
];

export default function Page() {
  return (
    <GuideShell
      guide={guide}
      lede="Searching a store name plus promo code mostly turns up lists of codes that fail. The codes that work are usually the ones the store hands out itself. Here are the legit places to get them, and how to check a code before you count on it."
      answer={
        <>
          <p>
            <strong>Get codes from the store itself.</strong> Join its email or text list for the welcome offer, check its
            official promo page and your account, use links in its emails, and get verified for student, military or other
            group discounts. These codes were issued by the store, so their terms are real and readable.
          </p>
          <p>
            Codes from coupon sites, extensions and chatbots are less dependable, because no third party can see the
            store&apos;s rules. Before you rely on one, look for it on the store&apos;s own site, or run it through the{' '}
            <a href="/promo-code-checker">promo code checker</a>.
          </p>
        </>
      }
      toc={[
        { id: 'ways', label: '8 legit ways to get promo codes' },
        { id: 'unreliable', label: 'Where codes that fail come from' },
        { id: 'check', label: 'How to check a code before you rely on it' },
        { id: 'scams', label: 'Offers that are not codes at all' },
      ]}
      faq={FAQ}
      sources={SOURCES}
    >
      <h2 id="ways">8 legit ways to get promo codes</h2>
      <p>
        These are ordered roughly by how dependable the code is. The first four come straight from the store. The rest are
        verified or partner discounts, and ways to save when no code exists.
      </p>
      <div className="ledger-entries">
        {WAYS.map((w, i) => (
          <div className="entry" key={w.title}>
            <span className="folio">No. {String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{w.title}</h3>
              <p>{w.why}</p>
              <p className="fix">
                <strong>Tip</strong>
                {w.tip}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="unreliable">Where codes that fail come from</h2>
      <p>
        Most frustration with promo codes comes from secondhand codes. They are not always fake, but they arrive without the
        terms that decide whether they work for you.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Why codes from it often fail</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Coupon websites</td>
              <td>
                Listings are collected from many places and kept online long after they stop working. Some were never issued
                by the store. See <a href="/guides/fake-coupon-codes">how coupon sites work</a>.
              </td>
            </tr>
            <tr>
              <td>Coupon extensions</td>
              <td>They try codes they have collected. They cannot see whether a code is limited to new customers or excludes your items.</td>
            </tr>
            <tr>
              <td>AI chatbots</td>
              <td>
                Chatbots can produce text that sounds right but is not; OpenAI says ChatGPT can be confident even when wrong.
                See <a href="/guides/chatgpt-coupon-codes">why AI makes up promo codes</a>.
              </td>
            </tr>
            <tr>
              <td>Reposted personal codes</td>
              <td>Welcome and single use codes shared on forums often belong to one customer, or were used by the first person to try them.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="check">How to check a code before you rely on it</h2>
      <ol>
        <li>
          <strong>Find the original source.</strong> A code from the store&apos;s own email, site, or verified account is the
          strongest signal. A code that appears only on third party lists is unconfirmed.
        </li>
        <li>
          <strong>Read the terms.</strong> Look for an end date, a minimum spend, excluded items, and whether it is for new
          customers or one use only. Codes with no terms anywhere are a warning sign.
        </li>
        <li>
          <strong>Run it through the <a href="/promo-code-checker">promo code checker</a>.</strong> If the store publishes an
          official code list, you see what the store says about the code. If it does not, the checker says it cannot
          verify the code and helps you find the likely reason it fails.
        </li>
        <li>
          <strong>Try it once at checkout.</strong> Type it by hand, signed in with the right account. If it fails, read the
          message: <a href="/guides/invalid-promo-code">invalid promo code: 9 reasons</a> explains what each one means.
        </li>
      </ol>

      <h2 id="scams">Offers that are not codes at all</h2>
      <p>
        Real promo codes never require you to pay, install software, or hand over personal details beyond signing up for a
        store&apos;s own list. The FTC warns that spam texts often promise free prizes, gift cards or coupons that are not
        real, as a way to get personal information or money.
      </p>
      <ul className="checklist">
        <li>A message offering a big discount if you click a link and enter card or account details.</li>
        <li>A site that asks you to complete a survey or install an app to reveal a code.</li>
        <li>A code for a store that, on its own site, says it has no public codes.</li>
        <li>A discount far larger than anything the store has run before, with no terms.</li>
      </ul>
      <div className="note">
        <p>
          <strong>Run a store?</strong> Shoppers are searching your brand plus promo code right now. An official promo codes
          page that lists your real codes, or says there are none, answers them before a coupon site does. The{' '}
          <a href="/promo-code-page-generator">promo code page generator</a> builds one in a few minutes.
        </p>
      </div>
    </GuideShell>
  );
}
