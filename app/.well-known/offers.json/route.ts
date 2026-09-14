import { NextResponse } from 'next/server';

// The standard eats its own cooking: this site publishes its own promo truth.
// offerstxt.org sells nothing and issues no codes, and says so, authoritatively.
export function GET() {
  return NextResponse.json({
    version: '1.0',
    publisher: {
      name: 'offers.txt',
      domain: 'offerstxt.vercel.app',
      contact: 'mailto:hello@xfirm.io',
    },
    updated: '2026-07-30T12:00:00Z',
    ttl_hours: 24,
    no_active_codes: true,
    live_offers: [],
    retired_codes: [],
  });
}
