import type { Metadata } from 'next';
import { SITE_URL } from './site';

export function pageMetadata({
  path,
  title,
  description,
  type = 'website',
  absoluteTitle = true,
  published,
  modified,
}: {
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
  published?: string;
  modified?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph:
      type === 'article'
        ? { title, description, url, siteName: 'offers.txt', type: 'article', publishedTime: published, modifiedTime: modified }
        : { title, description, url, siteName: 'offers.txt', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function webApplicationJsonLd({ name, path, description, category }: { name: string; path: string; description: string; category: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url: `${SITE_URL}${path}`,
    description,
    applicationCategory: category,
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser with JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': 'https://firstpartytruth.vercel.app/#org' },
  };
}
