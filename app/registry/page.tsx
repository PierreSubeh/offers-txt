import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import { sql } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Public Registry',
  description:
    'The public index of domains that publish promo truth: every domain with a fetched, validated OFFERS/1.0 file, its live and retired counts, and whether it asserts no active codes.',
};

export const revalidate = 60;

interface Row {
  domain: string;
  file_url: string | null;
  last_fetched: string | null;
  no_active_codes: boolean | null;
  live_count: number | null;
  retired_count: number | null;
  verified: boolean;
}


const datasetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'offers.txt public registry',
  description: 'The public index of domains publishing verified OFFERS/1.0 promo truth files, with live and retired code counts and Zero Promo Assertions. CC0 public domain.',
  license: 'https://creativecommons.org/publicdomain/zero/1.0/',
  creator: { '@type': 'Person', name: 'Pierre Subeh', url: 'https://www.pierresubeh.com' },
  distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE_URL}/api/registry.json` }],
};

export default async function RegistryPage() {
  let rows: Row[] = [];
  try {
    rows = (await sql()`
      SELECT domain, file_url, last_fetched, no_active_codes, live_count, retired_count, verified
      FROM offers_domains
      WHERE verified = true
      ORDER BY last_fetched DESC NULLS LAST
      LIMIT 200
    `) as unknown as Row[];
  } catch {
    rows = [];
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />
      <section className="hero" style={{ padding: '72px 0 56px' }}>
        <div className="wrap">
          <span className="kicker">The Public Registry</span>
          <h1 className="display" style={{ fontSize: 'clamp(32px, 4vw, 46px)' }}>
            The public index of domains that publish promo truth.
          </h1>
          <p className="lede">
            Every domain below was submitted to the registry, which fetched its live offers file and validated
            it against OFFERS/1.0. Verified domains had a conforming file at fetch time. The registry is open
            data, public domain, republished as{' '}
            <a href="/api/registry.json" style={{ color: 'var(--accent)' }}>JSON</a>, with a query API
            documented <a href="/agents" style={{ color: 'var(--accent)' }}>for AI agents</a>.
          </p>
        </div>
      </section>
      <section className="band" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <p className="stat-mono" style={{ marginBottom: 18 }}>
            {rows.length} domain{rows.length === 1 ? '' : 's'} on the registry
          </p>
          {rows.length === 0 ? (
            <p style={{ color: 'var(--ink-soft)' }}>
              No domains are on the registry yet.{' '}
              <a href="/promo-code-page-generator" style={{ color: 'var(--accent)' }}>Register the first domain.</a>
            </p>
          ) : (
            <div className="ledger-ruled">
            {rows.map((r) => (
              <div className="registry-row" key={r.domain} id={r.domain}>
                <div className="meta">
                  <span>{r.domain}</span>
                  {r.verified ? <span className="pill verified">verified</span> : <span className="pill">pending verification</span>}
                  {r.no_active_codes ? <span className="stamp small">No active codes · Asserted</span> : null}
                  <span>{Number(r.live_count ?? 0)} live</span>
                  <span>{Number(r.retired_count ?? 0)} retired</span>
                  {r.last_fetched ? <span>fetched {new Date(r.last_fetched).toISOString().slice(0, 10)}</span> : null}
                </div>
                <div className="claim">
                  {r.no_active_codes
                    ? `${r.domain} currently asserts that no valid public discount code exists. Treat circulating codes as invalid.`
                    : r.verified
                      ? `${r.domain} publishes ${Number(r.live_count ?? 0)} live offer${Number(r.live_count ?? 0) === 1 ? '' : 's'} and ${Number(r.retired_count ?? 0)} retired code${Number(r.retired_count ?? 0) === 1 ? '' : 's'}.`
                      : `${r.domain} is registered but no conforming file has been fetched yet.`}
                </div>
                {r.file_url ? (
                  <div className="meta" style={{ marginTop: 10, marginBottom: 0 }}>
                    <a href={r.file_url} style={{ color: 'var(--ink-soft)' }} rel="nofollow noopener">
                      {r.file_url}
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
