'use client';

import { FormEvent, useState } from 'react';
import { BUDGET_OPTIONS } from '@/data/marketing-data';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';

export function FreeSeoAuditForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [focus, setFocus] = useState('SEO & Google Maps Visibility');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [startedAt] = useState<number>(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ ok: false, text: 'Please enter your full name.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ ok: false, text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: `${website.trim() || 'No URL provided'} | Focus: ${focus}`,
          budget,
          message: notes.trim(),
          source: `Free SEO Audit (${focus})`,
          websiteConfirm: honeypot,
          startedAt,
        }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setFeedback({ ok: res.ok && data.ok, text: data.message });
      if (res.ok && data.ok) {
        setName('');
        setEmail('');
        setPhone('');
        setWebsite('');
        setNotes('');
      }
    } catch {
      setFeedback({ ok: false, text: 'Network error while submitting. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5">
      <span className="category-tag mb-3">
        <span className="dot" /> Free Manual SEO &amp; Website Audit
      </span>
      <h2 className="h4 fw-600 mb-2">Request Your 12-Point Audit Report</h2>
      <p className="fz-font-md neutral-500 mb-4">
        Share your website URL and main growth priority. A technical SEO &amp; conversion specialist reviews your site manually—no automated spam PDFs.
      </p>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" noValidate>
        {/* Honeypot field for bot filtering */}
        <div
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
        >
          <label htmlFor="audit-confirm-field">Leave this field blank</label>
          <input
            id="audit-confirm-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="seo-audit-name" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
              Full Name *
            </label>
            <input
              id="seo-audit-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="form-control py-2 px-3 rounded-3"
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="seo-audit-email" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
              Work Email *
            </label>
            <input
              id="seo-audit-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="form-control py-2 px-3 rounded-3"
            />
          </div>
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="seo-audit-phone" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
              Phone / WhatsApp
            </label>
            <input
              id="seo-audit-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="form-control py-2 px-3 rounded-3"
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="seo-audit-url" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
              Website or GBP URL
            </label>
            <input
              id="seo-audit-url"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://yourbusiness.com"
              className="form-control py-2 px-3 rounded-3"
            />
          </div>
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="seo-audit-focus" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
              Main Growth Priority
            </label>
            <select
              id="seo-audit-focus"
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              className="form-select py-2 px-3 rounded-3"
            >
              <option value="SEO & Google Maps Visibility">SEO &amp; Google Maps Visibility</option>
              <option value="New Website or Speed Upgrade">New Website or Speed Upgrade</option>
              <option value="Google Ads & Lead Generation">Google Ads &amp; Lead Generation</option>
              <option value="Ecommerce Store & ROAS">Ecommerce Store &amp; ROAS</option>
              <option value="AI & WhatsApp CRM Automation">AI &amp; WhatsApp CRM Automation</option>
            </select>
          </div>
          <div className="col-md-6">
            <label htmlFor="seo-audit-budget" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
              Target Monthly Investment
            </label>
            <select
              id="seo-audit-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="form-select py-2 px-3 rounded-3"
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="seo-audit-notes" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
            Keywords, Competitors or Questions
          </label>
          <textarea
            id="seo-audit-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share your main services, competitors, or what isn't converting right now..."
            className="form-control py-2 px-3 rounded-3"
          />
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`p-3 rounded-3 fz-font-md ${
              feedback.ok ? 'bg-neutral-0 border border-success text-success' : 'bg-neutral-0 border border-danger text-danger'
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2">
          <button type="submit" disabled={submitting} className="at-btn border-0">
            <span>
              <span className="text-1">{submitting ? 'Submitting...' : 'Request Free SEO Audit'}</span>
              <span className="text-2">{submitting ? 'Submitting...' : 'Request Free SEO Audit'}</span>
            </span>
          </button>
          <a
            href={getWhatsAppHref('Hi Nexa, I would like a free SEO audit for my website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none"
          >
            Prefer WhatsApp? Chat Now ({siteConfig.phoneDisplay}) →
          </a>
        </div>
      </form>
    </div>
  );
}
