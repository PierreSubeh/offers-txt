'use client';

import { useEffect, useMemo, useState } from 'react';
import { validateFile } from '@/lib/spec';
import {
  PLATFORMS,
  PLATFORM_LABELS,
  WAY_PRESETS,
  buildOffersFile,
  buildPageHtml,
  buildPageTitle,
  escapeHtml,
  normalizeDomain,
  platformRendersTitle,
  type PageCode,
  type PageInput,
  type Platform,
  type RetiredEntry,
  type SaveWay,
  type TitleStyle,
} from '@/lib/promo-page';

function blankCode(): PageCode {
  return { code: '', description: '', terms: '', ends_on: '', discount_type: 'percent', value: '', url: '' };
}

function blankRetired(today: string): RetiredEntry {
  return { code: '', retired_on: today, note: '' };
}

type Tab = 'page' | 'preview' | 'json' | 'registry';

const INSTRUCTIONS: Record<Platform, (title: string) => string[]> = {
  shopify: (title) => [
    'In your Shopify admin, open Online Store, then Pages, then Add page.',
    `Use this as the page title: ${title}`,
    'In the content editor, click the Show HTML button, then paste the code. The editor has a 64 KB limit, far more than this page needs.',
    'Save the page, make it visible, and link it from your footer menu (Online Store, then Navigation) so shoppers and search engines can find it.',
    'The editor cleans up pasted HTML. If it removes the script block at the end, the visible page still works: the script only adds FAQ structured data.',
  ],
  wordpress: (title) => [
    'In WordPress, go to Pages, then Add New.',
    `Use this as the page title: ${title}`,
    'Add a Custom HTML block and paste the code into it.',
    'Publish, set a short address such as /promo-codes, and link the page from your footer.',
    'WordPress strips script tags for users without the unfiltered_html capability (on a single site, Administrators and Editors have it). Paste as one of those roles to keep the FAQ structured data.',
  ],
  wix: () => [
    'Add a new page in the Wix editor and name it after the title in the code.',
    'Wix places Embed HTML elements inside an iframe, and search engines may not count framed text as part of your page. Recreate the headings and paragraphs with regular Wix text elements, using the code as your copy.',
    'Copy only the JSON between the script tags and paste it into the page settings: SEO, then Advanced SEO, then Structured Data Markup.',
    'Publish and link the page from your footer.',
  ],
  squarespace: () => [
    'Add a new page, then add a Code block to it.',
    'Paste the code into the Code block and save. Code blocks accept HTML on every plan.',
    'Scripts in Code blocks need a plan that allows JavaScript (Core, Plus, Advanced, Business or Commerce). On other plans the visible page still works; only the FAQ structured data is lost.',
    'Publish and link the page from your footer navigation.',
  ],
  html: () => [
    'Create a page such as /promo-codes/ on your site.',
    'Paste the code inside the body of the page, within your normal site layout.',
    'Add the page to your footer links and your sitemap.',
  ],
};

export default function GeneratorClient() {
  const [today, setToday] = useState('');
  const [brand, setBrand] = useState('');
  const [domain, setDomain] = useState('');
  const [platform, setPlatform] = useState<Platform>('shopify');
  const [titleStyle, setTitleStyle] = useState<TitleStyle>('question');
  const [hasCodes, setHasCodes] = useState(false);
  const [codes, setCodes] = useState<PageCode[]>([blankCode()]);
  const [presetOn, setPresetOn] = useState<Record<string, boolean>>({});
  const [presetDetail, setPresetDetail] = useState<Record<string, { detail: string; url: string }>>({});
  const [customWays, setCustomWays] = useState<SaveWay[]>([]);
  const [retired, setRetired] = useState<RetiredEntry[]>([]);
  const [support, setSupport] = useState('');
  const [updated, setUpdated] = useState('');
  const [linkOffersJson, setLinkOffersJson] = useState(false);
  const [tab, setTab] = useState<Tab>('page');
  const [copied, setCopied] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Dates are set after mount so the static HTML and the browser agree.
  useEffect(() => {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    setToday(iso);
    setUpdated((u) => u || iso);
  }, []);

  const ways: SaveWay[] = useMemo(
    () => [
      ...WAY_PRESETS.filter((p) => presetOn[p.key]).map((p) => ({
        key: p.key,
        label: p.label,
        detail: presetDetail[p.key]?.detail ?? '',
        url: presetDetail[p.key]?.url ?? '',
      })),
      ...customWays,
    ],
    [presetOn, presetDetail, customWays]
  );

  const input: PageInput = useMemo(
    () => ({ brand, domain, platform, titleStyle, hasCodes, codes, ways, retired, support, updated: updated || today, linkOffersJson }),
    [brand, domain, platform, titleStyle, hasCodes, codes, ways, retired, support, updated, today, linkOffersJson]
  );

  const cleanDomain = normalizeDomain(domain);
  const enteredCodes = codes.filter((c) => c.code.trim());
  const missing: string[] = [];
  if (!brand.trim()) missing.push('your brand name');
  if (!cleanDomain) missing.push('your store website');
  if (hasCodes && enteredCodes.length === 0) missing.push('at least one live code (or choose "No public codes right now")');
  const ready = missing.length === 0;

  const title = buildPageTitle(input);
  const html = useMemo(() => (ready ? buildPageHtml(input) : ''), [input, ready]);
  const file = useMemo(() => buildOffersFile(input), [input]);
  const json = useMemo(() => JSON.stringify(file, null, 2), [file]);
  const issues = useMemo(() => validateFile(JSON.parse(json)), [json]);
  const fileErrors = issues.filter((i) => i.severity === 'error');

  const previewDoc = useMemo(() => {
    if (!ready) return '';
    const heading = platformRendersTitle(platform) ? `<h1>${escapeHtml(title)}</h1>` : '';
    return `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Georgia,serif;max-width:680px;margin:24px auto;padding:0 18px;line-height:1.6;color:#1d241f}h1,h2,h3{font-family:Menlo,monospace;line-height:1.25}h1{font-size:26px}h2{font-size:19px;margin-top:28px}h3{font-size:15px}s{color:#8a4b3a}a{color:#14402a}</style></head><body>${heading}${html}</body></html>`;
  }, [html, ready, platform, title]);

  function updateCode(i: number, patch: Partial<PageCode>) {
    setCodes((prev) => prev.map((c, idx) => (idx === i ? { ...c, ...patch } : c)));
  }
  function updateRetired(i: number, patch: Partial<RetiredEntry>) {
    setRetired((prev) => prev.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));
  }
  function updateCustom(i: number, patch: Partial<SaveWay>) {
    setCustomWays((prev) => prev.map((w, idx) => (idx === i ? { ...w, ...patch } : w)));
  }

  async function copy(text: string, which: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied('failed');
    }
  }

  async function submitToRegistry() {
    setSubmitting(true);
    setSubmitState('Checking your site for a published offers.json...');
    try {
      const res = await fetch('/api/registry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: cleanDomain }),
      });
      const data = await res.json();
      setSubmitState(res.ok ? data.message || 'Registered.' : `The registry declined the submission: ${data.error || 'unknown error'}`);
    } catch {
      setSubmitState('Submission failed. Try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="two-col">
      <div>
        <h2 className="fieldset-title">1. Your store</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="g-brand">Brand name</label>
            <input id="g-brand" type="text" value={brand} maxLength={80} onChange={(e) => setBrand(e.target.value)} placeholder="Alpine Supply Co." />
          </div>
          <div className="field">
            <label htmlFor="g-domain">Store website</label>
            <input id="g-domain" type="text" value={domain} maxLength={200} onChange={(e) => setDomain(e.target.value)} placeholder="alpinesupply.com" inputMode="url" autoCapitalize="none" />
          </div>
        </div>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="g-platform">Where will you publish it?</label>
            <select id="g-platform" value={platform} onChange={(e) => setPlatform(e.target.value as Platform)}>
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {PLATFORM_LABELS[p]}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="g-title">Page title</label>
            <select id="g-title" value={titleStyle} onChange={(e) => setTitleStyle(e.target.value as TitleStyle)}>
              <option value="question">Does {brand.trim() || '[Brand]'} Have Promo Codes?</option>
              <option value="official-list">{brand.trim() || '[Brand]'} Promo Codes: Official List</option>
            </select>
          </div>
        </div>

        <h2 className="fieldset-title">2. Do you have public promo codes right now?</h2>
        <p className="fieldset-hint">Public means any shopper may use it. Codes you send privately, such as welcome or win back codes, stay off this page.</p>
        <label className={`choice-row ${!hasCodes ? 'on' : ''}`}>
          <input type="radio" name="g-has" checked={!hasCodes} onChange={() => setHasCodes(false)} />
          <span>
            <strong>No public codes right now</strong>
            <span className="sub">The page says so plainly, then points shoppers to the real ways to save.</span>
          </span>
        </label>
        <label className={`choice-row ${hasCodes ? 'on' : ''}`}>
          <input type="radio" name="g-has" checked={hasCodes} onChange={() => setHasCodes(true)} />
          <span>
            <strong>Yes, we have live public codes</strong>
            <span className="sub">List each code with its terms and end date, so nobody finds a stale one.</span>
          </span>
        </label>

        {hasCodes ? (
          <div style={{ marginTop: 18 }}>
            {codes.map((c, i) => (
              <div className="entry-card" key={i}>
                <div className="entry-head">
                  <span className="folio">Code {String(i + 1).padStart(2, '0')}</span>
                  {codes.length > 1 ? (
                    <button type="button" className="btn small" onClick={() => setCodes((prev) => prev.filter((_, idx) => idx !== i))}>
                      Remove
                    </button>
                  ) : null}
                </div>
                <div className="form-grid thirds">
                  <div className="field">
                    <label htmlFor={`c-code-${i}`}>Code</label>
                    <input id={`c-code-${i}`} type="text" value={c.code} maxLength={32} onChange={(e) => updateCode(i, { code: e.target.value.toUpperCase() })} placeholder="TRAIL15" autoCapitalize="characters" />
                  </div>
                  <div className="field">
                    <label htmlFor={`c-type-${i}`}>Discount</label>
                    <select id={`c-type-${i}`} value={c.discount_type} onChange={(e) => updateCode(i, { discount_type: e.target.value as PageCode['discount_type'] })}>
                      <option value="percent">Percent off</option>
                      <option value="fixed">Amount off</option>
                      <option value="other">Other (free gift, shipping)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor={`c-value-${i}`}>Value</label>
                    <input id={`c-value-${i}`} type="text" inputMode="decimal" value={c.value} disabled={c.discount_type === 'other'} onChange={(e) => updateCode(i, { value: e.target.value })} placeholder={c.discount_type === 'percent' ? '15' : c.discount_type === 'fixed' ? '20' : 'not needed'} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor={`c-desc-${i}`}>What shoppers get</label>
                  <input id={`c-desc-${i}`} type="text" value={c.description} maxLength={140} onChange={(e) => updateCode(i, { description: e.target.value })} placeholder="15 percent off all trail footwear" />
                </div>
                <div className="field">
                  <label htmlFor={`c-terms-${i}`}>Terms</label>
                  <input id={`c-terms-${i}`} type="text" value={c.terms} maxLength={200} onChange={(e) => updateCode(i, { terms: e.target.value })} placeholder="Full price trail shoes only, one use per customer" />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor={`c-end-${i}`}>Ends on</label>
                    <input id={`c-end-${i}`} type="date" value={c.ends_on} onChange={(e) => updateCode(i, { ends_on: e.target.value })} />
                  </div>
                  <div className="field">
                    <label htmlFor={`c-url-${i}`}>Link (optional)</label>
                    <input id={`c-url-${i}`} type="url" value={c.url} onChange={(e) => updateCode(i, { url: e.target.value })} placeholder="https://alpinesupply.com/sale" />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="btn small" onClick={() => setCodes((prev) => [...prev, blankCode()])}>
              Add another code
            </button>
          </div>
        ) : null}

        <h2 className="fieldset-title">3. Real ways to save</h2>
        <p className="fieldset-hint">Pick what you actually offer and describe it in a sentence. Shoppers who find no code are the ones most ready to use these.</p>
        {WAY_PRESETS.map((p) => (
          <div key={p.key}>
            <label className={`choice-row ${presetOn[p.key] ? 'on' : ''}`}>
              <input type="checkbox" checked={Boolean(presetOn[p.key])} onChange={(e) => setPresetOn((prev) => ({ ...prev, [p.key]: e.target.checked }))} />
              <span>
                <strong>{p.label}</strong>
              </span>
            </label>
            {presetOn[p.key] ? (
              <div className="entry-card">
                <div className="field">
                  <label htmlFor={`w-${p.key}`}>Details</label>
                  <input id={`w-${p.key}`} type="text" maxLength={240} value={presetDetail[p.key]?.detail ?? ''} onChange={(e) => setPresetDetail((prev) => ({ ...prev, [p.key]: { detail: e.target.value, url: prev[p.key]?.url ?? '' } }))} placeholder={p.placeholder} />
                </div>
                <div className="field">
                  <label htmlFor={`wu-${p.key}`}>Link (optional)</label>
                  <input id={`wu-${p.key}`} type="url" value={presetDetail[p.key]?.url ?? ''} onChange={(e) => setPresetDetail((prev) => ({ ...prev, [p.key]: { detail: prev[p.key]?.detail ?? '', url: e.target.value } }))} placeholder="https://" />
                </div>
              </div>
            ) : null}
          </div>
        ))}
        {customWays.map((w, i) => (
          <div className="entry-card" key={`custom-${i}`}>
            <div className="entry-head">
              <span className="folio">Your own</span>
              <button type="button" className="btn small" onClick={() => setCustomWays((prev) => prev.filter((_, idx) => idx !== i))}>
                Remove
              </button>
            </div>
            <div className="field">
              <label htmlFor={`cw-l-${i}`}>Name</label>
              <input id={`cw-l-${i}`} type="text" maxLength={80} value={w.label} onChange={(e) => updateCustom(i, { label: e.target.value })} placeholder="Trade in program" />
            </div>
            <div className="field">
              <label htmlFor={`cw-d-${i}`}>Details</label>
              <input id={`cw-d-${i}`} type="text" maxLength={240} value={w.detail} onChange={(e) => updateCustom(i, { detail: e.target.value })} placeholder="Trade in old boots for store credit" />
            </div>
            <div className="field">
              <label htmlFor={`cw-u-${i}`}>Link (optional)</label>
              <input id={`cw-u-${i}`} type="url" value={w.url} onChange={(e) => updateCustom(i, { url: e.target.value })} placeholder="https://" />
            </div>
          </div>
        ))}
        <button type="button" className="btn small" onClick={() => setCustomWays((prev) => [...prev, { key: `custom-${prev.length}`, label: '', detail: '', url: '' }])}>
          Add your own way to save
        </button>

        <h2 className="fieldset-title">4. Codes that no longer work (optional)</h2>
        <p className="fieldset-hint">List expired codes and codes you never issued that still show up on coupon sites. The page strikes them through so shoppers stop trying them.</p>
        {retired.map((r, i) => (
          <div className="entry-card" key={i}>
            <div className="entry-head">
              <span className="folio code-dead">{r.code || 'CODE'}</span>
              <button type="button" className="btn small" onClick={() => setRetired((prev) => prev.filter((_, idx) => idx !== i))}>
                Remove
              </button>
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor={`r-code-${i}`}>Code</label>
                <input id={`r-code-${i}`} type="text" maxLength={32} value={r.code} onChange={(e) => updateRetired(i, { code: e.target.value.toUpperCase() })} placeholder="SAVE20" autoCapitalize="characters" />
              </div>
              <div className="field">
                <label htmlFor={`r-date-${i}`}>Stopped working on</label>
                <input id={`r-date-${i}`} type="date" value={r.retired_on} onChange={(e) => updateRetired(i, { retired_on: e.target.value })} />
              </div>
            </div>
            <div className="field">
              <label htmlFor={`r-note-${i}`}>Note</label>
              <input id={`r-note-${i}`} type="text" maxLength={140} value={r.note} list="retired-notes" onChange={(e) => updateRetired(i, { note: e.target.value })} placeholder="expired, or never issued by us" />
            </div>
          </div>
        ))}
        <datalist id="retired-notes">
          <option value="expired" />
          <option value="never issued by us" />
          <option value="was a one time partner code" />
        </datalist>
        <button type="button" className="btn small" onClick={() => setRetired((prev) => [...prev, blankRetired(today)])}>
          Add a code that no longer works
        </button>

        <h2 className="fieldset-title">5. Finishing details</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="g-support">Support page or email (optional)</label>
            <input id="g-support" type="text" maxLength={200} value={support} onChange={(e) => setSupport(e.target.value)} placeholder="help@alpinesupply.com" />
          </div>
          <div className="field">
            <label htmlFor="g-updated">Last updated</label>
            <input id="g-updated" type="date" value={updated} onChange={(e) => setUpdated(e.target.value)} />
          </div>
        </div>
        <label className={`choice-row ${linkOffersJson ? 'on' : ''}`}>
          <input type="checkbox" checked={linkOffersJson} onChange={(e) => setLinkOffersJson(e.target.checked)} />
          <span>
            <strong>Link to our offers.json</strong>
            <span className="sub">Tick this only after you publish the file from the offers.json tab, or the link will not work.</span>
          </span>
        </label>
      </div>

      <div className="sticky-col">
        <div className="tabs" role="tablist" aria-label="Generated output">
          {(
            [
              ['page', 'Page code'],
              ['preview', 'Preview'],
              ['json', 'offers.json'],
              ['registry', 'Registry'],
            ] as const
          ).map(([key, label]) => (
            <button key={key} type="button" role="tab" className="tab" aria-selected={tab === key} onClick={() => setTab(key)}>
              {label}
            </button>
          ))}
        </div>

        {!ready && (tab === 'page' || tab === 'preview') ? (
          <div className="receipt perf" style={{ marginTop: 28 }}>
            <span className="receipt-label">Waiting on</span>
            <p style={{ color: 'var(--ink-soft)' }}>Add {missing.join(', and ')} to build the page.</p>
          </div>
        ) : null}

        {ready && tab === 'page' ? (
          <div className="tab-panel">
            <div className="receipt-wrap">
              <pre className="code" style={{ maxHeight: 460, overflow: 'auto' }}>{html}</pre>
              <div className="receipt-foot">
                <span>{PLATFORM_LABELS[platform]}</span>
                <span>{hasCodes ? `Codes ${String(enteredCodes.length).padStart(2, '0')}` : 'No public codes'}</span>
              </div>
            </div>
            <div className="btn-row">
              <button type="button" className="btn primary" onClick={() => copy(html, 'html')}>
                {copied === 'html' ? 'Copied' : 'Copy page code'}
              </button>
            </div>
            {copied === 'failed' ? <p className="hint">Copy failed. Select the code above and copy it manually.</p> : null}
            <h3 className="fieldset-title">How to add it on {PLATFORM_LABELS[platform]}</h3>
            <ol className="steps">
              {INSTRUCTIONS[platform](title).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="hint" style={{ marginTop: 16 }}>
              Keep it current: when a code ends, move it to codes that no longer work and change the last updated date.
            </p>
          </div>
        ) : null}

        {ready && tab === 'preview' ? (
          <div className="tab-panel">
            <iframe className="preview-frame" title="Preview of the generated page" sandbox="" srcDoc={previewDoc} />
            <p className="hint" style={{ marginTop: 10 }}>Unstyled preview. On your site the page takes on your theme fonts and colors.</p>
          </div>
        ) : null}

        {tab === 'json' ? (
          <div className="tab-panel">
            <div className="receipt-wrap" style={{ position: 'relative' }}>
              <pre className="code" style={{ maxHeight: 420, overflow: 'auto' }}>{json}</pre>
              <div className="receipt-foot">
                <span>OFFERS/1.0</span>
                <span>
                  Live {String(file.live_offers.length).padStart(2, '0')} · Retired {String(file.retired_codes.length).padStart(2, '0')}
                </span>
              </div>
              {file.no_active_codes && ready ? (
                <span className="stamp stamp-overlay" aria-hidden="true">
                  No active codes · Asserted
                </span>
              ) : null}
            </div>
            <div className="btn-row">
              <button type="button" className="btn primary" onClick={() => copy(json, 'json')}>
                {copied === 'json' ? 'Copied' : 'Copy offers.json'}
              </button>
            </div>
            <p className="hint" style={{ marginTop: 14 }}>
              Optional, and invisible to shoppers. offers.json is the same list as a small file that software can read,
              including this site&apos;s code checker. Serve it at https://{cleanDomain || 'yourstore.com'}/.well-known/offers.json
              (or /offers.txt). Shopify, Wix and Squarespace do not document a way to place files in that folder, so on
              those platforms publish the page alone. It still answers shoppers.
            </p>
            {fileErrors.length > 0 ? (
              <div className="issue-list">
                {fileErrors.map((i, idx) => (
                  <div className="issue error" key={idx}>
                    <span className="path">{i.path}</span>
                    <span>{i.message}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="hint" style={{ color: 'var(--accent)' }}>The file passes the validator.</p>
            )}
          </div>
        ) : null}

        {tab === 'registry' ? (
          <div className="tab-panel">
            <p style={{ color: 'var(--ink-soft)', fontSize: 15, marginTop: 22 }}>
              After offers.json is live on your site, you can add your domain to the public registry. The registry fetches the
              file from your site, checks it, and marks the domain verified. Registry data is public domain.
            </p>
            <div className="btn-row">
              <button type="button" className="btn primary" onClick={submitToRegistry} disabled={!cleanDomain || fileErrors.length > 0 || submitting}>
                {submitting ? 'Checking' : 'Add my domain to the registry'}
              </button>
            </div>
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
