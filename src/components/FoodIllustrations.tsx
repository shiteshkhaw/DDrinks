import React from 'react';

export const SandwichIllustration: React.FC<{ className?: string }> = ({ className = 'w-60 h-auto' }) => (
  <svg viewBox="0 0 280 215" className={className} fill="none" aria-label="Grilled Cheese Sandwich">
    <defs>
      <radialGradient id="sw-aura" cx="50%" cy="52%" r="48%">
        <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#FFE8A3" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sw-bread-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5C469" />
        <stop offset="48%" stopColor="#D4842A" />
        <stop offset="100%" stopColor="#8A440E" />
      </linearGradient>
      <linearGradient id="sw-bread-crust" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A65518" />
        <stop offset="100%" stopColor="#5C2808" />
      </linearGradient>
      <linearGradient id="sw-cheese-drip" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF099" />
        <stop offset="45%" stopColor="#F9BC26" />
        <stop offset="100%" stopColor="#D97E0A" />
      </linearGradient>
      <linearGradient id="sw-tomato" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F04A30" />
        <stop offset="100%" stopColor="#A3190B" />
      </linearGradient>
      <linearGradient id="sw-lettuce" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#77C93E" />
        <stop offset="100%" stopColor="#357316" />
      </linearGradient>
      <filter id="sw-drop" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#3A190C" floodOpacity="0.28" />
      </filter>
    </defs>

    {/* Warm appetite glow behind sandwich */}
    <ellipse cx="140" cy="116" rx="126" ry="86" fill="url(#sw-aura)" />
    {/* Grounded contact shadow */}
    <ellipse cx="140" cy="186" rx="112" ry="14" fill="#3A190C" opacity="0.24" />

    {/* Gentle animated steam */}
    <g opacity="0.58" stroke="#FFF8E8" strokeWidth="3.5" strokeLinecap="round">
      <path d="M98 46 Q88 32 100 18">
        <animate attributeName="opacity" values="0.2;0.75;0.2" dur="2.8s" repeatCount="indefinite" />
      </path>
      <path d="M142 36 Q132 22 144 8">
        <animate attributeName="opacity" values="0.7;0.2;0.7" dur="3.1s" repeatCount="indefinite" />
      </path>
      <path d="M186 48 Q176 34 188 20">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.6s" repeatCount="indefinite" />
      </path>
    </g>

    <g filter="url(#sw-drop)">
      {/* Back stacked golden toast triangle */}
      <g transform="translate(26, -10) rotate(5 140 120)">
        <path d="M36 140 L126 38 Q138 24 152 38 L224 140 Q228 148 218 148 H42 Q32 148 36 140 Z" fill="url(#sw-bread-crust)" />
        <path d="M48 136 L128 46 Q138 35 148 46 L212 136 Z" fill="url(#sw-bread-top)" />
        <path d="M98 78 L164 78 M78 98 L184 98 M60 118 L200 118" stroke="#6E3107" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* Bottom toasted base slice */}
      <path d="M22 154 H254 Q256 172 234 176 H42 Q20 172 22 154 Z" fill="url(#sw-bread-crust)" />
      <rect x="26" y="148" width="224" height="10" rx="5" fill="#E8A94E" />

      {/* Crisp ruffled lettuce layer */}
      <path
        d="M16 146 Q30 132 46 144 Q64 156 80 140 Q98 128 116 144 Q136 158 156 140 Q176 128 196 144 Q216 156 234 140 Q248 130 262 144 L252 156 H26 Z"
        fill="url(#sw-lettuce)"
      />
      <path d="M30 144 Q78 138 140 146 Q200 136 246 144" stroke="#B5F06B" strokeWidth="2.5" opacity="0.55" fill="none" />

      {/* Juicy thick tomato slices */}
      <rect x="34" y="132" width="78" height="14" rx="7" fill="url(#sw-tomato)" />
      <rect x="118" y="130" width="84" height="15" rx="7.5" fill="url(#sw-tomato)" />
      <rect x="188" y="133" width="54" height="13" rx="6.5" fill="url(#sw-tomato)" />
      <ellipse cx="66" cy="136" rx="18" ry="2.6" fill="#FF9E8A" opacity="0.5" />
      <ellipse cx="154" cy="134" rx="22" ry="2.8" fill="#FF9E8A" opacity="0.5" />

      {/* Purple onion peek */}
      <path d="M76 131 Q106 124 134 131" stroke="#A63A82" strokeWidth="5.5" strokeLinecap="round" opacity="0.88" />
      <path d="M162 130 Q192 123 220 130" stroke="#BA4B95" strokeWidth="5" strokeLinecap="round" opacity="0.85" />

      {/* Heavy glossy oozing melted cheese */}
      <path
        d="M24 124 H252 V138 Q232 156 214 138 Q198 126 184 156 Q174 174 164 142 Q150 124 132 162 Q120 182 108 144 Q92 126 74 154 Q56 172 44 142 Q32 130 24 140 Z"
        fill="url(#sw-cheese-drip)"
      />
      {/* Specular glossy shine streaks on melted cheese drips */}
      <path d="M120 144 Q124 162 122 172" stroke="#FFFCE3" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
      <path d="M174 142 Q176 158 175 166" stroke="#FFFCE3" strokeWidth="2.8" strokeLinecap="round" opacity="0.68" />
      <path d="M62 138 Q65 152 63 158" stroke="#FFFCE3" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />

      {/* Front crispy triangle toast */}
      <path d="M22 130 L118 34 Q136 16 154 34 L250 130 Q254 138 244 138 H28 Q18 138 22 130 Z" fill="url(#sw-bread-crust)" />
      <path d="M36 126 L120 42 Q136 27 152 42 L236 126 Z" fill="url(#sw-bread-top)" />

      {/* Deep diagonal toasted grill marks */}
      <path d="M92 70 L180 70" stroke="#5C2808" strokeWidth="6" strokeLinecap="round" opacity="0.58" />
      <path d="M72 92 L200 92" stroke="#5C2808" strokeWidth="6" strokeLinecap="round" opacity="0.58" />
      <path d="M52 114 L220 114" stroke="#5C2808" strokeWidth="6" strokeLinecap="round" opacity="0.58" />

      {/* Buttery golden crust highlight */}
      <path d="M138 36 L220 118" stroke="#FFEBB5" strokeWidth="4" strokeLinecap="round" opacity="0.48" />

      {/* Herbs & chili flakes dusted on toast */}
      {[
        [118, 60, '#2E6F22'], [152, 82, '#C92716'], [98, 102, '#2E6F22'],
        [168, 104, '#C92716'], [134, 80, '#2E6F22'], [188, 118, '#C92716'],
        [82, 120, '#2E6F22'], [142, 104, '#2E6F22'],
      ].map(([cx, cy, fill], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r="2.2" fill={fill as string} opacity="0.82" />
      ))}
    </g>
  </svg>
);

export const MaggiBowlIllustration: React.FC<{ className?: string }> = ({ className = 'w-60 h-auto' }) => (
  <svg viewBox="0 0 280 225" className={className} fill="none" aria-label="Hot Masala Maggi Bowl">
    <defs>
      <radialGradient id="mg-aura" cx="50%" cy="50%" r="46%">
        <stop offset="0%" stopColor="#FFD973" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#FFD973" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="mg-bowl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#2A1107" />
        <stop offset="30%" stopColor="#6D361C" />
        <stop offset="68%" stopColor="#4A2312" />
        <stop offset="100%" stopColor="#200B04" />
      </linearGradient>
      <radialGradient id="mg-noodle-base" cx="48%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFE169" />
        <stop offset="55%" stopColor="#E69E18" />
        <stop offset="100%" stopColor="#B85D09" />
      </radialGradient>
      <linearGradient id="mg-butter" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF7B2" />
        <stop offset="100%" stopColor="#F5C52C" />
      </linearGradient>
      <filter id="mg-drop" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#2C1208" floodOpacity="0.3" />
      </filter>
    </defs>

    {/* Warm glow + grounded shadow */}
    <ellipse cx="140" cy="112" rx="122" ry="82" fill="url(#mg-aura)" />
    <ellipse cx="140" cy="198" rx="92" ry="13" fill="#2C1208" opacity="0.28" />

    {/* Animated rising steam curls */}
    <g stroke="#FFF9E8" strokeLinecap="round" fill="none">
      <path d="M90 68 Q78 52 92 38 Q104 24 92 12" strokeWidth="4">
        <animate attributeName="opacity" values="0.2;0.78;0.2" dur="2.7s" repeatCount="indefinite" />
      </path>
      <path d="M138 58 Q126 40 140 26 Q154 14 140 4" strokeWidth="5">
        <animate attributeName="opacity" values="0.75;0.2;0.75" dur="3.0s" repeatCount="indefinite" />
      </path>
      <path d="M186 68 Q174 52 188 38 Q200 24 186 12" strokeWidth="4">
        <animate attributeName="opacity" values="0.3;0.82;0.3" dur="2.5s" repeatCount="indefinite" />
      </path>
    </g>

    <g filter="url(#mg-drop)">
      {/* Brushed steel fork lifting golden noodles */}
      <g transform="rotate(-22 206 86)">
        <rect x="192" y="10" width="9" height="96" rx="4.5" fill="#E3DFD6" stroke="#8C867B" strokeWidth="1.2" />
        <rect x="187" y="4" width="19" height="14" rx="3" fill="#F2EFE8" />
        {/* Noodle strands draped over fork */}
        <path d="M188 18 Q182 44 190 68" stroke="#FFD24C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <path d="M196 18 Q202 48 194 74" stroke="#E89A16" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Rich masala broth inner rim */}
      <ellipse cx="140" cy="102" rx="94" ry="29" fill="#B65D0E" />

      {/* Lush mound of golden noodles */}
      <path d="M50 104 Q68 58 106 66 Q142 46 178 66 Q216 58 230 104 Q140 132 50 104 Z" fill="url(#mg-noodle-base)" />

      {/* Deep layered noodle curls for texture */}
      {[
        { d: 'M60 98 Q82 78 104 96 T148 94 T192 96 T220 92', c: '#FFF099', w: 4.2 },
        { d: 'M68 86 Q92 66 116 84 T162 82 T208 86', c: '#FFD24C', w: 4.6 },
        { d: 'M82 74 Q106 56 130 74 T182 74', c: '#FFDC6B', w: 4.2 },
        { d: 'M58 108 Q84 90 112 106 T166 106 T222 104', c: '#A84E06', w: 3.4 },
        { d: 'M72 94 Q98 76 124 94 T176 92 T212 96', c: '#B85A08', w: 2.8 },
        { d: 'M88 80 Q114 64 140 80 T192 80', c: '#C26309', w: 2.6 },
      ].map((n, i) => (
        <path key={i} d={n.d} stroke={n.c} strokeWidth={n.w} strokeLinecap="round" fill="none" opacity="0.88" />
      ))}

      {/* Glossy melting butter pat right on top */}
      <g transform="rotate(-10 140 76)">
        <rect x="122" y="65" width="32" height="19" rx="5" fill="url(#mg-butter)" stroke="#E3AA12" strokeWidth="1.5" />
        <ellipse cx="134" cy="70" rx="8" ry="2.5" fill="#FFFFFF" opacity="0.7" />
      </g>

      {/* Charred paneer tikka cubes */}
      {[
        { x: 96, y: 74, r: -14 },
        { x: 170, y: 72, r: 16 },
        { x: 122, y: 94, r: 8 },
      ].map((p, i) => (
        <g key={i} transform={`rotate(${p.r} ${p.x + 9} ${p.y + 7})`}>
          <rect x={p.x} y={p.y} width="19" height="14" rx="4" fill="#FFF3D6" stroke="#B65915" strokeWidth="2.2" />
          <path d={`M${p.x + 4} ${p.y + 5} H${p.x + 15}`} stroke="#6F2B08" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        </g>
      ))}

      {/* Bright green peas, golden corn, juicy diced tomatoes */}
      {[[82, 92], [160, 88], [198, 92], [108, 108]].map(([cx, cy], i) => (
        <circle key={`pea-${i}`} cx={cx} cy={cy} r="5.5" fill="#469F2C" />
      ))}
      {[[118, 86], [176, 98], [94, 104], [148, 106]].map(([cx, cy], i) => (
        <circle key={`corn-${i}`} cx={cx} cy={cy} r="5" fill="#FFE64D" stroke="#D99B0D" strokeWidth="1" />
      ))}
      {[[152, 94], [74, 100], [186, 104]].map(([cx, cy], i) => (
        <rect key={`tom-${i}`} x={cx} y={cy} width="12" height="9" rx="3" fill="#DB321F" transform={`rotate(${i * 22} ${cx} ${cy})`} />
      ))}

      {/* Fresh cilantro / coriander garnish leaves */}
      <path d="M138 64 Q132 54 142 52 Q148 58 138 64 Z" fill="#2F8E24" />
      <path d="M144 65 Q154 56 160 62 Q154 68 144 65 Z" fill="#3EA630" />

      {/* Matte Espresso Ceramic Bowl Body with Gold Rim */}
      <path d="M40 102 Q40 180 98 190 H182 Q240 180 240 102 Q140 132 40 102 Z" fill="url(#mg-bowl)" />
      <path d="M40 102 Q140 132 240 102" stroke="#D4B46A" strokeWidth="5.5" fill="none" />
      <path d="M50 124 Q140 152 230 124" stroke="#D4B46A" strokeWidth="2.5" fill="none" opacity="0.72" />
      {/* Base foot */}
      <rect x="96" y="188" width="88" height="10" rx="5" fill="#200B04" />
      {/* Glossy ceramic reflection */}
      <path d="M66 126 Q68 158 88 174" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.18" />
      {/* Subtle bowl brand accent dot */}
      <circle cx="140" cy="160" r="4" fill="#D4B46A" opacity="0.65" />
    </g>
  </svg>
);
