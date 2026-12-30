export function SankalpAcademyBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 675"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sankalpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#27B9F2" />
          <stop offset="65%" stopColor="#8FDDFC" />
          <stop offset="100%" stopColor="#FFFDF4" />
        </linearGradient>
        <linearGradient id="crystalGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#49DCAB" />
          <stop offset="100%" stopColor="#8458FF" />
        </linearGradient>
      </defs>

      <rect width="1200" height="675" fill="url(#sankalpSky)" />

      {/* Fluffy Stylized Clouds */}
      <g fill="#FFFDF4" stroke="#101D3D" strokeWidth="4">
        <path d="M40 530 Q90 455 180 480 Q245 420 340 475 Q410 470 430 535 Z" />
        <path d="M770 500 Q840 420 940 455 Q1020 395 1130 460 Q1180 470 1190 520 Z" />
        <ellipse cx="220" cy="140" rx="115" ry="42" />
        <ellipse cx="970" cy="110" rx="135" ry="46" />
      </g>

      {/* Main Floating Island Base */}
      <g stroke="#101D3D" strokeWidth="5" strokeLinejoin="round">
        <path d="M330 420 L870 420 L760 570 L615 640 L450 560 Z" fill="#A5613D" />
        <path d="M310 395 Q600 365 890 395 L870 432 Q600 410 330 432 Z" fill="#49DCAB" />
        {/* Waterfalls dropping into clouds */}
        <path d="M430 425 L418 615 L452 615 L460 425 Z" fill="#27B9F2" stroke="none" opacity="0.8" />
        <path d="M760 425 L750 580 L784 580 L792 425 Z" fill="#27B9F2" stroke="none" opacity="0.8" />
      </g>

      {/* Floating Academy Spires */}
      <g stroke="#101D3D" strokeWidth="4.5" strokeLinejoin="round">
        <rect x="440" y="250" width="320" height="145" rx="14" fill="#FFFDF4" />
        <rect x="530" y="185" width="140" height="210" rx="10" fill="#FFFDF4" />
        <polygon points="518,188 600,98 682,188" fill="#8458FF" />
        <polygon points="430,255 480,178 530,255" fill="#27B9F2" />
        <polygon points="670,255 720,178 770,255" fill="#27B9F2" />
        {/* Warm Gold Arched Doors & Windows */}
        <path d="M572 395 V325 A28 28 0 0 1 628 325 V395 Z" fill="#FFD52E" />
        <circle cx="600" cy="242" r="22" fill="#49DCAB" />
      </g>

      {/* Orbiting Floating Knowledge Crystals & Open Books */}
      <g stroke="#101D3D" strokeWidth="4">
        <polygon points="270,260 296,210 322,260 296,310" fill="url(#crystalGlow)" />
        <polygon points="895,230 925,175 955,230 925,285" fill="url(#crystalGlow)" />
        {/* Open Levitating Book Left */}
        <path d="M210 365 Q245 348 265 365 Q285 348 320 365 L312 398 Q282 384 265 398 Q248 384 218 398 Z" fill="#FFFDF4" />
        {/* Open Levitating Book Right */}
        <path d="M880 345 Q915 328 935 345 Q955 328 990 345 L982 378 Q952 364 935 378 Q918 364 888 378 Z" fill="#FFD52E" />
      </g>
    </svg>
  );
}

export function TrophyRoomBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 675"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hqWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2E5C" />
          <stop offset="100%" stopColor="#101D3D" />
        </linearGradient>
        <linearGradient id="sunShaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD52E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFD52E" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="675" fill="url(#hqWall)" />

      {/* Arched Skylights */}
      <g fill="#27B9F2" stroke="#101D3D" strokeWidth="5">
        <path d="M230 190 V95 A70 70 0 0 1 370 95 V190 Z" />
        <path d="M530 190 V80 A70 70 0 0 1 670 80 V190 Z" />
        <path d="M830 190 V95 A70 70 0 0 1 970 95 V190 Z" />
      </g>

      {/* Sunlight Shafts */}
      <polygon points="230,190 370,190 460,550 150,550" fill="url(#sunShaft)" />
      <polygon points="530,190 670,190 770,560 430,560" fill="url(#sunShaft)" />
      <polygon points="830,190 970,190 1070,550 750,550" fill="url(#sunShaft)" />

      {/* Adventure Pennants & Timber Beams */}
      <g stroke="#101D3D" strokeWidth="4">
        <rect x="0" y="0" width="1200" height="36" fill="#A5613D" />
        <polygon points="120,36 170,36 145,140" fill="#F34242" />
        <polygon points="440,36 490,36 465,130" fill="#FFD52E" />
        <polygon points="710,36 760,36 735,130" fill="#49DCAB" />
        <polygon points="1030,36 1080,36 1055,140" fill="#FF762E" />
      </g>

      {/* Warm Polished Wood Gallery Floor & Star Emblem Carpet */}
      <rect x="0" y="470" width="1200" height="205" fill="#C88357" stroke="#101D3D" strokeWidth="5" />
      <ellipse cx="600" cy="575" rx="340" ry="72" fill="#8458FF" stroke="#101D3D" strokeWidth="5" />
      <ellipse cx="600" cy="575" rx="280" ry="52" fill="#FFD52E" stroke="#101D3D" strokeWidth="4" />
    </svg>
  );
}
