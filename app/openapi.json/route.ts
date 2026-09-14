import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';

export function GET() {
  const doc = JSON.parse(`{
  "openapi": "3.1.0",
  "info": {
    "title": "offers.txt public registry API",
    "version": "1.0.0",
    "description": "Open API for the OFFERS/1.0 registry: verified promo truth files, cached snapshots for agents, and Zero-Promo Assertions. Data CC0. Spec: ${SITE_URL}/spec",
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
            "description": "Validation summary"
          }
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
