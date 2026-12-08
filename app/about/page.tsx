import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Why offers.txt exists, who invented it, and how the format is governed.',
};

export default function About() {
  return (
    <main className="spec-doc">
      <div className="wrap-narrow">
        <h1>About offers.txt</h1>
        <p className="spec-meta">The Promo Truth File · An open standard, July 2026</p>

        <h2>Why this exists</h2>
        <p>
          The coupon layer of the web was built by third parties. Aggregator sites scrape, guess, and recycle
          codes; browser extensions insert themselves at checkout; and now AI assistants, trained on all of it,
          confidently recommend codes that are expired, restricted, or were never issued at all. Each failed
          code costs the merchant a checkout or a support ticket, and teaches the customer that the store's own
          pricing cannot be trusted.
        </p>
        <p>
          The reporting around the Honey browser extension put a public face on what merchants had long
          suspected: a couponing middle layer can end up serving its own interests rather than the shopper's or
          the merchant's. But the deeper problem is structural, not one company's conduct. Nobody in the chain
          is accountable for the truth about a store's promotions, because the store itself has no standard way
          to publish it.
        </p>
        <p>
          offers.txt makes the merchant the source of record. One file, on the merchant's own domain, states
          what is on offer, what is dead, and, when it is true, that nothing is on offer at all. That last
          statement, the Zero Promo Assertion, is the part the format is built around: the ability to publish
          the absence of a deal as a machine readable fact.
        </p>
        <p className="editorial-aside">
          A promotion without a date is a rumor. offers.txt exists to end rumors.
        </p>

        <h2>Why it is built this way</h2>
        <p>
          offers.txt assumes nobody's cooperation. It requires no partnership with any AI provider, coupon
          site, or platform: a static JSON file at a well-known path, readable by any system that chooses to
          look. Consumers get an unambiguous protocol: check the file, honor its TTL, treat its assertions as
          first party truth, and debunk dead codes with dates instead of shrugs.
        </p>
        <p>
          The guardrails keep the file credible. It is public tier only, so it never leaks segmented or
          personal codes: those can be listed as hashes, verifiable by an agent whose user already holds the
          code, and opaque to everyone else. And every code offer must carry an end date, because a promotion
          without a date is a rumor, and offers.txt exists to end rumors.
        </p>

        <h2>Inventor</h2>
        <p>
          offers.txt was invented in July 2026 by <a href="https://www.pierresubeh.com">Pierre Subeh</a>,
          founder of X Firm, as part of a family of open standards for truthful machine mediated marketing. The
          specification is published under CC BY 4.0 and is free to implement, extend, and republish without
          permission or fee, forever.
        </p>

        <h2>Governance</h2>
        <p>
          OFFERS/1.0 is a draft for public implementation. Changes are proposed and discussed in the open.
          Backwards incompatible changes require a major version. The registry's data is dedicated to the
          public domain under CC0. The well-known URI is not yet registered with IANA.
        </p>

        <h2>Privacy</h2>
        <p>
          This site counts page views and tool uses with Vercel Web Analytics, which sets no cookies and does not
          store IP addresses. The promo code checker records only that a check ran and whether the store publishes a
          file, never the store or the code you checked. The source code is public, so you can confirm this yourself.
        </p>

        <h2>Contact</h2>
        <p>
          Implementations, registry questions, press: <a href="mailto:hello@xfirm.io">hello@xfirm.io</a>
        </p>
      </div>
    </main>
  );
}
