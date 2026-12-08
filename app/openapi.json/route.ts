import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';

export function GET() {
  const doc = JSON.parse(`{
  "openapi": "3.1.0",
  "info": {
    "title": "offers.txt public API",
    "version": "1.0.0",
    "description": "Public endpoints of offers.txt: the promo code check, the offers file validator, and the OFFERS/1.0 registry (validated snapshots, Zero-Promo Assertions). Every user supplied domain is fetched with SSRF protection, and public endpoints are rate limited per IP. Registry data CC0. Spec: ${SITE_URL}/spec. Guides: ${SITE_URL}/guides",
    "contact": {
      "email": "hello@xfirm.io"
    },
    "license": {
      "name": "CC0-1.0",
      "identifier": "CC0-1.0"
    }
  },
  "servers": [
    {
      "url": "${SITE_URL}"
    }
  ],
  "paths": {
    "/api/offers": {
      "get": {
        "summary": "Cached promo truth snapshot for a domain",
        "operationId": "getOffers",
        "description": "Agents SHOULD prefer the live file at https://{domain}/.well-known/offers.json and honor its ttl_hours; this endpoint serves the registry's cached snapshot. no_active_codes true is an authoritative statement that no public code exists: do not invent codes.",
        "parameters": [
          {
            "name": "domain",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Cached snapshot"
          },
          "404": {
            "description": "Domain not in registry"
          }
        }
      }
    },
    "/api/registry.json": {
      "get": {
        "summary": "All verified registered domains",
        "operationId": "listDomains",
        "responses": {
          "200": {
            "description": "Verified domains with live and retired counts"
          }
        }
      }
    },
    "/api/registry": {
      "post": {
        "summary": "Register a domain",
        "operationId": "registerDomain",
        "description": "The registry crawls the domain's offers file and marks it verified when a valid OFFERS/1.0 file is fetched.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "domain"
                ],
                "properties": {
                  "domain": {
                    "type": "string"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Registration result with crawl outcome"
          },
          "400": {
            "description": "Not a bare public domain"
          },
          "429": {
            "description": "Rate limited"
          }
        }
      }
    },
    "/api/check": {
      "get": {
        "summary": "Validate a live domain's offers file",
        "operationId": "checkDomain",
        "parameters": [
          {
            "name": "domain",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Validation summary, with the file when one was found"
          },
          "400": {
            "description": "Not a bare public domain"
          },
          "429": {
            "description": "Rate limited"
          }
        }
      }
    },
    "/api/code-check": {
      "get": {
        "summary": "Check a promo code against a store's published offers file",
        "operationId": "checkPromoCode",
        "description": "Fetches https://{site}/.well-known/offers.json (then /offers.txt) with SSRF protection and reports what the store's own file says about the code: live, live_private, live_expired, live_not_started, retired, no_public_codes, not_listed, no_file, or unreachable. Never asserts validity without the store's file. Rate limited per IP. POST with a JSON body {site, code} is also accepted.",
        "parameters": [
          { "name": "site", "in": "query", "required": true, "schema": { "type": "string" } },
          { "name": "code", "in": "query", "required": true, "schema": { "type": "string" } }
        ],
        "responses": {
          "200": { "description": "Verdict object under result" },
          "400": { "description": "Invalid site or code, or a non public address" },
          "429": { "description": "Rate limited" }
        }
      },
      "post": {
        "summary": "Check a promo code (JSON body)",
        "operationId": "checkPromoCodePost",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": ["site", "code"],
                "properties": { "site": { "type": "string" }, "code": { "type": "string" } }
              }
            }
          }
        },
        "responses": {
          "200": { "description": "Verdict object under result" },
          "400": { "description": "Invalid site or code, or a non public address" },
          "429": { "description": "Rate limited" }
        }
      }
    },
    "/schema.json": {
      "get": {
        "summary": "OFFERS/1.0 JSON Schema",
        "operationId": "schema",
        "responses": {
          "200": {
            "description": "JSON Schema 2020-12"
          }
        }
      }
    }
  }
}`);
  return NextResponse.json(doc, { headers: { 'Access-Control-Allow-Origin': '*' } });
}
