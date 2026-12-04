'use client';

import { FormEvent, useState } from 'react';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';
import { BUDGET_OPTIONS } from '@/data/marketing-data';
import { SocialIconsList } from '@/components/icons/OrisaIcons';

export function ContactFormSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [businessType, setBusinessType] = useState('Startup / Growth Brand');
  const [service, setService] = useState('Digital Marketing & Paid Ads');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company: `${company || 'N/A'} (${businessType} · ${service})`,
          budget,
          message,
          source: `Contact Page (${businessType} - ${service})`,
        }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setFeedback({ ok: res.ok && data.ok, text: data.message });
      if (res.ok && data.ok) {
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch {
      setFeedback({ ok: false, text: 'Network error while submitting. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="pt-40 pb-40 lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                  Direct Channels
                </span>
                <h2 className="h4 fw-600 mb-3">Let’s Talk About Your Growth Roadmap</h2>
                <p className="fz-font-md neutral-500 mb-4" style={{ lineHeight: 1.65 }}>
                  Whether you are launching your first paid acquisition funnel, scaling organic SEO, building a high-converting website or ecommerce store, or automating workflows—we reply within 1 business day.
                </p>

                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="p-3 rounded-3 bg-neutral-0 border-100">
                    <span className="fz-font-label text-uppercase neutral-500 d-block mb-1">Phone &amp; WhatsApp</span>
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                      <a href={`tel:${siteConfig.phoneTel}`} className="h6 fw-600 neutral-900 text-decoration-none mb-0">
                        {siteConfig.phoneDisplay}
                      </a>
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none"
                      >
                        WhatsApp →
                      </a>
                    </div>
                  </div>
                  <div className="p-3 rounded-3 bg-neutral-0 border-100">
                    <span className="fz-font-label text-uppercase neutral-500 d-block mb-1">Email</span>
                    <a href={`mailto:${siteConfig.email}`} className="h6 fw-600 neutral-900 text-decoration-none">
                      {siteConfig.email}
                    </a>
                  </div>
                  <div className="p-3 rounded-3 bg-neutral-0 border-100">
                    <span className="fz-font-label text-uppercase neutral-500 d-block mb-1">Working Hours</span>
                    <p className="h6 fw-600 neutral-900 mb-0">{siteConfig.businessHours.display}</p>
                  </div>
                  <div className="p-3 rounded-3 bg-neutral-0 border-100">
                    <span className="fz-font-label text-uppercase neutral-500 d-block mb-1">Office</span>
                    <p className="fz-font-md neutral-900 mb-1">{siteConfig.address.formatted}</p>
                    <p className="fz-font-label theme-primary mb-0">
                      Serving {siteConfig.serviceCities.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <SocialIconsList variant="offcanvas" />
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 h-100">
              <span className="category-tag mb-3">
                <span className="dot" /> Free Growth &amp; Tech Audit
              </span>
              <h2 className="h4 fw-600 mb-2">Request a Custom Proposal</h2>
              <p className="fz-font-md neutral-500 mb-4">
                Share your goals, channels, and target timeline for a clear, actionable growth plan.
              </p>

              <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contact-name" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="form-control py-2 px-3 rounded-3"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="contact-email" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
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
                    <label htmlFor="contact-company" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                      Brand / Website URL
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="https://yourbrand.com"
                      className="form-control py-2 px-3 rounded-3"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="contact-service" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                      Primary Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="form-select py-2 px-3 rounded-3"
                    >
                      <option value="Digital Marketing & Paid Ads">Digital Marketing &amp; Google / Meta Ads</option>
                      <option value="SEO & Content Growth">SEO &amp; Organic Search Growth</option>
                      <option value="Website & Ecommerce Development">Website Design &amp; Ecommerce Development</option>
                      <option value="Software, SaaS & Mobile Apps">Software, SaaS &amp; Mobile App Development</option>
                      <option value="AI Business Automation">AI Business Automation &amp; CRM Workflows</option>
                    </select>
                  </div>
                </div>

                <div className="row g-3">
                  <div className="col-md-12">
                    <label htmlFor="contact-business-type" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                      Business Stage
                    </label>
                    <select
                      id="contact-business-type"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="form-select py-2 px-3 rounded-3"
                    >
                      <option value="Small Business">Small Business</option>
                      <option value="Startup / Growth Brand">Startup / Growth Brand</option>
                      <option value="Ecommerce / D2C Store">Ecommerce / D2C Store</option>
                      <option value="B2B / SaaS / Enterprise">B2B / SaaS / Enterprise</option>
                    </select>
                  </div>
                  <div className="col-md-12">
                    <label htmlFor="contact-budget" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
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
                  <label htmlFor="contact-message" className="fz-font-label fw-600 text-uppercase mb-1 d-block">
                    Project Scope &amp; Goals
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your target leads, ecommerce goals, SEO needs, or automation workflow..."
                    className="form-control py-3 px-3 rounded-3 orisa-contact-textarea"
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

                <div className="pt-2">
                  <button type="submit" disabled={submitting} className="at-btn border-0">
                    <span>
                      <span className="text-1">{submitting ? 'Submitting Request...' : 'Send Growth Inquiry'}</span>
                      <span className="text-2">{submitting ? 'Submitting Request...' : 'Send Growth Inquiry'}</span>
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
