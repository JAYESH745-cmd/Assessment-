import React from 'react';

// Icons sit on a white circle badge, so strokes are dark navy (matches background color).
const stroke = '#0a1620';
const common = {
  fill: 'none',
  stroke,
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const IconFlask: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28">
    <path {...common} d="M11 3h6" />
    <path {...common} d="M12 3v7.5L6.5 21a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L16 10.5V3" />
    <path {...common} d="M9 17h10" />
  </svg>
);

export const IconPeople: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28">
    <circle {...common} cx="10" cy="9" r="3" />
    <circle {...common} cx="19" cy="10" r="2.4" />
    <path {...common} d="M4 22c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <path {...common} d="M16.5 16.3c2.6.3 4.7 2.5 4.7 5.7" />
  </svg>
);

export const IconInventory: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28">
    <rect {...common} x="3.5" y="8" width="13" height="13" rx="1.2" />
    <path {...common} d="M3.5 12.5h13" />
    <path {...common} d="M18.5 6.5h6v6h-6z" />
    <path {...common} d="M20 9.5h3M21.5 8v3" />
  </svg>
);

export const IconChartSearch: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28">
    <path {...common} d="M4 21V6" />
    <path {...common} d="M4 21h11" />
    <path {...common} d="M7.5 18v-5M11.5 18v-8" />
    <circle {...common} cx="19.5" cy="12.5" r="4" />
    <path {...common} d="M22.3 15.3 25 18" />
  </svg>
);

export const IconClipboard: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28">
    <rect {...common} x="5" y="5" width="15" height="19" rx="1.5" />
    <path {...common} d="M10 5V3.5h5V5" />
    <path {...common} d="M9 12h7M9 16h7" />
    <path {...common} d="M20 17h4M22 15v4" />
  </svg>
);

export const IconWarning: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28">
    <path {...common} d="M14 4 25 22H3z" strokeLinejoin="round" />
    <path {...common} d="M14 11.5v5.5" />
    <circle cx="14" cy="20" r="0.9" fill={stroke} stroke="none" />
  </svg>
);
