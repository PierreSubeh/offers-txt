// Official promo codes page builder. Pure functions shared by the
// /promo-code-page-generator client and the unit tests: given what a merchant
// enters, produce a paste ready page section (with FAQPage JSON-LD) and the
// matching offers.json. Every piece of merchant input is escaped for the
// context it lands in: HTML text, HTML attributes, URLs, or a JSON script.

import { DEFAULT_TTL_HOURS, type LiveOffer, type OffersFile, type RetiredCode } from './spec';

export const PLATFORMS = ['shopify', 'wordpress', 'wix', 'squarespace', 'html'] as const;
export type Platform = (typeof PLATFORMS)[number];

export const PLATFORM_LABELS: Record<Platform, string> = {
  shopify: 'Shopify',
  wordpress: 'WordPress',
  wix: 'Wix',
  squarespace: 'Squarespace',
  html: 'Plain HTML',
};

export type TitleStyle = 'official-list' | 'question';

export interface PageCode {
  code: string;
  description: string; // what the shopper gets, e.g. "15 percent off trail shoes"
  terms: string; // who and what it applies to
  ends_on: string; // YYYY-MM-DD
  discount_type: 'percent' | 'fixed' | 'other';
  value: string;
  url: string;
}

export interface SaveWay {
  key: string;
  label: string;
  detail: string;
  url: string;
}

export interface RetiredEntry {
  code: string;
  retired_on: string;
  note: string;
}

export interface PageInput {
  brand: string;
  domain: string;
  platform: Platform;
  titleStyle: TitleStyle;
  hasCodes: boolean;
  codes: PageCode[];
  ways: SaveWay[];
  retired: RetiredEntry[];
  support: string; // support page URL or email address
  updated: string; // YYYY-MM-DD
  linkOffersJson: boolean;
}

export const WAY_PRESETS: { key: string; label: string; placeholder: string }[] = [
  { key: 'newsletter', label: 'Join the email list', placeholder: 'New subscribers get 10 percent off their first order' },
  { key: 'loyalty', label: 'Loyalty or rewards program', placeholder: 'Earn 1 point per dollar, redeem 100 points for 5 dollars off' },
  { key: 'student', label: 'Student discount', placeholder: '15 percent off for verified students' },
  { key: 'military', label: 'Military and first responder discount', placeholder: '10 percent off with ID verification' },
  { key: 'bundles', label: 'Bundles and multi buy savings', placeholder: 'Save 20 percent when you buy any 3 items' },
  { key: 'shipping', label: 'Free shipping', placeholder: 'Free standard shipping on orders over 50 dollars' },
  { key: 'sales', label: 'Seasonal sales', placeholder: 'Our biggest sale runs every November, no code needed' },
  { key: 'referral', label: 'Refer a friend', placeholder: 'Give 10 dollars, get 10 dollars' },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/;
const EMAIL_PATTERN = /^[^\s@<>"'`]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i;

export function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// JSON inside <script type="application/ld+json">: neutralise anything that
// could close the script element or confuse an HTML parser.
export function jsonForScript(data: unknown, space?: number): string {
  return JSON.stringify(data, null, space)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function safeHttpUrl(value: string): string | null {
  const raw = String(value ?? '').trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function normalizeDomain(value: string): string {
  const raw = String(value ?? '').trim().toLowerCase();
  if (!raw) return '';
  try {
    const host = new URL(/^https?:\/\//.test(raw) ? raw : `https://${raw}`).hostname.replace(/^www\./, '');
    return DOMAIN_PATTERN.test(host) ? host : '';
  } catch {
    return '';
  }
}

export function cleanText(value: string, max = 300): string {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export function formatDate(iso: string): string {
  if (!ISO_DATE.test(iso)) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return '';
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function normalizeCodeText(value: string): string {
  return String(value ?? '').trim().replace(/\s+/g, '').toUpperCase().slice(0, 64);
}

function brandName(input: PageInput): string {
  return cleanText(input.brand, 80) || 'Your Brand';
}

export function activeCodes(input: PageInput): PageCode[] {
  if (!input.hasCodes) return [];
  return input.codes.filter((c) => normalizeCodeText(c.code));
}

export function activeWays(input: PageInput): SaveWay[] {
  return input.ways.filter((w) => cleanText(w.label, 80) && cleanText(w.detail, 240));
}

export function activeRetired(input: PageInput): RetiredEntry[] {
  return input.retired.filter((r) => normalizeCodeText(r.code));
}

export function buildPageTitle(input: PageInput): string {
  const brand = brandName(input);
  return input.titleStyle === 'question' ? `Does ${brand} Have Promo Codes?` : `${brand} Promo Codes: Official List`;
}

function listPhrase(items: string[]): string {
  if (items.length <= 1) return items.join('');
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function supportLink(input: PageInput): { href: string; text: string } | null {
  const raw = cleanText(input.support, 200);
  if (!raw) return null;
  if (EMAIL_PATTERN.test(raw)) return { href: `mailto:${raw}`, text: raw };
  const url = safeHttpUrl(raw);
  return url ? { href: url, text: 'contact our support team' } : null;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export function buildFaq(input: PageInput): FaqEntry[] {
  const brand = brandName(input);
  const codes = activeCodes(input);
  const ways = activeWays(input);
  const retired = activeRetired(input);
  const faq: FaqEntry[] = [];

  faq.push({
    q: `Does ${brand} have promo codes?`,
    a:
      codes.length > 0
        ? `Yes. ${brand} currently offers ${codes.length} public promo code${codes.length === 1 ? '' : 's'}, listed on this page with ${codes.length === 1 ? 'its' : 'their'} terms and end ${codes.length === 1 ? 'date' : 'dates'}.`
        : `${brand} has no public promo codes right now. When ${brand} runs a public promotion, it will be listed on this page.`,
  });

  if (ways.length > 0) {
    faq.push({
      q: `How can I save at ${brand} without a code?`,
      a: `${brand} offers these ways to save: ${ways.map((w) => `${cleanText(w.label, 80)} (${cleanText(w.detail, 240)})`).join('; ')}.`,
    });
  }

  faq.push({
    q: `Are ${brand} codes on coupon sites and browser extensions real?`,
    a: `Codes on coupon websites, browser extensions, and AI chatbots are not issued by ${brand} unless they are also listed on this page. A code that is not listed here may be expired, meant for other customers, or never issued by ${brand}.`,
  });

  const help = supportLink(input);
  faq.push({
    q: `Why is my ${brand} promo code not working?`,
    a: `Check that the code is listed on this page, that its end date has not passed, and that your cart meets its terms. Codes sent to you personally, such as a welcome email code, can be limited to one use or to your account.${help ? ` If a listed code still fails, contact ${brand} support.` : ''}`,
  });

  if (retired.length > 0) {
    const names = retired.slice(0, 12).map((r) => normalizeCodeText(r.code));
    faq.push({
      q: `Which ${brand} codes no longer work?`,
      a: `These codes no longer work at ${brand}: ${listPhrase(names)}.`,
    });
  }

  return faq;
}

export function buildFaqJsonLd(input: PageInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: buildFaq(input).map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

// Platforms whose page title is already rendered as the H1 by the theme.
export function platformRendersTitle(platform: Platform): boolean {
  return platform === 'shopify' || platform === 'wordpress';
}

export function buildPageHtml(input: PageInput): string {
  const brand = escapeHtml(brandName(input));
  const domain = normalizeDomain(input.domain);
  const title = escapeHtml(buildPageTitle(input));
  const codes = activeCodes(input);
  const ways = activeWays(input);
  const retired = activeRetired(input);
  const updated = formatDate(input.updated);
  const help = supportLink(input);
  const lines: string[] = [];

  lines.push('<!-- Official promo codes page. Built with the free generator at offerstxt.vercel.app/promo-code-page-generator -->');
  lines.push('<section id="official-promo-codes">');
  if (!platformRendersTitle(input.platform)) lines.push(`  <h1>${title}</h1>`);
  lines.push(
    `  <p><strong>Last updated ${escapeHtml(updated || input.updated)}.</strong> This is the official list of promo codes and ways to save from ${brand}${domain ? `, published on ${escapeHtml(domain)}` : ''}.</p>`
  );

  lines.push('');
  lines.push(`  <h2>Does ${brand} have a promo code right now?</h2>`);
  if (codes.length === 0) {
    lines.push(`  <p><strong>No public promo codes right now.</strong> ${brand} is not running a public code promotion at the moment. When we do, it will be listed on this page first.</p>`);
  } else {
    lines.push(`  <p><strong>Yes.</strong> These are the promo codes ${brand} currently offers. Each one is listed with its terms and end date.</p>`);
    lines.push('  <ul>');
    for (const c of codes) {
      const code = escapeHtml(normalizeCodeText(c.code));
      const desc = escapeHtml(cleanText(c.description, 140));
      const terms = escapeHtml(cleanText(c.terms, 200));
      const ends = formatDate(c.ends_on);
      const url = safeHttpUrl(c.url);
      const parts = [`<strong>${code}</strong>${desc ? `: ${desc}.` : ''}`];
      if (terms) parts.push(`Terms: ${terms}.`);
      if (ends) parts.push(`Ends ${escapeHtml(ends)}.`);
      if (url) parts.push(`<a href="${escapeHtml(url)}">Shop this offer</a>`);
      lines.push(`    <li>${parts.join(' ')}</li>`);
    }
    lines.push('  </ul>');
  }

  if (ways.length > 0) {
    lines.push('');
    lines.push(`  <h2>Real ways to save at ${brand}</h2>`);
    lines.push('  <ul>');
    for (const w of ways) {
      const url = safeHttpUrl(w.url);
      lines.push(
        `    <li><strong>${escapeHtml(cleanText(w.label, 80))}</strong>: ${escapeHtml(cleanText(w.detail, 240))}${url ? ` <a href="${escapeHtml(url)}">Learn more</a>` : ''}</li>`
      );
    }
    lines.push('  </ul>');
  }

  if (retired.length > 0) {
    lines.push('');
    lines.push('  <h2>Codes that no longer work</h2>');
    lines.push('  <p>These codes still circulate online, but they will not work at checkout.</p>');
    lines.push('  <ul>');
    for (const r of retired) {
      const date = formatDate(r.retired_on);
      const note = cleanText(r.note, 140);
      lines.push(
        `    <li><s>${escapeHtml(normalizeCodeText(r.code))}</s>${date ? `: stopped working ${escapeHtml(date)}` : ''}${note ? ` (${escapeHtml(note)})` : ''}</li>`
      );
    }
    lines.push('  </ul>');
  }

  lines.push('');
  lines.push('  <h2>About codes on coupon sites, extensions and chatbots</h2>');
  lines.push(
    `  <p>Codes shown on coupon websites, browser extensions, and AI chatbots are not issued by ${brand} unless they also appear on this page. Codes we send you personally, such as a welcome email code, are private to you and are not listed here.</p>`
  );

  lines.push('');
  lines.push('  <h2>Frequently asked questions</h2>');
  for (const { q, a } of buildFaq(input)) {
    lines.push(`  <h3>${escapeHtml(q)}</h3>`);
    lines.push(`  <p>${escapeHtml(a)}</p>`);
  }

  if (help) {
    lines.push('');
    lines.push(`  <p>Questions about a code? <a href="${escapeHtml(help.href)}">${escapeHtml(help.text === 'contact our support team' ? 'Contact our support team' : help.text)}</a>.</p>`);
  }
  if (input.linkOffersJson && domain) {
    lines.push(`  <p><small>Machine readable version of this list: <a href="https://${escapeHtml(domain)}/.well-known/offers.json">offers.json</a></small></p>`);
  }
  lines.push('</section>');
  lines.push('');
  lines.push('<script type="application/ld+json">');
  lines.push(jsonForScript(buildFaqJsonLd(input), 2));
  lines.push('</script>');
  return lines.join('\n');
}

export function buildOffersFile(input: PageInput, nowIso = new Date().toISOString()): OffersFile {
  const domain = normalizeDomain(input.domain) || 'example.com';
  const codes = activeCodes(input);
  const live: LiveOffer[] = codes.map((c, i) => {
    const code = normalizeCodeText(c.code);
    const idCandidate = code.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
    const offer: LiveOffer = {
      id: /^[a-z0-9][a-z0-9-]{1,63}$/.test(idCandidate) ? idCandidate : `code-${i + 1}`,
      kind: 'code',
      code,
      title: cleanText(c.description, 140),
      value_type: c.discount_type,
      scope: cleanText(c.terms, 200),
      url: safeHttpUrl(c.url)?.startsWith('https://') ? (safeHttpUrl(c.url) as string) : `https://${domain}/`,
    };
    if (c.discount_type !== 'other') {
      const n = Number(String(c.value).replace(/[^0-9.]/g, ''));
      if (String(c.value).trim() !== '' && Number.isFinite(n)) offer.value = n;
    }
    if (c.ends_on) offer.ends_on = c.ends_on;
    return offer;
  });

  const retiredCodes: RetiredCode[] = activeRetired(input).map((r) => {
    const rec: RetiredCode = { code: normalizeCodeText(r.code), retired_on: r.retired_on };
    const note = cleanText(r.note, 140);
    if (note) rec.note = note;
    return rec;
  });

  const file: OffersFile = {
    version: '1.0',
    publisher: { name: brandName(input), domain },
    updated: nowIso,
    ttl_hours: DEFAULT_TTL_HOURS,
    no_active_codes: codes.length === 0,
    live_offers: live,
    retired_codes: retiredCodes,
  };
  const help = supportLink(input);
  if (help) file.publisher.contact = help.href;
  return file;
}
