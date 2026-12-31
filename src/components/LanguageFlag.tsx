import React from 'react';
import type { TrackLang } from '../types';

interface LanguageFlagProps {
  lang: TrackLang;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASS: Record<NonNullable<LanguageFlagProps['size']>, string> = {
  xs: 'w-4 h-[11px]',
  sm: 'w-[18px] h-3',
  md: 'w-6 h-4',
  lg: 'w-8 h-[22px]',
};

export const LanguageFlag: React.FC<LanguageFlagProps> = ({
  lang,
  size = 'sm',
  className = '',
}) => {
  const sizeCls = SIZE_CLASS[size];
  const label = lang === 'en' ? 'Britanya bayrağı' : 'Almanya bayrağı';

  if (lang === 'en') {
    return (
      <svg
        viewBox="0 0 60 40"
        className={`inline-block shrink-0 rounded-[2px] ring-1 ring-black/10 ${sizeCls} ${className}`}
        role="img"
        aria-label={label}
      >
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 60 40"
      className={`inline-block shrink-0 rounded-[2px] ring-1 ring-black/10 ${sizeCls} ${className}`}
      role="img"
      aria-label={label}
    >
      <rect width="60" height="13.34" y="0" fill="#000000" />
      <rect width="60" height="13.34" y="13.33" fill="#DD0000" />
      <rect width="60" height="13.34" y="26.66" fill="#FFCE00" />
    </svg>
  );
};
