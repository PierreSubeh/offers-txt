import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const rows = await sql()`
    SELECT domain, file_url, last_fetched, last_http_status, snapshot, no_active_codes, live_count, retired_count, verified
    FROM offers_domains
      WHERE verified = true
    ORDER BY last_fetched DESC NULLS LAST
    LIMIT 500
  `;
  return NextResponse.json({
    title: 'offers.txt public registry',
    description:
      'The public index of domains that publish promo truth under OFFERS/1.0: live offers, retired codes, and the Zero-Promo Assertion, each fetched and validated from the publisher\'s own domain.',
    spec: 'https://offerstxt.vercel.app/spec',
    home: 'https://offerstxt.vercel.app',
    agents: 'https://offerstxt.vercel.app/agents',
    license: 'CC0 public domain',
    updated: new Date().toISOString(),
    count: rows.length,
    domains: rows,
  });
}
