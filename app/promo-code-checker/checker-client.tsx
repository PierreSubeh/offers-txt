'use client';

import { useEffect, useMemo, useState } from 'react';

type Verdict =
  | 'live'
  | 'live_private'
  | 'live_expired'
  | 'live_not_started'
  | 'retired'
  | 'no_public_codes'
  | 'not_listed'
  | 'no_file'
  | 'unreachable';

interface CheckResult {
  verdict: Verdict;
  host: string;
  code: string;
  headline: string;
  detail: string;
  source?: string;
  updated?: string;
  offer?: { title?: string; scope?: string; ends_on?: string; starts_on?: string; url?: string };
  retired?: { retired_on?: string; note?: string };
  notes: string[];
}

const STAMPS: Record<Verdict, { text: string; tone: string }> = {
  live: { text: 'Listed by the store', tone: '' },
  live_private: { text: 'Private code · Matches', tone: '' },
  live_expired: { text: 'Listed · End date passed', tone: 'brass' },
  live_not_started: { text: 'Listed · Not started', tone: 'brass' },
  retired: { text: 'No longer works', tone: 'retired' },
  no_public_codes: { text: 'No active codes · Asserted', tone: '' },
  not_listed: { text: 'Not on the store list', tone: 'brass' },
  no_file: { text: 'No official list', tone: 'muted' },
  unreachable: { text: 'Store unreachable', tone: 'muted' },
};

type Answers = Record<string, string>;

const QUESTIONS: { id: string; q: string; options: [string, string][] }[] = [
  {
    id: 'source',
    q: 'Where did the code come from?',
    options: [
      ['store', 'The store (email, account, receipt)'],
      ['social', 'Influencer, friend or social post'],
      ['coupon_site', 'A coupon website'],
      ['extension', 'A browser extension'],
      ['ai', 'An AI chatbot'],
      ['unknown', 'Not sure'],
    ],
  },
  {
    id: 'message',
    q: 'What did checkout say?',
    options: [
      ['invalid', 'Invalid, not valid, or not found'],
      ['expired', 'Expired'],
      ['not_eligible', 'Does not apply to these items'],
      ['minimum', 'Minimum not met'],
      ['combine', 'Cannot be combined'],
      ['used', 'Already used'],
      ['nothing', 'Accepted, but the price did not change'],
      ['unknown', 'Something else'],
    ],
  },
  {
    id: 'customer',
    q: 'Have you ordered from this store before?',
    options: [
      ['first', 'No, this is my first order'],
      ['returning', 'Yes'],
      ['unknown', 'Not sure'],
    ],
  },
  {
    id: 'sale',
    q: 'Is anything in your cart on sale or clearance?',
    options: [
      ['yes', 'Yes'],
      ['no', 'No'],
      ['unknown', 'Not sure'],
    ],
  },
  {
    id: 'auto',
    q: 'Is another discount already applied, or is a sitewide sale running?',
    options: [
      ['yes', 'Yes'],
      ['no', 'No'],
      ['unknown', 'Not sure'],
    ],
  },
  {
    id: 'used',
    q: 'Has this code been used before, by you or on your account?',
    options: [
      ['yes', 'Yes'],
      ['no', 'No'],
      ['unknown', 'Not sure'],
    ],
  },
  {
    id: 'signin',
    q: 'Are you signed in with the email address the code was sent to?',
    options: [
      ['yes', 'Yes'],
      ['no', 'No, or checking out as a guest'],
      ['na', 'The code was not sent to me'],
    ],
  },
  {
    id: 'region',
    q: 'Are you shopping from a different country, or the store site for another region?',
    options: [
      ['yes', 'Yes'],
      ['no', 'No'],
    ],
  },
];

interface Cause {
  id: string;
  title: string;
  why: string;
  verify: string;
  score: (a: Answers) => number;
}

const CAUSES: Cause[] = [
  {
    id: 'never_issued',
    title: 'The store may never have issued this code',
    why: 'Coupon sites, extensions and chatbots can list codes that were guessed, copied from another store, or invented. Only the store can say whether a code was ever real.',
    verify: 'Look for an official promo codes page on the store’s own website, or ask the store’s support team directly.',
    score: (a) =>
      ({ ai: 4, coupon_site: 3, extension: 3, unknown: 1 }[a.source] ?? 0) + (a.message === 'invalid' ? 2 : 0),
  },
  {
    id: 'expired',
    title: 'The code has expired',
    why: 'Most codes run for a set period. Codes keep circulating online long after they end, and lists are rarely cleaned up.',
    verify: 'Find the original email or post and check the end date in the small print.',
    score: (a) =>
      (a.message === 'expired' ? 6 : a.message === 'invalid' ? 1 : 0) + ({ coupon_site: 2, social: 2, store: 1 }[a.source] ?? 0),
  },
  {
    id: 'new_customer',
    title: 'It is for first orders or new customers only',
    why: 'Welcome codes are commonly limited to a first order, often checked against your email address or account.',
    verify: 'Read the terms of the welcome offer. If you have ordered before, the store may offer a different code to returning customers.',
    score: (a) => (a.customer === 'returning' ? 3 : 0) + (a.customer === 'returning' && ['invalid', 'not_eligible'].includes(a.message) ? 1 : 0),
  },
  {
    id: 'sale_excluded',
    title: 'Sale items or certain brands are excluded',
    why: 'Many codes apply to full price items only, or exclude specific brands, gift cards or categories.',
    verify: 'Remove sale items from the cart and try again, then check the exclusions in the code’s terms.',
    score: (a) => (a.sale === 'yes' ? 3 : 0) + (a.message === 'not_eligible' ? 3 : 0) + (a.message === 'nothing' && a.sale === 'yes' ? 1 : 0),
  },
  {
    id: 'minimum',
    title: 'The order is below the minimum spend',
    why: 'Some codes only work above a set order value, and the minimum is often counted before tax and shipping, or after other discounts.',
    verify: 'Check the minimum in the terms and compare it to your subtotal after any other discounts.',
    score: (a) => (a.message === 'minimum' ? 6 : 0),
  },
  {
    id: 'one_use',
    title: 'It is one use per customer and has been used',
    why: 'Single use and one per customer codes stop working after the first order, including orders that were later cancelled on some stores.',
    verify: 'Check your past orders for the code. If an order was cancelled, ask support whether the code can be reset.',
    score: (a) => (a.used === 'yes' ? 4 : 0) + (a.message === 'used' ? 6 : 0),
  },
  {
    id: 'stacking',
    title: 'It cannot be combined with another discount',
    why: 'Stores often allow one discount per order. If a sale price or automatic discount is already applied, a code may be refused or may replace the better deal.',
    verify: 'Compare the total with and without the code. Ask support which discounts can combine.',
    score: (a) => (a.auto === 'yes' ? 3 : 0) + (a.message === 'combine' ? 6 : 0) + (a.message === 'nothing' && a.auto === 'yes' ? 2 : 0),
  },
  {
    id: 'account',
    title: 'The code is tied to your email or account',
    why: 'Codes sent in personal emails can be locked to the address they were sent to, and only work when you sign in with it.',
    verify: 'Sign in with the email address the code was sent to, then apply it again.',
    score: (a) => (a.signin === 'no' ? 3 : 0) + (a.signin === 'no' && a.source === 'store' ? 1 : 0),
  },
  {
    id: 'region',
    title: 'The code is for a different country or store site',
    why: 'Stores with several regional sites often issue codes that only work in one country or currency.',
    verify: 'Make sure you are on the store site for the region the code was issued for.',
    score: (a) => (a.region === 'yes' ? 4 : 0),
  },
  {
    id: 'extension',
    title: 'A browser extension changed the code field',
    why: 'Coupon extensions can try other codes at checkout and may leave a different code, or none, in the field.',
    verify: 'Pause shopping extensions, reload checkout, and type the code yourself.',
    score: (a) => (a.source === 'extension' ? 2 : 0) + (a.message === 'nothing' ? 1 : 0),
  },
  {
    id: 'typo',
    title: 'A small typing or copy error',
    why: 'Codes must match exactly. A letter O for a zero, a hidden space from copying, or a missing character is enough to fail.',
    verify: 'Type the code by hand instead of pasting it, and check similar looking characters.',
    score: (a) => (a.message === 'invalid' ? 1.5 : 0.5),
  },
];

function Diagnostic({ intro }: { intro: string }) {
  const [answers, setAnswers] = useState<Answers>({});
  const answered = Object.keys(answers).length;
  const ranked = useMemo(
    () =>
      CAUSES.map((c) => ({ c, s: c.score(answers) }))
        .filter((x) => x.s >= 1)
        .sort((x, y) => y.s - x.s)
        .slice(0, 3),
    [answers]
  );

  return (
    <div className="diag">
      <span className="section-label">
        <span>Why it might not work</span>
        <span className="folio">{answered}/{QUESTIONS.length} answered</span>
      </span>
      <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>{intro}</p>
      {QUESTIONS.map((question) => (
        <div className="diag-q" key={question.id}>
          <fieldset>
            <legend>{question.q}</legend>
            <div className="pill-options">
              {question.options.map(([value, label]) => (
                <label key={value} className={answers[question.id] === value ? 'on' : ''}>
                  <input
                    type="radio"
                    name={`diag-${question.id}`}
                    value={value}
                    checked={answers[question.id] === value}
                    onChange={() => setAnswers((prev) => ({ ...prev, [question.id]: value }))}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ))}

      <div className="receipt perf" style={{ marginTop: 34 }} aria-live="polite">
        <span className="receipt-label">Most likely causes</span>
        {answered === 0 ? (
          <p style={{ color: 'var(--ink-soft)' }}>Answer any of the questions above. The likely causes update as you go.</p>
        ) : ranked.length === 0 ? (
          <p style={{ color: 'var(--ink-soft)' }}>Nothing stands out yet. Answer a few more questions.</p>
        ) : (
          ranked.map(({ c }, i) => (
            <div className="cause" key={c.id}>
              <span className="folio">Cause {String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.why}</p>
                <p>
                  <strong style={{ color: 'var(--accent)' }}>Check:</strong> {c.verify}
                </p>
              </div>
            </div>
          ))
        )}
        <h3 className="fieldset-title" style={{ marginTop: 24 }}>How to confirm with the store</h3>
        <ol className="steps">
          <li>Pause coupon extensions, then enter the code at checkout exactly as written.</li>
          <li>Read the terms in the email, post or receipt the code came from.</li>
          <li>Look for an official promo codes page on the store&apos;s own website, or join its email list for current offers.</li>
          <li>Contact the store&apos;s support with the code and a screenshot of the message. Only the store can confirm a code.</li>
        </ol>
      </div>
    </div>
  );
}

export default function CheckerClient() {
  const [site, setSite] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResult | null>(null);

  async function run(siteValue: string, codeValue: string) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/code-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site: siteValue, code: codeValue }),
      });
      const data = await res.json();
      if (data.result) setResult(data.result as CheckResult);
      else setError(data.error || 'The check did not complete. Try again.');
    } catch {
      setError('The check did not complete. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('site') ?? '';
    const c = params.get('code') ?? '';
    if (s) setSite(s);
    if (c) setCode(c);
    if (s && c) run(s, c);
  }, []);

  const stamp = result ? STAMPS[result.verdict] : null;
  const showDiag = result && result.verdict !== 'retired';

  return (
    <div>
      <form
        className="checker-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (site.trim() && code.trim()) run(site, code);
        }}
      >
        <div className="form-grid">
          <div className="field">
            <label htmlFor="chk-site">Store website</label>
            <input id="chk-site" type="text" value={site} maxLength={253} onChange={(e) => setSite(e.target.value)} placeholder="allbirds.com" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} required />
          </div>
          <div className="field">
            <label htmlFor="chk-code">Promo code</label>
            <input id="chk-code" type="text" value={code} maxLength={64} onChange={(e) => setCode(e.target.value)} placeholder="SAVE20" autoCapitalize="characters" autoCorrect="off" spellCheck={false} required />
          </div>
        </div>
        <div className="btn-row">
          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? 'Checking the store' : 'Check this code'}
          </button>
        </div>
      </form>

      {error ? <div className="verdict fail">{error}</div> : null}

      {result && stamp ? (
        <div className="result-card" aria-live="polite">
          <div className="result-top">
            <span className={`stamp wraps ${stamp.tone}`}>{stamp.text}</span>
            <h2>{result.headline}</h2>
            <p>{result.detail}</p>
          </div>
          <div className="result-rows">
            <div className="row">
              <span>Store</span>
              <span>{result.host}</span>
            </div>
            <div className="row">
              <span>Code</span>
              <span className={result.verdict === 'retired' ? 'code-dead' : ''}>{result.code}</span>
            </div>
            {result.offer?.title ? (
              <div className="row">
                <span>Offer</span>
                <span>{result.offer.title}</span>
              </div>
            ) : null}
            {result.offer?.scope ? (
              <div className="row">
                <span>Terms</span>
                <span>{result.offer.scope}</span>
              </div>
            ) : null}
            {result.offer?.ends_on ? (
              <div className="row">
                <span>Ends</span>
                <span>{result.offer.ends_on}</span>
              </div>
            ) : null}
            {result.retired?.retired_on ? (
              <div className="row">
                <span>Stopped working</span>
                <span>{result.retired.retired_on}</span>
              </div>
            ) : null}
            {result.updated ? (
              <div className="row">
                <span>List updated</span>
                <span>{result.updated.slice(0, 10)}</span>
              </div>
            ) : null}
            {result.source ? (
              <div className="row">
                <span>Source</span>
                <span>{result.source}</span>
              </div>
            ) : null}
          </div>
          <div className="result-notes">
            {result.notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
            <p>
              {result.verdict === 'no_file' || result.verdict === 'unreachable'
                ? 'The checker has not judged this code. Without the store’s own published list, no website can tell you whether it is valid.'
                : 'This answer repeats the store’s own published list. The checker does not try the code at checkout, and it cannot see your cart, your account, or whether a usage limit has been reached.'}
            </p>
          </div>
        </div>
      ) : null}

      {showDiag ? (
        <Diagnostic
          key={`${result.host}-${result.code}`}
          intro={
            result.verdict === 'no_file' || result.verdict === 'unreachable'
              ? 'Without an official list, the reason a code fails has to be narrowed down from the details. Answer what you can.'
              : 'If checkout still refuses the code, these questions narrow down why.'
          }
        />
      ) : null}
    </div>
  );
}
