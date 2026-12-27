import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const BrandStrip: React.FC = () => {
  const [paused, setPaused] = useState(false);

  const renderSequence = (keyPrefix: string, ariaHidden?: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden ? 'true' : undefined}
    >
      {siteConfig.marqueeItems.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="inline-flex items-center whitespace-nowrap text-[0.82rem] font-extrabold tracking-[0.16em] text-[#090909] uppercase sm:text-[0.9rem]"
        >
          <span className="px-5 sm:px-7">{item}</span>
          <span className="h-1.5 w-1.5 shrink-0 bg-[#090909]" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="relative flex w-full items-center border-y border-[#090909]/10 bg-[#CAFF33] text-[#090909]"
      aria-label="Forge Fitness disciplines"
    >
      <div
        className="marquee-viewport min-w-0 flex-1 overflow-x-hidden py-3 sm:py-4"
        data-paused={paused ? 'true' : 'false'}
      >
        <div className="marquee-track">
          {renderSequence('a')}
          {renderSequence('b', true)}
          {renderSequence('c', true)}
          {renderSequence('d', true)}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-pressed={paused}
        aria-label={paused ? 'Resume discipline marquee' : 'Pause discipline marquee'}
        className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border-l border-[#090909]/18 bg-[#CAFF33] pr-[max(0.75rem,env(safe-area-inset-right))] pl-3 text-[#090909] transition-colors hover:bg-[#090909] hover:text-[#CAFF33] sm:px-4 sm:py-4"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Pause className="h-3.5 w-3.5 fill-current" />
        )}
      </button>
    </div>
  );
};
