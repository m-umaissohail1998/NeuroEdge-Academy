
import React from 'react';

export const COLORS = {
  primaryBlue: '#1E90FF',
  deepBlue: '#0066CC',
  primaryGreen: '#00CC66',
  limeGreen: '#32CD32',
  darkBg: '#0a0e27',
  cardBg: 'rgba(30, 144, 255, 0.08)'
};

export const LogoSVG = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1E90FF" />
        <stop offset="100%" stopColor="#00CC66" />
      </linearGradient>
    </defs>
    {/* Central N */}
    <path d="M30 70V30L55 55L55 30M55 30V70L30 45" stroke="url(#logoGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Nodes */}
    <circle cx="20" cy="20" r="4" fill="#1E90FF" />
    <circle cx="80" cy="20" r="4" fill="#1E90FF" />
    <circle cx="20" cy="80" r="4" fill="#00CC66" />
    <circle cx="80" cy="80" r="4" fill="#00CC66" />
    {/* Connecting Lines */}
    <line x1="20" y1="20" x2="35" y2="35" stroke="url(#logoGrad)" strokeWidth="1" strokeDasharray="4 2" />
    <line x1="80" y1="20" x2="65" y2="35" stroke="url(#logoGrad)" strokeWidth="1" strokeDasharray="4 2" />
    <line x1="20" y1="80" x2="35" y2="65" stroke="url(#logoGrad)" strokeWidth="1" strokeDasharray="4 2" />
    <line x1="80" y1="80" x2="65" y2="65" stroke="url(#logoGrad)" strokeWidth="1" strokeDasharray="4 2" />
  </svg>
);
