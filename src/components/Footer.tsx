import React from 'react';
import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="border-t border-[#222222] bg-[#090909] pt-14 pb-[max(5.75rem,calc(env(safe-area-inset-bottom)+5.25rem))] sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:gap-12 sm:pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label={siteConfig.brand.name}
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandMark size="lg" />
            </a>
            <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-[#A1A1A1]">
              {siteConfig.brand.tagline}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#262626] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[0.72rem] font-extrabold tracking-[0.2em] text-[#CAFF33] uppercase">
              Navigate
            </h3>
            <ul className="mt-2 space-y-0.5 text-sm text-[#A1A1A1] lg:mt-4 lg:space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center transition-colors hover:text-[#F5F5F5] lg:min-h-0 lg:min-w-0"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Operating Hours & Location */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.72rem] font-extrabold tracking-[0.2em] text-[#CAFF33] uppercase">
              Visit & Hours
            </h3>
            <div className="mt-4 space-y-4 text-sm text-[#A1A1A1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CAFF33]" />
                <div>
                  <p className="text-[#F5F5F5]">{siteConfig.contact.addressLine1}</p>
                  <p>{siteConfig.contact.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#CAFF33]" />
                <div>
                  <p className="text-[#F5F5F5]">{siteConfig.contact.hoursDetail}</p>
                  <p className="text-xs text-[#8C8C8C]">All days including weekends</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.72rem] font-extrabold tracking-[0.2em] text-[#CAFF33] uppercase">
              Contact
            </h3>
            <ul className="mt-2 space-y-0.5 text-sm text-[#A1A1A1] lg:mt-4 lg:space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[#F5F5F5] transition-colors hover:text-[#CAFF33] lg:min-h-0"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#CAFF33]" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#F5F5F5] lg:min-h-0"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#CAFF33]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar + discreet fictional demo notice */}
        <div className="flex flex-col gap-3 border-t border-[#1D1D1D] pt-7 text-xs text-[#8E8E8E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brand.name}, {siteConfig.brand.city}.
          </p>
          <p className="max-w-[600px] leading-relaxed sm:text-right">
            {siteConfig.demoNotice}
          </p>
        </div>
      </div>
    </footer>
  );
};
