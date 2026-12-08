'use client';

import { cn } from '@/lib/utils';

export function HeroEnvelopeArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 540 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('w-full h-auto drop-shadow-2xl select-none', className)}
    >
      <defs>
        <radialGradient id="heroAura" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#E7B98A" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#B91C2B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#3E060C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="envBack" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C1422" />
          <stop offset="100%" stopColor="#5C0811" />
        </linearGradient>
        <linearGradient id="envFront" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B91C2B" />
          <stop offset="100%" stopColor="#740B16" />
        </linearGradient>
        <linearGradient id="cardPaper" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF9F7" />
          <stop offset="100%" stopColor="#FCEAE6" />
        </linearGradient>
        <linearGradient id="goldSpark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE4C0" />
          <stop offset="55%" stopColor="#E7B98A" />
          <stop offset="100%" stopColor="#C68A4F" />
        </linearGradient>
        <radialGradient id="waxGlow" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E03848" />
          <stop offset="60%" stopColor="#9C1220" />
          <stop offset="100%" stopColor="#5D0710" />
        </radialGradient>
      </defs>

      {/* Warm Ambient Halo */}
      <circle cx="275" cy="240" r="235" fill="url(#heroAura)" />

      {/* Back Pine Sprigs Left & Right */}
      <g opacity="0.9">
        <path
          d="M84 350 C48 316, 36 270, 56 234 M84 350 L44 300 M84 350 L56 328 M64 290 L38 274 M60 264 L44 246"
          stroke="#1B5642"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M452 344 C490 308, 500 260, 478 220 M452 344 L492 292 M452 344 L482 322 M474 278 L498 262"
          stroke="#1B5642"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M436 376 C474 366, 496 346, 502 322 M456 370 L490 356"
          stroke="#236D54"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* Envelope Back Flap */}
      <g transform="translate(275, 290) rotate(-3)">
        <path
          d="M-165 -60 L0 -175 L165 -60 L165 120 Q165 136 149 136 L-149 136 Q-165 136 -165 120 Z"
          fill="url(#envBack)"
          stroke="#E7B98A"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </g>

      {/* Greeting Card Peeking Out */}
      <g transform="translate(278, 195) rotate(6)">
        <rect
          x="-118"
          y="-138"
          width="236"
          height="265"
          rx="14"
          fill="url(#cardPaper)"
          stroke="#E7B98A"
          strokeWidth="2"
        />
        <rect
          x="-106"
          y="-126"
          width="212"
          height="241"
          rx="9"
          stroke="#E7B98A"
          strokeOpacity="0.5"
          strokeDasharray="4 4"
        />

        {/* Miniature Glowing Evergreen Tree on Card */}
        <g transform="translate(-48, 8)">
          <rect x="-5" y="42" width="10" height="16" rx="2" fill="#7A442E" />
          <polygon points="0,-32 -28,6 28,6" fill="#1E5D47" />
          <polygon points="0,-10 -34,26 34,26" fill="#174C3B" />
          <polygon points="0,10 -40,44 40,44" fill="#123C2F" />
          <circle cx="0" cy="-35" r="5" fill="url(#goldSpark)" />
          <circle cx="-12" cy="14" r="3.2" fill="#E7B98A" />
          <circle cx="14" cy="24" r="3.2" fill="#B91C2B" />
          <circle cx="-18" cy="36" r="3.2" fill="#E7B98A" />
          <circle cx="8" cy="4" r="2.8" fill="#FFF8F0" />
        </g>

        {/* Card Typography */}
        <text
          x="32"
          y="-32"
          textAnchor="middle"
          fill="#8E1422"
          fontSize="26"
          fontWeight="700"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
        >
          Merry
        </text>
        <text
          x="32"
          y="2"
          textAnchor="middle"
          fill="#8E1422"
          fontSize="26"
          fontWeight="700"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
        >
          Christmas
        </text>
        <path
          d="M32 34 C32 34 20 26 20 18 C20 13 24 10 28 10 C30 10 31.5 11.5 32 13 C32.5 11.5 34 10 36 10 C40 10 44 13 44 18 C44 26 32 34 32 34 Z"
          fill="#B91C2B"
        />
        {/* Sparkles inside Card */}
        <path
          d="M-72 -88 L-69 -80 L-61 -77 L-69 -74 L-72 -66 L-75 -74 L-83 -77 L-75 -80 Z"
          fill="#E7B98A"
        />
        <path
          d="M68 -84 L70 -78 L76 -76 L70 -74 L68 -68 L66 -74 L60 -76 L66 -78 Z"
          fill="#E7B98A"
        />
      </g>

      {/* Envelope Front Pocket */}
      <g transform="translate(275, 290) rotate(-3)">
        <path
          d="M-165 -58 L0 46 L165 -58 L165 120 Q165 136 149 136 L-149 136 Q-165 136 -165 120 Z"
          fill="url(#envFront)"
          stroke="#E7B98A"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Subtle Gold Inner V-Line */}
        <path
          d="M-161 -54 L0 48 L161 -54"
          stroke="url(#goldSpark)"
          strokeOpacity="0.65"
          strokeWidth="2"
          fill="none"
        />

        {/* Glossy Heart Wax Seal */}
        <g transform="translate(0, 44)">
          <circle cx="0" cy="0" r="28" fill="url(#waxGlow)" />
          <circle
            cx="0"
            cy="0"
            r="22"
            stroke="#E7B98A"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <path
            d="M0 11 C0 11 -11 3 -11 -4 C-11 -9 -7 -12 -3 -12 C-1 -12 0 -10 0 -8 C0 -10 1 -12 3 -12 C7 -12 11 -9 11 -4 C11 3 0 11 0 11 Z"
            fill="#FCE4C0"
          />
        </g>
      </g>

      {/* Small Wrapped Gift Box on Left */}
      <g transform="translate(96, 376) rotate(-10)">
        <rect
          x="-32"
          y="-24"
          width="64"
          height="54"
          rx="6"
          fill="#9E1624"
          stroke="#E7B98A"
          strokeWidth="1.5"
        />
        <rect x="-35" y="-32" width="70" height="14" rx="4" fill="#B91C2B" />
        <rect x="-6" y="-32" width="12" height="62" fill="url(#goldSpark)" />
        <rect x="-32" y="-2" width="64" height="10" fill="url(#goldSpark)" />
        <path
          d="M0 -32 C-14 -48, -28 -38, -14 -32 Z M0 -32 C14 -48, 28 -38, 14 -32 Z"
          fill="#FCE4C0"
        />
      </g>

      {/* Holly Berries Cluster */}
      <circle cx="408" cy="404" r="9" fill="#C91F31" />
      <circle cx="424" cy="414" r="8" fill="#9E1624" />
      <circle cx="428" cy="396" r="8.5" fill="#D92B3D" />
      <circle cx="152" cy="416" r="7" fill="#C91F31" />
      <circle cx="166" cy="422" r="6" fill="#9E1624" />

      {/* Floating Gold Stars & Bokeh Sparkles */}
      <path
        d="M95 152 L99 164 L111 168 L99 172 L95 184 L91 172 L79 168 L91 164 Z"
        fill="#E7B98A"
      />
      <path
        d="M454 128 L458 140 L470 144 L458 148 L454 160 L450 148 L438 144 L450 140 Z"
        fill="#FCE4C0"
      />
      <circle cx="142" cy="112" r="3" fill="#FCE4C0" opacity="0.85" />
      <circle cx="426" cy="210" r="2.5" fill="#E7B98A" opacity="0.8" />
      <circle cx="76" cy="242" r="3" fill="#FFFFFF" opacity="0.5" />
      <circle cx="478" cy="276" r="3" fill="#FFFFFF" opacity="0.55" />
    </svg>
  );
}

export function SidebarCoupleArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('w-full h-auto select-none', className)}
    >
      <defs>
        <radialGradient id="coupleWarmGlow" cx="50%" cy="55%" r="52%">
          <stop offset="0%" stopColor="#E7B98A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3E060C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="coatLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B91C2B" />
          <stop offset="100%" stopColor="#6D0A14" />
        </linearGradient>
        <linearGradient id="coatRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#CC2B3B" />
          <stop offset="100%" stopColor="#7A0E19" />
        </linearGradient>
      </defs>

      <circle cx="130" cy="115" r="102" fill="url(#coupleWarmGlow)" />

      {/* Floating Hearts & Snowflakes */}
      <path
        d="M130 34 C130 34 119 26 119 19 C119 15 123 12 126 12 C128 12 129.5 13.5 130 15 C130.5 13.5 132 12 134 12 C137 12 141 15 141 19 C141 26 130 34 130 34 Z"
        fill="#E7B98A"
        opacity="0.9"
      />
      <circle cx="54" cy="48" r="2.2" fill="#FFFFFF" opacity="0.55" />
      <circle cx="206" cy="54" r="2.5" fill="#FFFFFF" opacity="0.55" />
      <circle cx="42" cy="108" r="1.8" fill="#E7B98A" opacity="0.7" />
      <circle cx="218" cy="112" r="2" fill="#E7B98A" opacity="0.7" />

      {/* Partner Left */}
      <g transform="translate(86, 114)">
        {/* Shoulders / Coat */}
        <path
          d="M-44 86 C-42 46, 40 46, 44 86 Z"
          fill="url(#coatLeft)"
        />
        {/* Neck & Scarf */}
        <rect x="-26" y="34" width="52" height="18" rx="9" fill="#E7B98A" />
        {/* Face */}
        <circle cx="0" cy="6" r="28" fill="#F2C7AE" />
        {/* Beard / Hair */}
        <path
          d="M-28 2 C-28 -26, 28 -26, 28 2 C24 -8, -24 -8, -28 2 Z"
          fill="#3E1E1D"
        />
        <path
          d="M-22 14 C-16 32, 16 32, 22 14 C14 24, -14 24, -22 14 Z"
          fill="#3E1E1D"
          opacity="0.75"
        />
        {/* Smile & Eyes */}
        <circle cx="-9" cy="4" r="2.2" fill="#32171B" />
        <circle cx="9" cy="4" r="2.2" fill="#32171B" />
        <path
          d="M-6 14 Q0 20 6 14"
          stroke="#7A0E19"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Knitted Beanie */}
        <path d="M-29 -4 C-28 -36, 28 -36, 29 -4 Z" fill="#B91C2B" />
        <rect x="-31" y="-10" width="62" height="12" rx="6" fill="#D43040" />
        <circle cx="0" cy="-34" r="8" fill="#FFF8F6" />
      </g>

      {/* Partner Right */}
      <g transform="translate(168, 120)">
        {/* Coat */}
        <path
          d="M-42 80 C-38 42, 40 42, 44 80 Z"
          fill="url(#coatRight)"
        />
        {/* Long Hair */}
        <path
          d="M-30 0 C-34 26, -30 48, -22 58 L22 58 C30 48, 34 26, 30 0 Z"
          fill="#4A211F"
        />
        {/* Scarf */}
        <rect x="-24" y="32" width="48" height="16" rx="8" fill="#FFF5F2" />
        {/* Face */}
        <circle cx="0" cy="6" r="26" fill="#F6D0BC" />
        {/* Blush */}
        <circle cx="-12" cy="12" r="4" fill="#E68A91" opacity="0.45" />
        <circle cx="12" cy="12" r="4" fill="#E68A91" opacity="0.45" />
        {/* Eyes & Smile */}
        <circle cx="-8" cy="4" r="2.1" fill="#32171B" />
        <circle cx="8" cy="4" r="2.1" fill="#32171B" />
        <path
          d="M-5 14 Q0 19 5 14"
          stroke="#9E1624"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Knitted Beanie */}
        <path d="M-27 -4 C-26 -34, 26 -34, 27 -4 Z" fill="#9E1624" />
        <rect x="-29" y="-10" width="58" height="11" rx="5.5" fill="#C92B3B" />
        <circle cx="0" cy="-32" r="7.5" fill="#FFF8F6" />
      </g>

      {/* Bottom Fade into Sidebar */}
      <rect
        x="0"
        y="174"
        width="260"
        height="36"
        fill="url(#fadeSidebarBottom)"
      />
      <defs>
        <linearGradient id="fadeSidebarBottom" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B050B" stopOpacity="0" />
          <stop offset="100%" stopColor="#3B050B" stopOpacity="0.92" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BannerFestiveArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Glowing Tree on Far Left */}
      <svg
        viewBox="0 0 180 180"
        className="absolute -left-3 -bottom-2 h-[115%] w-auto opacity-95 hidden sm:block"
        fill="none"
      >
        <circle cx="82" cy="95" r="70" fill="#E7B98A" opacity="0.18" />
        <rect x="74" y="148" width="16" height="24" rx="3" fill="#7A442E" />
        <polygon points="82,22 36,76 128,76" fill="#1E5D47" />
        <polygon points="82,48 26,112 138,112" fill="#174C3B" />
        <polygon points="82,80 16,150 148,150" fill="#123C2F" />
        <path
          d="M82 8 L86 18 L96 18 L88 24 L91 34 L82 28 L73 34 L76 24 L68 18 L78 18 Z"
          fill="#E7B98A"
        />
        <circle cx="66" cy="70" r="4.5" fill="#B91C2B" />
        <circle cx="96" cy="96" r="4.5" fill="#E7B98A" />
        <circle cx="52" cy="126" r="5" fill="#B91C2B" />
        <circle cx="106" cy="134" r="5" fill="#E7B98A" />
      </svg>

      {/* Gift Box on Far Right */}
      <svg
        viewBox="0 0 160 140"
        className="absolute right-2 bottom-0 h-[92%] w-auto opacity-90 hidden md:block"
        fill="none"
      >
        <rect
          x="36"
          y="50"
          width="88"
          height="74"
          rx="8"
          fill="#FBF7F0"
          stroke="#D9A657"
          strokeWidth="2"
        />
        <rect x="30" y="38" width="100" height="16" rx="5" fill="#F3EAD8" stroke="#D9A657" strokeWidth="1.5" />
        <rect x="73" y="38" width="14" height="86" fill="#D9A657" />
        <rect x="36" y="80" width="88" height="12" fill="#D9A657" />
        <path
          d="M80 38 C64 16, 42 26, 56 38 Z M80 38 C96 16, 118 26, 104 38 Z"
          fill="#D9A657"
        />
        <circle cx="24" cy="36" r="3" fill="#D9A657" />
        <circle cx="132" cy="24" r="2.5" fill="#FBF7F0" opacity="0.7" />
      </svg>
    </div>
  );
}
