'use client';

import { useState } from 'react';
import { validateFile, type ValidationIssue } from '@/lib/spec';

const STARTER = `{
  "version": "1.0",
  "publisher": { "name": "Your Brand", "domain": "example.com" },
  "updated": "2026-07-30T09:00:00Z",
  "ttl_hours": 24,
  "no_active_codes": true,
  "live_offers": [],
  "retired_codes": []
}`;

export default function ValidatorClient() {
  const [text, setText] = useState(STARTER);
  const [issues, setIssues] = useState<ValidationIssue[] | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [domain, setDomain] = useState('');
  const [domainResult, setDomainResult] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  function run() {
    setParseError(null);
    try {
      const parsed = JSON.parse(text);
      setIssues(validateFile(parsed));
    } catch (e) {
      setIssues(null);
      setParseError(e instanceof Error ? e.message : 'Invalid JSON');
    }
  }

  async function checkDomain() {
    const d = domain.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    if (!d) return;
    setChecking(true);
    setDomainResult(null);
    try {
      const res = await fetch(`/api/check?domain=${encodeURIComponent(d)}`);
      const data = await res.json();
      setDomainResult(data.summary || 'No result.');
      if (data.file) {
        setText(JSON.stringify(data.file, null, 2));
        setIssues(validateFile(data.file));
      }
    } catch {
      setDomainResult('The check request failed. Try again.');
    } finally {
      setChecking(false);
    }
  }

  const errors = (issues || []).filter((i) => i.severity === 'error');
  const warnings = (issues || []).filter((i) => i.severity === 'warning');

  return (
    <div className="two-col">
      <div>
        <div className="field">
          <label>offers.json</label>
          <textarea rows={22} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
        </div>
        <button className="btn primary" onClick={run}>
          Validate file
        </button>
      </div>
      <div>
        <div className="field">
          <label>Or check a live domain</label>
          <div style={{ display: 'flex', gap: 10 , flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="example.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && checkDomain()}
            />
            <button className="btn" onClick={checkDomain} disabled={checking} style={{ whiteSpace: 'nowrap' }}>
              {checking ? 'Checking' : 'Check domain'}
            </button>
          </div>
          <p className="hint">
            Fetches https://domain/.well-known/offers.json, falling back to /offers.txt, and validates it
            against the specification.
          </p>
        </div>

        {domainResult ? (
          <div className="verdict" style={{ background: 'var(--paper-raised)', border: '1px solid var(--hairline-dark)', color: 'var(--ink)' }}>
            {domainResult}
          </div>
        ) : null}

        {parseError ? <div className="verdict fail">JSON parse error: {parseError}</div> : null}

        {issues !== null && !parseError ? (
          errors.length === 0 ? (
            <div className="verdict pass">
              VALID · This file conforms to OFFERS/1.0.
              {warnings.length > 0 ? ` ${warnings.length} advisory note${warnings.length > 1 ? 's' : ''} below.` : ''}
            </div>
          ) : (
            <div className="verdict fail">
              INVALID · {errors.length} error{errors.length > 1 ? 's' : ''} against OFFERS/1.0.
            </div>
          )
        ) : null}

        {issues && issues.length > 0 ? (
          <div style={{ marginTop: 20, border: '1px solid var(--hairline)' }}>
            {issues.map((i, idx) => (
              <div className={`issue ${i.severity}`} key={idx}>
                <span className="path">{i.path}</span>
                <span>{i.message}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
