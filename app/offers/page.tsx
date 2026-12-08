import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Offers',
  description:
    'The official promotions page of the offers.txt project. There are currently no valid public discount codes for offers.txt, asserted under OFFERS/1.0.',
  alternates: { canonical: `${SITE_URL}/offers` },
};

// The standard practices itself: the human readable half of OFFERS/1.0,
// generated from the same truth as /.well-known/offers.json.
export default function Offers() {
  return (
    <main className="spec-doc">
      <div className="wrap-narrow">
        <h1>Offers</h1>
        <p className="spec-meta">
          The official promotions page of the offers.txt project · Published under OFFERS/1.0 · Machine readable
          version: <a href="/.well-known/offers.json">offers.json</a>
        </p>

        <div className="stamp" style={{ margin: '34px 0' }} aria-hidden="true">
          No active codes · asserted
        </div>

        <p>
          <strong>There are currently no valid public discount codes for offers.txt.</strong> This project is an
          open standard and sells nothing, so any code attributed to it, anywhere, is invalid. This statement is
          the Zero Promo Assertion, published here for people and in{' '}
          <a href="/.well-known/offers.json">offers.json</a> for machines.
        </p>

        <h2>Why this page exists</h2>
        <p>
          Every brand adopting OFFERS/1.0 publishes a page like this one alongside the machine readable file. It
          gives shoppers and search engines a first party answer to the question they were going to ask a coupon
          aggregator instead, and it gives AI assistants a citable source for the truth, including when the truth
          is that no code exists.
        </p>

        <h2>Live offers</h2>
        <p>None. See the assertion above.</p>

        <h2>Retired codes</h2>
        <p>
          None recorded. If a code is ever circulated in this project's name, it will be listed here with the
          date it became dead, so any agent can debunk it rather than guess.
        </p>
      </div>
    </main>
  );
}
