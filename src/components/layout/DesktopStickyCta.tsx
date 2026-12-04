'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite } from '@/components/common/SiteProvider';

export function DesktopStickyCta() {
  const { navigateTo } = useSite();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || pathname === '/free-seo-audit') return null;

  return (
    <Link
      href="/free-seo-audit"
      className="orisa-desktop-sticky-cta d-none d-md-inline-flex text-decoration-none"
      onClick={(e) => {
        e.preventDefault();
        navigateTo('/free-seo-audit');
      }}
    >
      <span>Free SEO Audit</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
