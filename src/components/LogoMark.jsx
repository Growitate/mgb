import React from 'react';
import { BRAND } from '../data/site';

export function BrandEmblem({
  variant = 'dark',
  full = false,
  className = 'h-11 w-auto',
  alt = `${BRAND.name} logo`,
}) {
  const isLight = variant === 'light';
  const src = full
    ? isLight
      ? BRAND.logoLight
      : BRAND.logoDark
    : isLight
      ? BRAND.logoEmblemLight
      : BRAND.logoEmblemDark;

  return (
    <img
      src={src}
      alt={alt}
      width={full ? 410 : 386}
      height={full ? 355 : 310}
      decoding="async"
      className={`object-contain select-none ${className}`}
    />
  );
}

export function LogoMark({
  variant = 'dark',
  showSub = true,
  size = 'md',
}) {
  const isLight = variant === 'light';
  const isLarge = size === 'lg';

  if (isLarge) {
    return (
      <span className="inline-flex items-center select-none">
        <BrandEmblem
          variant={variant}
          full
          alt={`${BRAND.name} — Discovering Home, Together`}
          className="h-24 w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-28"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex min-w-0 items-center gap-2 xs:gap-2.5 sm:gap-3 select-none">
      <BrandEmblem
        variant={variant}
        alt=""
        className="h-9 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105 xs:h-11 sm:h-12"
      />

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`truncate font-serif text-base font-semibold tracking-tight xs:text-lg sm:text-xl ${
            isLight ? 'text-ivory-50' : 'text-forest-950'
          }`}
        >
          MGB{' '}
          <span className={isLight ? 'text-gold-300' : 'text-forest-600'}>
            Realty
          </span>
        </span>
        {showSub && (
          <span
            className={`mt-1 hidden truncate text-[10px] font-medium italic tracking-[0.04em] xs:block ${
              isLight ? 'text-gold-300/85' : 'text-ink-500'
            }`}
          >
            Discovering Home, Together
          </span>
        )}
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.18-1.24-6.17-3.46-8.41ZM12.06 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}
