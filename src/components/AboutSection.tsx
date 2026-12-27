import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-overlap',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#090909] py-14 sm:py-20 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:gap-12 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left asymmetric editorial photo stack sized to frame both images cleanly on 1440x900 */}
        <div className="relative pb-6 lg:col-span-6 lg:pr-10 lg:pb-8">
          <div className="about-reveal relative aspect-[4/4.6] w-full max-w-[490px] overflow-hidden bg-[#141414]">
            <picture className="block h-full w-full">
              <source
                srcSet={`${siteConfig.about.primaryImageBase}.avif`}
                type="image/avif"
              />
              <source
                srcSet={`${siteConfig.about.primaryImageBase}-720.webp 720w, ${siteConfig.about.primaryImageBase}.webp 1080w`}
                sizes="(max-width: 1024px) 100vw, 40vw"
                type="image/webp"
              />
              <img
                src={`${siteConfig.about.primaryImageBase}.webp`}
                alt={siteConfig.about.primaryImageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </picture>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090909]/60 to-transparent"
            />
          </div>

          {/* Smaller overlapping gym interior photograph */}
          <div className="about-overlap relative z-10 -mt-16 ml-auto w-[64%] max-w-[295px] border-[6px] border-[#090909] bg-[#161616] shadow-2xl sm:-mt-20 sm:w-[54%] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[52%] lg:border-[8px]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <picture className="block h-full w-full">
                <source
                  srcSet={`${siteConfig.about.secondaryImageBase}.avif`}
                  type="image/avif"
                />
                <source
                  srcSet={`${siteConfig.about.secondaryImageBase}-640.webp 640w, ${siteConfig.about.secondaryImageBase}.webp 960w`}
                  sizes="(max-width: 1024px) 58vw, 22vw"
                  type="image/webp"
                />
                <img
                  src={`${siteConfig.about.secondaryImageBase}.webp`}
                  alt={siteConfig.about.secondaryImageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
          </div>
        </div>

        {/* Right editorial copy + clean hairline facility list */}
        <div className="lg:col-span-6 lg:pl-6 xl:pl-10">
          <p className="about-reveal inline-flex items-center gap-2.5 text-[0.72rem] font-bold tracking-[0.22em] text-[#CAFF33] uppercase">
            <span className="h-[2px] w-6 bg-[#CAFF33]" aria-hidden="true" />
            <span>{siteConfig.about.eyebrow}</span>
          </p>

          <h2
            id="about-heading"
            className="about-reveal mt-3.5 text-[clamp(2.25rem,10.5vw,3.4rem)] leading-[0.95] text-[#F5F5F5] lg:text-[clamp(2.65rem,4.8vw,4.35rem)] lg:leading-[0.94]"
          >
            {siteConfig.about.heading}
          </h2>

          <div className="about-reveal mt-5 max-w-[540px] space-y-3.5 text-[0.95rem] leading-[1.68] text-[#B8B8B8]">
            {siteConfig.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Clean architectural hairline facility list */}
          <dl className="about-reveal mt-6 border-t border-[#242424]">
            {siteConfig.about.facilities.map((facility) => (
              <div
                key={facility.label}
                className="grid grid-cols-1 gap-1 border-b border-[#242424] py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt className="text-[0.78rem] font-bold tracking-[0.06em] text-[#F5F5F5] uppercase sm:col-span-5">
                  {facility.label}
                </dt>
                <dd className="text-[0.84rem] leading-snug text-[#A1A1A1] sm:col-span-7">
                  {facility.detail}
                </dd>
              </div>
            ))}
          </dl>

          <div className="about-reveal mt-6">
            <a
              href={siteConfig.about.ctaHref}
              className="group inline-flex min-h-[48px] items-center gap-3 border border-[#F5F5F5]/35 px-6 py-3 text-[0.8rem] font-bold tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors duration-200 hover:border-[#CAFF33] hover:bg-[#CAFF33] hover:text-[#090909] sm:px-7 sm:py-3.5"
            >
              <span>{siteConfig.about.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
