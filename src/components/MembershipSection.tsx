import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { siteConfig, type MembershipPlan } from '../config/siteConfig';

gsap.registerPlugin(ScrollTrigger);

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.plan-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="membership"
      ref={sectionRef}
      aria-labelledby="membership-heading"
      className="relative bg-[#090909] py-14 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-3 border-b border-[#242424] pb-7 lg:flex-row lg:items-end lg:justify-between lg:pb-8">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-bold tracking-[0.22em] text-[#CAFF33] uppercase">
              <span className="h-[2px] w-6 bg-[#CAFF33]" aria-hidden="true" />
              <span>{siteConfig.membership.eyebrow}</span>
            </p>
            <h2
              id="membership-heading"
              className="mt-2.5 text-[clamp(2.25rem,10.5vw,3.4rem)] leading-[0.95] text-[#F5F5F5] lg:text-[clamp(2.65rem,4.9vw,4.35rem)] lg:leading-[0.94]"
            >
              {siteConfig.membership.heading}
            </h2>
          </div>

          <p className="max-w-[430px] text-[0.92rem] leading-relaxed text-[#A1A1A1]">
            {siteConfig.membership.intro}
          </p>
        </div>

        {/* 3 Plans — dark architectural columns with animated electric-lime perimeter trace on Quarterly */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-9 lg:grid-cols-3 lg:gap-0 lg:border lg:border-[#242424]">
          {siteConfig.membership.plans.map((plan) => {
            const isHighlighted = plan.featured;
            const innerContent = (
              <>
                {plan.badge && (
                  <span
                    className="absolute top-0 right-0 bg-[#CAFF33] px-3 py-1 text-[0.64rem] font-extrabold tracking-[0.14em] text-[#090909] uppercase"
                  >
                    {plan.badge}
                  </span>
                )}

                <div>
                  {/* Plan name & duration */}
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#262626] pb-4">
                    <h3 className="text-[1.85rem] leading-none tracking-[0.01em] text-[#F5F5F5]">
                      {plan.name}
                    </h3>
                    <span className="text-[0.7rem] font-bold tracking-[0.14em] text-[#A1A1A1] uppercase">
                      {plan.billingCycle.replace('/', '').trim()}
                    </span>
                  </div>

                  {/* Strong tabular pricing display */}
                  <div className="mt-5">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-[clamp(3.15rem,4.4vw,4.15rem)] leading-none tabular-nums ${
                          isHighlighted ? 'text-[#CAFF33]' : 'text-[#F5F5F5]'
                        }`}
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {plan.price}
                      </span>
                      <span className="text-sm font-semibold text-[#A1A1A1]">
                        {plan.billingCycle}
                      </span>
                    </div>

                    {plan.equivalentNote && (
                      <p className="mt-1.5 text-xs font-semibold tracking-[0.04em] text-[#CAFF33]">
                        {plan.equivalentNote}
                      </p>
                    )}
                  </div>

                  {/* Short plan description */}
                  <p className="mt-4 text-[0.875rem] leading-[1.56] text-[#B4B4B4]">
                    {plan.description}
                  </p>

                  {/* Benefits */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-[0.855rem] leading-snug">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#CAFF33]"
                          strokeWidth={2.6}
                        />
                        <span className="text-[#E4E4E4]">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp CTA button */}
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`group mt-7 flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3.5 text-left text-[0.72rem] font-extrabold tracking-[0.09em] uppercase transition-colors duration-200 sm:px-5 sm:text-[0.76rem] sm:tracking-[0.11em] ${
                    isHighlighted
                      ? 'bg-[#CAFF33] text-[#090909] hover:bg-[#D8FF63]'
                      : 'border border-[#F5F5F5]/28 bg-transparent text-[#F5F5F5] hover:border-[#CAFF33] hover:bg-[#CAFF33] hover:text-[#090909]'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </>
            );

            if (isHighlighted) {
              return (
                <div
                  key={plan.id}
                  className="plan-card plan-highlight-ring flex flex-col lg:-my-[1px] lg:-mx-[1px]"
                >
                  <article className="relative flex flex-1 flex-col justify-between bg-[#141414] p-5 pt-9 text-[#F5F5F5] sm:p-8 sm:pt-10 lg:p-8 lg:pt-10 xl:p-9 xl:pt-10">
                    {innerContent}
                  </article>
                </div>
              );
            }

            return (
              <article
                key={plan.id}
                className="plan-card relative flex flex-col justify-between border border-[#242424] bg-[#121212] p-5 pt-9 text-[#F5F5F5] sm:p-8 sm:pt-10 lg:border-0 lg:p-8 lg:pt-10 xl:p-9 xl:pt-10"
              >
                {innerContent}
              </article>
            );
          })}
        </div>

        {/* Transparent sample footnote */}
        <p className="mt-6 text-xs leading-relaxed text-[#A1A1A1]">
          {siteConfig.membership.footnote}
        </p>
      </div>
    </section>
  );
};
