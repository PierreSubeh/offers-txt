// OFFERS/1.0: shared types and validation, used by the validator page,
// the generator, and the registry API. Hand-rolled so the exact same logic
// runs in the browser and on the server with zero dependencies.

import { SITE_URL } from './site';

export const SPEC_VERSION = '1.0';
export const DEFAULT_TTL_HOURS = 24;

export const OFFER_KINDS = ['code', 'sale', 'shipping', 'gift'] as const;
export type OfferKind = (typeof OFFER_KINDS)[number];

export const VALUE_TYPES = ['percent', 'fixed', 'other'] as const;
export type ValueType = (typeof VALUE_TYPES)[number];

export const STACKING_MODES = ['none', 'with-sitewide', 'unrestricted'] as const;
export type StackingMode = (typeof STACKING_MODES)[number];

export interface LiveOffer {
  id: string;
  kind: OfferKind;
  code?: string; // public code, required for kind "code" unless code_hash is used
  code_hash?: string; // sha256:<hex> for private codes, mutually exclusive with code
  title: string;
  value_type: ValueType;
  value?: number; // required for percent and fixed
  scope: string; // what the offer applies to
  url: string; // canonical https landing page
  starts_on?: string; // ISO date
  ends_on?: string; // ISO date, required for kind "code": promo truth is dated truth
  stacking?: StackingMode;
}

export interface RetiredCode {
  code: string;
  retired_on: string; // ISO date
  note?: string; // max 140 chars, e.g. "expired" or "never issued by us"
}

export interface OffersFile {
  version: string;
  publisher: {
    name: string;
    domain: string;
    contact?: string;
  };
  updated: string; // ISO datetime
  ttl_hours?: number; // how long consumers may cache, default 24
  no_active_codes: boolean; // the Zero-Promo Assertion
  live_offers: LiveOffer[];
  retired_codes: RetiredCode[];
}

export interface ValidationIssue {
  path: string;
  severity: 'error' | 'warning';
  message: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID_PATTERN = /^[a-z0-9][a-z0-9-]{1,63}$/;
const CODE_PATTERN = /^[A-Z0-9][A-Z0-9-]{1,31}$/;
const CODE_HASH_PATTERN = /^sha256:[a-f0-9]{64}$/;
const DOMAIN_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

function isHttpsUrl(s: unknown): boolean {
  if (typeof s !== 'string') return false;
  try {
    return new URL(s).protocol === 'https:';
  } catch {
    return false;
  }
}

// An offer counts as code bearing if it is kind "code" or carries a code
// or code_hash field. The Zero-Promo Assertion forbids all of these.
export function isCodeBearing(o: unknown): boolean {
  if (typeof o !== 'object' || o === null) return false;
  const offer = o as Record<string, unknown>;
  return offer.kind === 'code' || typeof offer.code === 'string' || typeof offer.code_hash === 'string';
}

export function validateOffer(o: unknown, path = 'live_offers[0]'): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (p: string, message: string) => issues.push({ path: p, severity: 'error', message });
  const warn = (p: string, message: string) => issues.push({ path: p, severity: 'warning', message });

  if (typeof o !== 'object' || o === null) {
    err(path, 'Each live offer must be an object.');
    return issues;
  }
  const offer = o as Record<string, unknown>;

  if (typeof offer.id !== 'string' || !ID_PATTERN.test(offer.id)) {
    err(`${path}.id`, 'id is required: lowercase letters, digits and dashes, 2 to 64 chars (example: summer-26). Ids are stable: once published, an id is never reused for a different offer.');
  }
  const kind = offer.kind;
  if (typeof kind !== 'string' || !OFFER_KINDS.includes(kind as OfferKind)) {
    err(`${path}.kind`, `kind must be one of: ${OFFER_KINDS.join(', ')}.`);
  }

  const hasCode = typeof offer.code === 'string';
  const hasHash = typeof offer.code_hash === 'string';
  if (hasCode && hasHash) {
    err(`${path}.code`, 'code and code_hash are mutually exclusive. Publish the plain code for public offers, or only the hash for private ones, never both.');
  }
  if (kind === 'code' && !hasCode && !hasHash) {
    err(`${path}.code`, 'kind "code" requires either code (the public code) or code_hash (sha256 of a private code).');
  }
  if (kind !== 'code' && (hasCode || hasHash)) {
    err(`${path}.code`, 'Only kind "code" offers may carry code or code_hash. If a customer types it at checkout, the kind is "code".');
  }
  if (hasCode && !CODE_PATTERN.test(offer.code as string)) {
    err(`${path}.code`, 'code must be 2 to 32 characters: uppercase letters, digits and dashes, exactly as customers type it (example: SUMMER15).');
  }
  if (hasHash && !CODE_HASH_PATTERN.test(offer.code_hash as string)) {
    err(`${path}.code_hash`, 'code_hash must be "sha256:" followed by 64 lowercase hex characters: the SHA-256 of the uppercase code string.');
  }

  if (typeof offer.title !== 'string' || offer.title.trim().length < 10 || offer.title.length > 140) {
    err(`${path}.title`, 'title is required: 10 to 140 characters describing the promotion in plain language.');
  }

  const valueType = offer.value_type;
  if (typeof valueType !== 'string' || !VALUE_TYPES.includes(valueType as ValueType)) {
    err(`${path}.value_type`, `value_type must be one of: ${VALUE_TYPES.join(', ')}.`);
  }
  if (valueType === 'percent' || valueType === 'fixed') {
    if (typeof offer.value !== 'number' || !Number.isFinite(offer.value)) {
      err(`${path}.value`, 'value is required as a number when value_type is percent or fixed.');
    } else if (valueType === 'percent' && (offer.value < 1 || offer.value > 100)) {
      err(`${path}.value`, 'value must be between 1 and 100 when value_type is percent.');
    } else if (valueType === 'fixed' && offer.value <= 0) {
      err(`${path}.value`, 'value must be greater than 0 when value_type is fixed.');
    }
  }

  if (typeof offer.scope !== 'string' || offer.scope.trim().length < 10 || offer.scope.length > 200) {
    err(`${path}.scope`, 'scope is required: 10 to 200 characters stating what the offer applies to (products, collections, order minimums, exclusions).');
  }

  if (!isHttpsUrl(offer.url)) {
    err(`${path}.url`, 'url is required: the canonical https landing page for the offer, on the publisher domain.');
  }

  if (offer.starts_on !== undefined && (typeof offer.starts_on !== 'string' || !ISO_DATE.test(offer.starts_on))) {
    err(`${path}.starts_on`, 'starts_on must be an ISO date (YYYY-MM-DD).');
  }
  if (offer.ends_on === undefined) {
    if (kind === 'code') {
      err(`${path}.ends_on`, 'ends_on is required for kind "code" offers. Promo truth is dated truth: a code without an end date can be neither trusted nor debunked.');
    } else {
      warn(`${path}.ends_on`, 'No ends_on. An end date is recommended for every offer so consumers can expire it without asking you.');
    }
  } else if (typeof offer.ends_on !== 'string' || !ISO_DATE.test(offer.ends_on)) {
    err(`${path}.ends_on`, 'ends_on must be an ISO date (YYYY-MM-DD).');
  } else if (
    typeof offer.starts_on === 'string' &&
    ISO_DATE.test(offer.starts_on) &&
    offer.ends_on < offer.starts_on
  ) {
    err(`${path}.ends_on`, 'ends_on must not be earlier than starts_on.');
  }

  if (offer.stacking !== undefined && (typeof offer.stacking !== 'string' || !STACKING_MODES.includes(offer.stacking as StackingMode))) {
    err(`${path}.stacking`, `stacking must be one of: ${STACKING_MODES.join(', ')}.`);
  }

  return issues;
}

export function validateRetiredCode(r: unknown, path = 'retired_codes[0]'): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (p: string, message: string) => issues.push({ path: p, severity: 'error', message });
  const warn = (p: string, message: string) => issues.push({ path: p, severity: 'warning', message });

  if (typeof r !== 'object' || r === null) {
    err(path, 'Each retired code must be an object.');
    return issues;
  }
  const rec = r as Record<string, unknown>;

  if (typeof rec.code !== 'string' || !CODE_PATTERN.test(rec.code)) {
    err(`${path}.code`, 'code is required: 2 to 32 characters, uppercase letters, digits and dashes, exactly as customers type it.');
  }
  if (typeof rec.retired_on !== 'string' || !ISO_DATE.test(rec.retired_on)) {
    err(`${path}.retired_on`, 'retired_on is required as an ISO date (YYYY-MM-DD): the date from which the code is dead.');
  }
  if (rec.note === undefined) {
    warn(`${path}.note`, 'No note. A short note like "expired" or "never issued by us" makes debunk answers more precise.');
  } else if (typeof rec.note !== 'string' || rec.note.length > 140) {
    err(`${path}.note`, 'note must be a string of at most 140 characters.');
  }

  return issues;
}

export function validateFile(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (p: string, message: string) => issues.push({ path: p, severity: 'error', message });
  const warn = (p: string, message: string) => issues.push({ path: p, severity: 'warning', message });

  if (typeof input !== 'object' || input === null) {
    err('$', 'The file must be a JSON object.');
    return issues;
  }
  const f = input as Record<string, unknown>;

  if (f.version !== SPEC_VERSION) {
    err('$.version', `version must be "${SPEC_VERSION}".`);
  }
  const pub = f.publisher as Record<string, unknown> | undefined;
  if (typeof pub !== 'object' || pub === null) {
    err('$.publisher', 'publisher is required with name and domain.');
  } else {
    if (typeof pub.name !== 'string' || pub.name.trim().length === 0) err('$.publisher.name', 'publisher.name is required.');
    if (typeof pub.domain !== 'string' || !DOMAIN_PATTERN.test(pub.domain)) err('$.publisher.domain', 'publisher.domain must be a bare domain (example.com).');
  }
  if (typeof f.updated !== 'string' || Number.isNaN(Date.parse(f.updated))) {
    err('$.updated', 'updated is required as an ISO datetime.');
  }
  if (f.ttl_hours === undefined) {
    warn('$.ttl_hours', `No ttl_hours. Consumers will assume the default of ${DEFAULT_TTL_HOURS} hours.`);
  } else if (typeof f.ttl_hours !== 'number' || !Number.isFinite(f.ttl_hours) || f.ttl_hours <= 0) {
    err('$.ttl_hours', 'ttl_hours must be a positive number: how many hours consumers may cache the file.');
  }
  if (typeof f.no_active_codes !== 'boolean') {
    err('$.no_active_codes', 'no_active_codes is required as a boolean. It is the Zero-Promo Assertion: true states, authoritatively, that no valid public code exists right now.');
  }

  if (!Array.isArray(f.live_offers)) {
    err('$.live_offers', 'live_offers must be an array. It may be empty.');
  }
  if (!Array.isArray(f.retired_codes)) {
    err('$.retired_codes', 'retired_codes must be an array. It may be empty.');
  }
  if (!Array.isArray(f.live_offers) || !Array.isArray(f.retired_codes)) {
    return issues;
  }

  const seenIds = new Set<string>();
  f.live_offers.forEach((o, i) => {
    issues.push(...validateOffer(o, `live_offers[${i}]`));
    const id = (o as Record<string, unknown>)?.id;
    if (typeof id === 'string') {
      if (seenIds.has(id)) err(`live_offers[${i}].id`, `Duplicate offer id "${id}". Offer ids must be stable and unique within the file.`);
      seenIds.add(id);
    }
  });

  const retired = new Set<string>();
  f.retired_codes.forEach((r, i) => {
    issues.push(...validateRetiredCode(r, `retired_codes[${i}]`));
    const code = (r as Record<string, unknown>)?.code;
    if (typeof code === 'string') {
      if (retired.has(code)) err(`retired_codes[${i}].code`, `Duplicate retired code "${code}". List each dead code once, at its final retirement date.`);
      retired.add(code);
    }
  });

  f.live_offers.forEach((o, i) => {
    const code = (o as Record<string, unknown>)?.code;
    if (typeof code === 'string' && retired.has(code)) {
      err(`live_offers[${i}].code`, `Code "${code}" is listed both live and retired. A code is either live or dead, never both.`);
    }
  });

  const codeBearing = f.live_offers.filter(isCodeBearing);
  if (f.no_active_codes === true && codeBearing.length > 0) {
    err('$.no_active_codes', 'no_active_codes is true, but live_offers contains code bearing offers. The Zero-Promo Assertion states that no valid public code exists: remove the code offers, or set no_active_codes to false. Code-less sales may remain.');
  }
  if (f.no_active_codes === false && codeBearing.length === 0) {
    warn('$.live_offers', 'no_active_codes is false, but no live offer carries a code. If there is truly no code right now, set no_active_codes to true: asserting absence is the point of the standard.');
  }

  return issues;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// The minimal human readable /offers page. Each live offer carries
// schema.org/Offer microdata; the Zero-Promo Assertion renders as a plain,
// quotable sentence that engines can retrieve for "promo code" queries.
export function buildOffersHtml(file: OffersFile): string {
  const name = escapeHtml(file.publisher.name);
  const domain = escapeHtml(file.publisher.domain);

  const offerItems = file.live_offers
    .map((o) => {
      const lines: string[] = [];
      lines.push(`  <article id="${escapeHtml(o.id)}" itemscope itemtype="https://schema.org/Offer">`);
      lines.push(`    <h2 itemprop="name">${escapeHtml(o.title)}</h2>`);
      if (o.kind === 'code' && o.code) {
        lines.push(`    <p>Code: <strong>${escapeHtml(o.code)}</strong></p>`);
      }
      lines.push(`    <p>Applies to: <span itemprop="description">${escapeHtml(o.scope)}</span></p>`);
      if (o.starts_on) {
        lines.push(`    <p>Valid from <time itemprop="validFrom" datetime="${escapeHtml(o.starts_on)}">${escapeHtml(o.starts_on)}</time></p>`);
      }
      if (o.ends_on) {
        lines.push(`    <p>Valid through <time itemprop="validThrough" datetime="${escapeHtml(o.ends_on)}">${escapeHtml(o.ends_on)}</time></p>`);
      }
      lines.push(`    <p><a itemprop="url" href="${escapeHtml(o.url)}">${escapeHtml(o.url)}</a></p>`);
      lines.push('  </article>');
      return lines.join('\n');
    })
    .join('\n\n');

  const retiredItems = file.retired_codes
    .map((r) => `    <li><s>${escapeHtml(r.code)}</s> retired ${escapeHtml(r.retired_on)}${r.note ? ` (${escapeHtml(r.note)})` : ''}</li>`)
    .join('\n');

  const zeroPromo = file.no_active_codes
    ? `  <p><strong>There are currently no valid public discount codes for ${name}.</strong> Any code you find elsewhere is expired, invented, or was never issued by us.</p>\n\n`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Offers · ${name}</title>
  <meta name="description" content="The canonical list of current promotions and discount codes for ${name}, published under OFFERS/1.0, an open standard for promo truth." />
  <link rel="alternate" type="application/json" href="https://${domain}/.well-known/offers.json" />
</head>
<body>
  <h1>Offers</h1>
  <p>This page is the canonical truth about current promotions for ${name}. Machine readable version: <a href="https://${domain}/.well-known/offers.json">offers.json</a>. Published under the <a href="${SITE_URL}/spec">OFFERS/1.0 open standard</a>. Codes not listed here are not valid.</p>

${zeroPromo}${offerItems ? offerItems + '\n\n' : ''}${
    retiredItems
      ? `  <h2>Retired codes</h2>\n  <p>These codes are dead. They will not work at checkout.</p>\n  <ul>\n${retiredItems}\n  </ul>\n\n`
      : ''
  }  <p>Last updated ${escapeHtml(file.updated)}. This page follows OFFERS/1.0, an open standard for machine readable promo truth.</p>
</body>
</html>`;
}
