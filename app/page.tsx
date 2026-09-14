import { sql } from '@/lib/db';

export const revalidate = 60;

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
  "updated": "2026-07-30T09:00:00Z",
  "ttl_hours": 24,
  "no_active_codes": false,
  "live_offers": [
    {
      "id": "summer-26",
      "kind": "code",
      "code": "SUMMER15",
      "title": "15 percent off all trail footwear",
      "value_type": "percent",
      "value": 15,
      "scope": "All trail footwear, full price items only",
      "url": "https://alpinesupply.com/sale",
      "ends_on": "2026-08-15",
      "stacking": "none"
    }
  ],
  "retired_codes": [
    { "code": "SAVE20", "retired_on": "2026-03-01", "note": "never issued by us" },
    { "code": "SPRING10", "retired_on": "2026-05-31", "note": "expired" }
  ]
}`;

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is offers.txt?',
    a: 'offers.txt is an open standard, OFFERS/1.0, that lets any merchant publish the canonical, machine readable truth about its own promotions as one JSON file served at https://{domain}/.well-known/offers.json, with /offers.txt as an accepted alias. The file lists live offers, retired codes, and the Zero-Promo Assertion.',
  },
  {
    q: 'What is the Zero-Promo Assertion?',
    a: 'It is the top level boolean no_active_codes. When true, it is the merchant’s authoritative, machine readable statement that no valid public discount code exists right now. That is the standard’s genuinely novel primitive: existing protocols can describe a deal that exists, but none can assert that no deal exists.',
  },
  {
    q: 'Will this leak my private codes?',
    a: 'No. The file is public tier only: it lists only codes any customer may use. Private and segmented codes are never published in plain text; they may be listed as SHA-256 hashes, verifiable only by an agent whose user already holds the code. And the dead-codes ledger may contain only codes that no longer work, so it can never expose a valid private code.',
  },
  {
    q: 'Do AI assistants actually read it?',
    a: 'Honestly: the format is new. The /offers page a merchant publishes wins ordinary search today, and the registry API and the family MCP server serve agents today. No engine has committed to fetching the file itself yet. The standard requires nobody’s permission, so any assistant can start honoring it the day it chooses to.',
  },
  {
    q: 'What does it cost?',
    a: 'Nothing, ever. The OFFERS/1.0 specification is published under CC BY 4.0 and is free to implement, extend, and republish without permission or fee. The registry is free to join and its data is public domain.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default async function Home() {
  const domains = await latestDomains();
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <span className="kicker">OFFERS/1.0 · An open standard for promo truth</span>
          <h1 className="display">
            Every coupon code that fails at your checkout is a customer you almost lost.
          </h1>
          <p className="lede">
            AI assistants and coupon sites recommend codes that are dead, fake, or were never yours. offers.txt
            is the canonical, machine readable truth about your promotions, including the authority to say:
            there is no code.
          </p>
          <div className="btn-row">
            <a className="btn primary" href="/generator">
              Generate your offers.json
            </a>
            <a className="btn" href="/spec">
              Read the specification
            </a>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span className="stamp">No active codes · Asserted</span>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">
            <span>The problem</span>
            <span className="folio">01</span>
          </span>
          <h2 className="section-title">
            The promo layer of the web runs on guesswork, and the guessing now happens at machine scale.
          </h2>
          <div className="grid-3">
            <div className="cell">
              <span className="num">01</span>
              <h3>Hallucinated codes at checkout</h3>
              <p>
                Ask an AI assistant for a discount code and it will often produce one: expired, invented, or
                belonging to another store. The customer types it, watches it fail, and a meaningful share
                abandon the cart feeling they overpaid. The merchant gets the support ticket and the lost sale.
              </p>
            </div>
            <div className="cell">
              <span className="num">02</span>
              <h3>The coupon economy profits from confusion</h3>
              <p>
                Coupon sites monetize the gap between what shoppers hope exists and what merchants actually
                offer. The Honey affair showed how far a couponing middle layer can drift from serving either
                side. Stale and scraped codes circulate because nobody is accountable for the truth.
              </p>
            </div>
            <div className="cell">
              <span className="num">03</span>
              <h3>No protocol can assert absence</h3>
              <p>
                schema.org can describe an offer that exists. Merchant feeds and checkout protocols can carry a
                deal that exists. Nothing lets a brand state, machine readably and authoritatively, that no
                valid public code exists right now. Absence of a deal is unpublishable, so engines guess.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">
            <span>The standard</span>
            <span className="folio">02</span>
          </span>
          <h2 className="section-title">Three primitives. One file. The whole promo truth.</h2>
          <div className="grid-3">
            <div className="cell raised">
              <span className="num">Primitive 1</span>
              <h3>Live offers</h3>
              <p>
                Every current promotion with real timestamps, explicit scope, and a canonical URL. A code offer
                must carry an end date: promo truth is dated truth. Agents quote your file instead of scraping
                a coupon site's guess about you.
              </p>
            </div>
            <div className="cell raised">
              <span className="num">Primitive 2</span>
              <h3>The dead-codes ledger</h3>
              <p>
                retired_codes is a public ledger of codes that no longer work, with the date each one died and
                why. An engine asked about SAVE20 can answer "retired 2026-03-01, never issued by this store"
                instead of guessing, and the failed checkout never happens.
              </p>
              <div className="ledger-specimen" aria-label="Dead-codes ledger specimen">
                <div className="row">
                  <span className="code-dead">SAVE20</span>
                  <span className="tag-retired">Retired 2026-03-01</span>
                </div>
                <div className="row">
                  <span className="code-dead">SPRING10</span>
                  <span className="tag-retired">Retired 2026-05-31</span>
                </div>
                <div className="row">
                  <span>SUMMER15</span>
                  <span className="tag-live">Live</span>
                </div>
              </div>
            </div>
            <div className="cell raised">
              <span className="num">Primitive 3</span>
              <h3>The Zero-Promo Assertion</h3>
              <p>
                The flagship: no_active_codes, a machine readable, authoritative statement that no valid public
                code exists right now. Negative truth is the invention. No other protocol on the web can assert
                the absence of a deal. This one was built to.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band ledger-ruled">
        <div className="wrap">
          <span className="section-label">
            <span>The file</span>
            <span className="folio">03</span>
          </span>
          <h2 className="section-title">One JSON document, served from your own domain.</h2>
          <div className="two-col" style={{ marginTop: 48 }}>
            <div>
              <div className="grid-3" style={{ gridTemplateColumns: '1fr', marginTop: 0 }}>
                <div className="cell">
                  <span className="num">Step 1</span>
                  <h3>Generate the file</h3>
                  <p>
                    The generator produces a valid offers.json from a short form. If you have no public codes,
                    one toggle produces the Zero-Promo file: the fastest honest adoption on the web.
                  </p>
                </div>
                <div className="cell">
                  <span className="num">Step 2</span>
                  <h3>Publish at the well-known path</h3>
                  <p>
                    Serve it at /.well-known/offers.json, the canonical location, with /offers.txt as an
                    accepted alias. It lives on your domain, so you are the source of record, not a coupon site.
                  </p>
                </div>
                <div className="cell">
                  <span className="num">Step 3</span>
                  <h3>Register</h3>
                  <p>
                    Submit your domain to the public registry. The registry fetches your live file, verifies it
                    against the specification, and lists you where agents and engines look first.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div className="receipt-wrap">
                <pre className="code">{SAMPLE}</pre>
                <div className="receipt-foot">
                  <span>OFFERS/1.0</span>
                  <span>Live 01 · Retired 02</span>
                </div>
              </div>
              <p style={{ fontSize: 14, color: 'var(--ink-faint)', marginTop: 14 }}>
                A complete offers.json: one live code with its end date, and a two entry dead-codes ledger. The
                validator enforces every rule in the spec, including the dated truth rule for code offers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">
            <span>Guardrails</span>
            <span className="folio">04</span>
          </span>
          <h2 className="section-title">Strict by design, so the file stays credible.</h2>
          <div className="grid-2">
            <div className="cell raised">
              <h3>Public tier only</h3>
              <p>
                The file lists public codes: what any customer may use. Segmented and private codes are never
                published in plain text. They may be listed as SHA-256 hashes, so an agent can verify that a
                code a customer already holds is genuine without the file leaking it to anyone else.
              </p>
            </div>
            <div className="cell raised">
              <h3>Dated truth</h3>
              <p>
                Every code offer must carry ends_on, and the file itself declares how long consumers may cache
                it. An undated promotion is a rumor. A dated one can be trusted while it lives and debunked the
                moment it dies. The validator rejects code offers without an end date.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="wrap">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          <span className="section-label">
            <span>FAQ</span>
            <span className="folio">05</span>
          </span>
          <h2 className="section-title">Questions merchants ask</h2>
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
            <span>The public record</span>
            <span className="folio">06</span>
          </span>
          <h2 className="section-title">Latest domains on the registry</h2>
          <div className="ledger-ruled" style={{ marginTop: 40 }}>
            {domains.length === 0 ? (
              <p style={{ color: 'var(--ink-soft)' }}>
                The registry opened today. Register the first domain:{' '}
                <a href="/generator" style={{ color: 'var(--accent)' }}>generate your offers.json</a>.
              </p>
            ) : (
              domains.map((d) => (
                <div className="registry-row" key={d.domain}>
                  <div className="meta">
                    <span>{d.domain}</span>
                    {d.verified ? <span className="pill verified">verified</span> : <span className="pill">pending</span>}
                    {d.no_active_codes ? <span className="stamp small">No active codes · Asserted</span> : null}
                    <span>{Number(d.live_count ?? 0)} live</span>
                    <span>{Number(d.retired_count ?? 0)} retired</span>
                  </div>
                  <div className="claim">
                    {d.no_active_codes
                      ? `${d.domain} currently asserts that no valid public discount code exists.`
                      : `${d.domain} publishes ${Number(d.live_count ?? 0)} live offer${Number(d.live_count ?? 0) === 1 ? '' : 's'} and a ${Number(d.retired_count ?? 0)} entry dead-codes ledger.`}
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="btn-row">
            <a className="btn primary" href="/generator">
              Generate your offers.json
            </a>
            <a className="btn" href="/spec">
              Read the specification
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
