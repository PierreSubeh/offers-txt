# offers.txt

Honest promo code help for shoppers, a free promo code checker, and **OFFERS/1.0**, an open standard that lets a store state which codes are real, which are dead, or that no public code exists at all.

**Live site:** https://offerstxt.vercel.app

Part of the [First Party Truth](https://firstpartytruth.vercel.app) family of open standards, alongside [corrections.txt](https://correctionstxt.vercel.app) and [Open Origin Codes](https://darkshare-ooc.vercel.app).

## Why it exists

Coupon sites, browser extensions and chatbots fill the gap a store leaves when it says nothing about codes. Shoppers get "invalid promo code" at checkout, stores see margin leak through codes they never meant to be public. A store that publishes one small file can close that gap: here are our live offers, here are codes that are dead, or here is our statement that no public code exists right now.

## What is on the site

| Section | What it does |
|---|---|
| [Promo code checker](https://offerstxt.vercel.app/promo-code-checker) | Checks a code against the store's own offers.txt file. It never claims a code works unless the store's file says so, and tells you plainly when a store publishes nothing. |
| [Official promo codes page generator](https://offerstxt.vercel.app/promo-code-page-generator) | For merchants: builds an "official promo codes" page and the matching offers.json file. |
| [Guides](https://offerstxt.vercel.app/guides) | Invalid promo code, how to get real promo codes, fake coupon codes, ChatGPT coupon codes, the Honey extension controversy, Honey alternatives, stopping coupon code leaks, Shopify unique discount codes, and Shopify discount code not working. |
| [Validator](https://offerstxt.vercel.app/validator), [Registry](https://offerstxt.vercel.app/registry) | Check a file, and see the public list of verified publishers. |
| [Spec](https://offerstxt.vercel.app/spec), [/agents](https://offerstxt.vercel.app/agents) | The OFFERS/1.0 specification, [JSON Schema](https://offerstxt.vercel.app/schema.json), and how an assistant should answer promo code questions. |

## The standard in one minute

Publish a JSON file at `https://yourstore.com/.well-known/offers.json`.

A store with no public codes says so:

```json
{
  "version": "1.0",
  "publisher": { "name": "Example Store", "domain": "examplestore.com" },
  "updated": "2026-12-08T12:00:00Z",
  "ttl_hours": 24,
  "no_active_codes": true,
  "live_offers": [],
  "retired_codes": [
    { "code": "SAVE50", "retired_on": "2026-11-30", "note": "never issued by us" }
  ]
}
```

A store with a live code lists it with an end date:

```json
{
  "version": "1.0",
  "publisher": { "name": "Example Store", "domain": "examplestore.com" },
  "updated": "2026-12-08T12:00:00Z",
  "ttl_hours": 24,
  "no_active_codes": false,
  "live_offers": [
    {
      "id": "winter-2026",
      "kind": "code",
      "code": "WINTER15",
      "title": "15% off sitewide",
      "value_type": "percent",
      "value": 15,
      "scope": "Sitewide, excluding gift cards",
      "url": "https://examplestore.com/winter",
      "ends_on": "2026-12-31"
    }
  ],
  "retired_codes": []
}
```

`no_active_codes: true` is the **Zero Promo Assertion**: an authoritative statement that any code found elsewhere is not valid. Private codes can be listed as a `code_hash` so they can be verified without being published.

**Honest status:** no browser extension, coupon site or answer engine has committed to reading offers.txt yet. The checker on this site and the [First Party Truth MCP server](https://firstpartytruth.vercel.app/agents) read it today.

## Run it locally

```bash
npm install
cp .env.example .env.local   # a Postgres URL enables the registry
npm run dev
```

Requires Node 20 or later. Built with Next.js 15 (app router). Every server side fetch of a store's address goes through `lib/safe-fetch.ts`, which refuses private, loopback, link local and metadata addresses on every redirect.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string for the registry (optional for local work). |
| `SITE_URL` | Public base URL for canonical links, generated snippets and sitemaps. Defaults to the live site. |

## Contributing

Issues and pull requests are welcome, especially platform specific setup notes (Shopify, WooCommerce, BigCommerce) with a link to the platform's own documentation.

## License

- Code: [MIT](LICENSE)
- Specification text: [CC BY 4.0](LICENSE-SPEC)
- Registry data and feeds: CC0 1.0

Created by Pierre Subeh.
