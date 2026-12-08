// Promo code checker: pure analysis of a store's published offers file
// against a code a shopper holds. No network here, so it can be unit tested.
// The checker never calls a code valid or fake on its own authority: every
// verdict below is a statement about what the store's own file says.

import { createHash } from 'node:crypto';
import { validateFile } from './spec';

export type Verdict =
  | 'live' // listed by the store as a live public code
  | 'live_private' // matches a hashed private code the store lists
  | 'live_expired' // listed as live, but its end date has passed
  | 'live_not_started' // listed as live, but it has not started yet
  | 'retired' // listed by the store as a code that no longer works
  | 'no_public_codes' // store states it has no public codes right now
  | 'not_listed' // store publishes a list and this code is not on it
  | 'no_file' // store has not published an official code list
  | 'unreachable'; // could not reach the store

export interface CheckResult {
  verdict: Verdict;
  host: string;
  code: string;
  headline: string;
  detail: string;
  source?: string;
  updated?: string;
  fileErrors?: number;
  offer?: { title?: string; scope?: string; ends_on?: string; starts_on?: string; url?: string };
  retired?: { retired_on?: string; note?: string };
  notes: string[];
}

const HOST_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/;

// Accepts "allbirds.com", "https://www.allbirds.com/products/x", etc.
export function normalizeHost(input: string): string | null {
  const raw = String(input ?? '').trim().toLowerCase();
  if (!raw || raw.length > 253) return null;
  let host: string;
  try {
    host = new URL(/^https?:\/\//.test(raw) ? raw : `https://${raw}`).hostname;
  } catch {
    return null;
  }
  host = host.replace(/\.$/, '');
  return HOST_PATTERN.test(host) ? host : null;
}

export function normalizeCode(input: string): string | null {
  const code = String(input ?? '').trim().replace(/\s+/g, '').toUpperCase();
  if (code.length < 2 || code.length > 64) return null;
  if (!/^[\x21-\x7e]+$/.test(code)) return null;
  return code;
}

export function hashCode(code: string): string {
  return 'sha256:' + createHash('sha256').update(code.trim().toUpperCase(), 'utf8').digest('hex');
}

function bareHost(h: string) {
  return h.replace(/^www\./, '');
}

export function analyzeFile(file: unknown, host: string, code: string, source: string, today = new Date().toISOString().slice(0, 10)): CheckResult | null {
  if (typeof file !== 'object' || file === null) return null;
  const f = file as Record<string, unknown>;
  if (f.version !== '1.0' || !Array.isArray(f.live_offers) || !Array.isArray(f.retired_codes)) return null;

  const errors = validateFile(file).filter((i) => i.severity === 'error').length;
  const notes: string[] = [];
  const updated = typeof f.updated === 'string' ? f.updated : undefined;
  const pub = f.publisher as Record<string, unknown> | undefined;
  const pubDomain = typeof pub?.domain === 'string' ? pub.domain.toLowerCase() : '';
  const storeName = typeof pub?.name === 'string' && pub.name.trim() ? pub.name.trim().slice(0, 80) : host;

  if (errors > 0) {
    notes.push(`The store's file has ${errors} formatting error${errors === 1 ? '' : 's'} against the published format, so treat this answer with some caution and confirm at checkout.`);
  }
  if (pubDomain && bareHost(pubDomain) !== bareHost(host) && !bareHost(host).endsWith('.' + bareHost(pubDomain))) {
    notes.push(`The file on ${host} names ${pubDomain} as its publisher. The answer below is what the file on ${host} says.`);
  }
  if (updated && !Number.isNaN(Date.parse(updated))) {
    const ageDays = (Date.parse(today) - Date.parse(updated)) / 86400000;
    if (ageDays > 90) notes.push(`The store last updated this list on ${updated.slice(0, 10)}, more than 90 days ago.`);
  }

  const base = { host, code, source, updated, fileErrors: errors, notes };
  const hashed = hashCode(code);

  for (const raw of f.live_offers) {
    if (typeof raw !== 'object' || raw === null) continue;
    const o = raw as Record<string, unknown>;
    const plain = typeof o.code === 'string' && o.code.trim().toUpperCase() === code;
    const priv = typeof o.code_hash === 'string' && o.code_hash.toLowerCase() === hashed;
    if (!plain && !priv) continue;
    const offer = {
      title: typeof o.title === 'string' ? o.title : undefined,
      scope: typeof o.scope === 'string' ? o.scope : undefined,
      ends_on: typeof o.ends_on === 'string' ? o.ends_on : undefined,
      starts_on: typeof o.starts_on === 'string' ? o.starts_on : undefined,
      url: typeof o.url === 'string' && /^https:\/\//.test(o.url) ? o.url : undefined,
    };
    if (offer.ends_on && offer.ends_on < today) {
      return {
        ...base,
        verdict: 'live_expired',
        offer,
        headline: `${storeName} lists ${code}, but its end date has passed`,
        detail: `The store's list shows this code ending on ${offer.ends_on}. The code has most likely expired and the list has not been updated yet. Try it at checkout, and contact the store if it fails.`,
      };
    }
    if (offer.starts_on && offer.starts_on > today) {
      return {
        ...base,
        verdict: 'live_not_started',
        offer,
        headline: `${storeName} lists ${code}, starting ${offer.starts_on}`,
        detail: 'The store lists this code, but it does not start until the date shown. It will likely be refused at checkout until then.',
      };
    }
    return {
      ...base,
      verdict: priv ? 'live_private' : 'live',
      offer,
      headline: priv ? `${code} matches a private code ${storeName} lists` : `${storeName} lists ${code} as a live code`,
      detail: priv
        ? 'The store lists this code privately (only its fingerprint is published), and the code you entered matches it. It is a real code from the store. Its terms still apply at checkout.'
        : 'This code is on the store\'s own official list. If checkout still refuses it, the terms below are the most likely reason: check the items in your cart, any minimum spend, and the end date.',
    };
  }

  for (const raw of f.retired_codes) {
    if (typeof raw !== 'object' || raw === null) continue;
    const r = raw as Record<string, unknown>;
    if (typeof r.code !== 'string' || r.code.trim().toUpperCase() !== code) continue;
    const retired = {
      retired_on: typeof r.retired_on === 'string' ? r.retired_on : undefined,
      note: typeof r.note === 'string' ? r.note.slice(0, 140) : undefined,
    };
    return {
      ...base,
      verdict: 'retired',
      retired,
      headline: `${storeName} lists ${code} as a code that no longer works`,
      detail: `The store's own list says this code stopped working${retired.retired_on ? ` on ${retired.retired_on}` : ''}${retired.note ? ` (store note: "${retired.note}")` : ''}. It will not work at checkout. Look at the store's official ways to save instead.`,
    };
  }

  if (f.no_active_codes === true) {
    return {
      ...base,
      verdict: 'no_public_codes',
      headline: `${storeName} says it has no public promo codes right now`,
      detail: `The store's official list states that no public discount code exists at the moment, so a code found on a coupon site, extension, or chatbot for ${storeName} is not one the store lists. If the store sent this code to you personally, for example in a welcome email or loyalty message, it can still be a private code that stores do not publish: try it at checkout.`,
    };
  }

  return {
    ...base,
    verdict: 'not_listed',
    headline: `${code} is not on ${storeName}'s official list`,
    detail: `The store publishes a list of its public codes and this code is not on it. If it came from a coupon site, browser extension, or AI chatbot, the store does not list it as a public code. If the store sent it to you personally, it may be a private or single use code that stores do not publish: try it at checkout and check the email it came in.`,
  };
}

export function noFileResult(host: string, code: string): CheckResult {
  return {
    verdict: 'no_file',
    host,
    code,
    headline: `${host} has not published an official code list`,
    detail: 'This store has not published an official code list, so no website can verify this code for you. That includes coupon sites, extensions, and this checker. The questions below narrow down the most likely reason a code fails, and how to confirm it with the store.',
    notes: [],
  };
}

export function unreachableResult(host: string, code: string, reason: string): CheckResult {
  return {
    verdict: 'unreachable',
    host,
    code,
    headline: `Could not reach ${host}`,
    detail: `The checker could not load ${host} (${reason}). Check the spelling of the store website, or try again in a minute. Nothing can be said about the code until the store can be reached.`,
    notes: [],
  };
}
