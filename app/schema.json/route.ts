import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';

const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: `${SITE_URL}/schema.json`,
  title: 'OFFERS/1.0 offers.json',
  description:
    'The Promo Truth File: the canonical, machine readable truth about a brand\'s promotions, including live offers, a dead-codes ledger, and the Zero Promo Assertion. See ' + SITE_URL + '/spec',
  type: 'object',
  required: ['version', 'publisher', 'updated', 'no_active_codes', 'live_offers', 'retired_codes'],
  additionalProperties: false,
  properties: {
    version: { const: '1.0' },
    publisher: {
      type: 'object',
      required: ['name', 'domain'],
      additionalProperties: false,
      properties: {
        name: { type: 'string', minLength: 1 },
        domain: { type: 'string', pattern: '^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)+[a-z]{2,}$' },
        contact: { type: 'string' },
      },
    },
    updated: { type: 'string', format: 'date-time' },
    ttl_hours: { type: 'number', exclusiveMinimum: 0, default: 24 },
    no_active_codes: { type: 'boolean' },
    live_offers: {
      type: 'array',
      items: { $ref: '#/$defs/live_offer' },
    },
    retired_codes: {
      type: 'array',
      items: { $ref: '#/$defs/retired_code' },
    },
  },
  allOf: [
    {
      // The Zero Promo Assertion: when true, no code bearing offer may be live.
      if: {
        properties: { no_active_codes: { const: true } },
        required: ['no_active_codes'],
      },
      then: {
        properties: {
          live_offers: {
            items: {
              properties: { kind: { enum: ['sale', 'shipping', 'gift'] } },
              not: { anyOf: [{ required: ['code'] }, { required: ['code_hash'] }] },
            },
          },
        },
      },
    },
  ],
  $defs: {
    live_offer: {
      type: 'object',
      required: ['id', 'kind', 'title', 'value_type', 'scope', 'url'],
      additionalProperties: false,
      properties: {
        id: { type: 'string', pattern: '^[a-z0-9][a-z0-9-]{1,63}$' },
        kind: { enum: ['code', 'sale', 'shipping', 'gift'] },
        code: { type: 'string', pattern: '^[A-Z0-9][A-Z0-9-]{1,31}$' },
        code_hash: { type: 'string', pattern: '^sha256:[a-f0-9]{64}$' },
        title: { type: 'string', minLength: 10, maxLength: 140 },
        value_type: { enum: ['percent', 'fixed', 'other'] },
        value: { type: 'number' },
        scope: { type: 'string', minLength: 10, maxLength: 200 },
        url: { type: 'string', format: 'uri', pattern: '^https://' },
        starts_on: { type: 'string', format: 'date' },
        ends_on: { type: 'string', format: 'date' },
        stacking: { enum: ['none', 'with-sitewide', 'unrestricted'] },
      },
      allOf: [
        {
          // kind "code" carries exactly one of code or code_hash, plus ends_on.
          if: { properties: { kind: { const: 'code' } }, required: ['kind'] },
          then: {
            required: ['ends_on'],
            oneOf: [{ required: ['code'] }, { required: ['code_hash'] }],
          },
          else: {
            not: { anyOf: [{ required: ['code'] }, { required: ['code_hash'] }] },
          },
        },
        {
          // value is required for percent and fixed.
          if: { properties: { value_type: { enum: ['percent', 'fixed'] } }, required: ['value_type'] },
          then: { required: ['value'] },
        },
        {
          // percent values are 1 to 100.
          if: { properties: { value_type: { const: 'percent' } }, required: ['value_type'] },
          then: { properties: { value: { minimum: 1, maximum: 100 } } },
        },
        {
          // fixed values are positive.
          if: { properties: { value_type: { const: 'fixed' } }, required: ['value_type'] },
          then: { properties: { value: { exclusiveMinimum: 0 } } },
        },
      ],
    },
    retired_code: {
      type: 'object',
      required: ['code', 'retired_on'],
      additionalProperties: false,
      properties: {
        code: { type: 'string', pattern: '^[A-Z0-9][A-Z0-9-]{1,31}$' },
        retired_on: { type: 'string', format: 'date' },
        note: { type: 'string', maxLength: 140 },
      },
    },
  },
};

export function GET() {
  return NextResponse.json(schema);
}
