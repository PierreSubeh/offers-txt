export type Audience = 'shopper' | 'merchant';

export interface GuideMeta {
  slug: string;
  title: string; // title tag and H1
  short: string; // card and breadcrumb label
  description: string;
  audience: Audience;
  published: string;
  modified: string;
  related: string[]; // sibling slugs
}

export const LAST_CHECKED = 'September 2026';
const PUBLISHED = '2026-09-14';

export const GUIDES: GuideMeta[] = [
  {
    slug: 'invalid-promo-code',
    title: 'Invalid Promo Code? 9 Reasons Coupon Codes Do Not Work and What to Do',
    short: 'Invalid promo code: 9 reasons',
    description:
      'Why a promo code says invalid or not valid at checkout: expired codes, new customer only terms, sale item exclusions, minimum spend, one per customer limits, and codes that were never real. What to do for each.',
    audience: 'shopper',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['fake-coupon-codes', 'how-to-get-promo-codes', 'chatgpt-coupon-codes'],
  },
  {
    slug: 'how-to-get-promo-codes',
    title: 'How to Get Promo Codes That Actually Work (Legit Ways, No Fake Coupon Sites)',
    short: 'How to get promo codes that work',
    description:
      'Legit ways to get promo codes that work: brand email lists, official promo pages, loyalty programs, student and military discounts, cart reminders, and how to check a code before you rely on it.',
    audience: 'shopper',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['invalid-promo-code', 'honey-alternatives', 'fake-coupon-codes'],
  },
  {
    slug: 'fake-coupon-codes',
    title: 'Fake Coupon Codes: How Coupon Sites Work and How to Spot Codes That Will Not Work',
    short: 'Fake coupon codes and coupon sites',
    description:
      'How coupon aggregator sites make money, why so many listed codes fail, what is known about RetailMeNot and similar sites, and a checklist for spotting coupon codes that will not work.',
    audience: 'shopper',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['invalid-promo-code', 'how-to-get-promo-codes', 'honey-extension-controversy'],
  },
  {
    slug: 'honey-extension-controversy',
    title: 'What Happened With Honey? The Coupon Extension Controversy Explained',
    short: 'What happened with Honey',
    description:
      'A neutral, sourced explanation of the Honey coupon extension controversy: the December 2024 video investigation, how affiliate attribution works, the lawsuits filed against PayPal, and what changed in the Chrome Web Store.',
    audience: 'shopper',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['honey-alternatives', 'fake-coupon-codes', 'chatgpt-coupon-codes'],
  },
  {
    slug: 'honey-alternatives',
    title: 'Honey Alternatives: What to Use Instead of a Coupon Extension',
    short: 'Honey alternatives',
    description:
      'Alternatives to the Honey extension that do not depend on scraped codes: brand newsletters and official promo pages, cashback portals, price tracking, and a checklist to run before installing any shopping extension, including Capital One Shopping.',
    audience: 'shopper',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['honey-extension-controversy', 'how-to-get-promo-codes', 'fake-coupon-codes'],
  },
  {
    slug: 'chatgpt-coupon-codes',
    title: 'ChatGPT Coupon Codes: Why AI Makes Up Promo Codes and How to Find Real Ones',
    short: 'ChatGPT coupon codes',
    description:
      'Why ChatGPT and other AI chatbots can produce promo codes that do not exist, how to check an AI suggested code, and how stores can publish an official answer shoppers can verify.',
    audience: 'shopper',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['invalid-promo-code', 'fake-coupon-codes', 'how-to-get-promo-codes'],
  },
  {
    slug: 'stop-coupon-code-leaks',
    title: 'How to Stop Coupon Code Leaks and Fake Coupon Listings (Without an App)',
    short: 'Stop coupon code leaks',
    description:
      'A merchant playbook for coupon code leakage: unique and single use codes, short expiry, link based and automatic discounts, how extensions pick up codes, when a blocking app is worth it, and publishing an official promo page.',
    audience: 'merchant',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['shopify-unique-discount-codes', 'shopify-discount-code-not-working', 'fake-coupon-codes'],
  },
  {
    slug: 'shopify-unique-discount-codes',
    title: 'How to Create Unique and Single Use Discount Codes in Shopify',
    short: 'Unique discount codes in Shopify',
    description:
      'How to create discount codes in Shopify, limit them to one use per customer, generate many unique codes in bulk, and send unique codes by email, based on the Shopify Help Center.',
    audience: 'merchant',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['stop-coupon-code-leaks', 'shopify-discount-code-not-working', 'invalid-promo-code'],
  },
  {
    slug: 'shopify-discount-code-not-working',
    title: 'Shopify Discount Code Not Working? Merchant Troubleshooting Checklist',
    short: 'Shopify discount code not working',
    description:
      'A merchant checklist for Shopify discount codes that do not apply: dates, eligibility, minimum requirements, usage limits, combinations, markets, sales channels, and what customers see, based on the Shopify Help Center.',
    audience: 'merchant',
    published: PUBLISHED,
    modified: PUBLISHED,
    related: ['shopify-unique-discount-codes', 'stop-coupon-code-leaks', 'invalid-promo-code'],
  },
];

export function getGuide(slug: string): GuideMeta {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide ${slug}`);
  return g;
}
