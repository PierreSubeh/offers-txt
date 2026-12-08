import CheckerClient from './checker-client';
import JsonLd from '@/components/json-ld';
import { GUIDES } from '@/lib/guides';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, webApplicationJsonLd } from '@/lib/seo';

const PATH = '/promo-code-checker';
const TITLE = 'Promo Code Checker: Is This Coupon Code Real?';
const DESCRIPTION =
  'Free promo code checker. Enter a store and a coupon code: if the store publishes an official code list, see what it says about the code. If not, a short diagnostic finds why a promo code is invalid or not working.';

export const metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const FAQ = [
  {
    q: 'Can a website check whether any coupon code is valid?',
    a: 'Not on its own. Only the store knows which codes it issued, and the only sure test is the store’s own checkout. A checker can give an authoritative answer only when the store publishes its code list, which is what this tool reads. When a store has not published one, any site that labels a code verified is reporting its own past tests or user reports, not the store’s answer.',
  },
  {
    q: 'Why does my promo code say invalid?',
    a: 'The most common reasons are that the code expired, was never issued by that store, is limited to new customers or one use, excludes sale items, needs a minimum spend, or cannot combine with a discount already applied. The diagnostic on this page narrows it down from what checkout said.',
  },
  {
    q: 'How can I tell if a promo code is fake?',
    a: 'Warning signs include a code for a store that says it has no public codes, a discount far larger than the store normally offers, no end date or terms, and a code that only appears on coupon sites, extensions or chatbot answers but nowhere on the store’s own site or emails.',
  },
  {
    q: 'What does the checker do with the store website I enter?',
    a: 'It requests two public addresses on that website, /.well-known/offers.json and /offers.txt, where a store can publish its official code list. It does not log in anywhere, does not try the code at the store’s checkout, and does not store the code you enter.',
  },
  {
    q: 'The checker says the code is listed, but checkout refuses it. Why?',
    a: 'A listed code still has terms. Check the items in your cart, any minimum spend, the end date, and whether you are signed in with the account the code is meant for. If everything matches, contact the store: its own list says the code should work.',
  },
];

export default function PromoCodeChecker() {
  const shopperGuides = GUIDES.filter((g) => g.audience === 'shopper');
  return (
    <main>
      <JsonLd
        data={webApplicationJsonLd({
          name: 'Promo Code Checker',
          path: PATH,
          description: DESCRIPTION,
          category: 'ShoppingApplication',
        })}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Promo code checker', path: PATH }])} />
      <JsonLd data={faqJsonLd(FAQ)} />

      <section className="hero tool-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Promo code checker</span>
          </nav>
          <span className="kicker">Free tool for shoppers</span>
          <h1 className="display">Promo Code Checker: Is This Coupon Code Real?</h1>
          <p className="lede">
            Enter the store and the code. If the store publishes an official code list, you get the store&apos;s own
            answer: live, no longer working, or not on its list. If it does not, you get an honest diagnosis of why
            the code is failing and how to confirm it. No signup, no extension.
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 36 }}>
        <div className="wrap-narrow">
          <CheckerClient />
          <div className="receipt perf" style={{ marginTop: 40 }} id="limits">
            <span className="receipt-label">What this checker can and cannot know</span>
            <div className="two-col" style={{ gap: 28, marginTop: 6 }}>
              <div>
                <h3 className="fieldset-title" style={{ marginTop: 0 }}>It can tell you</h3>
                <ul className="steps">
                  <li>Whether the store publishes an official code list at <code className="inline">/.well-known/offers.json</code> or <code className="inline">/offers.txt</code>.</li>
                  <li>What that list says about your code: live with its terms and end date, no longer working, or not listed.</li>
                  <li>Whether the store states it has no public codes right now.</li>
                  <li>Whether a private code you hold matches a fingerprint the store published.</li>
                  <li>When the store last updated its list.</li>
                </ul>
              </div>
              <div>
                <h3 className="fieldset-title" style={{ marginTop: 0 }}>It cannot tell you</h3>
                <ul className="steps">
                  <li>Whether a code works at a store that publishes no list. Nobody outside the store can.</li>
                  <li>Whether your cart, account or country meets the code&apos;s terms.</li>
                  <li>Whether a usage limit has already been reached.</li>
                  <li>Anything a coupon site, extension or chatbot claims. It never calls a code valid on their word.</li>
                </ul>
              </div>
            </div>
            <p style={{ color: 'var(--ink-soft)', fontSize: 14.5, marginTop: 14 }}>
              The checker never tries a code at the store&apos;s checkout and does not store the codes you enter. It calls a
              code live only when the store&apos;s own file lists it.
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">
            <span>How the check works</span>
            <span className="folio">01</span>
          </span>
          <h2 className="section-title">The checker only repeats what the store itself says.</h2>
          <div className="grid-3">
            <div className="cell raised">
              <span className="num">Step 1</span>
              <h3>Look for the store&apos;s official list</h3>
              <p>
                Stores can publish their current codes, and the codes that no longer work, as a small public file on their
                own website. The checker asks the store&apos;s website for that file.
              </p>
            </div>
            <div className="cell raised">
              <span className="num">Step 2</span>
              <h3>If it exists, quote it</h3>
              <p>
                A code on the list is shown with its terms and end date. A code the store marks as no longer working is
                shown struck through. If the store says it has no public codes, you see that too.
              </p>
            </div>
            <div className="cell raised">
              <span className="num">Step 3</span>
              <h3>If not, say so and diagnose</h3>
              <p>
                Most stores have not published a list yet. Then nobody can verify the code for you, so the checker says
                that plainly and helps you find the likely reason it fails.
              </p>
            </div>
          </div>
          <div className="ledger-specimen" aria-label="Example results" style={{ maxWidth: 620, marginTop: 40 }}>
            <div className="row">
              <span>TRAIL15</span>
              <span className="tag-live">Listed by store</span>
            </div>
            <div className="row">
              <span className="code-dead">SAVE20</span>
              <span className="tag-retired">No longer works</span>
            </div>
            <div className="row">
              <span>FREESHIP50</span>
              <span className="tag-retired" style={{ color: 'var(--brass-ink)' }}>Not on store list</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap-narrow article" style={{ paddingBottom: 0 }}>
          <span className="section-label">
            <span>Check coupon code: what is possible</span>
            <span className="folio">02</span>
          </span>
          <h2 style={{ marginTop: 10 }}>Why no website can promise a code is valid</h2>
          <p>
            A promo code is a rule inside the store&apos;s checkout: which items, which customers, how many uses, until
            when. Coupon sites and extensions cannot see those rules. What they can do is record whether a code worked
            for someone at some point, which is why a code marked as working yesterday can fail for you today.
          </p>
          <p>
            That is the honest limit of any code checker online, free or paid. The store is the only authority. This
            checker reads the store&apos;s published list when there is one, and otherwise tells you it cannot verify the
            code rather than guessing.
          </p>

          <h2>Invalid promo code? The usual reasons</h2>
          <ul>
            <li>The code expired, or has not started yet.</li>
            <li>The store never issued it: it was guessed, copied from another store, or made up by a chatbot.</li>
            <li>It is for new customers, one use per customer, or tied to the email address it was sent to.</li>
            <li>Sale items, certain brands or gift cards are excluded, or a minimum spend is not met.</li>
            <li>Another discount is already applied and the store allows one discount per order.</li>
          </ul>
          <p>
            Each of these, with what to do about it, is covered in{' '}
            <a href="/guides/invalid-promo-code">Invalid promo code? 9 reasons coupon codes do not work</a>.
          </p>

          <h2>How to spot a fake promo code</h2>
          <ul className="checklist">
            <li>The store&apos;s own site or emails never mention it.</li>
            <li>The discount is much bigger than anything the store has run before.</li>
            <li>There is no end date, no terms, and no mention of which items it covers.</li>
            <li>The listing says verified or 100 percent success but gives no date it was last tested.</li>
            <li>It came from a chatbot that could not show you where the code was published.</li>
          </ul>
          <p>
            More on how coupon listings are sourced in <a href="/guides/fake-coupon-codes">Fake coupon codes: how coupon sites work</a>,
            and on chatbot answers in <a href="/guides/chatgpt-coupon-codes">ChatGPT coupon codes: why AI makes up promo codes</a>.
          </p>

          <div className="tool-cta">
            <span className="folio">For store owners</span>
            <h2>Want this checker to give your store&apos;s real answer?</h2>
            <p>
              Build an official promo codes page for your site in a few minutes, and optionally the small file this
              checker reads. Shoppers searching your brand plus promo code get the truth from you.
            </p>
            <div className="btn-row">
              <a className="btn primary" href="/promo-code-page-generator">
                Build your official promo codes page
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint" id="faq">
        <div className="wrap">
          <span className="section-label">
            <span>FAQ</span>
            <span className="folio">03</span>
          </span>
          <h2 className="section-title">Questions about checking promo codes</h2>
          <div className="faq-list">
            {FAQ.map(({ q, a }) => (
              <div className="faq-item" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">
            <span>Guides for shoppers</span>
            <span className="folio">04</span>
          </span>
          <ul className="guide-list">
            {shopperGuides.map((g, i) => (
              <li key={g.slug}>
                <a href={`/guides/${g.slug}`}>
                  <span className="folio">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <strong>{g.title}</strong>
                    <span className="d">{g.description}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
