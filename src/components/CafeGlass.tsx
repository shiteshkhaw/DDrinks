import React from 'react';

interface CafeGlassProps {
  liquidColor?: string;
  scoopColor?: string;
  accentColor?: string;
  hasScoop?: boolean;
  className?: string;
}

/**
 * Custom tall soda-shop float glass with glossy glass reflections,
 * animated fizz bubbles, optional melting ice-cream scoop, and striped straw.
 */
export const CafeGlass: React.FC<CafeGlassProps> = ({
  liquidColor = '#5C2C16',
  scoopColor = '#FFF5DD',
  accentColor = '#D4B46A',
  hasScoop = true,
  className = 'w-40 h-auto',
}) => {
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 180 280" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`liq-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={liquidColor} stopOpacity="0.96" />
          <stop offset="32%" stopColor={accentColor} stopOpacity="0.88" />
          <stop offset="68%" stopColor={liquidColor} stopOpacity="0.96" />
          <stop offset="100%" stopColor="#1A0904" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Striped café straw */}
      <g transform="rotate(9 112 72)">
        <rect x="108" y="6" width="11" height="190" rx="5" fill="#FBF2DD" />
        <path d="M108 26L119 18M108 46L119 38M108 66L119 58M108 86L119 78M108 106L119 98" stroke="#4A2312" strokeWidth="3.5" />
      </g>

      {/* Back rim */}
      <ellipse cx="90" cy="68" rx="58" ry="12" fill="rgba(255,255,255,0.28)" />

      {/* Liquid fill inside glass */}
      <path d="M36 92 Q90 82 144 92 L131 242 Q90 254 49 242 Z" fill={`url(#liq-${uid})`} />

      {/* Ice cubes glowing inside */}
      <rect x="52" y="138" width="26" height="24" rx="5" transform="rotate(-14 65 150)" fill="#FFFFFF" opacity="0.22" />
      <rect x="92" y="156" width="28" height="24" rx="5" transform="rotate(16 106 168)" fill="#FFFFFF" opacity="0.18" />
      <rect x="64" y="192" width="25" height="22" rx="5" transform="rotate(8 76 203)" fill="#FFFFFF" opacity="0.16" />

      {/* Frothy fizz collar */}
      <ellipse cx="90" cy="92" rx="54" ry="12" fill={scoopColor} opacity="0.92" />

      {/* Fizz bubbles rising */}
      {[56, 74, 92, 112, 126].map((cx, i) => (
        <circle
          key={i}
          cx={cx}
          cy={218 - i * 12}
          r={2.5 + (i % 3)}
          fill="#FFFFFF"
          className="fizz-bubble"
          style={{ animationDelay: `${i * 0.45}s` }}
        />
      ))}

      {/* Creamy vanilla ice-cream scoop floating on top */}
      {hasScoop && (
        <g>
          <path
            d="M48 86 C48 48 132 48 132 86 C126 96 112 94 102 98 C92 103 80 95 70 98 C60 101 52 94 48 86 Z"
            fill={scoopColor}
          />
          <ellipse cx="78" cy="64" rx="18" ry="8" fill="#FFFFFF" opacity="0.5" />
          {/* Syrup drizzle */}
          <path
            d="M60 66 Q72 82 82 68 Q94 86 106 70 Q116 82 124 74"
            stroke={liquidColor}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity="0.88"
          />
        </g>
      )}

      {/* Glass outer shell & heavy base */}
      <path
        d="M32 68 L46 248 Q90 264 134 248 L148 68"
        stroke="rgba(255,255,255,0.68)"
        strokeWidth="3.5"
        fill={`url(#glass-${uid})`}
      />
      <path d="M46 240 L48 258 Q90 274 132 258 L134 240 Q90 254 46 240 Z" fill="rgba(255,255,255,0.34)" />
      {/* Glossy vertical streak */}
      <path d="M45 86 L55 234" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.32" />
      <path d="M132 88 L124 226" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.22" />
    </svg>
  );
};
