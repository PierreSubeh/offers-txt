import type { ReactNode } from 'react';
import JsonLd from './json-ld';
import { GUIDES, LAST_CHECKED, type GuideMeta } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';

export interface Source {
  label: string;
  url: string;
}

export default function GuideShell({
  guide,
  lede,
  answer,
  toc,
  faq,
  sources,
  children,
}: {
  guide: GuideMeta;
  lede: string;
  answer: ReactNode;
  toc: { id: string; label: string }[];
  faq: { q: string; a: string }[];
  sources: Source[];
  children: ReactNode;
}) {
  const path = `/guides/${guide.slug}`;
  const audienceLabel = guide.audience === 'shopper' ? 'For shoppers' : 'For store owners';
  const related = guide.related.map((slug) => GUIDES.find((g) => g.slug === slug)).filter(Boolean) as GuideMeta[];
  const tool =
    guide.audience === 'shopper'
      ? { href: '/promo-code-checker', label: 'Check a promo code', note: 'Enter the store and the code. If the store publishes an official code list, you get its answer. If not, a short diagnostic finds the likely cause.' }
      : { href: '/promo-code-page-generator', label: 'Build your official promo codes page', note: 'Paste ready for Shopify, WordPress, Wix, Squarespace or plain HTML, with FAQ structured data and an optional offers.json.' };

  const article = {
    '@context': 'https://schema.org',
    '@type': guide.audience === 'merchant' ? 'TechArticle' : 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.modified,
    inLanguage: 'en',
    mainEntityOfPage: `${SITE_URL}${path}`,
    url: `${SITE_URL}${path}`,
    author: { '@type': 'Organization', name: 'offers.txt', url: SITE_URL },
    publisher: { '@id': 'https://firstpartytruth.vercel.app/#org' },
    citation: sources.map((s) => s.url),
  };

  return (
    <main>
      <JsonLd data={article} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: guide.short, path },
        ])}
      />
      <JsonLd data={faqJsonLd(faq)} />

      <section className="guide-head">
        <div className="wrap-narrow">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/guides">Guides</a>
            <span aria-hidden="true">/</span>
            <span>{guide.short}</span>
          </nav>
          <span className="kicker">{audienceLabel}</span>
          <h1 className="display guide-title">{guide.title}</h1>
          <p className="lede">{lede}</p>
          <p className="guide-meta">
            <span>Last checked {LAST_CHECKED}</span>
            <span className="divider-dot" aria-hidden="true">·</span>
            <span>
              Published <time dateTime={guide.published}>{guide.published}</time>
            </span>
            <span className="divider-dot" aria-hidden="true">·</span>
            <span>{sources.length} sources</span>
          </p>
        </div>
      </section>

      <article className="article wrap-narrow">
        <div className="receipt perf answer-box">
          <span className="receipt-label">The short answer</span>
          <div className="answer-body">{answer}</div>
        </div>

        <nav className="toc" aria-label="On this page">
          <span className="section-label">
            <span>On this page</span>
            <span className="folio">{String(toc.length + 2).padStart(2, '0')} entries</span>
          </span>
          <ol>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
            <li>
              <a href="#faq">Frequently asked questions</a>
            </li>
            <li>
              <a href="#sources">Sources</a>
            </li>
          </ol>
        </nav>

        {children}

        <aside className="tool-cta">
          <span className="folio">Free tool</span>
          <h2>{tool.label}</h2>
          <p>{tool.note}</p>
          <div className="btn-row">
            <a className="btn primary" href={tool.href}>
              {tool.label}
            </a>
            {guide.audience === 'shopper' ? (
              <a className="btn" href="/promo-code-page-generator">
                Run a store? Publish your official page
              </a>
            ) : (
              <a className="btn" href="/promo-code-checker">
                See what shoppers see: the code checker
              </a>
            )}
          </div>
        </aside>

        <h2 id="faq">Frequently asked questions</h2>
        <div className="faq-list">
          {faq.map(({ q, a }) => (
            <div className="faq-item" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>

        <h2 id="sources">Sources</h2>
        <p className="sources-note">
          Every source below was opened and checked in {LAST_CHECKED}. offers.txt is not affiliated with any company named in
          this guide, and earns nothing from any link on this page.
        </p>
        <ol className="sources">
          {sources.map((s) => (
            <li key={s.url}>
              <span>{s.label}</span>
              <a href={s.url} rel="nofollow noopener" target="_blank">
                {s.url.replace(/^https?:\/\//, '')}
              </a>
            </li>
          ))}
        </ol>
      </article>

      <section className="band tint related-band">
        <div className="wrap">
          <span className="section-label">
            <span>Keep reading</span>
            <span className="folio">Related guides</span>
          </span>
          <div className="grid-3">
            {related.map((g) => (
              <a className="cell raised card-link" href={`/guides/${g.slug}`} key={g.slug}>
                <span className="num">{g.audience === 'shopper' ? 'For shoppers' : 'For store owners'}</span>
                <h3>{g.title}</h3>
                <p>{g.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
