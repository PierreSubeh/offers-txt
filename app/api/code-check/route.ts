import { NextRequest, NextResponse } from 'next/server';
import { safeFetchText, BlockedAddressError } from '@/lib/safe-fetch';
import {
  analyzeFile,
  noFileResult,
  normalizeCode,
  normalizeHost,
  unreachableResult,
  type CheckResult,
} from '@/lib/promo-check';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Per IP rate limit: a sliding window held in memory. On serverless this is
// per instance, which is enough to stop casual abuse of the outbound fetcher.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? 'unknown';
}

// Short cache of fetched files per host, so repeated checks of one store do
// not refetch it. The store file stays the source of truth.
const CACHE_MS = 60_000;
type Fetched = { kind: 'file'; file: unknown; source: string } | { kind: 'none' } | { kind: 'error'; reason: string };
const cache = new Map<string, { at: number; value: Fetched }>();

async function loadFile(host: string): Promise<Fetched> {
  const cached = cache.get(host);
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.value;

  let value: Fetched = { kind: 'none' };
  let reachedAny = false;
  let lastError = '';
  for (const url of [`https://${host}/.well-known/offers.json`, `https://${host}/offers.txt`]) {
    try {
      const res = await safeFetchText(url);
      reachedAny = true;
      if (res.status !== 200) continue;
      let parsed: unknown;
      try {
        parsed = JSON.parse(res.body);
      } catch {
        continue;
      }
      const p = parsed as Record<string, unknown> | null;
      if (p && typeof p === 'object' && p.version === '1.0' && Array.isArray(p.live_offers) && Array.isArray(p.retired_codes)) {
        value = { kind: 'file', file: parsed, source: res.url };
        break;
      }
    } catch (e) {
      if (e instanceof BlockedAddressError) {
        value = { kind: 'error', reason: 'that address is not a public website' };
        reachedAny = true;
        break;
      }
      lastError = e instanceof Error && /timed out/i.test(e.message) ? 'the store took too long to respond' : 'the connection failed';
    }
  }
  if (!reachedAny && value.kind === 'none') value = { kind: 'error', reason: lastError || 'the connection failed' };

  cache.set(host, { at: Date.now(), value });
  if (cache.size > 500) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
  return value;
}

async function handle(siteInput: string | null, codeInput: string | null, req: NextRequest) {
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: 'Too many checks from your connection. Wait a minute and try again.' },
      { status: 429, headers: { 'Retry-After': '60' } }
    );
  }
  const host = normalizeHost(siteInput ?? '');
  if (!host) {
    return NextResponse.json({ error: 'Enter the store website as a normal web address, like allbirds.com.' }, { status: 400 });
  }
  const code = normalizeCode(codeInput ?? '');
  if (!code) {
    return NextResponse.json({ error: 'Enter the code exactly as you have it: 2 to 64 letters, numbers or symbols.' }, { status: 400 });
  }

  const loaded = await loadFile(host);
  let result: CheckResult;
  if (loaded.kind === 'error') {
    result = unreachableResult(host, code, loaded.reason);
    const status = loaded.reason === 'that address is not a public website' ? 400 : 200;
    return NextResponse.json({ result }, { status, headers: { 'Cache-Control': 'no-store' } });
  }
  if (loaded.kind === 'none') {
    result = noFileResult(host, code);
  } else {
    result = analyzeFile(loaded.file, host, code, loaded.source) ?? noFileResult(host, code);
  }
  return NextResponse.json({ result }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  let body: { site?: string; code?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Send JSON with site and code fields.' }, { status: 400 });
  }
  return handle(body.site ?? null, body.code ?? null, req);
}

export async function GET(req: NextRequest) {
  return handle(req.nextUrl.searchParams.get('site'), req.nextUrl.searchParams.get('code'), req);
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}
