'use client';

import { useState } from 'react';
import type { FaqItem } from '@/types/site';

export function FaqAccordionList({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');

  return (
    <div className="d-flex flex-column gap-3">
      {items.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="bg-neutral-50 border-100 rounded-4 p-4">
            <button
              type="button"
              className="w-100 border-0 bg-transparent text-start d-flex align-items-center justify-content-between gap-3 p-0"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? '' : faq.id)}
            >
              <span className="h6 fw-600 mb-0 neutral-900">{faq.question}</span>
              <span className="theme-primary fw-700 fz-font-xl flex-shrink-0" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <p className="fz-font-md neutral-700 mt-3 mb-0" style={{ lineHeight: 1.7 }}>
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
