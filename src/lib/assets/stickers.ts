export type StickerCategory =
  | 'botanical'
  | 'classics'
  | 'winter'
  | 'romantic'
  | 'frames';

export interface StickerAsset {
  id: string;
  name: string;
  category: StickerCategory;
  defaultWidth: number;
  defaultHeight: number;
  svg: string;
  dataUri: string;
}

function toDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

const RAW_STICKERS: Omit<StickerAsset, 'dataUri'>[] = [
  {
    id: 'gold-heart-wreath',
    name: 'Gold Botanical Heart Wreath',
    category: 'botanical',
    defaultWidth: 580,
    defaultHeight: 580,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none">
      <defs>
        <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E7C983"/>
          <stop offset="50%" stop-color="#D6AD65"/>
          <stop offset="100%" stop-color="#B68B42"/>
        </linearGradient>
      </defs>
      <!-- Outer decorative frame -->
      <rect x="18" y="18" width="364" height="364" rx="14" stroke="url(#goldFoil)" stroke-width="2" stroke-dasharray="6 4" opacity="0.7"/>
      <!-- Top central star -->
      <path d="M200 26 L206 46 L226 52 L206 58 L200 78 L194 58 L174 52 L194 46 Z" fill="url(#goldFoil)"/>
      <circle cx="152" cy="48" r="3" fill="#FFF9F0"/>
      <circle cx="248" cy="48" r="3" fill="#FFF9F0"/>
      <!-- Left & Right Botanical Heart Arch -->
      <path d="M200 96 C165 55, 70 42, 48 122 C28 194, 72 280, 174 348" stroke="url(#goldFoil)" stroke-width="3" stroke-linecap="round"/>
      <path d="M200 96 C235 55, 330 42, 352 122 C372 194, 328 280, 226 348" stroke="url(#goldFoil)" stroke-width="3" stroke-linecap="round"/>
      <!-- Leaves Left -->
      <path d="M128 68 C110 48, 88 52, 92 72 C106 78, 120 74, 128 68 Z" fill="url(#goldFoil)"/>
      <path d="M84 96 C62 84, 48 96, 60 112 C74 114, 82 104, 84 96 Z" fill="url(#goldFoil)"/>
      <path d="M54 148 C34 146, 26 164, 42 176 C56 172, 58 158, 54 148 Z" fill="url(#goldFoil)"/>
      <path d="M64 208 C42 214, 40 234, 58 240 C70 232, 70 218, 64 208 Z" fill="url(#goldFoil)"/>
      <path d="M98 268 C78 280, 82 300, 100 302 C110 290, 108 276, 98 268 Z" fill="url(#goldFoil)"/>
      <path d="M142 322 C126 338, 134 356, 152 352 C158 340, 152 328, 142 322 Z" fill="url(#goldFoil)"/>
      <!-- Leaves Right -->
      <path d="M272 68 C290 48, 312 52, 308 72 C294 78, 280 74, 272 68 Z" fill="url(#goldFoil)"/>
      <path d="M316 96 C338 84, 352 96, 340 112 C326 114, 318 104, 316 96 Z" fill="url(#goldFoil)"/>
      <path d="M346 148 C366 146, 374 164, 358 176 C344 172, 342 158, 346 148 Z" fill="url(#goldFoil)"/>
      <path d="M336 208 C358 214, 360 234, 342 240 C330 232, 330 218, 336 208 Z" fill="url(#goldFoil)"/>
      <path d="M302 268 C322 280, 318 300, 300 302 C290 290, 292 276, 302 268 Z" fill="url(#goldFoil)"/>
      <path d="M258 322 C274 338, 266 356, 248 352 C242 340, 248 328, 258 322 Z" fill="url(#goldFoil)"/>
      <!-- Crimson Winter Berries -->
      <circle cx="164" cy="78" r="5" fill="#C92A3E"/>
      <circle cx="174" cy="88" r="4.5" fill="#C92A3E"/>
      <circle cx="236" cy="78" r="5" fill="#C92A3E"/>
      <circle cx="226" cy="88" r="4.5" fill="#C92A3E"/>
      <circle cx="48" cy="186" r="5" fill="#C92A3E"/>
      <circle cx="352" cy="186" r="5" fill="#C92A3E"/>
      <circle cx="88" cy="244" r="5" fill="#C92A3E"/>
      <circle cx="312" cy="244" r="5" fill="#C92A3E"/>
      <circle cx="122" cy="306" r="5" fill="#C92A3E"/>
      <circle cx="278" cy="306" r="5" fill="#C92A3E"/>
      <!-- Corner Pine Sprigs -->
      <path d="M34 38 L78 52 M38 38 L52 78 M42 42 L68 68" stroke="url(#goldFoil)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M366 38 L322 52 M362 38 L348 78 M358 42 L332 68" stroke="url(#goldFoil)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M34 362 L78 348 M38 362 L52 322 M42 358 L68 332" stroke="url(#goldFoil)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M366 362 L322 348 M362 362 L348 322 M358 358 L332 332" stroke="url(#goldFoil)" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Snow Dots -->
      <circle cx="72" cy="128" r="2.5" fill="#FFF9F0" opacity="0.9"/>
      <circle cx="328" cy="128" r="2.5" fill="#FFF9F0" opacity="0.9"/>
      <circle cx="76" cy="282" r="2.5" fill="#FFF9F0" opacity="0.9"/>
      <circle cx="324" cy="282" r="2.5" fill="#FFF9F0" opacity="0.9"/>
      <!-- Bottom Gold Heart -->
      <path d="M200 326 C192 314, 174 316, 174 332 C174 346, 200 364, 200 364 C200 364, 226 346, 226 332 C226 316, 208 314, 200 326 Z" fill="url(#goldFoil)"/>
    </svg>`,
  },
  {
    id: 'golden-bell-garland',
    name: 'Golden Bell Garland',
    category: 'classics',
    defaultWidth: 520,
    defaultHeight: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 170" fill="none">
      <path d="M20 28 Q260 115 500 28" stroke="#9B6E3B" stroke-width="4" stroke-linecap="round"/>
      <!-- Bell 1 -->
      <g transform="translate(55,34) rotate(12)">
        <path d="M18 0 C8 0, 4 14, 0 38 L36 38 C32 14, 28 0, 18 0 Z" fill="#D6AD65" stroke="#9B6E3B" stroke-width="1.5"/>
        <circle cx="18" cy="42" r="5" fill="#9B6E3B"/>
      </g>
      <!-- Bell 2 -->
      <g transform="translate(145,58) rotate(6)">
        <path d="M20 0 C9 0, 4 16, 0 42 L40 42 C36 16, 31 0, 20 0 Z" fill="#E3BF7A" stroke="#9B6E3B" stroke-width="1.5"/>
        <circle cx="20" cy="46" r="5.5" fill="#9B6E3B"/>
      </g>
      <!-- Center Bell -->
      <g transform="translate(238,70)">
        <path d="M22 0 C10 0, 4 18, 0 46 L44 46 C40 18, 34 0, 22 0 Z" fill="#D6AD65" stroke="#9B6E3B" stroke-width="1.5"/>
        <circle cx="22" cy="50" r="6" fill="#9B6E3B"/>
      </g>
      <!-- Bell 4 -->
      <g transform="translate(334,58) rotate(-6)">
        <path d="M20 0 C9 0, 4 16, 0 42 L40 42 C36 16, 31 0, 20 0 Z" fill="#E3BF7A" stroke="#9B6E3B" stroke-width="1.5"/>
        <circle cx="20" cy="46" r="5.5" fill="#9B6E3B"/>
      </g>
      <!-- Bell 5 -->
      <g transform="translate(428,34) rotate(-12)">
        <path d="M18 0 C8 0, 4 14, 0 38 L36 38 C32 14, 28 0, 18 0 Z" fill="#D6AD65" stroke="#9B6E3B" stroke-width="1.5"/>
        <circle cx="18" cy="42" r="5" fill="#9B6E3B"/>
      </g>
    </svg>`,
  },
  {
    id: 'holly-berry-sprig',
    name: 'Holly & Berry Sprig',
    category: 'botanical',
    defaultWidth: 140,
    defaultHeight: 140,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <path d="M58 62 C36 52, 20 34, 26 16 C42 22, 54 38, 58 62 Z" fill="#174C3B"/>
      <path d="M62 62 C84 52, 100 34, 94 16 C78 22, 66 38, 62 62 Z" fill="#21634E"/>
      <path d="M60 64 C52 86, 38 102, 22 104 C26 84, 42 70, 60 64 Z" fill="#1F5E4A"/>
      <circle cx="56" cy="58" r="7" fill="#7B2638"/>
      <circle cx="68" cy="60" r="6.5" fill="#9B2C42"/>
      <circle cx="62" cy="70" r="6" fill="#7B2638"/>
      <circle cx="54" cy="56" r="2" fill="#FFF9F0" opacity="0.6"/>
    </svg>`,
  },
  {
    id: 'pine-branch',
    name: 'Golden Pine Sprig',
    category: 'botanical',
    defaultWidth: 160,
    defaultHeight: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" fill="none">
      <path d="M12 45 Q80 42 148 45" stroke="#6F5127" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 45 L16 24 M28 45 L18 66 M48 44 L36 18 M48 44 L38 70 M68 44 L56 16 M68 44 L58 72 M88 44 L76 18 M88 44 L78 70 M108 44 L98 22 M108 44 L98 66 M128 45 L118 28 M128 45 L118 62" stroke="#174C3B" stroke-width="3" stroke-linecap="round"/>
      <path d="M38 44 L28 24 M58 44 L48 20 M78 44 L68 20 M98 44 L88 24 M118 44 L108 28" stroke="#D6AD65" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'champagne-star',
    name: 'Champagne Foil Star',
    category: 'winter',
    defaultWidth: 100,
    defaultHeight: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <path d="M50 6 L61 36 L93 36 L67 55 L77 86 L50 67 L23 86 L33 55 L7 36 L39 36 Z" fill="#D6AD65" stroke="#B68B42" stroke-width="2"/>
      <path d="M50 18 L57 40 L79 40 L61 53 L68 74 L50 61 L32 74 L39 53 L21 40 L43 40 Z" fill="#E9CB89" opacity="0.65"/>
    </svg>`,
  },
  {
    id: 'north-star-sparkle',
    name: 'North Star Sparkle',
    category: 'winter',
    defaultWidth: 90,
    defaultHeight: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <path d="M50 5 L58 42 L95 50 L58 58 L50 95 L42 58 L5 50 L42 42 Z" fill="#D6AD65"/>
      <circle cx="50" cy="50" r="6" fill="#FFF9F0"/>
    </svg>`,
  },
  {
    id: 'delicate-snowflake',
    name: 'Crystal Snowflake',
    category: 'winter',
    defaultWidth: 110,
    defaultHeight: 110,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <g stroke="#D6AD65" stroke-width="3" stroke-linecap="round">
        <line x1="60" y1="10" x2="60" y2="110"/>
        <line x1="16" y1="35" x2="104" y2="85"/>
        <line x1="104" y1="35" x2="16" y2="85"/>
        <path d="M48 24 L60 34 L72 24 M48 96 L60 86 L72 96"/>
        <path d="M24 50 L36 46 L34 34 M84 86 L84 74 L96 70"/>
        <path d="M84 34 L84 46 L96 50 M24 70 L36 74 L34 86"/>
      </g>
      <circle cx="60" cy="60" r="7" fill="#FFF9F0" stroke="#D6AD65" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'white-snowflake',
    name: 'Frost Snowflake',
    category: 'winter',
    defaultWidth: 100,
    defaultHeight: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <g stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round">
        <line x1="60" y1="12" x2="60" y2="108"/>
        <line x1="18" y1="36" x2="102" y2="84"/>
        <line x1="102" y1="36" x2="18" y2="84"/>
        <path d="M50 26 L60 36 L70 26 M50 94 L60 84 L70 94"/>
        <path d="M28 52 L38 47 L35 36 M85 84 L82 73 L92 68"/>
        <path d="M85 36 L82 47 L92 52 M28 68 L38 73 L35 84"/>
      </g>
      <circle cx="60" cy="60" r="6" fill="#FFFFFF"/>
    </svg>`,
  },
  {
    id: 'evergreen-tree',
    name: 'Layered Evergreen Tree',
    category: 'classics',
    defaultWidth: 140,
    defaultHeight: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 180" fill="none">
      <rect x="61" y="142" width="18" height="26" rx="3" fill="#6F4E37"/>
      <polygon points="70,22 30,72 110,72" fill="#1E5F4A"/>
      <polygon points="70,48 22,108 118,108" fill="#174C3B"/>
      <polygon points="70,78 14,146 126,146" fill="#123D2F"/>
      <path d="M70 6 L74 16 L84 16 L76 22 L79 32 L70 26 L61 32 L64 22 L56 16 L66 16 Z" fill="#D6AD65"/>
      <circle cx="56" cy="64" r="4.5" fill="#7B2638"/>
      <circle cx="84" cy="92" r="4.5" fill="#D6AD65"/>
      <circle cx="48" cy="120" r="5" fill="#7B2638"/>
      <circle cx="90" cy="130" r="5" fill="#D6AD65"/>
      <circle cx="68" cy="106" r="4" fill="#FFF9F0"/>
    </svg>`,
  },
  {
    id: 'burgundy-gift-box',
    name: 'Burgundy & Gold Gift',
    category: 'classics',
    defaultWidth: 120,
    defaultHeight: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <rect x="20" y="46" width="80" height="58" rx="6" fill="#7B2638"/>
      <rect x="15" y="34" width="90" height="16" rx="4" fill="#923146"/>
      <rect x="53" y="34" width="14" height="70" fill="#D6AD65"/>
      <rect x="20" y="68" width="80" height="10" fill="#D6AD65"/>
      <path d="M60 34 C44 14, 24 22, 34 34 C42 36, 52 34, 60 34 Z" fill="#D6AD65"/>
      <path d="M60 34 C76 14, 96 22, 86 34 C78 36, 68 34, 60 34 Z" fill="#E3BF7A"/>
    </svg>`,
  },
  {
    id: 'burgundy-ribbon-bow',
    name: 'Velvet Ribbon Bow',
    category: 'classics',
    defaultWidth: 130,
    defaultHeight: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 90" fill="none">
      <path d="M68 42 L42 82 L56 76 L68 48 Z" fill="#631D2C"/>
      <path d="M72 42 L98 82 L84 76 L72 48 Z" fill="#631D2C"/>
      <path d="M68 36 C42 8, 12 18, 18 42 C24 62, 54 48, 68 36 Z" fill="#7B2638"/>
      <path d="M72 36 C98 8, 128 18, 122 42 C116 62, 86 48, 72 36 Z" fill="#943247"/>
      <circle cx="70" cy="36" r="10" fill="#D6AD65"/>
    </svg>`,
  },
  {
    id: 'christmas-lights',
    name: 'Warm String Lights',
    category: 'classics',
    defaultWidth: 480,
    defaultHeight: 80,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 80" fill="none">
      <path d="M10 18 Q120 46 240 20 Q360 -4 470 22" stroke="#174C3B" stroke-width="3" fill="none"/>
      <circle cx="65" cy="34" r="9" fill="#D6AD65"/>
      <circle cx="65" cy="34" r="15" fill="#D6AD65" opacity="0.22"/>
      <circle cx="145" cy="36" r="9" fill="#7B2638"/>
      <circle cx="145" cy="36" r="15" fill="#7B2638" opacity="0.2"/>
      <circle cx="235" cy="28" r="9" fill="#FFF2B2"/>
      <circle cx="235" cy="28" r="16" fill="#D6AD65" opacity="0.28"/>
      <circle cx="325" cy="18" r="9" fill="#174C3B"/>
      <circle cx="410" cy="24" r="9" fill="#D6AD65"/>
      <circle cx="410" cy="24" r="15" fill="#D6AD65" opacity="0.22"/>
    </svg>`,
  },
  {
    id: 'gold-foil-heart',
    name: 'Gold Foil Heart',
    category: 'romantic',
    defaultWidth: 90,
    defaultHeight: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <path d="M50 86 C50 86 12 60 12 34 C12 20 23 12 35 12 C43 12 48 17 50 22 C52 17 57 12 65 12 C77 12 88 20 88 34 C88 60 50 86 50 86 Z" fill="#D6AD65" stroke="#B68B42" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'crimson-heart',
    name: 'Burgundy Wax Heart',
    category: 'romantic',
    defaultWidth: 90,
    defaultHeight: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <path d="M50 86 C50 86 12 60 12 34 C12 20 23 12 35 12 C43 12 48 17 50 22 C52 17 57 12 65 12 C77 12 88 20 88 34 C88 60 50 86 50 86 Z" fill="#7B2638"/>
      <path d="M26 28 C28 22 34 20 38 22" stroke="#FFF9F0" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
    </svg>`,
  },
  {
    id: 'mistletoe-kiss',
    name: 'Mistletoe Branch',
    category: 'romantic',
    defaultWidth: 130,
    defaultHeight: 130,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <path d="M60 14 L60 44" stroke="#7B2638" stroke-width="3"/>
      <circle cx="60" cy="18" r="7" fill="#7B2638"/>
      <path d="M60 42 C44 52, 28 66, 26 88 C42 84, 54 68, 60 42 Z" fill="#174C3B"/>
      <path d="M60 42 C76 52, 92 66, 94 88 C78 84, 66 68, 60 42 Z" fill="#21634E"/>
      <circle cx="52" cy="74" r="6" fill="#FFF9F0" stroke="#D6AD65" stroke-width="1.5"/>
      <circle cx="68" cy="78" r="6" fill="#FFF9F0" stroke="#D6AD65" stroke-width="1.5"/>
      <circle cx="60" cy="88" r="6.5" fill="#FFF9F0" stroke="#D6AD65" stroke-width="1.5"/>
    </svg>`,
  },
  {
    id: 'cozy-cocoa-duo',
    name: 'Two Cozy Cocoa Mugs',
    category: 'romantic',
    defaultWidth: 160,
    defaultHeight: 110,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" fill="none">
      <!-- Steam -->
      <path d="M44 24 Q38 14 46 6 M96 24 Q90 14 98 6" stroke="#D6AD65" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M72 16 C72 12, 78 10, 80 14 C82 10, 88 12, 88 16 C88 22, 80 28, 80 28 C80 28, 72 22, 72 16 Z" fill="#7B2638"/>
      <!-- Mug 1 -->
      <rect x="24" y="34" width="44" height="52" rx="8" fill="#7B2638"/>
      <path d="M24 44 C12 44, 12 68, 24 68" stroke="#7B2638" stroke-width="6" fill="none"/>
      <ellipse cx="46" cy="36" rx="18" ry="5" fill="#FFF9F0"/>
      <!-- Mug 2 -->
      <rect x="86" y="34" width="44" height="52" rx="8" fill="#174C3B"/>
      <path d="M130 44 C142 44, 142 68, 130 68" stroke="#174C3B" stroke-width="6" fill="none"/>
      <ellipse cx="108" cy="36" rx="18" ry="5" fill="#FFF9F0"/>
    </svg>`,
  },
  {
    id: 'wax-seal-love',
    name: 'Wax Seal Emblem',
    category: 'romantic',
    defaultWidth: 100,
    defaultHeight: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="42" fill="#7B2638"/>
      <circle cx="50" cy="50" r="34" stroke="#D6AD65" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M50 66 C50 66 30 52 30 39 C30 32 36 27 42 27 C46 27 49 30 50 33 C51 30 54 27 58 27 C64 27 70 32 70 39 C70 52 50 66 50 66 Z" fill="#D6AD65"/>
    </svg>`,
  },
  {
    id: 'gold-ornate-frame',
    name: 'Gold Foil Card Border',
    category: 'frames',
    defaultWidth: 720,
    defaultHeight: 720,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none">
      <rect x="12" y="12" width="376" height="376" rx="8" stroke="#D6AD65" stroke-width="3"/>
      <rect x="22" y="22" width="356" height="356" rx="4" stroke="#D6AD65" stroke-width="1" stroke-dasharray="6 4"/>
      <circle cx="22" cy="22" r="5" fill="#D6AD65"/>
      <circle cx="378" cy="22" r="5" fill="#D6AD65"/>
      <circle cx="22" cy="378" r="5" fill="#D6AD65"/>
      <circle cx="378" cy="378" r="5" fill="#D6AD65"/>
    </svg>`,
  },
  {
    id: 'festive-divider',
    name: 'Gold Flourish Divider',
    category: 'frames',
    defaultWidth: 340,
    defaultHeight: 40,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 40" fill="none">
      <line x1="16" y1="20" x2="142" y2="20" stroke="#D6AD65" stroke-width="2" stroke-linecap="round"/>
      <path d="M170 6 L176 20 L170 34 L164 20 Z" fill="#D6AD65"/>
      <circle cx="154" cy="20" r="3" fill="#D6AD65"/>
      <circle cx="186" cy="20" r="3" fill="#D6AD65"/>
      <line x1="198" y1="20" x2="324" y2="20" stroke="#D6AD65" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'santa-hat-cute',
    name: 'Festive Santa Hat',
    category: 'classics',
    defaultWidth: 110,
    defaultHeight: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110" fill="none">
      <path d="M22 76 C28 32, 68 18, 96 42 C82 50, 74 62, 74 76 Z" fill="#7B2638"/>
      <rect x="16" y="72" width="66" height="18" rx="9" fill="#FFF9F0" stroke="#E8DCC8" stroke-width="2"/>
      <circle cx="98" cy="44" r="11" fill="#FFF9F0" stroke="#E8DCC8" stroke-width="2"/>
    </svg>`,
  },
];

export const STICKER_ASSETS: StickerAsset[] = RAW_STICKERS.map((s) => ({
  ...s,
  dataUri: toDataUri(s.svg),
}));

export const STICKER_MAP: Record<string, StickerAsset> = Object.fromEntries(
  STICKER_ASSETS.map((s) => [s.id, s])
);

export const STICKER_CATEGORIES: { id: StickerCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'botanical', label: 'Botanical' },
  { id: 'classics', label: 'Christmas' },
  { id: 'winter', label: 'Winter' },
  { id: 'romantic', label: 'Romantic' },
  { id: 'frames', label: 'Borders' },
];
