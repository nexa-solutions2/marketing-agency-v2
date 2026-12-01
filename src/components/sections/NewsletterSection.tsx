'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

const NEWSLETTER_PERKS = [
  'Paid media & ROAS benchmarks',
  'CRO & landing page teardowns',
  'Zero spam · 1 email per month',
];

export function NewsletterSection() {
  const { setActiveModal } = useSite();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setFeedback({ ok: res.ok && data.ok, text: data.message });
      if (res.ok && data.ok) {
        setEmail('');
      }
    } catch {
      setFeedback({ ok: false, text: 'Unable to subscribe right now. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="home-3-section-12 pt-40 pb-35 lg:px-10">
      <div className="container">
        <div className="box-newsletter orisa-newsletter-shell bg-neutral-50 border-100 rounded-2">
          <div className="orisa-newsletter-glow" aria-hidden="true" />
          <div className="row g-4 g-lg-5 align-items-center position-relative">
            <div className="col-lg-7">
              <div className="d-inline-flex align-items-center gap-2 mb-3">
                <span className="at-btn common-black bg-transparent rounded-0 p-0">
                  <span className="text-uppercase">
                    <span className="text-1">Newsletter</span>
                    <span className="text-2">Newsletter</span>
                  </span>
                  <i>
                    <ArrowRightDoubleIcon />
                  </i>
                </span>
              </div>

              <h2 className="orisa-newsletter-title mb-3">
                Stay ahead of what&apos;s converting now.
              </h2>
              <p className="orisa-newsletter-copy mb-4">
                Actionable paid acquisition playbooks, technical SEO shifts, and conversion experiments straight from our client campaigns—no fluff.
              </p>

              <ul className="orisa-newsletter-perks list-unstyled mb-0">
                {NEWSLETTER_PERKS.map((perk) => (
                  <li key={perk} className="orisa-newsletter-perk">
                    <span className="orisa-newsletter-perk-dot" aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-5">
              <div className="orisa-newsletter-card bg-neutral-0 border-100">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <span className="orisa-newsletter-card-kicker">Join 18K+ Growth Leaders</span>
                  <span className="orisa-newsletter-card-tag">Free</span>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <label htmlFor="newsletter-email" className="visually-hidden">
                    Work or personal email address
                  </label>
                  <div className="orisa-newsletter-input-wrap">
                    <input
                      id="newsletter-email"
                      placeholder="you@company.com"
                      type="email"
                      required
                      autoComplete="email"
                      aria-label="Email address for newsletter"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="orisa-newsletter-input"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-label="Subscribe to newsletter"
                      className="orisa-newsletter-submit"
                    >
                      <span>{submitting ? 'Joining...' : 'Subscribe'}</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M9.33333 3.33301L14 7.99967M14 7.99967L9.33333 12.6663M14 7.99967H2"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {feedback && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`orisa-newsletter-feedback mb-0 mt-3 ${
                        feedback.ok ? 'is-success' : 'is-error'
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}
                </form>

                <p className="orisa-newsletter-legal mb-0 mt-3">
                  By subscribing, you agree to our{' '}
                  <Link
                    href="/#newsletter"
                    className="orisa-newsletter-legal-link"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveModal({ type: 'legal', title: 'Term & Conditions' });
                    }}
                  >
                    Terms &amp; Conditions
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
