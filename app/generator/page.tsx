import type { Metadata } from 'next';
import GeneratorClient from './generator-client';

export const metadata: Metadata = {
  title: 'Generator',
  description:
    'Generate a valid OFFERS/1.0 offers.json in minutes: live offers, a dead-codes ledger, or the one click Zero-Promo file that says, authoritatively, there is no code.',
};

export default function GeneratorPage() {
  return (
    <main>
      <section className="hero" style={{ padding: '72px 0 56px' }}>
        <div className="wrap">
          <span className="kicker">The Generator</span>
          <h1 className="display" style={{ fontSize: 'clamp(32px, 4vw, 46px)' }}>
            Publish the truth about your promotions.
          </h1>
          <p className="lede">
            Fill in what is actually on offer, or state that nothing is. The generator produces everything the
            standard requires: a valid offers.json, a ready to publish offers page, and a registry entry so
            agents and engines can find you.
          </p>
        </div>
      </section>
      <section className="band" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <GeneratorClient />
        </div>
      </section>
    </main>
  );
}
