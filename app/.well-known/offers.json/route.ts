import { NextResponse } from 'next/server';
import { SITE_HOST } from '@/lib/site';

// This site publishes its own promo truth, as OFFERS/1.0 asks of every store.
// offers.txt sells nothing and issues no codes, and says so in its own file.
export function GET() {
  return NextResponse.json({
    version: '1.0',
    publisher: {
      name: 'offers.txt',
      domain: SITE_HOST,
      contact: 'mailto:hello@xfirm.io',
    },
    updated: '2026-12-08T12:00:00Z',
    ttl_hours: 24,
    no_active_codes: true,
    live_offers: [],
    retired_codes: [],
  });
}
