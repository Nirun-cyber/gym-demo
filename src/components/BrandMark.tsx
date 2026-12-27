import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = '', size = 'md' }) => {
  const sizeClass =
    size === 'sm'
      ? 'text-[1.35rem]'
      : size === 'lg'
        ? 'text-[2.1rem] sm:text-[2.45rem]'
        : 'text-[1.6rem] sm:text-[1.82rem]';

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 select-none whitespace-nowrap leading-none ${sizeClass} ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span className="inline-block -skew-x-[10deg] tracking-[-0.015em] text-[#F5F5F5]">
        FORGE
      </span>
      <span className="inline-block -skew-x-[10deg] tracking-[0.03em] text-[#CAFF33]">
        FITNESS
      </span>
    </span>
  );
};
