'use client';

import { useMemo, useState } from 'react';
import {
  validateFile,
  buildOffersHtml,
  type OffersFile,
  type LiveOffer,
  type RetiredCode,
  OFFER_KINDS,
  VALUE_TYPES,
  DEFAULT_TTL_HOURS,
} from '@/lib/spec';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

interface OfferDraft {
  kind: string;
  code: string;
  title: string;
  value_type: string;
  value: string;
  scope: string;
  url: string;
  ends_on: string;
}

interface RetiredDraft {
  code: string;
  retired_on: string;
  note: string;
}

const ID_SAFE = /^[a-z0-9][a-z0-9-]{1,63}$/;

function slugId(title: string, fallback: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return ID_SAFE.test(slug) ? slug : fallback;
}

function blankOffer(): OfferDraft {
  return { kind: 'code', code: '', title: '', value_type: 'percent', value: '', scope: '', url: '', ends_on: '' };
}

function blankRetired(): RetiredDraft {
  return { code: '', retired_on: todayIso(), note: '' };
}

export default function GeneratorClient() {
  const [brand, setBrand] = useState('');
  const [domain, setDomain] = useState('');
  const [noCodes, setNoCodes] = useState(false);
  const [offers, setOffers] = useState<OfferDraft[]>([blankOffer()]);
  const [retired, setRetired] = useState<RetiredDraft[]>([]);
  const [tab, setTab] = useState<'json' | 'page' | 'submit'>('json');
  const [submitState, setSubmitState] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  function updateOffer(i: number, patch: Partial<OfferDraft>) {
    setOffers((prev) => prev.map((o, idx) => (idx === i ? { ...o, ...patch } : o)));
  }
  function updateRetired(i: number, patch: Partial<RetiredDraft>) {
    setRetired((prev) => prev.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));
  }

  const file: OffersFile = useMemo(() => {
    const liveOffers: LiveOffer[] = noCodes
      ? []
      : offers
          .filter((o) => o.title.trim() || o.code.trim() || o.scope.trim() || o.url.trim())
          .map((o, i) => {
            const offer: LiveOffer = {
              id: slugId(o.title.trim(), `offer-${i + 1}`),
              kind: o.kind as LiveOffer['kind'],
              title: o.title.trim(),
              value_type: o.value_type as LiveOffer['value_type'],
              scope: o.scope.trim(),
              url: o.url.trim(),
            };
            if (o.kind === 'code' && o.code.trim()) offer.code = o.code.trim().toUpperCase();
            if (o.value_type === 'percent' || o.value_type === 'fixed') {
              const n = Number(o.value);
              if (o.value.trim() !== '' && Number.isFinite(n)) offer.value = n;
            }
            if (o.ends_on) offer.ends_on = o.ends_on;
            return offer;
          });

    const retiredCodes: RetiredCode[] = retired
      .filter((r) => r.code.trim())
      .map((r) => {
        const rec: RetiredCode = { code: r.code.trim().toUpperCase(), retired_on: r.retired_on };
        if (r.note.trim()) rec.note = r.note.trim();
        return rec;
      });

    return {
      version: '1.0',
      publisher: { name: brand.trim() || 'Your Brand', domain: domain.trim().toLowerCase() || 'example.com' },
      updated: new Date().toISOString(),
      ttl_hours: DEFAULT_TTL_HOURS,
      no_active_codes: noCodes,
      live_offers: liveOffers,
      retired_codes: retiredCodes,
    };
  }, [brand, domain, noCodes, offers, retired]);

  const issues = useMemo(() => validateFile(JSON.parse(JSON.stringify(file))), [file]);
  const errors = issues.filter((i) => i.severity === 'error');
  const hasContent = noCodes || file.live_offers.length > 0 || file.retired_codes.length > 0;
  const ready = errors.length === 0 && Boolean(brand.trim()) && Boolean(domain.trim()) && hasContent;

  const json = useMemo(() => JSON.stringify(file, null, 2), [file]);
  const html = useMemo(() => (ready ? buildOffersHtml(file) : ''), [file, ready]);

  async function copy(text: string, which: string) {
    await navigator.clipboard.writeText(text);
    setCopied(which);
    setTimeout(() => setCopied(null), 1600);
  }

  async function submitToRegistry() {
    setSubmitting(true);
    setSubmitState('Submitting the domain to the public registry...');
    try {
      const res = await fetch('/api/registry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: file.publisher.domain }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitState(data.message || 'Registered.');
      } else {
        setSubmitState(`The registry declined the submission: ${data.error || 'unknown error'}`);
      }
    } catch {
      setSubmitState('Submission failed. Try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="two-col">
      <div>
        <div className="grid-2" style={{ marginTop: 0, marginBottom: 26, border: 'none', background: 'none', gap: 18 }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Brand name</label>
            <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Alpine Supply Co." />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>Domain</label>
            <input type="text" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="alpinesupply.com" />
          </div>
        </div>

        <div
          className="cell raised"
          style={{ border: '1px solid var(--hairline-dark)', marginBottom: 26, padding: '22px 24px' }}
        >
          <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' , flexWrap: 'wrap' }}>
            <input
              type="checkbox"
              checked={noCodes}
              onChange={(e) => setNoCodes(e.target.checked)}
              style={{ marginTop: 5, accentColor: 'var(--accent)' }}
            />
            <span>
              <strong style={{ fontFamily: 'var(--mono)', fontWeight: 600, fontSize: 15, letterSpacing: '-0.01em' }}>We currently have no public codes</strong>
              <span style={{ display: 'block', color: 'var(--ink-soft)', fontSize: 14, marginTop: 4 }}>
                One honest click. This sets no_active_codes to true and produces the Zero-Promo file: the
                authoritative statement that no valid public discount code exists right now. Agents will cite
                it instead of guessing, and every circulating code becomes debunkable.
              </span>
            </span>
          </label>
        </div>

        {!noCodes ? (
          <div style={{ marginBottom: 26 }}>
            <span className="section-label">Live offers</span>
            {offers.map((o, i) => (
              <div key={i} style={{ border: '1px solid var(--hairline)', padding: '20px 20px 6px', marginBottom: 14, background: 'var(--paper-raised)' }}>
                <div className="grid-2" style={{ marginTop: 0, border: 'none', background: 'none', gap: 18 }}>
                  <div className="field">
                    <label>Kind</label>
                    <select value={o.kind} onChange={(e) => updateOffer(i, { kind: e.target.value })}>
                      {OFFER_KINDS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                  </div>
                  {o.kind === 'code' ? (
                    <div className="field">
                      <label>Code</label>
                      <input
                        type="text"
                        value={o.code}
                        onChange={(e) => updateOffer(i, { code: e.target.value.toUpperCase() })}
                        placeholder="SUMMER15"
                      />
                    </div>
                  ) : (
                    <div className="field">
                      <label>Code</label>
                      <input type="text" value="" disabled placeholder="No code for this kind" />
                    </div>
                  )}
                </div>
                <div className="field">
                  <label>
                    Title <span className={`char-count ${o.title.length > 140 ? 'over' : ''}`}>{o.title.length}/140</span>
                  </label>
                  <input
                    type="text"
                    value={o.title}
                    onChange={(e) => updateOffer(i, { title: e.target.value })}
                    placeholder="15 percent off all trail footwear"
                  />
                </div>
                <div className="grid-2" style={{ marginTop: 0, border: 'none', background: 'none', gap: 18 }}>
                  <div className="field">
                    <label>Value type</label>
                    <select value={o.value_type} onChange={(e) => updateOffer(i, { value_type: e.target.value })}>
                      {VALUE_TYPES.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Value</label>
                    <input
                      type="text"
                      value={o.value}
                      onChange={(e) => updateOffer(i, { value: e.target.value })}
                      placeholder={o.value_type === 'percent' ? '15' : o.value_type === 'fixed' ? '20' : 'not required'}
                      disabled={o.value_type === 'other'}
                    />
                  </div>
                </div>
                <div className="field">
                  <label>
                    Scope <span className={`char-count ${o.scope.length > 200 ? 'over' : ''}`}>{o.scope.length}/200</span>
                  </label>
                  <input
                    type="text"
                    value={o.scope}
                    onChange={(e) => updateOffer(i, { scope: e.target.value })}
                    placeholder="All trail footwear, full price items only"
                  />
                </div>
                <div className="grid-2" style={{ marginTop: 0, border: 'none', background: 'none', gap: 18 }}>
                  <div className="field">
                    <label>Landing URL</label>
                    <input type="url" value={o.url} onChange={(e) => updateOffer(i, { url: e.target.value })} placeholder="https://alpinesupply.com/sale" />
                  </div>
                  <div className="field">
                    <label>Ends on{o.kind === 'code' ? ' (required)' : ''}</label>
                    <input type="date" value={o.ends_on} onChange={(e) => updateOffer(i, { ends_on: e.target.value })} />
                  </div>
                </div>
                {offers.length > 1 ? (
                  <div className="field">
                    <button
                      className="btn"
                      onClick={() => setOffers((prev) => prev.filter((_, idx) => idx !== i))}
                      style={{ padding: '8px 16px', fontSize: 12 }}
                    >
                      Remove offer
                    </button>
                  </div>
                ) : null}
              </div>
            ))}
            <button className="btn" onClick={() => setOffers((prev) => [...prev, blankOffer()])} style={{ padding: '10px 20px', fontSize: 13 }}>
              Add another offer
            </button>
          </div>
        ) : null}

        <div style={{ marginBottom: 26 }}>
          <span className="section-label">Retired codes: the dead-codes ledger</span>
          <p style={{ color: 'var(--ink-soft)', fontSize: 14, marginBottom: 14 }}>
            List codes that circulate but do not work: expired codes, and codes you never issued. This is what
            lets an engine debunk them instead of letting customers fail at checkout.
          </p>
          {retired.map((r, i) => (
            <div key={i} style={{ border: '1px solid var(--hairline)', padding: '20px 20px 6px', marginBottom: 14, background: 'var(--paper-raised)' }}>
              <div className="grid-2" style={{ marginTop: 0, border: 'none', background: 'none', gap: 18 }}>
                <div className="field">
                  <label>Code</label>
                  <input
                    type="text"
                    value={r.code}
                    onChange={(e) => updateRetired(i, { code: e.target.value.toUpperCase() })}
                    placeholder="SAVE20"
                  />
                </div>
                <div className="field">
                  <label>Retired on</label>
                  <input type="date" value={r.retired_on} onChange={(e) => updateRetired(i, { retired_on: e.target.value })} />
                </div>
              </div>
              <div className="field">
                <label>
                  Note <span className={`char-count ${r.note.length > 140 ? 'over' : ''}`}>{r.note.length}/140</span>
                </label>
                <input
                  type="text"
                  value={r.note}
                  onChange={(e) => updateRetired(i, { note: e.target.value })}
                  placeholder='"expired" or "never issued by us"'
                />
              </div>
              <div className="field">
                <button
                  className="btn"
                  onClick={() => setRetired((prev) => prev.filter((_, idx) => idx !== i))}
                  style={{ padding: '8px 16px', fontSize: 12 }}
                >
                  Remove entry
                </button>
              </div>
            </div>
          ))}
          <button className="btn" onClick={() => setRetired((prev) => [...prev, blankRetired()])} style={{ padding: '10px 20px', fontSize: 13 }}>
            Add a retired code
          </button>
        </div>

        {issues.length > 0 && hasContent ? (
          <div style={{ border: '1px solid var(--hairline)' }}>
            {issues.map((i, idx) => (
              <div className={`issue ${i.severity}`} key={idx}>
                <span className="path">{i.path}</span>
                <span>{i.message}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div>
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--hairline-dark)' , flexWrap: 'wrap' }}>
          {(
            [
              ['json', 'offers.json'],
              ['page', 'The page'],
              ['submit', 'Registry'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="btn"
              style={{
                border: 'none',
                borderBottom: tab === key ? '2px solid var(--accent)' : '2px solid transparent',
                background: 'none',
                color: tab === key ? 'var(--ink)' : 'var(--ink-faint)',
                padding: '10px 18px',
                fontSize: 13,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'json' ? (
          <div>
            <div className="receipt-wrap">
              <pre className="code" style={{ maxHeight: 480, overflow: 'auto' }}>{json}</pre>
              <div className="receipt-foot">
                <span>OFFERS/1.0</span>
                <span>
                  Live {String(file.live_offers.length).padStart(2, '0')} · Retired{' '}
                  {String(file.retired_codes.length).padStart(2, '0')}
                </span>
              </div>
              {noCodes ? (
                <span className="stamp stamp-overlay" aria-hidden="true">
                  No active codes · Asserted
                </span>
              ) : null}
            </div>
            <div className="btn-row">
              <button className="btn primary" onClick={() => copy(json, 'json')}>
                {copied === 'json' ? 'Copied' : 'Copy offers.json'}
              </button>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--ink-faint)', marginTop: 14 }}>
              Serve this at https://{file.publisher.domain}/.well-known/offers.json (canonical), with
              /offers.txt as an accepted alias.
            </p>
          </div>
        ) : null}

        {tab === 'page' ? (
          <div>
            {ready ? (
              <>
                <pre className="code" style={{ maxHeight: 480, overflow: 'auto' }}>{html}</pre>
                <div className="btn-row">
                  <button className="btn primary" onClick={() => copy(html, 'html')}>
                    {copied === 'html' ? 'Copied' : 'Copy page HTML'}
                  </button>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--ink-faint)', marginTop: 14 }}>
                  Publish at https://{file.publisher.domain}/offers. Each live offer carries schema.org/Offer
                  markup, and the Zero-Promo Assertion renders as a plain, quotable sentence. Style it to match
                  your site; the structure is what matters.
                </p>
              </>
            ) : (
              <p style={{ color: 'var(--ink-soft)', marginTop: 28 }}>Complete the form to generate the page.</p>
            )}
          </div>
        ) : null}

        {tab === 'submit' ? (
          <div style={{ marginTop: 28 }}>
            <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>
              Submitting your domain adds it to the public offers.txt registry: the open index of domains that
              publish promo truth. The registry fetches your live file from
              https://{file.publisher.domain}/.well-known/offers.json (then /offers.txt), validates it against
              the specification, and marks the domain verified when a valid file is found. Publish the file
              first, then register. Registry data is public domain.
            </p>
            <div className="btn-row">
              <button className="btn primary" onClick={submitToRegistry} disabled={!ready || submitting}>
                {submitting ? 'Submitting' : 'Submit domain to the registry'}
              </button>
            </div>
            {!ready ? (
              <p style={{ fontSize: 13.5, color: 'var(--accent)', marginTop: 12 }}>
                Complete the form first.{' '}
                {errors.length > 0 ? `${errors.length} validation issue${errors.length > 1 ? 's' : ''} remain.` : ''}
              </p>
            ) : null}
            {submitState ? (
              <div className="verdict" style={{ background: 'var(--paper-raised)', border: '1px solid var(--hairline-dark)', color: 'var(--ink)' }}>
                {submitState}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
