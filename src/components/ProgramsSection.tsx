import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { siteConfig } from '../config/siteConfig';

export const ProgramsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="relative bg-[#101010] pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-20 lg:pb-0"
    >
      {/* Header container */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col gap-3 pb-7 sm:pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-bold tracking-[0.22em] text-[#CAFF33] uppercase">
              <span className="h-[2px] w-6 bg-[#CAFF33]" aria-hidden="true" />
              <span>{siteConfig.programs.eyebrow}</span>
            </p>
            <h2
              id="programs-heading"
              className="mt-2.5 text-[clamp(2.25rem,10.5vw,3.4rem)] leading-[0.95] text-[#F5F5F5] lg:text-[clamp(2.65rem,4.9vw,4.35rem)] lg:leading-[0.94]"
            >
              {siteConfig.programs.heading}
            </h2>
          </div>

          <p className="max-w-[420px] text-[0.92rem] leading-relaxed text-[#A1A1A1]">
            {siteConfig.programs.intro}
          </p>
        </div>
      </div>

      {/* Desktop & Landscape Tablet: Edge-to-edge expanding horizontal photographic panels */}
      <div
        className="hidden h-[500px] w-full overflow-hidden border-y border-[#242424] lg:flex xl:h-[560px]"
        onMouseLeave={() => setActiveIndex(0)}
      >
        {siteConfig.programs.items.map((program, index) => {
          const isExpanded = activeIndex === index;
          return (
            <article
              key={program.id}
              data-expanded={isExpanded ? 'true' : 'false'}
              tabIndex={0}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className="program-panel group relative h-full min-w-0 cursor-pointer overflow-hidden border-r border-[#090909] last:border-r-0"
            >
              <picture className="block h-full w-full">
                <source
                  srcSet={`${program.imageBase}.avif`}
                  type="image/avif"
                />
                <source
                  srcSet={`${program.imageBase}-720.webp 720w, ${program.imageBase}.webp 1080w`}
                  sizes="45vw"
                  type="image/webp"
                />
                <img
                  src={`${program.imageBase}.webp`}
                  alt={program.imageAlt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: program.objectPosition ?? 'center' }}
                  className={`program-photo h-full w-full object-cover ${
                    isExpanded ? 'brightness-95 contrast-105' : 'brightness-[0.76] grayscale-[12%]'
                  }`}
                />
              </picture>

              {/* Dark bottom overlay for crisp legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isExpanded
                    ? 'linear-gradient(180deg, rgba(9,9,9,0.06) 0%, rgba(9,9,9,0.22) 44%, rgba(9,9,9,0.92) 100%)'
                    : 'linear-gradient(180deg, rgba(9,9,9,0.14) 0%, rgba(9,9,9,0.36) 46%, rgba(9,9,9,0.93) 100%)',
                }}
              />

              {/* Lime accent rule on top edge when expanded */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] bg-[#CAFF33] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded ? 'scale-x-100' : 'scale-x-0'
                }`}
                style={{ transformOrigin: 'left center' }}
              />

              {/* Bottom editorial panel content — all 4 titles stay crisp and visible at 1024px+ */}
              <div className="absolute inset-x-0 bottom-0 p-5 xl:p-8">
                <div
                  className={`mb-3 h-[2px] bg-[#CAFF33] transition-all duration-300 ${
                    isExpanded ? 'w-14 opacity-100' : 'w-8 opacity-65'
                  }`}
                />

                <h3
                  className={`leading-[0.96] text-[#F5F5F5] transition-all duration-300 ${
                    isExpanded
                      ? 'text-[clamp(1.85rem,2.6vw,2.75rem)]'
                      : 'text-[clamp(1.22rem,1.45vw,1.95rem)]'
                  }`}
                >
                  {program.title}
                </h3>

                <div
                  className={`program-copy overflow-hidden ${
                    isExpanded
                      ? 'mt-3 max-h-56 translate-y-0 opacity-100'
                      : 'mt-0 max-h-0 translate-y-3 opacity-0'
                  }`}
                >
                  <p className="max-w-[38ch] text-[0.9rem] leading-[1.58] text-[#D8D8D8]">
                    {program.summary}
                  </p>
                  <p className="mt-2.5 text-[0.7rem] font-bold tracking-[0.14em] text-[#CAFF33] uppercase">
                    {program.focus}
                  </p>
                  <a
                    href="#trial"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.12em] text-[#F5F5F5] uppercase transition-colors hover:text-[#CAFF33]"
                  >
                    <span>Try This Program</span>
                    <ArrowUpRight className="h-4 w-4 text-[#CAFF33]" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile & Portrait Tablet: Touch-friendly Swiper swipe gallery with visible program details */}
      <div className="forge-swiper px-4 sm:px-6 md:px-8 lg:hidden">
        <Swiper
          modules={[Pagination]}
          spaceBetween={12}
          slidesPerView={1.04}
          breakpoints={{
            360: { slidesPerView: 1.07, spaceBetween: 14 },
            480: { slidesPerView: 1.25, spaceBetween: 16 },
            640: { slidesPerView: 1.65, spaceBetween: 18 },
            768: { slidesPerView: 2, spaceBetween: 20 },
          }}
          pagination={{ clickable: true }}
          grabCursor
        >
          {siteConfig.programs.items.map((program) => (
            <SwiperSlide key={program.id}>
              <article className="relative flex aspect-[3/4.2] w-full flex-col justify-end overflow-hidden border border-[#242424] bg-[#141414] sm:aspect-[3/4]">
                <picture className="absolute inset-0 block h-full w-full">
                  <source
                    srcSet={`${program.imageBase}.avif`}
                    type="image/avif"
                  />
                  <source
                    srcSet={`${program.imageBase}-720.webp 720w, ${program.imageBase}.webp 1080w`}
                    sizes="(max-width: 767px) 92vw, 48vw"
                    type="image/webp"
                  />
                  <img
                    src={`${program.imageBase}.webp`}
                    alt={program.imageAlt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: program.objectPosition ?? 'center' }}
                    className="h-full w-full object-cover"
                  />
                </picture>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(9,9,9,0.08) 0%, rgba(9,9,9,0.34) 40%, rgba(9,9,9,0.95) 100%)',
                  }}
                />

                <div className="relative z-10 p-4 sm:p-6">
                  <div className="mb-2.5 h-[2px] w-10 bg-[#CAFF33] sm:mb-3" />
                  <h3 className="text-[clamp(1.65rem,7.2vw,2.1rem)] leading-[0.95] text-[#F5F5F5]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-[1.52] text-[#D8D8D8] sm:mt-2.5 sm:text-[0.875rem] sm:leading-[1.55]">
                    {program.summary}
                  </p>
                  <p className="mt-2.5 text-[0.66rem] font-bold tracking-[0.13em] text-[#CAFF33] uppercase sm:mt-3 sm:text-[0.68rem] sm:tracking-[0.14em]">
                    {program.focus}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
