import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Navigation } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import { siteConfig } from '../config/siteConfig';

export const GallerySection: React.FC = () => {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = siteConfig.gallery.items;
  const total = items.length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % total));
      if (e.key === 'ArrowLeft') setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + total) % total));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, total]);

  const activeLightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-x-clip bg-[#101010] py-14 sm:py-16 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Top bar with heading & visible next/prev controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-bold tracking-[0.22em] text-[#CAFF33] uppercase">
              <span className="h-[2px] w-6 bg-[#CAFF33]" aria-hidden="true" />
              <span>{siteConfig.gallery.eyebrow}</span>
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 text-[clamp(2.25rem,10.5vw,3.4rem)] leading-[0.95] text-[#F5F5F5] lg:text-[clamp(2.75rem,5.2vw,4.75rem)] lg:leading-[0.94]"
            >
              {siteConfig.gallery.heading}
            </h2>
            <p className="mt-3 max-w-[460px] text-[0.94rem] leading-relaxed text-[#A1A1A1]">
              {siteConfig.gallery.intro}
            </p>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-end">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#A1A1A1] tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous gallery image"
                className="flex h-12 w-12 items-center justify-center border border-[#2D2D2D] bg-[#090909] text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next gallery image"
                className="flex h-12 w-12 items-center justify-center border border-[#2D2D2D] bg-[#090909] text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal Swiper showcase */}
      <div className="mt-8 pl-4 sm:mt-9 sm:pl-6 md:pl-8 lg:pl-12">
        <Swiper
          modules={[Navigation, Keyboard]}
          onSwiper={(instance) => {
            swiperRef.current = instance;
          }}
          onSlideChange={(instance) => setCurrentIndex(instance.realIndex)}
          keyboard={{ enabled: true, onlyInViewport: true }}
          grabCursor
          spaceBetween={12}
          slidesPerView={1.04}
          breakpoints={{
            480: { slidesPerView: 1.12, spaceBetween: 16 },
            640: { slidesPerView: 1.25, spaceBetween: 20 },
            1024: { slidesPerView: 1.56, spaceBetween: 26 },
            1440: { slidesPerView: 1.66, spaceBetween: 28 },
          }}
          className="pr-4 sm:pr-6 md:pr-8 lg:pr-12"
        >
          {items.map((item, idx) => (
            <SwiperSlide key={item.id}>
              <figure className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} fullscreen`}
                  className="relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden border border-[#242424] bg-[#141414] text-left"
                >
                  <picture className="block h-full w-full">
                    <source
                      srcSet={`${item.imageBase}.avif`}
                      type="image/avif"
                    />
                    <source
                      srcSet={`${item.imageBase}-960.webp 960w, ${item.imageBase}.webp 1600w`}
                      sizes="(max-width: 768px) 92vw, 68vw"
                      type="image/webp"
                    />
                    <img
                      src={`${item.imageBase}.webp`}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </picture>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center border border-[#F5F5F5]/25 bg-[#090909]/78 text-[#F5F5F5] opacity-90 transition-colors group-hover:border-[#CAFF33] group-hover:bg-[#CAFF33] group-hover:text-[#090909]"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#242424] pt-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[0.68rem] font-bold tracking-[0.16em] text-[#CAFF33] uppercase">
                      {item.zone}
                    </span>
                    <h3 className="text-[1.45rem] leading-none text-[#F5F5F5]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="max-w-[440px] text-[0.84rem] leading-relaxed text-[#A1A1A1]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxItem.title} fullscreen view`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#050505]/96 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] sm:p-8"
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-baseline gap-3">
              <span className="text-xs font-bold tracking-[0.16em] text-[#CAFF33] uppercase tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span
                className="text-xl text-[#F5F5F5] sm:text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {activeLightboxItem.title}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close fullscreen gallery viewer"
              className="flex h-11 w-11 items-center justify-center border border-[#303030] bg-[#101010] text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image Frame */}
          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex - 1 + total) % total)}
              aria-label="Previous image"
              className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center border border-[#303030] bg-[#090909]/85 text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33] sm:left-4"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <picture className="flex max-h-full max-w-full items-center justify-center">
              <source
                srcSet={`${activeLightboxItem.imageBase}.avif`}
                type="image/avif"
              />
              <img
                src={`${activeLightboxItem.imageBase}.webp`}
                alt={activeLightboxItem.imageAlt}
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />
            </picture>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
              aria-label="Next image"
              className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center border border-[#303030] bg-[#090909]/85 text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33] sm:right-4"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Caption */}
          <p
            className="mx-auto max-w-2xl text-center text-sm text-[#A1A1A1]"
            onClick={(e) => e.stopPropagation()}
          >
            {activeLightboxItem.caption}
          </p>
        </div>
      )}
    </section>
  );
};
