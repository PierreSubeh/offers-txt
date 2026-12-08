import JsonLd from '@/components/json-ld';
import { GUIDES, LAST_CHECKED } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

const PATH = '/guides';
const TITLE = 'Promo Code Guides for Shoppers and Store Owners';
const DESCRIPTION =
  'Sourced, plain language guides about promo codes: why codes say invalid, how to find codes that work, how coupon sites and extensions like Honey work, AI made up codes, and how stores stop coupon code leaks.';

export const metadata = pageMetadata({ path: PATH, title: `${TITLE} · offers.txt`, description: DESCRIPTION });

export default function GuidesIndex() {
  const shopper = GUIDES.filter((g) => g.audience === 'shopper');
  const merchant = GUIDES.filter((g) => g.audience === 'merchant');
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: GUIDES.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/guides/${g.slug}`,
        name: g.title,
      })),
    },
  };

  return (
    <main>
      <JsonLd data={collection} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: PATH }])} />
      <section className="hero tool-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Guides</span>
          </nav>
          <span className="kicker">Guides · Last checked {LAST_CHECKED}</span>
          <h1 className="display">{TITLE}</h1>
          <p className="lede">
            Straight answers about promo codes, written without affiliate links. Every claim is sourced and attributed,
            and every guide ends with a tool you can use right away.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">
            <span>For shoppers</span>
            <span className="folio">{String(shopper.length).padStart(2, '0')} guides</span>
          </span>
          <ul className="guide-list">
            {shopper.map((g, i) => (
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
          <div className="btn-row">
            <a className="btn primary" href="/promo-code-checker">
              Check a promo code
            </a>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">
            <span>For store owners</span>
            <span className="folio">{String(merchant.length).padStart(2, '0')} guides</span>
          </span>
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
          <div className="btn-row">
            <a className="btn primary" href="/promo-code-page-generator">
              Build your official promo codes page
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
