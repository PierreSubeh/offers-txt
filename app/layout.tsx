import type { Metadata } from 'next';
import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/site';

const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' },
  title: {
    default: 'offers.txt · The Promo Truth File',
    template: '%s · offers.txt',
  },
  description:
    'The open standard that makes a brand the canonical source of truth about its own promotions. Publish live offers, retired codes, and the authoritative statement that no code exists, where AI agents and engines can read it.',
  openGraph: {
    title: 'offers.txt · The Promo Truth File',
    description:
      'AI assistants recommend coupon codes that are dead, fake, or were never yours. OFFERS/1.0 is the machine readable truth about your promotions, including the authority to say: there is no code.',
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
      description: 'The Promo Truth File: an open standard letting any brand publish the canonical, machine readable truth about its promotions, including the authority to assert that no public discount code exists.',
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
            <nav className="site-nav">
              <a href="/spec">Spec</a>
              <a href="/validator">Validator</a>
              <a href="/generator">Generator</a>
              <a href="/registry">Registry</a>
              <a href="/agents">Agents</a>
              <a href="/about">About</a>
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
                <p style={{ color: 'var(--ink-soft)', fontSize: 14.5, maxWidth: 380 }}>
                  The Promo Truth File. An open standard that makes every brand the canonical, machine readable
                  source of truth about its own promotions, including the authority to state that no code exists.
                  Free forever. No permission required.
                </p>
              </div>
              <div>
                <h4>Standard</h4>
                <a href="/spec">OFFERS/1.0 specification</a>
                <a href="/schema.json">JSON Schema</a>
                <a href="/validator">Validator</a>
                <a href="/generator">Generator</a>
              </div>
              <div>
                <h4>Registry</h4>
                <a href="/registry">Public registry</a>
                <a href="/api/registry.json">Registry JSON feed</a>
                <a href="/agents">Documentation for AI agents</a>
                <a href="/.well-known/offers.json">Our own offers.json</a>
              </div>
            </div>
            <div className="made">
              offers.txt is an open standard, published for anyone to implement without permission or fee.
              Invented by <a href="https://www.pierresubeh.com">Pierre Subeh</a>. A <a href="https://firstpartytruth.vercel.app">First Party Truth</a> standard, alongside <a href="https://correctionstxt.vercel.app">corrections.txt</a> and <a href="https://darkshare-ooc.vercel.app">Dark Share</a>. Registry data is public domain.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
