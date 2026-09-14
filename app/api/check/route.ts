import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from '@/lib/spec';

export const runtime = 'nodejs';

const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get('domain')?.toLowerCase().trim();
  if (!domain || !DOMAIN_PATTERN.test(domain)) {
    return NextResponse.json({ summary: 'Enter a bare domain like example.com.' }, { status: 400 });
  }

  const candidates = [
    `https://${domain}/.well-known/offers.json`,
    `https://${domain}/offers.txt`,
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(6000),
        headers: { 'User-Agent': 'offers.txt validator (+https://offerstxt.vercel.app)', Accept: 'application/json, text/plain' },
      });
      if (!res.ok) continue;
      let file: unknown;
      try {
        // The /offers.txt alias may be served as text/plain; parse the body as JSON either way.
        file = JSON.parse(await res.text());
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
            ? `Found a conforming offers file at ${url}: ${shape}. Loaded into the editor.`
            : `Found an offers file at ${url}, but it has ${errors} validation error(s). Loaded into the editor for review.`,
        file,
      });
    } catch {
      // try next
    }
  }

  return NextResponse.json({
    summary: `No offers file found on ${domain}. Checked /.well-known/offers.json and /offers.txt. Use the generator to create one.`,
  });
}
