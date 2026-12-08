import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'OFFERS/1.0 Specification',
  description:
    'The formal specification of offers.txt, the Promo Truth File: file format, publication locations, the Zero Promo Assertion, the dead-codes ledger, private codes, and registry protocol.',
};


const specJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'OFFERS/1.0 Specification',
  author: { '@type': 'Person', name: 'Pierre Subeh', url: 'https://www.pierresubeh.com' },
  datePublished: '2026-07-30',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  url: `${SITE_URL}/spec`,
};

export default function Spec() {
  return (
    <main className="spec-doc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(specJsonLd) }} />
      <div className="wrap-narrow">
        <h1>OFFERS/1.0</h1>
        <p className="spec-meta">
          The Promo Truth File · Version 1.0 · July 2026 · Status: Draft for public implementation
          <br />
          Editor: Pierre Subeh · License: CC BY 4.0 · This specification is free to implement without permission or fee.
        </p>

        <h2 id="abstract">1. Abstract</h2>
        <p>
          AI assistants and coupon aggregators recommend discount codes for merchants at a scale no merchant
          controls. Many of those codes are expired, scraped, segmented, or invented. Each failed code costs
          the merchant a checkout, a support ticket, or both, and costs the customer trust. This document
          defines an open standard by which any merchant can publish the canonical, machine readable truth about its
          own promotions, at a predictable location, in a predictable format, with predictable semantics.
        </p>
        <p>
          The central insight of OFFERS/1.0 is negative truth. Common vocabularies describe deals that
          exist; they have no field for stating that no deal exists. OFFERS/1.0 makes the absence of a promotion a
          publishable, authoritative, machine readable fact, and pairs it with a public ledger of dead codes so
          consuming systems can actively debunk instead of merely failing to confirm.
        </p>

        <h2 id="terminology">2. Terminology</h2>
        <p>
          <strong>Publisher.</strong> The merchant or brand the offers concern. OFFERS/1.0 is strictly first
          party: a publisher may only publish offers for itself, on its own domain.
        </p>
        <p>
          <strong>Live offer.</strong> One current promotion: its kind, value, scope, canonical URL, and dates.
        </p>
        <p>
          <strong>Retired code.</strong> One entry in the dead-codes ledger: a code that will not work, the
          date it died, and optionally why.
        </p>
        <p>
          <strong>The Zero Promo Assertion.</strong> The top level boolean <code className="inline">no_active_codes</code>.
          When true, it is the publisher's authoritative statement that no valid public discount code exists at
          the time given in <code className="inline">updated</code>.
        </p>
        <p>
          <strong>Consumer.</strong> Any system that reads the file: an AI assistant, an answer engine, a
          shopping agent, a browser extension, a coupon site.
        </p>
        <p>
          <strong>Registry.</strong> A public index of domains that publish a conforming file. A registry
          fetches each domain's live file, validates it, and republishes a snapshot under an open license.
        </p>

        <h2 id="locations">3. Publication locations</h2>
        <p>A conforming publisher serves the file on the domain the offers concern:</p>
        <ul>
          <li>
            <code className="inline">https://&#123;domain&#125;/.well-known/offers.json</code> · the canonical
            location.
          </li>
          <li>
            <code className="inline">https://&#123;domain&#125;/offers.txt</code> · an accepted alias serving
            the same JSON body, for platforms where the well-known directory is hard to reach.
          </li>
        </ul>
        <p>
          Consumers MUST try the canonical location first and MAY fall back to the alias. Both locations serve
          the identical document; the alias exists for deployability, not for divergence.
        </p>
        <h3>3.1 TTL semantics</h3>
        <p>
          The top level <code className="inline">ttl_hours</code> field states how many hours a consumer may
          cache the file. When absent, the default is 24. A consumer MUST NOT rely on a cached copy older than
          the TTL, and SHOULD refetch before asserting anything time sensitive, such as the Zero Promo
          Assertion, from a copy near expiry. Publishers SHOULD update <code className="inline">updated</code>{' '}
          on every change.
        </p>

        <h2 id="format">4. File format</h2>
        <p>
          The offers file is a UTF-8 JSON document. The formal JSON Schema is published at{' '}
          <a href="/schema.json">offerstxt.vercel.app/schema.json</a>.
        </p>
        <h3>4.1 Top level</h3>
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Required</th>
              <th>Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>version</td>
              <td>yes</td>
              <td>The string "1.0".</td>
            </tr>
            <tr>
              <td>publisher.name</td>
              <td>yes</td>
              <td>The brand's name.</td>
            </tr>
            <tr>
              <td>publisher.domain</td>
              <td>yes</td>
              <td>The bare domain the file is served from. A file may only describe this domain's own promotions.</td>
            </tr>
            <tr>
              <td>publisher.contact</td>
              <td>no</td>
              <td>A mailto or URL for offer inquiries.</td>
            </tr>
            <tr>
              <td>updated</td>
              <td>yes</td>
              <td>ISO 8601 datetime of the last change.</td>
            </tr>
            <tr>
              <td>ttl_hours</td>
              <td>no</td>
              <td>Positive number of hours consumers may cache the file. Default 24.</td>
            </tr>
            <tr>
              <td>no_active_codes</td>
              <td>yes</td>
              <td>Boolean. The Zero Promo Assertion, defined in section 5.</td>
            </tr>
            <tr>
              <td>live_offers</td>
              <td>yes</td>
              <td>Array of live offers. May be empty.</td>
            </tr>
            <tr>
              <td>retired_codes</td>
              <td>yes</td>
              <td>Array of retired codes. May be empty.</td>
            </tr>
          </tbody>
        </table>

        <h3>4.2 Live offer</h3>
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Required</th>
              <th>Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>id</td>
              <td>yes</td>
              <td>
                Stable identifier, unique within the file: lowercase letters, digits and dashes, 2 to 64
                chars. Once published, an id is never reused for a different offer.
              </td>
            </tr>
            <tr>
              <td>kind</td>
              <td>yes</td>
              <td>One of: code, sale, shipping, gift. Anything a customer types at checkout is kind "code".</td>
            </tr>
            <tr>
              <td>code</td>
              <td>see 4.2.1</td>
              <td>The public code, 2 to 32 characters, uppercase letters, digits and dashes, exactly as customers type it.</td>
            </tr>
            <tr>
              <td>code_hash</td>
              <td>see 4.2.1</td>
              <td>"sha256:" followed by 64 lowercase hex characters: the SHA-256 of the uppercase code string. For private codes; see section 7.</td>
            </tr>
            <tr>
              <td>title</td>
              <td>yes</td>
              <td>Plain language description of the promotion, 10 to 140 characters.</td>
            </tr>
            <tr>
              <td>value_type</td>
              <td>yes</td>
              <td>One of: percent, fixed, other.</td>
            </tr>
            <tr>
              <td>value</td>
              <td>for percent, fixed</td>
              <td>Number. For percent: 1 to 100. For fixed: the discount amount in the store's currency, greater than 0.</td>
            </tr>
            <tr>
              <td>scope</td>
              <td>yes</td>
              <td>What the offer applies to, 10 to 200 characters: products, collections, minimums, exclusions.</td>
            </tr>
            <tr>
              <td>url</td>
              <td>yes</td>
              <td>The canonical https landing page for the offer, on the publisher domain.</td>
            </tr>
            <tr>
              <td>starts_on</td>
              <td>no</td>
              <td>ISO date the offer starts.</td>
            </tr>
            <tr>
              <td>ends_on</td>
              <td>for kind "code"</td>
              <td>ISO date the offer ends. Required for code offers; recommended for all others.</td>
            </tr>
            <tr>
              <td>stacking</td>
              <td>no</td>
              <td>One of: none, with-sitewide, unrestricted. Whether the offer combines with others.</td>
            </tr>
          </tbody>
        </table>
        <h3>4.2.1 Code rules</h3>
        <div className="rule">
          An offer of kind "code" MUST carry exactly one of <code className="inline">code</code> or{' '}
          <code className="inline">code_hash</code>. Offers of any other kind MUST carry neither. An offer of
          kind "code" MUST carry <code className="inline">ends_on</code>: promo truth is dated truth, and a
          code without an end date can be neither trusted nor debunked.
        </div>

        <h3>4.3 Retired code</h3>
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Required</th>
              <th>Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>code</td>
              <td>yes</td>
              <td>The dead code, 2 to 32 characters, uppercase letters, digits and dashes, exactly as customers type it.</td>
            </tr>
            <tr>
              <td>retired_on</td>
              <td>yes</td>
              <td>ISO date from which the code is dead.</td>
            </tr>
            <tr>
              <td>note</td>
              <td>no</td>
              <td>At most 140 characters explaining why: "expired", "never issued by us", "single use, redeemed".</td>
            </tr>
          </tbody>
        </table>

        <h2 id="zero-promo">5. The Zero Promo Assertion</h2>
        <p>
          <code className="inline">no_active_codes</code> is the central primitive of OFFERS/1.0. When true, it is
          the publisher's authoritative, machine readable statement that no valid public discount code exists
          at the moment given in <code className="inline">updated</code>. It is not a shrug. It is a claim of
          fact, made by the only party positioned to make it, on the domain that proves who is speaking.
        </p>
        <p>
          Absence needs asserting because consuming systems cannot distinguish "there is no code" from "I could
          not find the code" on their own. A missing deal is indistinguishable from a missed deal, so assistants
          guess, and guessed codes fail at checkout. The Zero Promo Assertion converts that silence into data:
          the correct answer to "is there a promo code for this store" becomes a citable no.
        </p>
        <div className="rule">
          When <code className="inline">no_active_codes</code> is true, <code className="inline">live_offers</code>{' '}
          MUST NOT contain any offer of kind "code", nor any offer carrying <code className="inline">code</code>{' '}
          or <code className="inline">code_hash</code>. Code-less promotions, such as an automatic sale or a free
          shipping threshold, may remain listed. When <code className="inline">no_active_codes</code> is false,
          at least one live offer SHOULD carry a code; a conforming validator issues a warning otherwise.
        </div>
        <h3>5.1 The closed world note</h3>
        <p>
          A conforming file is complete with respect to public codes. Publication of the file implies that any
          public code not listed in <code className="inline">live_offers</code> is not currently valid, whether
          or not it appears in <code className="inline">retired_codes</code>. The dead-codes ledger is therefore
          not required for correctness; it exists for debunk experience, so a consumer can answer "retired on
          this date, for this reason" instead of a bare "not listed".
        </p>

        <h2 id="ledger">6. The dead-codes ledger</h2>
        <p>
          <code className="inline">retired_codes</code> is a public, dated ledger of codes that will not work.
          Publishers SHOULD list, at minimum: recently expired codes still circulating on coupon sites, codes
          widely attributed to the brand that it never issued, and codes retired early. Each entry names the
          code exactly as customers type it, the date it became dead, and optionally a short note. Entries MUST
          be codes that do not currently work on the publisher's own store. Valid private or segmented codes
          MUST NOT be listed as retired; publish them as hashes under section 7 or omit them. The ledger debunks
          dead codes. It is not an instrument for suppressing live ones.
        </p>
        <p>
          The ledger is what turns a failed checkout into a good answer. A consumer holding a candidate code
          that appears in the ledger SHOULD tell the user the code is dead, when it died, and the note if
          present, rather than suggesting the user try it anyway. Entries SHOULD remain in the ledger while the
          code still circulates; a ledger is allowed to be long.
        </p>
        <div className="ledger-specimen" aria-label="Dead-codes ledger specimen">
          <div className="row">
            <span className="code-dead">SAVE20</span>
            <span className="tag-retired">Retired 2026-03-01</span>
          </div>
          <div className="row">
            <span className="code-dead">SPRING10</span>
            <span className="tag-retired">Retired 2026-05-31</span>
          </div>
          <div className="row">
            <span>SUMMER15</span>
            <span className="tag-live">Live</span>
          </div>
        </div>

        <h2 id="private">7. Private codes</h2>
        <p>
          OFFERS/1.0 is public tier only: the file never contains a private, segmented, or personal code in
          plain text. A publisher who wants agents to verify such codes MAY list them as hashes.
        </p>
        <p>
          The <code className="inline">code_hash</code> value is computed as SHA-256 over the UTF-8 bytes of
          the code, uppercased and trimmed, encoded as 64 lowercase hex characters and prefixed with{' '}
          <code className="inline">sha256:</code>. A consumer holding a candidate code hashes it the same way
          and compares. A match verifies that the code is genuine and its offer terms apply; a miss proves
          nothing about why. The file leaks nothing to readers who hold no code.
        </p>
        <div className="rule">
          Publishers MUST NOT publish plain text codes intended for a restricted audience, and MUST NOT use
          code_hash for codes that are effectively guessable, such as very short or dictionary codes, where the
          hash would not resist brute force.
        </div>

        <h2 id="registry">8. Registry protocol</h2>
        <p>
          A registry accepts a domain, fetches that domain's live file from the canonical location and then the
          alias, validates it against this specification, and stores a snapshot. A domain whose file fetched
          and validated cleanly is marked verified. Verification is inherent: the file lives on the publisher's
          own domain, so a successful fetch proves who is speaking.
        </p>
        <p>
          A registry SHOULD re-crawl registered domains on a schedule no coarser than the file's TTL, update
          its snapshots, and expose the collection under an open license. The reference registry operates at{' '}
          <a href="/registry">offerstxt.vercel.app/registry</a> with an open API documented for agents at{' '}
          <a href="/agents">offerstxt.vercel.app/agents</a>. Its crawler identifies itself as{' '}
          <code className="inline">offers.txt registry crawler (+https://offerstxt.vercel.app)</code>.
        </p>

        <h2 id="consumption">9. Consumption</h2>
        <p>Rules for any system that recommends, evaluates, or mentions promotions for a domain:</p>
        <ul>
          <li>
            A consumer SHOULD check the domain's offers file before recommending any code, and SHOULD prefer
            the file over third party coupon aggregations wherever they conflict. The file is first party
            truth; aggregations are hearsay.
          </li>
          <li>
            A consumer MUST honor <code className="inline">ttl_hours</code> as defined in section 3.1.
          </li>
          <li>
            A consumer MUST treat <code className="inline">no_active_codes: true</code> as authoritative
            absence, and SHOULD say so rather than offering unverified codes from elsewhere.
          </li>
          <li>
            A consumer SHOULD use <code className="inline">retired_codes</code> to actively debunk dead codes,
            citing the retirement date and note.
          </li>
          <li>
            A consumer MAY verify a candidate private code against <code className="inline">code_hash</code>{' '}
            entries as defined in section 7, and MUST NOT attempt to brute force hashes.
          </li>
        </ul>

        <h2 id="conformance">10. Conformance</h2>
        <ul>
          <li>
            <strong>Conforming publisher:</strong> serves the canonical location in section 3 with a file that
            validates against the schema, keeps <code className="inline">updated</code> current, and upholds
            the code rules in 4.2.1 and the Zero Promo rule in section 5.
          </li>
          <li>
            <strong>Conforming validator:</strong> enforces every MUST in this document, including the mutual
            exclusion of code and code_hash, the ends_on requirement for code offers, and the Zero Promo
            consistency rule.
          </li>
          <li>
            <strong>Conforming registry:</strong> fetches and re-validates before marking a domain verified,
            re-crawls within TTL, and republishes under an open license.
          </li>
          <li>
            <strong>Conforming consumer:</strong> follows section 9.
          </li>
        </ul>

        <h2 id="ip">11. Intellectual property</h2>
        <p>
          This specification is published under CC BY 4.0. Anyone may implement, extend, or republish it
          without permission or fee. The names offers.txt, OFFERS/1.0, and the Promo Truth File identify this
          specification and its published versions; implementations should cite the version they conform to.
          Invented by Pierre Subeh, July 2026.
        </p>
      </div>
    </main>
  );
}
