import React from 'react';

export default function SmileMark({ size = 40, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      <rect width="40" height="40" rx="12" fill="#0F3D3E" />
      <path
        d="M11 16c0 7 4.5 11 9 11s9-4 9-11"
        stroke="#D64550"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="14.5" cy="14" r="1.7" fill="#CFE8E0" />
      <circle cx="25.5" cy="14" r="1.7" fill="#CFE8E0" />
    </svg>
  );
}

export function ArcDivider({ flip = false, fill = "#F7F8F6" }) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      aria-hidden="true"
      style={{
        transform: flip ? 'rotate(180deg)' : 'none',
        backgroundColor: 'transparent',
      }}
    >
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 block"
      >
        <path d="M0,0 C300,58 900,58 1200,0 L1200,60 L0,60 Z" fill={fill} />
      </svg>
    </div>
  );
}

export function Eyebrow({ children, dark = false }) {
  return (
    <p
      className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-3 font-mono"
      style={{ color: dark ? '#CFE8E0' : '#D64550' }}
    >
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, dark = false, center = false }) {
  return (
    <div className={`max-w-2xl mb-12 sm:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] mb-4 font-display"
        style={{ color: dark ? '#FFFFFF' : '#0F3D3E' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-base sm:text-lg leading-relaxed"
          style={{ color: dark ? '#CFE8E0' : '#5C6B67' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
