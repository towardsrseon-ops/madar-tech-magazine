import React from 'react';

interface PortalBrandLogoProps {
  variant?: 'header' | 'footer';
}

export const PortalBrandLogo: React.FC<PortalBrandLogoProps> = ({ variant = 'header' }) => {
  const isFooter = variant === 'footer';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <svg
        width={isFooter ? 36 : 40}
        height={isFooter ? 36 : 40}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="44" height="44" rx="4" fill="#C8102E" />
        <circle cx="22" cy="22" r="13" stroke="#FFFFFF" strokeWidth="1.75" strokeOpacity="0.85" />
        <ellipse
          cx="22"
          cy="22"
          rx="16"
          ry="7"
          transform="rotate(-28 22 22)"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <circle cx="22" cy="22" r="4.2" fill="#FFFFFF" />
        <circle cx="33" cy="14" r="2.2" fill="#FFFFFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-headline font-extrabold tracking-tight ${
            isFooter ? 'text-xl text-white' : 'text-xl sm:text-2xl text-white'
          }`}
        >
          مدار التقنية
        </span>
      </span>
    </span>
  );
};
