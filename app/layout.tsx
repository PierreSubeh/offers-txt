import type { Metadata } from 'next';
import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/lib/site';

const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' },
  title: {
    default: 'offers.txt · Official Promo Code Answers for Stores and Shoppers',
    template: '%s · offers.txt',
  },
  description:
    'Free tools for honest promo codes: check whether a coupon code is real, and build an official promo codes page that tells shoppers the truth about your discounts.',
  openGraph: {
    title: 'offers.txt · Official Promo Code Answers for Stores and Shoppers',
    description:
      'Check whether a promo code is real, or build the official promo codes page your shoppers are searching for. Free, no signup.',
    url: SITE_URL,
    siteName: 'offers.txt',
    type: 'website',
  },
};


const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'offers.txt',
      url: SITE_URL,
      description: 'Free tools and guides for honest promo codes: a promo code checker, an official promo codes page generator, and offers.json, the open file format a store uses to publish its real codes.',
      publisher: { '@id': 'https://firstpartytruth.vercel.app/#org' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://firstpartytruth.vercel.app/#org',
      name: 'First Party Truth',
      url: 'https://firstpartytruth.vercel.app',
      founder: { '@type': 'Person', name: 'Pierre Subeh', url: 'https://www.pierresubeh.com' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="site-header">
          <div className="wrap inner">
            <a className="wordmark" href="/">
              offers<span>.txt</span>
            </a>
            <nav className="site-nav" aria-label="Main">
              <a href="/promo-code-checker">Code checker</a>
              <a href="/promo-code-page-generator">Official page generator</a>
              <a href="/guides">Guides</a>
              <details className="nav-dev">
                <summary>For developers</summary>
                <div className="nav-dev-menu">
                  <a href="/spec">Specification</a>
                  <a href="/validator">Validator</a>
                  <a href="/registry">Registry</a>
                  <a href="/agents">For AI agents</a>
                  <a href="/about">About</a>
                </div>
              </details>
            </nav>
          </div>
        </header>
        {children}
        <div className="machine-strip">
          <div className="wrap inner">
            <span className="label">For machines</span>
            <a href="/llms.txt">/llms.txt</a>
            <a href="/openapi.json">/openapi.json</a>
            <a href="/api/registry.json">/api/registry.json</a>
            <a href="/agents">/agents</a>
            <a href="https://firstpartytruth.vercel.app/agents">family MCP server</a>
          </div>
        </div>
        <footer className="site-footer">
          <div className="wrap">
            <div className="cols">
              <div>
                <h4>offers.txt</h4>
                <p className="footer-blurb">
                  Free tools for honest promo codes. Shoppers can check whether a code is real. Store owners can
                  publish the official answer to the question every checkout creates: is there a code? Free, no
                  signup, no affiliate links.
                </p>
                <a href="/promo-code-checker">Promo code checker</a>
                <a href="/promo-code-page-generator">Official promo codes page generator</a>
              </div>
              <div>
                <h4>Guides</h4>
                <a href="/guides/invalid-promo-code">Invalid promo code</a>
                <a href="/guides/how-to-get-promo-codes">Promo codes that work</a>
                <a href="/guides/fake-coupon-codes">Fake coupon codes</a>
                <a href="/guides/honey-extension-controversy">What happened with Honey</a>
                <a href="/guides/honey-alternatives">Honey alternatives</a>
                <a href="/guides/chatgpt-coupon-codes">ChatGPT coupon codes</a>
                <a href="/guides/stop-coupon-code-leaks">Stop coupon code leaks</a>
                <a href="/guides/shopify-discount-code-not-working">Shopify code not working</a>
                <a href="/guides">All guides</a>
              </div>
              <div>
                <h4>For developers</h4>
                <a href="/spec">OFFERS/1.0 specification</a>
                <a href="/schema.json">JSON Schema</a>
                <a href="/validator">Validator</a>
                <a href="/registry">Public registry</a>
                <a href="/agents">Documentation for AI agents</a>
                <a href="/.well-known/offers.json">Our own offers.json</a>
              </div>
            </div>
            <div className="made">
              offers.txt is an open standard, published for anyone to implement without permission or fee.
              Invented by <a href="https://www.pierresubeh.com">Pierre Subeh</a>. A <a href="https://firstpartytruth.vercel.app">First Party Truth</a> standard, alongside <a href="https://correctionstxt.vercel.app">corrections.txt</a> and <a href="https://darkshare-ooc.vercel.app">Dark Share</a>. Registry data is public domain. The code is open source under the MIT license: <a href="https://github.com/PierreSubeh/offers-txt">view it on GitHub</a>.
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
