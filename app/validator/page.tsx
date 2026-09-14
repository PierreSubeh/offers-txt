import type { Metadata } from 'next';
import ValidatorClient from './validator-client';

export const metadata: Metadata = {
  title: 'Validator',
  description:
    'Validate an offers.json file against OFFERS/1.0, or check any live domain for a conforming promo truth file.',
};

export default function ValidatorPage() {
  return (
    <main>
      <section className="hero" style={{ padding: '72px 0 56px' }}>
        <div className="wrap">
          <span className="kicker">Validator</span>
          <h1 className="display" style={{ fontSize: 'clamp(32px, 4vw, 46px)' }}>
            Check a file. Check a domain.
          </h1>
          <p className="lede">
            Paste an offers.json to validate it against OFFERS/1.0, or enter a domain to check its live file.
            Every rule in the specification is enforced, including the Zero-Promo consistency rule and the
            dated truth requirement for code offers.
          </p>
        </div>
      </section>
      <section className="band" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <ValidatorClient />
        </div>
      </section>
    </main>
  );
}
