'use client';

import { getWhatsAppHref, siteConfig } from '@/config/site.config';

export function MobileStickyActions() {
  return (
    <div
      className="orisa-mobile-sticky-cta d-flex d-md-none align-items-center gap-2"
      role="region"
      aria-label="Quick contact actions"
    >
      <a
        href={`tel:${siteConfig.phoneTel}`}
        className="orisa-mobile-cta-btn orisa-mobile-cta-call text-decoration-none"
      >
        Call Now
      </a>
      <a
        href={getWhatsAppHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="orisa-mobile-cta-btn orisa-mobile-cta-whatsapp text-decoration-none"
      >
        WhatsApp Us
      </a>
    </div>
  );
}
