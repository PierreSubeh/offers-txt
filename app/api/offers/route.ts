import { trackUse } from '@/lib/track';
import { NextRequest, NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';
import { sql } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get('domain')?.toLowerCase().trim();
  if (!domain || !DOMAIN_PATTERN.test(domain)) {
    return NextResponse.json(
      { error: 'Pass a bare domain: /api/offers?domain=example.com' },
      { status: 400 }
    );
  }

  trackUse('api_read', req, { endpoint: 'offers' });
  const rows = await sql()`
    SELECT domain, file_url, last_fetched, no_active_codes, live_count, retired_count, verified, snapshot
    FROM offers_domains
    WHERE domain = ${domain}
    LIMIT 1
  `;

  const row = rows[0] as
    | {
        domain: string;
        file_url: string | null;
        last_fetched: string;
        no_active_codes: boolean | null;
        live_count: number | null;
        retired_count: number | null;
        verified: boolean;
        snapshot: unknown;
      }
    | undefined;

  if (!row || !row.snapshot) {
    return NextResponse.json(
      {
        error: `No cached offers file for ${domain}.`,
        guidance: `Fetch https://${domain}/.well-known/offers.json directly (falling back to https://${domain}/offers.txt). If the domain publishes a valid file, it can register through ${SITE_URL}/promo-code-page-generator (or POST ${SITE_URL}/api/registry) to appear here.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    domain: row.domain,
    source: row.file_url,
    fetched: row.last_fetched,
    verified: row.verified,
    no_active_codes: row.no_active_codes,
    live_count: row.live_count,
    retired_count: row.retired_count,
    note: 'Cached registry snapshot. The file on the publisher domain is canonical; honor its ttl_hours when consuming.',
    offers: row.snapshot,
  });
}
