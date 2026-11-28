import React from 'react';

// Delicate botanical line-art sprig (left hero side)
export const LeafSprig = ({ className = "w-28 h-40 text-taupe-dark" }) => (
  <svg
    viewBox="0 0 140 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M70 230 C 70 170, 75 110, 80 15"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Leaves left & right */}
    <path
      d="M73 190 C 45 180, 30 160, 35 140 C 50 145, 65 165, 73 190 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="rgba(163, 181, 154, 0.08)"
    />
    <path
      d="M75 160 C 105 150, 115 130, 110 110 C 95 115, 85 135, 75 160 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="rgba(227, 174, 174, 0.08)"
    />
    <path
      d="M76 125 C 48 115, 38 95, 42 75 C 58 80, 68 100, 76 125 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="rgba(163, 181, 154, 0.08)"
    />
    <path
      d="M78 90 C 106 80, 114 60, 108 40 C 94 45, 86 65, 78 90 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="rgba(227, 174, 174, 0.08)"
    />
    <path
      d="M79 50 C 60 40, 52 25, 56 12 C 68 16, 74 30, 79 50 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="rgba(163, 181, 154, 0.08)"
    />
    <circle cx="80" cy="15" r="2.5" fill="currentColor" />
  </svg>
);

// Overlapping olive botanical branch (right hero arch side)
export const OliveBranch = ({ className = "w-48 h-64 text-olive" }) => (
  <svg
    viewBox="0 0 200 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M40 280 C 70 210, 110 140, 150 20"
      stroke="#6B7B4F"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Filled stylized olive leaves */}
    <path
      d="M55 240 C 15 230, 5 200, 20 180 C 45 190, 55 215, 55 240 Z"
      fill="#6B7B4F"
      fillOpacity="0.85"
    />
    <path
      d="M78 200 C 120 195, 140 170, 130 145 C 105 150, 88 175, 78 200 Z"
      fill="#52603B"
      fillOpacity="0.8"
    />
    <path
      d="M95 150 C 50 140, 40 110, 60 90 C 80 100, 92 125, 95 150 Z"
      fill="#6B7B4F"
      fillOpacity="0.85"
    />
    <path
      d="M120 105 C 165 98, 180 75, 168 50 C 145 58, 130 82, 120 105 Z"
      fill="#889B66"
      fillOpacity="0.9"
    />
    <path
      d="M135 60 C 105 45, 98 25, 115 10 C 130 18, 138 38, 135 60 Z"
      fill="#6B7B4F"
      fillOpacity="0.95"
    />
  </svg>
);

// Social Media Icons
export const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export const FacebookIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export const YoutubeIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
    <polygon points="10 15 15 12 10 9 10 15" fill="currentColor"/>
  </svg>
);

// Zariya Couture Brand Flower Emblem
export const BrandEmblem = ({ className = "w-6 h-6 text-forest" }) => (
  <svg
    viewBox="0 0 40 40"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="20" cy="20" r="3.5" fill="currentColor" />
    <path
      d="M20 7 C 22.5 12, 22.5 15, 20 16.5 C 17.5 15, 17.5 12, 20 7 Z"
      fill="currentColor"
    />
    <path
      d="M20 33 C 22.5 28, 22.5 25, 20 23.5 C 17.5 25, 17.5 28, 20 33 Z"
      fill="currentColor"
    />
    <path
      d="M7 20 C 12 22.5, 15 22.5, 16.5 20 C 15 17.5, 12 17.5, 7 20 Z"
      fill="currentColor"
    />
    <path
      d="M33 20 C 28 22.5, 25 22.5, 23.5 20 C 25 17.5, 28 17.5, 33 20 Z"
      fill="currentColor"
    />
    <path
      d="M10.8 10.8 C 15.5 13, 17 15, 17.5 17.5 C 15 17, 13 15.5, 10.8 10.8 Z"
      fill="currentColor"
    />
    <path
      d="M29.2 29.2 C 24.5 27, 23 25, 22.5 22.5 C 25 23, 27 24.5, 29.2 29.2 Z"
      fill="currentColor"
    />
    <path
      d="M10.8 29.2 C 13 24.5, 15 23, 17.5 22.5 C 17 25, 15.5 27, 10.8 29.2 Z"
      fill="currentColor"
    />
    <path
      d="M29.2 10.8 C 27 15.5, 25 17, 22.5 17.5 C 23 15, 24.5 13, 29.2 10.8 Z"
      fill="currentColor"
    />
  </svg>
);
