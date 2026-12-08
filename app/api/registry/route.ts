import { trackUse } from '@/lib/track';
import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { validateFile } from '@/lib/spec';
import { pingIndexNow } from '@/lib/indexnow';
import { SITE_URL } from '@/lib/site';
import { normalizeHost } from '@/lib/promo-check';
import { safeFetchText, BlockedAddressError } from '@/lib/safe-fetch';
import { clientIp, createRateLimiter } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const rateLimited = createRateLimiter(6);
const CRAWLER_UA = `offers.txt registry crawler (+${SITE_URL})`;

interface CrawlResult {
  fileUrl: string | null;
  httpStatus: number | null;
  file: unknown | null;
  parseFailed: boolean;
  blocked: boolean;
}

async function crawlDomain(domain: string): Promise<CrawlResult> {
  const candidates = [
    `https://${domain}/.well-known/offers.json`,
    `https://${domain}/offers.txt`,
  ];
  let lastStatus: number | null = null;
  let parseFailed = false;
  for (const url of candidates) {
    try {
      // safe-fetch refuses private, loopback and link local addresses and
      // revalidates every redirect hop.
      const res = await safeFetchText(url, CRAWLER_UA);
      lastStatus = res.status;
      if (res.status !== 200) continue;
      try {
        // The /offers.txt alias may be served as text/plain; parse the body as JSON either way.
        const file = JSON.parse(res.body);
        return { fileUrl: res.url, httpStatus: res.status, file, parseFailed: false, blocked: false };
      } catch {
        parseFailed = true;
        continue;
      }
    } catch (e) {
      if (e instanceof BlockedAddressError) {
        return { fileUrl: null, httpStatus: null, file: null, parseFailed: false, blocked: true };
      }
      // network error or timeout: try the next candidate
    }
  }
  return { fileUrl: null, httpStatus: lastStatus, file: null, parseFailed, blocked: false };
}

export async function POST(req: NextRequest) {
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: 'Too many registrations from your connection. Wait a minute and try again.' },
      { status: 429, headers: { 'Retry-After': '60' } }
    );
  }
  let body: { domain?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Body must be JSON with a domain field.' }, { status: 400 });
  }

  const domain = normalizeHost(body.domain ?? '');
  if (!domain) {
    return NextResponse.json({ error: 'domain must be a bare domain (example.com).' }, { status: 400 });
  }

  const crawl = await crawlDomain(domain);
  if (crawl.blocked) {
    // Never record a domain that points at a non public address.
    return NextResponse.json({ error: `${domain} does not resolve to a public website.` }, { status: 400 });
  }

  let verified = false;
  let noActiveCodes: boolean | null = null;
  let liveCount: number | null = null;
  let retiredCount: number | null = null;
  let message: string;

  if (crawl.file !== null) {
    const f = crawl.file as Record<string, unknown>;
    const errors = validateFile(crawl.file).filter((i) => i.severity === 'error');
    verified = errors.length === 0;
    noActiveCodes = typeof f.no_active_codes === 'boolean' ? f.no_active_codes : null;
    liveCount = Array.isArray(f.live_offers) ? f.live_offers.length : null;
    retiredCount = Array.isArray(f.retired_codes) ? f.retired_codes.length : null;
    message = verified
      ? noActiveCodes
        ? `Registered and verified. A valid OFFERS/1.0 file was fetched from ${crawl.fileUrl}. The domain currently asserts that no valid public code exists.`
        : `Registered and verified. A valid OFFERS/1.0 file was fetched from ${crawl.fileUrl}: ${liveCount ?? 0} live offer(s), ${retiredCount ?? 0} retired code(s).`
      : `A file was found at ${crawl.fileUrl}, but it has ${errors.length} validation error(s) against OFFERS/1.0. The domain is registered as unverified; fix the file with the validator, then register again.`;
  } else if (crawl.parseFailed) {
    message = `A response was found on ${domain}, but it did not parse as JSON. The domain is registered as unverified. Serve the offers.json document, then register again.`;
  } else {
    message = `No offers file was found on ${domain}. Checked /.well-known/offers.json and /offers.txt. The domain is registered as pending: publish the file, then register again to verify.`;
  }

  await sql()`
    INSERT INTO offers_domains
      (domain, file_url, last_fetched, last_http_status, snapshot, no_active_codes, live_count, retired_count, verified)
    VALUES
      (${domain}, ${crawl.fileUrl}, now(), ${crawl.httpStatus},
       ${crawl.file !== null ? JSON.stringify(crawl.file) : null},
       ${noActiveCodes}, ${liveCount}, ${retiredCount}, ${verified})
    ON CONFLICT (domain) DO UPDATE SET
      file_url = EXCLUDED.file_url,
      last_fetched = EXCLUDED.last_fetched,
      last_http_status = EXCLUDED.last_http_status,
      snapshot = EXCLUDED.snapshot,
      no_active_codes = EXCLUDED.no_active_codes,
      live_count = EXCLUDED.live_count,
      retired_count = EXCLUDED.retired_count,
      verified = EXCLUDED.verified
  `;

  if (verified) {
    pingIndexNow([`${SITE_URL}/registry`, `${SITE_URL}/api/registry.json`]);
  }

  trackUse('registry_submit', req, { site: 'offers', verified });
  return NextResponse.json({
    ok: true,
    domain,
    verified,
    file_url: crawl.fileUrl,
    no_active_codes: noActiveCodes,
    live_count: liveCount,
    retired_count: retiredCount,
    message,
  });
}

export async function GET() {
  const rows = await sql()`
    SELECT domain, file_url, last_fetched, last_http_status, no_active_codes, live_count, retired_count, verified
    FROM offers_domains
    ORDER BY last_fetched DESC NULLS LAST
    LIMIT 200
  `;
  return NextResponse.json({
    registry: 'offers.txt public registry',
    spec: `${SITE_URL}/spec`,
    license: 'CC0 public domain',
    count: rows.length,
    domains: rows,
  });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}
