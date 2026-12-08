import { trackUse } from '@/lib/track';
import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from '@/lib/spec';
import { normalizeHost } from '@/lib/promo-check';
import { safeFetchText, BlockedAddressError } from '@/lib/safe-fetch';
import { clientIp, createRateLimiter } from '@/lib/rate-limit';
import { SITE_URL } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const rateLimited = createRateLimiter(12);
const USER_AGENT = `offers.txt validator (+${SITE_URL}/validator)`;

export async function GET(req: NextRequest) {
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { summary: 'Too many checks from your connection. Wait a minute and try again.' },
      { status: 429, headers: { 'Retry-After': '60' } }
    );
  }
  const domain = normalizeHost(req.nextUrl.searchParams.get('domain') ?? '');
  if (!domain) {
    return NextResponse.json({ summary: 'Enter a bare domain like example.com.' }, { status: 400 });
  }

  trackUse('tool_use', req, { tool: 'offers_check' });
  const candidates = [`https://${domain}/.well-known/offers.json`, `https://${domain}/offers.txt`];

  for (const url of candidates) {
    try {
      // Every outbound request goes through safe-fetch: public addresses only,
      // redirects revalidated hop by hop, size and time capped.
      const res = await safeFetchText(url, USER_AGENT);
      if (res.status !== 200) continue;
      let file: unknown;
      try {
        // The /offers.txt alias may be served as text/plain; parse the body as JSON either way.
        file = JSON.parse(res.body);
      } catch {
        continue;
      }
      const issues = validateFile(file);
      const errors = issues.filter((i) => i.severity === 'error').length;
      const f = file as { no_active_codes?: unknown; live_offers?: unknown[]; retired_codes?: unknown[] };
      const shape = `${Array.isArray(f.live_offers) ? f.live_offers.length : 0} live offer(s), ${Array.isArray(f.retired_codes) ? f.retired_codes.length : 0} retired code(s)${f.no_active_codes === true ? ', asserts no active codes' : ''}`;
      return NextResponse.json({
        summary:
          errors === 0
            ? `Found a conforming offers file at ${res.url}: ${shape}. Loaded into the editor.`
            : `Found an offers file at ${res.url}, but it has ${errors} validation error(s). Loaded into the editor for review.`,
        file,
      });
    } catch (e) {
      if (e instanceof BlockedAddressError) {
        return NextResponse.json({ summary: `${domain} does not resolve to a public website, so it was not fetched.` }, { status: 400 });
      }
      // network error or timeout: try the next candidate
    }
  }

  return NextResponse.json({
    summary: `No offers file found on ${domain}. Checked /.well-known/offers.json and /offers.txt. Use the official page generator to create one.`,
  });
}
