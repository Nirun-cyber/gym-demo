import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Total entrance duration stays strictly under 1.2s
      tl.fromTo(
        '.hero-photo',
        { scale: 1.055 },
        { scale: 1, duration: 1.12, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.hero-eyebrow',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48 },
          0.08
        )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 108 },
          { yPercent: 0, duration: 0.68, stagger: 0.08 },
          0.14
        )
        .fromTo(
          '.hero-copy',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.52 },
          0.46
        )
        .fromTo(
          '.hero-cta',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48, stagger: 0.06 },
          0.56
        )
        .fromTo(
          '.hero-strip',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45 },
          0.66
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const [line1, line2, line3] = siteConfig.hero.headlineLines;

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Forge Fitness hero"
      className="hero-viewport relative flex w-full flex-col justify-between bg-[#090909]"
    >
      {/* Full-bleed art-directed background photograph with independent mobile portrait crop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#090909]">
        <picture className="block h-full w-full">
          {/* Mobile portrait art direction only (landscape phones use hero-desktop!) */}
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            srcSet={`${siteConfig.hero.mobileImageBase}.avif`}
            type="image/avif"
          />
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            srcSet={`${siteConfig.hero.mobileImageBase}-640.webp 640w, ${siteConfig.hero.mobileImageBase}.webp 960w`}
            sizes="100vw"
            type="image/webp"
          />
          {/* Desktop, tablet & mobile landscape widescreen art direction */}
          <source
            srcSet={`${siteConfig.hero.desktopImageBase}.avif`}
            type="image/avif"
          />
          <source
            srcSet={`${siteConfig.hero.desktopImageBase}-1280.webp 1280w, ${siteConfig.hero.desktopImageBase}.webp 1920w`}
            sizes="100vw"
            type="image/webp"
          />
          <img
            src={`${siteConfig.hero.desktopImageBase}.webp`}
            alt={siteConfig.hero.imageAlt}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="hero-photo h-full w-full object-cover object-[center_8%] md:object-[76%_center] lg:object-[right_center]"
          />
        </picture>

        {/* Desktop & landscape directional gradient keeping right athlete vivid */}
        <div aria-hidden="true" className="hero-grad-desktop absolute inset-0" />
        <div aria-hidden="true" className="hero-grad-desktop-bottom absolute inset-x-0 bottom-0 h-48" />

        {/* Mobile portrait bottom-up gradient keeping upper athlete face unobstructed */}
        <div aria-hidden="true" className="hero-grad-mobile absolute inset-0" />
      </div>

      {/* Main Hero Content */}
      <div className="hero-content-wrap relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pr-[max(1rem,env(safe-area-inset-right))] pb-5 pl-[max(1rem,env(safe-area-inset-left))] sm:px-6 sm:pb-7 md:justify-center md:px-8 md:pt-28 md:pb-10 lg:px-12 lg:pt-32">
        <div className="max-w-[740px] md:mt-4">
          {/* Small location label — stays cleanly on 1 line down to 320px */}
          <p className="hero-eyebrow inline-flex max-w-full items-center gap-2 text-[0.625rem] font-bold tracking-[0.13em] text-[#F5F5F5]/90 uppercase sm:gap-2.5 sm:text-[0.72rem] sm:tracking-[0.2em] md:text-[0.75rem] md:tracking-[0.22em]">
            <span className="h-[2px] w-4 shrink-0 bg-[#CAFF33] sm:w-6 md:w-7" aria-hidden="true" />
            <span className="whitespace-nowrap">{siteConfig.hero.eyebrow}</span>
          </p>

          {/* Tight condensed Anton headline: prevents awkward 2-line wrap at 320px while preserving exact 99px desktop scale */}
          <h1 className="hero-headline mt-2.5 text-[clamp(2.38rem,11.6vw,3.95rem)] leading-[0.92] tracking-[-0.015em] sm:mt-3.5 md:mt-5 md:text-[clamp(4.4rem,6.9vw,6.875rem)] md:leading-[0.91]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-line-inner block text-[#F5F5F5]">{line1}</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-line-inner block text-[#F5F5F5]">{line2}</span>
            </span>
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="hero-line-inner block text-[#CAFF33]">{line3}</span>
            </span>
          </h1>

          {/* Supporting copy */}
          <p className="hero-copy mt-3 max-w-[460px] text-[0.875rem] leading-[1.52] text-[#D8D8D8] sm:mt-4 sm:text-[0.98rem] sm:leading-[1.58] md:mt-5 md:text-[1.0625rem]">
            {siteConfig.hero.description}
          </p>

          {/* Action buttons */}
          <div className="hero-cta-row mt-4 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3.5 md:mt-8 md:gap-4">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="hero-cta group inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-[#CAFF33] px-5 py-3 text-[0.76rem] font-extrabold tracking-[0.11em] text-[#090909] uppercase transition-colors duration-200 hover:bg-[#D8FF63] sm:px-7 sm:py-3.5 sm:text-[0.8rem] md:px-8 md:py-4"
            >
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={siteConfig.hero.secondaryCta.href}
              className="hero-cta inline-flex min-h-[46px] items-center justify-center border border-[#F5F5F5]/45 bg-[#090909]/35 px-5 py-3 text-[0.76rem] font-bold tracking-[0.11em] text-[#F5F5F5] uppercase transition-colors duration-200 hover:border-[#CAFF33] hover:text-[#CAFF33] sm:px-7 sm:py-3.5 sm:text-[0.8rem] md:px-8 md:py-4"
            >
              {siteConfig.hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Integrated bottom horizontal info strip — edge-to-edge hairlines on tablet/mobile, no floating corner box */}
      <div className="hero-strip relative z-10 w-full border-t border-[#F5F5F5]/14 bg-[#090909]/60 pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]">
        <div className="hero-strip-grid mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4 lg:px-12">
          {siteConfig.hero.highlights.map((item, index) => (
            <div
              key={item}
              className={`hero-strip-item flex items-center gap-2.5 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-6 lg:py-4 lg:first:pl-0 ${
                index >= 2 ? 'border-t border-[#F5F5F5]/12 lg:border-t-0' : ''
              } ${
                index % 2 === 1 ? 'border-l border-[#F5F5F5]/12' : ''
              } ${
                index === 2 ? 'lg:border-l lg:border-[#F5F5F5]/12' : ''
              }`}
            >
              <span className="h-1.5 w-1.5 shrink-0 bg-[#CAFF33]" aria-hidden="true" />
              <span className="text-[0.65rem] font-semibold tracking-[0.08em] text-[#F5F5F5]/92 uppercase sm:text-[0.74rem] sm:tracking-[0.1em] md:text-[0.78rem]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
