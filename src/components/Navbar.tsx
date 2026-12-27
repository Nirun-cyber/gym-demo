import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#242424] bg-[#090909]/96 backdrop-blur-xs'
            : 'border-b border-transparent bg-gradient-to-b from-[#090909]/80 via-[#090909]/35 to-transparent'
        }`}
      >
        <div className="site-header-inner mx-auto flex h-[68px] max-w-[1440px] items-center justify-between pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] sm:h-[72px] sm:px-6 md:px-8 lg:h-[82px] lg:px-12">
          {/* Left wordmark */}
          <a
            href="#home"
            aria-label={`${siteConfig.brand.name} — Back to top`}
            className="inline-flex min-h-[44px] shrink-0 items-center"
          >
            <BrandMark />
          </a>

          {/* Center navigation links */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    data-active={activeId === item.id ? 'true' : 'false'}
                    className={`nav-link min-h-[44px] text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors ${
                      activeId === item.id
                        ? 'text-[#F5F5F5]'
                        : 'text-[#F5F5F5]/78 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#membership"
              className="hidden min-h-[44px] items-center justify-center bg-[#CAFF33] px-5 py-2.5 text-[0.78rem] font-extrabold tracking-[0.1em] text-[#090909] uppercase transition-colors duration-200 hover:bg-[#D8FF63] lg:inline-flex"
            >
              Join Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F5F5]/22 bg-[#090909]/60 text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[80] overflow-hidden lg:hidden ${
          mobileOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/75 transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Drawer panel */}
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-[340px] flex-col border-l border-[#242424] bg-[#090909] pt-[max(1.25rem,env(safe-area-inset-top))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-[max(1.25rem,env(safe-area-inset-bottom))] pl-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#1E1E1E] pb-4">
            <BrandMark size="sm" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center border border-[#2C2C2C] text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile menu links" className="mt-4 flex-1 overflow-y-auto">
            <ul className="divide-y divide-[#1A1A1A]">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[50px] items-center justify-between py-3 text-[1.65rem] leading-none tracking-[0.01em] transition-colors hover:text-[#CAFF33] ${
                      activeId === item.id ? 'text-[#CAFF33]' : 'text-[#F5F5F5]'
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-[#A1A1A1]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-4 space-y-3 border-t border-[#1E1E1E] pt-4">
            <div className="space-y-1 text-xs text-[#A1A1A1]">
              <p className="font-semibold text-[#F5F5F5]">{siteConfig.contact.hoursDetail}</p>
              <p>{siteConfig.contact.addressLine1}</p>
              <p>{siteConfig.contact.addressLine2}</p>
            </div>

            <a
              href="#membership"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#CAFF33] px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-[#090909] uppercase transition-colors hover:bg-[#D8FF63]"
            >
              Join Now
            </a>

            <a
              href="#trial"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] w-full items-center justify-center border border-[#F5F5F5]/28 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
            >
              Book a Free Trial
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
