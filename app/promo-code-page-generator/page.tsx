import GeneratorClient from './generator-client';
import JsonLd from '@/components/json-ld';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, webApplicationJsonLd } from '@/lib/seo';

const PATH = '/promo-code-page-generator';
const TITLE = 'Official Promo Codes Page Generator: Tell Shoppers the Truth About Your Discounts';
const DESCRIPTION =
  'Free generator for store owners: build an official promo codes page for Shopify, WordPress, Wix, Squarespace or HTML that lists your real codes, or says there are none, with ways to save and FAQ structured data.';

export const metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const FAQ = [
  {
    q: 'Why would a store publish a page that says there are no promo codes?',
    a: 'Because shoppers search for your brand plus promo code whether or not a code exists. If your own page does not answer, a coupon site or extension answers for you, often with codes that fail at checkout. A plain answer from you, followed by real ways to save, sends the shopper back to checkout instead.',
  },
  {
    q: 'Will listing our codes publicly make them leak?',
    a: 'List only codes you already mean for everyone, such as a sitewide sale code. Keep private codes, like welcome or win back codes, off the page. The generator never asks for private codes.',
  },
  {
    q: 'Which platforms does the page work on?',
    a: 'The output is plain HTML that pastes into a Shopify page, a WordPress Custom HTML block, a Squarespace Code block, or any HTML site. On Wix, embedded HTML appears inside a frame, so the instructions suggest recreating the text with Wix text elements.',
  },
  {
    q: 'What is the script block at the end of the code?',
    a: 'It is FAQPage structured data: a machine readable copy of the questions and answers that already appear on the page. It is optional. If your editor removes it, the visible page still works.',
  },
  {
    q: 'Do I need the offers.json file?',
    a: 'No. The page is what shoppers read. offers.json is an optional copy of the same list in a small file format that software can read, such as the promo code checker on this site. Publish it if your platform lets you place a file at /.well-known/offers.json.',
  },
  {
    q: 'Does this cost anything or collect our data?',
    a: 'It is free and needs no signup. The page code is built in your browser. Nothing you type is sent to a server unless you choose to submit your domain to the public registry.',
  },
];

export default function PromoCodePageGenerator() {
  return (
    <main>
      <JsonLd
        data={webApplicationJsonLd({
          name: 'Official Promo Codes Page Generator',
          path: PATH,
          description: DESCRIPTION,
          category: 'BusinessApplication',
        })}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Official promo codes page generator', path: PATH }])} />
      <JsonLd data={faqJsonLd(FAQ)} />

      <section className="hero tool-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Official promo codes page generator</span>
          </nav>
          <span className="kicker">Free tool for store owners</span>
          <h1 className="display">Official Promo Codes Page Generator: Tell Shoppers the Truth About Your Discounts</h1>
          <p className="lede">
            Shoppers who reach your checkout see an empty promo code box, open a new tab, and search your brand plus
            promo code. Build the page that should answer them: your real codes with terms and end dates, or a plain
            &quot;no public codes right now&quot;, plus the real ways to save. Paste ready for Shopify, WordPress, Wix,
            Squarespace or plain HTML.
          </p>
        </div>
      </section>

      <section className="band" style={{ borderBottom: 'none', paddingTop: 36 }}>
        <div className="wrap">
          <GeneratorClient />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <span className="section-label">
            <span>Why the page matters</span>
            <span className="folio">01</span>
          </span>
          <h2 className="section-title">Your checkout creates the search. Your page should own the answer.</h2>
          <div className="grid-3">
            <div className="cell raised">
              <span className="num">The detour</span>
              <h3>An empty code box sends buyers away</h3>
              <p>
                In an August 2026 Search Engine Journal session recap, Loren Baker describes shoppers leaving checkout to
                search for a code, and recommends one brand owned savings page that gives current information, including
                an honest statement when no public code is available.
              </p>
            </div>
            <div className="cell raised">
              <span className="num">The failed code</span>
              <h3>Codes that fail cost orders</h3>
              <p>
                Store owner Steve Chou wrote that, in about a year of tracking his own shop, carts where a coupon code failed
                were abandoned at a double digit rate. His fix was a coupon page on his own site explaining that codes on
                deal sites were not his.
              </p>
            </div>
            <div className="cell raised">
              <span className="num">The record</span>
              <h3>Stale listings can follow a brand for years</h3>
              <p>
                In 2015 Mary Kay sued RetailMeNot in federal court in Dallas, alleging its listings misled shoppers with
                coupons and deals Mary Kay said it did not offer. RetailMeNot said it would contest the suit. That September the parties jointly agreed to dismiss it, saying the
                dispute was settled; the terms were not disclosed.
              </p>
            </div>
          </div>
          <p className="stat-mono" style={{ marginTop: 22 }}>
            Sources:{' '}
            <a href="https://www.searchenginejournal.com/promo-code-search-affiliate-revenue-leak/586554/" rel="nofollow noopener">Search Engine Journal</a>
            <span className="divider-dot"> · </span>
            <a href="https://mywifequitherjob.com/are-coupon-code-searches-costing-our-online-store-money/" rel="nofollow noopener">My Wife Quit Her Job</a>
            <span className="divider-dot"> · </span>
            <a href="https://martech.org/mary-kay-cosmetics-sues-retailmenot-for-fraud-trademark-infringement/" rel="nofollow noopener">MarTech (Marketing Land)</a>
            <span className="divider-dot"> · </span>
            <a href="https://couponsinthenews.com/2015/09/29/retailmenot-and-mary-kay-settle-coupon-code-fight/" rel="nofollow noopener">Coupons in the News (dismissal)</a>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <span className="section-label">
            <span>What the page includes</span>
            <span className="folio">02</span>
          </span>
          <h2 className="section-title">Everything a shopper needs before going back to checkout</h2>
          <div className="grid-2">
            <div className="cell">
              <h3>An honest answer at the top</h3>
              <p>
                Either your live codes, each with what it gives, its terms and its end date, or the words &quot;No public promo
                codes right now&quot;. Never a guess, never a code you did not issue.
              </p>
            </div>
            <div className="cell">
              <h3>Real ways to save</h3>
              <p>
                Email list offers, loyalty points, student and military discounts, bundles, free shipping thresholds and
                seasonal sales. The shopper who finds no code still finds a reason to buy.
              </p>
            </div>
            <div className="cell">
              <h3>Codes that no longer work</h3>
              <p>
                Expired codes and codes you never issued are struck through by name, so a shopper holding one from a coupon
                site learns the truth from you, not from a checkout error.
              </p>
            </div>
            <div className="cell">
              <h3>A last updated date and FAQ data</h3>
              <p>
                A visible date shows the list is maintained. The questions at the bottom are also output as FAQPage
                structured data that matches the visible text word for word.
              </p>
            </div>
          </div>
          <p style={{ marginTop: 26, color: 'var(--ink-soft)', maxWidth: 760 }}>
            Worried about code leaks? Read{' '}
            <a href="/guides/stop-coupon-code-leaks" style={{ color: 'var(--accent-deep)' }}>how to stop coupon code leaks without an app</a>{' '}
            and{' '}
            <a href="/guides/shopify-unique-discount-codes" style={{ color: 'var(--accent-deep)' }}>how to create unique discount codes in Shopify</a>.
          </p>
        </div>
      </section>

      <section className="band tint" id="faq">
        <div className="wrap">
          <span className="section-label">
            <span>FAQ</span>
            <span className="folio">03</span>
          </span>
          <h2 className="section-title">Questions store owners ask</h2>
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
    </main>
  );
}
