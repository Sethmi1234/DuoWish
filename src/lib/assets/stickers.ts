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
  {
    id: 'snowglobe-couple',
    name: 'Winter Snowglobe',
    category: 'romantic',
    defaultWidth: 220,
    defaultHeight: 240,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 240" fill="none">
      <circle cx="110" cy="96" r="82" fill="#DCEAF0" fill-opacity="0.22" stroke="#D6AD65" stroke-width="3"/>
      <path d="M40 132 Q110 118 180 132 A82 82 0 0 1 40 132 Z" fill="#FFF9F0"/>
      <polygon points="74,78 52,126 96,126" fill="#174C3B"/>
      <polygon points="146,84 126,126 166,126" fill="#1E5F4A"/>
      <path d="M110 114 C110 114 90 100 90 86 C90 77 97 72 103 72 C107 72 109 75 110 78 C111 75 113 72 117 72 C123 72 130 77 130 86 C130 100 110 114 110 114 Z" fill="#7B2638"/>
      <circle cx="72" cy="52" r="2.5" fill="#FFF9F0"/>
      <circle cx="145" cy="54" r="3" fill="#FFF9F0"/>
      <circle cx="110" cy="38" r="2.5" fill="#D6AD65"/>
      <circle cx="58" cy="84" r="2" fill="#FFF9F0"/>
      <circle cx="162" cy="88" r="2" fill="#FFF9F0"/>
      <path d="M56 172 H164 L176 212 H44 Z" fill="#7B2638" stroke="#D6AD65" stroke-width="2"/>
      <rect x="64" y="186" width="92" height="14" rx="4" fill="#D6AD65"/>
    </svg>`,
  },
  {
    id: 'candlelight-trio',
    name: 'Glowing Holiday Candles',
    category: 'romantic',
    defaultWidth: 180,
    defaultHeight: 200,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200" fill="none">
      <circle cx="90" cy="38" r="28" fill="#D6AD65" opacity="0.18"/>
      <circle cx="48" cy="64" r="20" fill="#D6AD65" opacity="0.15"/>
      <circle cx="132" cy="68" r="20" fill="#D6AD65" opacity="0.15"/>
      <!-- Center Candle -->
      <rect x="76" y="64" width="28" height="106" rx="5" fill="#FFF9F0" stroke="#E8DCC8" stroke-width="1.5"/>
      <path d="M90 28 C96 38, 97 48, 90 52 C83 48, 84 38, 90 28 Z" fill="#E8B949"/>
      <path d="M90 36 C93 42, 93 47, 90 50 C87 47, 87 42, 90 36 Z" fill="#FFF7D6"/>
      <!-- Left Candle -->
      <rect x="36" y="88" width="24" height="82" rx="4" fill="#F5EBDC" stroke="#D6AD65" stroke-width="1.5"/>
      <path d="M48 56 C53 64, 54 72, 48 76 C42 72, 43 64, 48 56 Z" fill="#E8B949"/>
      <!-- Right Candle -->
      <rect x="120" y="94" width="24" height="76" rx="4" fill="#F5EBDC" stroke="#D6AD65" stroke-width="1.5"/>
      <path d="M132 62 C137 70, 138 78, 132 82 C126 78, 127 70, 132 62 Z" fill="#E8B949"/>
      <!-- Holly Base -->
      <ellipse cx="90" cy="172" rx="68" ry="12" fill="#174C3B"/>
      <circle cx="68" cy="170" r="5" fill="#7B2638"/>
      <circle cx="90" cy="174" r="5" fill="#7B2638"/>
      <circle cx="112" cy="170" r="5" fill="#7B2638"/>
    </svg>`,
  },
  {
    id: 'gingerbread-duo',
    name: 'Gingerbread Couple',
    category: 'classics',
    defaultWidth: 220,
    defaultHeight: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 170" fill="none">
      <!-- Left Gingerbread -->
      <circle cx="68" cy="44" r="24" fill="#A66B3E"/>
      <path d="M32 84 C32 70, 104 70, 104 84 L96 146 C96 154, 80 154, 78 144 L72 118 L64 118 L58 144 C56 154, 40 154, 40 146 Z" fill="#A66B3E"/>
      <circle cx="60" cy="40" r="3" fill="#FFF9F0"/>
      <circle cx="76" cy="40" r="3" fill="#FFF9F0"/>
      <path d="M60 50 Q68 58 76 50" stroke="#FFF9F0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="68" cy="88" r="3.5" fill="#7B2638"/>
      <circle cx="68" cy="102" r="3.5" fill="#174C3B"/>
      <!-- Right Gingerbread -->
      <circle cx="152" cy="44" r="24" fill="#B57748"/>
      <path d="M116 84 C116 70, 188 70, 188 84 L180 146 C180 154, 164 154, 162 144 L156 118 L148 118 L142 144 C140 154, 124 154, 124 146 Z" fill="#B57748"/>
      <circle cx="144" cy="40" r="3" fill="#FFF9F0"/>
      <circle cx="160" cy="40" r="3" fill="#FFF9F0"/>
      <path d="M144 50 Q152 58 160 50" stroke="#FFF9F0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="152" cy="88" r="3.5" fill="#D6AD65"/>
      <circle cx="152" cy="102" r="3.5" fill="#7B2638"/>
      <!-- Shared Heart -->
      <path d="M110 92 C110 92 94 80 94 70 C94 63 99 59 104 59 C107 59 109 61 110 64 C111 61 113 59 116 59 C121 59 126 63 126 70 C126 80 110 92 110 92 Z" fill="#C92A3E"/>
    </svg>`,
  },
  {
    id: 'candy-cane-heart',
    name: 'Candy Cane Heart',
    category: 'classics',
    defaultWidth: 160,
    defaultHeight: 160,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">
      <path d="M80 132 L34 78 C18 58, 28 28, 52 28 C68 28, 78 40, 80 54" stroke="#FFF9F0" stroke-width="16" stroke-linecap="round"/>
      <path d="M80 132 L126 78 C142 58, 132 28, 108 28 C92 28, 82 40, 80 54" stroke="#FFF9F0" stroke-width="16" stroke-linecap="round"/>
      <path d="M80 132 L34 78 C18 58, 28 28, 52 28 C68 28, 78 40, 80 54" stroke="#C92A3E" stroke-width="14" stroke-linecap="round" stroke-dasharray="10 12"/>
      <path d="M80 132 L126 78 C142 58, 132 28, 108 28 C92 28, 82 40, 80 54" stroke="#C92A3E" stroke-width="14" stroke-linecap="round" stroke-dasharray="10 12"/>
      <circle cx="80" cy="128" r="9" fill="#D6AD65"/>
    </svg>`,
  },
  {
    id: 'gold-ornament-bauble',
    name: 'Gold Foil Ornament',
    category: 'classics',
    defaultWidth: 130,
    defaultHeight: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 170" fill="none">
      <line x1="65" y1="0" x2="65" y2="34" stroke="#D6AD65" stroke-width="2.5"/>
      <rect x="53" y="34" width="24" height="14" rx="4" fill="#B68B42"/>
      <circle cx="65" cy="100" r="52" fill="#D6AD65"/>
      <circle cx="65" cy="100" r="44" stroke="#FFF9F0" stroke-width="1.5" stroke-dasharray="5 4"/>
      <path d="M65 68 L72 90 L94 96 L72 102 L65 124 L58 102 L36 96 L58 90 Z" fill="#FFF9F0"/>
    </svg>`,
  },
  {
    id: 'evergreen-berry-wreath',
    name: 'Evergreen Berry Wreath',
    category: 'botanical',
    defaultWidth: 320,
    defaultHeight: 320,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" fill="none">
      <circle cx="140" cy="140" r="96" stroke="#174C3B" stroke-width="28"/>
      <circle cx="140" cy="140" r="96" stroke="#226851" stroke-width="14" stroke-dasharray="18 14"/>
      <circle cx="140" cy="140" r="78" stroke="#D6AD65" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="94" cy="56" r="6" fill="#C92A3E"/>
      <circle cx="186" cy="56" r="6" fill="#C92A3E"/>
      <circle cx="52" cy="122" r="6" fill="#C92A3E"/>
      <circle cx="228" cy="122" r="6" fill="#C92A3E"/>
      <circle cx="66" cy="192" r="6" fill="#C92A3E"/>
      <circle cx="214" cy="192" r="6" fill="#C92A3E"/>
      <circle cx="140" cy="44" r="6" fill="#D6AD65"/>
      <!-- Bottom Burgundy Ribbon Bow -->
      <path d="M138 232 L112 270 L126 264 L138 238 Z" fill="#631D2C"/>
      <path d="M142 232 L168 270 L154 264 L142 238 Z" fill="#631D2C"/>
      <path d="M138 228 C114 202, 86 212, 92 234 C98 252, 126 238, 138 228 Z" fill="#7B2638"/>
      <path d="M142 228 C166 202, 194 212, 188 234 C182 252, 154 238, 142 228 Z" fill="#943247"/>
      <circle cx="140" cy="228" r="8" fill="#D6AD65"/>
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
