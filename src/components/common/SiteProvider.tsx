'use client';

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { BLOG_ARTICLES, CASE_STUDIES } from '@/data/marketing-data';
import type { ActiveModalState, NavLinkItem, ThemeMode } from '@/types/site';

interface SiteContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isFullMenuOpen: boolean;
  setFullMenuOpen: (open: boolean) => void;
  activeModal: ActiveModalState;
  setActiveModal: (modal: ActiveModalState) => void;
  scrollToSection: (sectionId: string) => void;
  navigateTo: (href: string) => void;
  handleNavAction: (item: NavLinkItem, closeOverlays?: boolean) => void;
}

const THEME_EVENT = 'orisa-theme-change';

const SECTION_ROUTE_FALLBACKS: Record<string, string> = {
  hero: '/',
  services: '/services',
  'case-studies': '/work',
  solutions: '/about#solutions',
  brands: '/about#brands',
  team: '/about#team',
  process: '/about#process',
  blog: '/blog',
  journal: '/blog',
  contact: '/contact',
  'growth-audit': '/contact',
  newsletter: '/#newsletter',
};

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  return 'light';
}

function getServerThemeSnapshot(): ThemeMode {
  return 'light';
}

const LEGACY_HASH_REDIRECTS: Record<string, string> = {
  '/services#seo-services': '/services/seo-services',
  '/services#seo-content-growth': '/services/seo-services',
  '/services#web-development': '/services/website-development',
  '/services#digital-marketing': '/services/google-ads-ppc',
  '/services#performance-marketing': '/services/google-ads-ppc',
  '/services#ai-automation': '/services/ai-automation',
  '/services#marketing-automation': '/services/ai-automation',
  '/work#saas-marketplace': '/work/saas-mrkt',
  '/work#saas-mrkt': '/work/saas-mrkt',
  '/work#tint-studio': '/work/tint-studio-ldn',
  '/work#tint-studio-ldn': '/work/tint-studio-ldn',
  '/work#binoy-fashion': '/work/binoy',
  '/work#binoy': '/work/binoy',
  '/work#blue-stars': '/work/blue-stars',
  '/work#country-bee': '/work/country-bee',
  '/work#west-camp-jaisalmer': '/work/west-camp-jaisalmer',
  '/blog#scaling-paid-ads-roas': '/blog/scaling-paid-ads-roas',
  '/blog#search-intent-organic-pipeline': '/blog/search-intent-organic-pipeline',
  '/blog#landing-page-cro-fixes': '/blog/landing-page-cro-fixes',
  '/blog#local-seo-small-business-aligarh-delhi': '/blog/local-seo-small-business-aligarh-delhi',
  '/blog#ecommerce-saas-ai-automation-noida-mumbai': '/blog/ecommerce-saas-ai-automation-noida-mumbai',
  '/contact#faqs': '/faq',
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const key = `${pathname}${window.location.hash}`;
    const target = LEGACY_HASH_REDIRECTS[key];
    if (target) {
      router.replace(target);
    }
  }, [pathname, router]);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isFullMenuOpen, setFullMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModalState>(null);

  const setTheme = useCallback((_next: ThemeMode) => {
    void _next;
    document.documentElement.setAttribute('data-bs-theme', 'light');
    try {
      window.localStorage.setItem('theme', 'light');
    } catch {
      // Ignore storage errors in private browsing
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme('light');
  }, [setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', 'light');
    try {
      window.localStorage.setItem('theme', 'light');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const scrollToTop = useCallback(() => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const cleanId = sectionId.replace(/^\/?#/, '');
      if (!cleanId) {
        if (pathname !== '/') {
          router.push('/');
        } else {
          scrollToTop();
        }
        return;
      }

      const target = document.getElementById(cleanId);
      if (target) {
        const smoother = ScrollSmoother.get();
        if (smoother) {
          smoother.scrollTo(target, true, 'top top');
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      const fallbackRoute = SECTION_ROUTE_FALLBACKS[cleanId];
      if (fallbackRoute) {
        router.push(fallbackRoute);
      }
    },
    [pathname, router, scrollToTop],
  );

  const navigateTo = useCallback(
    (href: string) => {
      const [rawPath, rawHash] = href.split('#');
      const targetPath = rawPath || '/';
      const hash = rawHash ?? '';

      if (targetPath === pathname) {
        if (hash) {
          scrollToSection(hash);
        } else {
          scrollToTop();
        }
        return;
      }

      router.push(href);
    },
    [pathname, router, scrollToSection, scrollToTop],
  );

  const handleNavAction = useCallback(
    (item: NavLinkItem, closeOverlays = true) => {
      if (closeOverlays) {
        setSidebarOpen(false);
        setFullMenuOpen(false);
        setSearchOpen(false);
      }

      if (item.action === 'theme-light' || item.action === 'theme-dark') {
        setTheme('light');
      } else if (item.action === 'open-audit') {
        setActiveModal({ type: 'audit', source: item.label });
        return;
      } else if (item.action === 'open-case' && item.targetId) {
        const found = CASE_STUDIES.find((c) => c.id === item.targetId);
        if (found) {
          setActiveModal({ type: 'case-study', item: found });
          return;
        }
      } else if (item.action === 'open-article' && item.targetId) {
        const found = BLOG_ARTICLES.find((a) => a.id === item.targetId);
        if (found) {
          setActiveModal({ type: 'article', item: found });
          return;
        }
      }

      navigateTo(item.href);
    },
    [navigateTo, setTheme],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeModal) {
        setActiveModal(null);
      } else if (isSearchOpen) {
        setSearchOpen(false);
      } else if (isSidebarOpen) {
        setSidebarOpen(false);
      } else if (isFullMenuOpen) {
        setFullMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, isSearchOpen, isSidebarOpen, isFullMenuOpen]);

  return (
    <SiteContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isSearchOpen,
        setSearchOpen,
        isSidebarOpen,
        setSidebarOpen,
        isFullMenuOpen,
        setFullMenuOpen,
        activeModal,
        setActiveModal,
        scrollToSection,
        navigateTo,
        handleNavAction,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside a SiteProvider');
  }
  return ctx;
}
