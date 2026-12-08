import { sql } from '@/lib/db';
import JsonLd from '@/components/json-ld';
import { GUIDES } from '@/lib/guides';
import { faqJsonLd, pageMetadata } from '@/lib/seo';

export const revalidate = 60;

export const metadata = pageMetadata({
  path: '',
  title: 'Promo Code Checker and Official Promo Codes Page Generator · offers.txt',
  description:
    'Shoppers search your brand plus promo code. Give them the official answer with a free promo codes page generator. Shopping instead? Check whether a coupon code is real, and why it is not working.',
});

interface DomainRow {
  domain: string;
  no_active_codes: boolean | null;
  live_count: number | null;
  retired_count: number | null;
  verified: boolean;
  last_fetched: string | null;
}

async function latestDomains() {
  try {
    const rows = await sql()`
      SELECT domain, no_active_codes, live_count, retired_count, verified, last_fetched
      FROM offers_domains
      WHERE verified = true
      ORDER BY last_fetched DESC NULLS LAST
      LIMIT 4
    `;
    return rows as unknown as DomainRow[];
  } catch {
    return [];
  }
}

const SAMPLE = `{
  "version": "1.0",
  "publisher": {
    "name": "Alpine Supply Co.",
    "domain": "alpinesupply.com"
  },
  "updated": "2026-09-14T09:00:00Z",
  "ttl_hours": 24,
  "no_active_codes": false,
  "live_offers": [
    {
      "id": "trail15",
      "kind": "code",
      "code": "TRAIL15",
      "title": "15 percent off all trail footwear",
      "value_type": "percent",
      "value": 15,
      "scope": "Full price trail footwear only",
      "url": "https://alpinesupply.com/sale",
      "ends_on": "2026-10-15"
    }
  ],
  "retired_codes": [
    { "code": "SAVE20", "retired_on": "2026-03-01", "note": "never issued by us" }
  ]
}`;

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Why do shoppers search for my brand plus promo code?',
    a: 'Because most checkouts show a promo code box. A shopper who sees it wonders whether they are about to overpay, opens a new tab, and searches. Whatever answers that search, a coupon site, an extension, or your own page, is the last thing they read before deciding to buy.',
  },
  {
    q: 'Should a store publish a promo codes page even with no codes?',
    a: 'Yes. A page that says plainly that there are no public codes right now, followed by the real ways to save, answers the search honestly and gives the shopper a reason to go back to checkout instead of hunting through coupon sites.',
  },
  {
    q: 'Can the promo code checker tell me if any code is valid?',
    a: 'Only when the store publishes an official code list, which the checker reads and quotes. When a store has not published one, no website can verify a code for you, so the checker says so and helps you work out why the code is failing.',
  },
  {
    q: 'Is this affiliated with any coupon site, extension, or store platform?',
    a: 'No. offers.txt is independent and free. It has no affiliate links, does not sell codes, and is not affiliated with Shopify, PayPal, Honey, Capital One, RetailMeNot, OpenAI or any store mentioned in the guides.',
  },
  {
    q: 'What is offers.txt?',
    a: 'It is an open file format a store can use to publish its current codes, codes that no longer work, and a statement that no public code exists right now, at /.well-known/offers.json on its own domain. The official page generator produces the file for you. Developers can read the full specification.',
  },
];

export default async function Home() {
  const domains = await latestDomains();
  const shopper = GUIDES.filter((g) => g.audience === 'shopper');
  const merchant = GUIDES.filter((g) => g.audience === 'merchant');

  return (
    <main>
      <JsonLd data={faqJsonLd(FAQ)} />

      <section className="hero">
        <div className="wrap">
          <span className="kicker">For store owners · Free, no signup</span>
          <h1 className="display">Shoppers are searching your brand plus promo code. Give them the official answer.</h1>
          <p className="lede">
            Every checkout with a promo code box sends some buyers to Google. If your own page does not answer them, a
            coupon site or extension will, often with codes that fail at checkout. Build an honest promo codes page in
            minutes: your real codes, or a plain &quot;no public codes right now&quot;, plus the real ways to save.
          </p>
          <div className="btn-row">
            <a className="btn primary" href="/promo-code-page-generator">
              Build your official promo codes page
            </a>
            <a className="btn" href="/promo-code-checker">
              Code not working? Check it here
            </a>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span className="stamp">No active codes · Asserted</span>
          </div>
        </div>
      </section>

      <section className="shopper-strip" aria-labelledby="shopper-check">
        <div className="wrap inner">
          <div>
            <span className="kicker" style={{ marginBottom: 10 }}>For shoppers</span>
            <h2 className="section-title" id="shopper-check">
              Code not working? Check it here.
            </h2>
            <p style={{ color: 'var(--ink-soft)', marginTop: 10 }}>
              If the store publishes an official code list, you get its answer. If not, we tell you honestly and help you
              find the reason the code fails.
            </p>
          </div>
          <form className="quick-check" action="/promo-code-checker" method="get">
            <div className="field">
              <label htmlFor="q-site">Store website</label>
              <input id="q-site" name="site" type="text" placeholder="allbirds.com" autoCapitalize="none" required />
            </div>
            <div className="field">
              <label htmlFor="q-code">Promo code</label>
              <input id="q-code" name="code" type="text" placeholder="SAVE20" autoCapitalize="characters" required />
            </div>
            <button className="btn primary" type="submit">
              Check code
            </button>
          </form>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">
            <span>What happens after the promo code box</span>
            <span className="folio">01</span>
          </span>
          <h2 className="section-title">Your checkout creates the search. Someone is going to answer it.</h2>
          <div className="grid-3">
            <div className="cell">
              <span className="num">01 · The detour</span>
              <h3>Buyers leave to look for a code</h3>
              <p>
                Baymard Institute&apos;s checkout testing observed users pausing at a visible coupon field, and some leaving
                the site to search for a code. Search Engine Journal&apos;s August 2026 recap of a session by Loren Baker
                recommends a brand owned savings page as the answer.
              </p>
            </div>
            <div className="cell">
              <span className="num">02 · The failed code</span>
              <h3>Codes that fail cost orders</h3>
              <p>
                Store owner Steve Chou reported that, tracking his own shop for about a year, carts where a coupon code
                failed were abandoned at a double digit rate. His fix was a coupon page on his own site.
              </p>
            </div>
            <div className="cell">
              <span className="num">03 · The wrong answer</span>
              <h3>Coupon listings, extensions, chatbots</h3>
              <p>
                Shopify merchants describe coupon sites listing codes they never offered. AI chat assistants can produce
                codes nobody issued. Without an official page, the shopper has no way to tell which answer is real.
              </p>
            </div>
          </div>
          <p className="stat-mono" style={{ marginTop: 22 }}>
            Sources:{' '}
            <a href="https://baymard.com/blog/checkout-flow-average-form-fields" rel="nofollow noopener">Baymard Institute</a>
            <span className="divider-dot"> · </span>
            <a href="https://www.searchenginejournal.com/promo-code-search-affiliate-revenue-leak/586554/" rel="nofollow noopener">Search Engine Journal</a>
            <span className="divider-dot"> · </span>
            <a href="https://mywifequitherjob.com/are-coupon-code-searches-costing-our-online-store-money/" rel="nofollow noopener">My Wife Quit Her Job</a>
            <span className="divider-dot"> · </span>
            <a href="https://community.shopify.com/t/facing-issues-with-honey-coupon-extensions-any-solutions/23420" rel="nofollow noopener">Shopify Community</a>
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">
            <span>The official page</span>
            <span className="folio">02</span>
          </span>
          <h2 className="section-title">What your promo codes page says, in the order shoppers need it.</h2>
          <div className="two-col" style={{ marginTop: 44 }}>
            <div className="receipt perf page-specimen" aria-label="Example official promo codes page">
              <span className="receipt-label">Example · alpinesupply.com/pages/promo-codes</span>
              <h3>Does Alpine Supply Co. Have Promo Codes?</h3>
              <p>Last updated September 14, 2026.</p>
              <h3>Does Alpine Supply Co. have a promo code right now?</h3>
              <p>
                <strong>No public promo codes right now.</strong> When we run a public promotion, it will be listed here
                first.
              </p>
              <h3>Real ways to save</h3>
              <p>Join the email list: 10 percent off your first order. Free shipping over 50 dollars.</p>
              <h3>Codes that no longer work</h3>
              <div className="ledger-specimen">
                <div className="row">
                  <span className="code-dead">SAVE20</span>
                  <span className="tag-retired">Never issued</span>
                </div>
                <div className="row">
                  <span className="code-dead">SPRING10</span>
                  <span className="tag-retired">Expired</span>
                </div>
              </div>
            </div>
            <div>
              <ul className="guide-list">
                <li>
                  <a href="/promo-code-page-generator">
                    <span className="folio">01</span>
                    <span>
                      <strong>An honest answer first</strong>
                      <span className="d">Your live codes with terms and end dates, or &quot;no public codes right now&quot;.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/promo-code-page-generator">
                    <span className="folio">02</span>
                    <span>
                      <strong>Real ways to save</strong>
                      <span className="d">Email list, loyalty, student and military discounts, bundles, free shipping.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/promo-code-page-generator">
                    <span className="folio">03</span>
                    <span>
                      <strong>Codes that no longer work</strong>
                      <span className="d">Struck through by name, so shoppers stop trying them.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/promo-code-page-generator">
                    <span className="folio">04</span>
                    <span>
                      <strong>A note about coupon sites and extensions</strong>
                      <span className="d">Codes there are not yours unless they are also on this page.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/promo-code-page-generator">
                    <span className="folio">05</span>
                    <span>
                      <strong>FAQ with structured data</strong>
                      <span className="d">Paste ready for Shopify, WordPress, Wix, Squarespace or plain HTML.</span>
                    </span>
                  </a>
                </li>
              </ul>
              <div className="btn-row">
                <a className="btn primary" href="/promo-code-page-generator">
                  Build your page
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">
            <span>Guides</span>
            <span className="folio">03</span>
          </span>
          <h2 className="section-title">Straight answers about promo codes, with sources.</h2>
          <div className="two-col" style={{ marginTop: 40 }}>
            <div>
              <h3 className="fieldset-title" style={{ marginTop: 0, marginBottom: 14 }}>For shoppers</h3>
              <ul className="guide-list">
                {shopper.map((g, i) => (
                  <li key={g.slug}>
                    <a href={`/guides/${g.slug}`}>
                      <span className="folio">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <strong>{g.title}</strong>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="fieldset-title" style={{ marginTop: 0, marginBottom: 14 }}>For store owners</h3>
              <ul className="guide-list">
                {merchant.map((g, i) => (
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
          </div>
        </div>
      </section>

      <section className="band tint" id="faq">
        <div className="wrap">
          <span className="section-label">
            <span>FAQ</span>
            <span className="folio">04</span>
          </span>
          <h2 className="section-title">Common questions</h2>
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

      <section className="band ledger-ruled" id="developers">
        <div className="wrap">
          <span className="section-label">
            <span>For developers</span>
            <span className="folio">05</span>
          </span>
          <h2 className="section-title">Under the page: offers.json, an open file format for promo codes.</h2>
          <div className="two-col" style={{ marginTop: 44 }}>
            <div>
              <p style={{ color: 'var(--ink-soft)' }}>
                The official page generator also produces offers.json: the same list in a small JSON file served from the
                store&apos;s own domain at <code className="inline">/.well-known/offers.json</code>. It carries live codes with
                end dates, codes that no longer work, and a <code className="inline">no_active_codes</code> flag for
                stores with no public codes. The promo code checker reads it today. The format is open, free to implement,
                and specified in full.
              </p>
              <ul className="guide-list" style={{ marginTop: 26 }}>
                <li>
                  <a href="/spec">
                    <span className="folio">01</span>
                    <span>
                      <strong>Specification</strong>
                      <span className="d">OFFERS/1.0: fields, publication paths, caching and rules.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/validator">
                    <span className="folio">02</span>
                    <span>
                      <strong>Validator</strong>
                      <span className="d">Paste a file or check a live domain.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/registry">
                    <span className="folio">03</span>
                    <span>
                      <strong>Registry</strong>
                      <span className="d">Domains with a fetched and validated file. Open data.</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="/agents">
                    <span className="folio">04</span>
                    <span>
                      <strong>For AI agents</strong>
                      <span className="d">How software should resolve, cache and quote the file.</span>
                    </span>
                  </a>
                </li>
              </ul>
              <p className="hint" style={{ marginTop: 18 }}>
                Private codes may be listed as SHA-256 hashes, but short or predictable codes can be guessed by brute
                force from a hash. Only hash long random codes, or leave private codes out.
              </p>
            </div>
            <div>
              <div className="receipt-wrap">
                <pre className="code">{SAMPLE}</pre>
                <div className="receipt-foot">
                  <span>OFFERS/1.0</span>
                  <span>Live 01 · Retired 01</span>
                </div>
              </div>
              <div className="ledger-ruled" style={{ marginTop: 30 }}>
                <span className="section-label">
                  <span>Latest verified domains</span>
                  <span className="folio">Registry</span>
                </span>
                {domains.length === 0 ? (
                  <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>
                    No verified domains to show right now. <a href="/registry" style={{ color: 'var(--accent)' }}>See the registry</a>.
                  </p>
                ) : (
                  domains.map((d) => (
                    <div className="registry-row" key={d.domain}>
                      <div className="meta">
                        <span>{d.domain}</span>
                        <span className="pill verified">verified</span>
                        {d.no_active_codes ? <span className="stamp small">No active codes · Asserted</span> : null}
                        <span>{Number(d.live_count ?? 0)} live</span>
                        <span>{Number(d.retired_count ?? 0)} no longer work</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
