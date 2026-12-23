'use client';

import { useId } from 'react';
import { cn } from '@/lib/utils';

interface OrnamentGraphicProps {
  type: string;
  size?: number;
  glow?: boolean;
  className?: string;
}

/**
 * Renders rich, realistic shaded Christmas ornaments with metallic caps,
 * glossy glass highlights, ribbons, bells, stars, and wrapped presents.
 */
export function OrnamentGraphic({
  type,
  size = 46,
  glow = false,
  className,
}: OrnamentGraphicProps) {
  const uid = useId().replace(/:/g, '');
  const g1 = `orn-g1-${uid}`;
  const g2 = `orn-g2-${uid}`;
  const g3 = `orn-g3-${uid}`;

  const style: React.CSSProperties = {
    width: size,
    height: size,
    filter: glow
      ? 'drop-shadow(0 6px 12px rgba(0,0,0,0.65)) drop-shadow(0 0 12px rgba(255,220,140,0.45))'
      : 'drop-shadow(0 5px 8px rgba(0,0,0,0.45))',
  };

  /* -------------------- TOPPERS -------------------- */
  if (type === 'topper-gold-star') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <radialGradient id={g1} cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FFFDF0" />
            <stop offset="45%" stopColor="#F8D878" />
            <stop offset="100%" stopColor="#AD731C" />
          </radialGradient>
        </defs>
        {/* Outer Bethlehem rays */}
        <path
          d="M32 2 L36 25 L59 32 L36 39 L32 62 L28 39 L5 32 L28 25 Z"
          fill={`url(#${g1})`}
          stroke="#FFF4CC"
          strokeWidth="0.9"
        />
        <path
          d="M32 10 L35 28 L50 18 L38 32 L50 46 L35 36 L32 54 L29 36 L14 46 L26 32 L14 18 L29 28 Z"
          fill="#FFE8A3"
          fillOpacity="0.65"
        />
        <circle cx="32" cy="32" r="5" fill="#FFFDF5" />
      </svg>
    );
  }

  if (type === 'topper-crystal-star') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <radialGradient id={g1} cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#CFEBF8" />
            <stop offset="100%" stopColor="#72B2D6" />
          </radialGradient>
        </defs>
        <g stroke={`url(#${g1})`} strokeWidth="2.8" strokeLinecap="round">
          <line x1="32" y1="5" x2="32" y2="59" />
          <line x1="5" y1="32" x2="59" y2="32" />
          <line x1="13" y1="13" x2="51" y2="51" />
          <line x1="51" y1="13" x2="13" y2="51" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round">
          <path d="M26 12 L32 18 L38 12" fill="none" />
          <path d="M26 52 L32 46 L38 52" fill="none" />
          <path d="M12 26 L18 32 L12 38" fill="none" />
          <path d="M52 26 L46 32 L52 38" fill="none" />
        </g>
        <polygon points="32,22 39,32 32,42 25,32" fill="#FFFFFF" fillOpacity="0.9" />
      </svg>
    );
  }

  if (type === 'topper-velvet-bow') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E62B3E" />
            <stop offset="55%" stopColor="#A81322" />
            <stop offset="100%" stopColor="#5C0710" />
          </linearGradient>
        </defs>
        <path d="M28 32 L14 58 L24 53 L31 36 Z" fill={`url(#${g1})`} stroke="#E8C27A" strokeWidth="0.9" />
        <path d="M36 32 L50 58 L40 53 L33 36 Z" fill={`url(#${g1})`} stroke="#E8C27A" strokeWidth="0.9" />
        <path d="M32 28 C20 10, 4 14, 7 28 C10 40, 24 38, 32 31 Z" fill={`url(#${g1})`} stroke="#F2D28E" strokeWidth="1" />
        <path d="M32 28 C44 10, 60 14, 57 28 C54 40, 40 38, 32 31 Z" fill={`url(#${g1})`} stroke="#F2D28E" strokeWidth="1" />
        <rect x="26" y="23" width="12" height="12" rx="4" fill="#B91C2B" stroke="#F6D99A" strokeWidth="1.2" />
        <circle cx="32" cy="29" r="2.2" fill="#F6D99A" />
      </svg>
    );
  }

  if (type === 'topper-angel-wings') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7DB" />
            <stop offset="55%" stopColor="#E5B964" />
            <stop offset="100%" stopColor="#9E6A22" />
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="11" rx="9" ry="3" fill="none" stroke="#FFF2C2" strokeWidth="1.8" />
        <path d="M30 28 C18 14, 4 18, 6 32 C10 40, 18 42, 28 38 C20 44, 15 49, 24 52 C29 50, 31 44, 31 38 Z" fill={`url(#${g1})`} stroke="#FFF4D1" strokeWidth="0.8" />
        <path d="M34 28 C46 14, 60 18, 58 32 C54 40, 46 42, 36 38 C44 44, 49 49, 40 52 C35 50, 33 44, 33 38 Z" fill={`url(#${g1})`} stroke="#FFF4D1" strokeWidth="0.8" />
        <circle cx="32" cy="30" r="6" fill="#FFF7E2" stroke="#D9A657" strokeWidth="1.2" />
        <path d="M32 25 L33.5 29.5 L38 30 L34.2 32.5 L35.5 36.5 L32 34 L28.5 36.5 L29.8 32.5 L26 30 L30.5 29.5 Z" fill="#D9A657" />
      </svg>
    );
  }

  /* -------------------- BELLS -------------------- */
  if (type === 'bell-twin-gold') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4C7" />
            <stop offset="45%" stopColor="#E5B24C" />
            <stop offset="100%" stopColor="#8C5912" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="6" r="3" fill="none" stroke="#F6D99A" strokeWidth="1.6" />
        {/* Left bell */}
        <g transform="translate(23,36) rotate(18)">
          <path d="M0 -16 C-8 -16, -12 -6, -14 8 L-17 12 L17 12 L14 8 C12 -6, 8 -16, 0 -16 Z" fill={`url(#${g1})`} stroke="#FFF2C2" strokeWidth="0.8" />
          <circle cx="0" cy="14" r="3.4" fill="#8C5912" />
          <path d="M-6 -8 C-7 -2, -8 4, -9 7" stroke="#FFF9E6" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
        {/* Right bell */}
        <g transform="translate(41,36) rotate(-18)">
          <path d="M0 -16 C-8 -16, -12 -6, -14 8 L-17 12 L17 12 L14 8 C12 -6, 8 -16, 0 -16 Z" fill={`url(#${g1})`} stroke="#FFF2C2" strokeWidth="0.8" />
          <circle cx="0" cy="14" r="3.4" fill="#8C5912" />
          <path d="M-6 -8 C-7 -2, -8 4, -9 7" stroke="#FFF9E6" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
        {/* Red ribbon bow at top */}
        <path d="M32 16 C23 9, 14 13, 18 20 C22 23, 28 21, 32 18 Z" fill="#C91D2E" />
        <path d="M32 16 C41 9, 50 13, 46 20 C42 23, 36 21, 32 18 Z" fill="#C91D2E" />
        <circle cx="32" cy="17" r="3.2" fill="#9E1220" stroke="#F6D99A" strokeWidth="0.8" />
      </svg>
    );
  }

  if (type === 'bell-sleigh-gold' || type === 'bell-silver-holly' || type === 'bell-crimson-jingle') {
    const isSilver = type === 'bell-silver-holly';
    const isCrimson = type === 'bell-crimson-jingle';
    const c0 = isSilver ? '#FFFFFF' : isCrimson ? '#FF7585' : '#FFF3C4';
    const c1 = isSilver ? '#CBD5E1' : isCrimson ? '#C61C2C' : '#DFAA46';
    const c2 = isSilver ? '#64748B' : isCrimson ? '#630812' : '#7D4E10';
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <radialGradient id={g1} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={c0} />
            <stop offset="50%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </radialGradient>
        </defs>
        <circle cx="32" cy="9" r="3.5" fill="none" stroke="#F6D99A" strokeWidth="1.8" />
        <rect x="27" y="12" width="10" height="4" rx="1.5" fill="#D9A657" />
        {isCrimson ? (
          <>
            <circle cx="32" cy="36" r="19" fill={`url(#${g1})`} stroke="#F6D99A" strokeWidth="1" />
            <path d="M16 41 Q32 48 48 41" fill="none" stroke="#42050B" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="22" cy="43" r="3" fill="#42050B" />
            <circle cx="42" cy="43" r="3" fill="#42050B" />
            <ellipse cx="25" cy="27" rx="5" ry="3" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-25 25 27)" />
          </>
        ) : (
          <>
            <path
              d="M32 16 C20 16, 16 28, 14 44 L10 50 L54 50 L50 44 C48 28, 44 16, 32 16 Z"
              fill={`url(#${g1})`}
              stroke="#FFF6DD"
              strokeWidth="0.9"
            />
            <ellipse cx="32" cy="50" rx="22" ry="3.5" fill={c2} />
            <circle cx="32" cy="53" r="4.5" fill="#D9A657" stroke="#FFF4D1" strokeWidth="0.8" />
            <path d="M23 24 C21 31, 20 38, 19 44" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            {isSilver && (
              <>
                <path d="M32 18 C24 12, 16 14, 16 20 C22 22, 27 21, 32 18 Z" fill="#1D5C43" />
                <path d="M32 18 C40 12, 48 14, 48 20 C42 22, 37 21, 32 18 Z" fill="#1D5C43" />
                <circle cx="30" cy="18" r="2.2" fill="#D62839" />
                <circle cx="34" cy="19" r="2.2" fill="#D62839" />
              </>
            )}
          </>
        )}
      </svg>
    );
  }

  /* -------------------- GLASS BAUBLES -------------------- */
  if (type.startsWith('bauble-')) {
    const palettes: Record<string, [string, string, string]> = {
      'bauble-ruby': ['#FF7B8B', '#C8192C', '#590610'],
      'bauble-gold': ['#FFF7D6', '#DFAC4C', '#7A4D10'],
      'bauble-emerald': ['#6FD1A3', '#1E6D4E', '#0A3122'],
      'bauble-rose-pearl': ['#FFF0F3', '#E89EB0', '#8C4054'],
      'bauble-snowflake': ['#F2FAFF', '#79B6D6', '#254C6B'],
      'bauble-peppermint': ['#FFFFFF', '#E62E41', '#8F0F1D'],
    };
    const [p0, p1, p2] = palettes[type] || palettes['bauble-ruby'];
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <radialGradient id={g1} cx="34%" cy="28%" r="68%">
            <stop offset="0%" stopColor={p0} />
            <stop offset="48%" stopColor={p1} />
            <stop offset="100%" stopColor={p2} />
          </radialGradient>
          <linearGradient id={g2} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9C6B22" />
            <stop offset="50%" stopColor="#FFF0BC" />
            <stop offset="100%" stopColor="#9C6B22" />
          </linearGradient>
          <clipPath id={g3}>
            <circle cx="32" cy="38" r="20" />
          </clipPath>
        </defs>
        {/* Hanger ring & fluted brass cap */}
        <circle cx="32" cy="8" r="3.4" fill="none" stroke="#F6D99A" strokeWidth="1.6" />
        <rect x="26" y="11" width="12" height="7" rx="2" fill={`url(#${g2})`} />
        {/* Main glossy glass sphere */}
        <circle cx="32" cy="38" r="20" fill={`url(#${g1})`} stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="0.9" />
        {/* Special surface patterns */}
        {type === 'bauble-peppermint' && (
          <g clipPath={`url(#${g3})`} stroke="#FFFFFF" strokeWidth="5.5" strokeOpacity="0.88">
            <path d="M10 22 Q32 34 54 22" fill="none" />
            <path d="M8 36 Q32 48 56 36" fill="none" />
            <path d="M10 50 Q32 62 54 50" fill="none" />
          </g>
        )}
        {type === 'bauble-snowflake' && (
          <g stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" opacity="0.9">
            <line x1="32" y1="27" x2="32" y2="49" />
            <line x1="21" y1="38" x2="43" y2="38" />
            <line x1="24" y1="30" x2="40" y2="46" />
            <line x1="40" y1="30" x2="24" y2="46" />
          </g>
        )}
        {(type === 'bauble-ruby' || type === 'bauble-emerald') && (
          <path d="M14 39 Q32 45 50 39" fill="none" stroke="#F6D99A" strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="3 3" />
        )}
        {/* Realistic curved glass specular highlight */}
        <ellipse cx="24" cy="29" rx="6" ry="3.6" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-32 24 29)" />
        <circle cx="20" cy="35" r="1.8" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    );
  }

  /* -------------------- STARS & SNOWFLAKES -------------------- */
  if (type === 'star-hammered-gold') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8D9" />
            <stop offset="50%" stopColor="#E3AF4D" />
            <stop offset="100%" stopColor="#8F5C16" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="7" r="2.8" fill="none" stroke="#F6D99A" strokeWidth="1.5" />
        <polygon
          points="32,10 38,25 54,26 42,36 46,52 32,43 18,52 22,36 10,26 26,25"
          fill={`url(#${g1})`}
          stroke="#FFF4CC"
          strokeWidth="1"
        />
        <polygon points="32,16 35,28 32,39 29,28" fill="#FFFFFF" fillOpacity="0.35" />
      </svg>
    );
  }

  if (type === 'star-snowflake-lace') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <g stroke="#EAF7FF" strokeWidth="2.4" strokeLinecap="round">
          <line x1="32" y1="8" x2="32" y2="56" />
          <line x1="8" y1="32" x2="56" y2="32" />
          <line x1="15" y1="15" x2="49" y2="49" />
          <line x1="49" y1="15" x2="15" y2="49" />
        </g>
        <g stroke="#B8E0F7" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M27 14 L32 19 L37 14" />
          <path d="M27 50 L32 45 L37 50" />
          <path d="M14 27 L19 32 L14 37" />
          <path d="M50 27 L45 32 L50 37" />
        </g>
        <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (type === 'star-icicle') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#C4E6F8" />
            <stop offset="100%" stopColor="#72B1D4" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="6" r="2.6" fill="none" stroke="#F6D99A" strokeWidth="1.4" />
        <path d="M26 10 Q32 8 38 10 L36 28 L34 45 L32 61 L30 45 L28 28 Z" fill={`url(#${g1})`} stroke="#FFFFFF" strokeWidth="0.9" />
        <path d="M30 14 L31 50" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'star-crescent-moon') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="55%" stopColor="#E4B254" />
            <stop offset="100%" stopColor="#94611A" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="7" r="2.6" fill="none" stroke="#F6D99A" strokeWidth="1.4" />
        <path
          d="M39 13 A21 21 0 1 0 51 43 A16 16 0 1 1 39 13 Z"
          fill={`url(#${g1})`}
          stroke="#FFF3C7"
          strokeWidth="1"
        />
        <polygon points="44,24 46,29 51,30 46,32 44,37 42,32 37,30 42,29" fill="#FFF7DC" />
      </svg>
    );
  }

  /* -------------------- COZY CLASSICS -------------------- */
  if (type === 'cozy-candy-cane') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <path
          d="M24 24 C24 10, 44 10, 44 23 L44 54"
          fill="none"
          stroke="#FFF9F4"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M24 24 C24 10, 44 10, 44 23 L44 54"
          fill="none"
          stroke="#D61F32"
          strokeWidth="10"
          strokeDasharray="6 8"
          strokeLinecap="butt"
        />
        <path d="M36 27 C30 22, 24 26, 28 31 Z" fill="#1D6649" />
        <path d="M38 27 C44 22, 50 26, 46 31 Z" fill="#1D6649" />
        <circle cx="37" cy="28" r="2.2" fill="#D61F32" />
      </svg>
    );
  }

  if (type === 'cozy-gingerbread') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <radialGradient id={g1} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#D48B4B" />
            <stop offset="100%" stopColor="#8A4B1B" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="8" r="2.8" fill="none" stroke="#F6D99A" strokeWidth="1.5" />
        <path
          d="M32 54 C14 42, 8 30, 12 20 C16 12, 26 12, 32 20 C38 12, 48 12, 52 20 C56 30, 50 42, 32 54 Z"
          fill={`url(#${g1})`}
          stroke="#FFF8EF"
          strokeWidth="2.4"
          strokeDasharray="4 3"
        />
        <circle cx="32" cy="34" r="3.5" fill="#D62839" />
        <circle cx="24" cy="27" r="2" fill="#FFF8EF" />
        <circle cx="40" cy="27" r="2" fill="#FFF8EF" />
      </svg>
    );
  }

  if (type === 'cozy-pinecone') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <circle cx="32" cy="7" r="2.8" fill="none" stroke="#F6D99A" strokeWidth="1.4" />
        <ellipse cx="32" cy="35" rx="15" ry="20" fill="#6B3D22" />
        <g fill="#8B532F" stroke="#4D2915" strokeWidth="1">
          <ellipse cx="32" cy="22" rx="9" ry="5" />
          <ellipse cx="25" cy="30" rx="8" ry="5" />
          <ellipse cx="39" cy="30" rx="8" ry="5" />
          <ellipse cx="24" cy="39" rx="8" ry="5" />
          <ellipse cx="40" cy="39" rx="8" ry="5" />
          <ellipse cx="32" cy="46" rx="10" ry="5" />
        </g>
        {/* Soft snow frosting on tips */}
        <path d="M24 20 Q32 23 40 20" stroke="#F4FAFC" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M20 37 Q26 40 31 37" stroke="#F4FAFC" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M35 37 Q40 40 44 37" stroke="#F4FAFC" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (type === 'cozy-ribbon-bow') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <linearGradient id={g1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F03A4D" />
            <stop offset="60%" stopColor="#A81322" />
            <stop offset="100%" stopColor="#5E0710" />
          </linearGradient>
        </defs>
        <path d="M29 31 L18 55 L25 51 L31 34 Z" fill={`url(#${g1})`} />
        <path d="M35 31 L46 55 L39 51 L33 34 Z" fill={`url(#${g1})`} />
        <path d="M32 28 C22 14, 8 18, 12 30 C16 38, 26 36, 32 30 Z" fill={`url(#${g1})`} stroke="#F6D99A" strokeWidth="0.9" />
        <path d="M32 28 C42 14, 56 18, 52 30 C48 38, 38 36, 32 30 Z" fill={`url(#${g1})`} stroke="#F6D99A" strokeWidth="0.9" />
        <circle cx="32" cy="29" r="5" fill="#C91D2E" stroke="#F6D99A" strokeWidth="1.2" />
      </svg>
    );
  }

  if (type === 'cozy-holly-sprig') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <path d="M32 34 C18 22, 8 24, 8 36 C16 40, 24 40, 32 34 Z" fill="#1D6649" stroke="#2D8A65" strokeWidth="1" />
        <path d="M32 34 C46 22, 56 24, 56 36 C48 40, 40 40, 32 34 Z" fill="#17523A" stroke="#2D8A65" strokeWidth="1" />
        <path d="M32 32 C26 18, 28 10, 34 10 C38 18, 38 24, 32 32 Z" fill="#237555" />
        <circle cx="29" cy="35" r="4.5" fill="#D91E30" />
        <circle cx="36" cy="35" r="4.5" fill="#B81424" />
        <circle cx="32.5" cy="29" r="4.2" fill="#E62B3E" />
        <circle cx="28" cy="33.5" r="1.2" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="31.5" cy="27.5" r="1.2" fill="#FFFFFF" fillOpacity="0.65" />
      </svg>
    );
  }

  if (type === 'cozy-stocking') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <circle cx="26" cy="7" r="2.6" fill="none" stroke="#F6D99A" strokeWidth="1.4" />
        <path
          d="M22 14 L42 14 L42 38 C42 48, 32 56, 20 55 C12 54, 11 45, 18 41 L22 39 Z"
          fill="#C21B2B"
          stroke="#7D0C17"
          strokeWidth="1"
        />
        <rect x="19" y="11" width="26" height="9" rx="4" fill="#FFF8EE" stroke="#E8D8C3" strokeWidth="1" />
        <path d="M22 27 L42 27" stroke="#F6D99A" strokeWidth="2.5" strokeDasharray="3 3" />
        <circle cx="17" cy="48" r="5" fill="#FFF8EE" fillOpacity="0.9" />
      </svg>
    );
  }

  /* -------------------- COUPLE LOVE & GIFTS -------------------- */
  if (type === 'couple-heart-locket') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <defs>
          <radialGradient id={g1} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF7588" />
            <stop offset="45%" stopColor="#C8192C" />
            <stop offset="100%" stopColor="#5C0711" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="8" r="3" fill="none" stroke="#F6D99A" strokeWidth="1.6" />
        <path
          d="M32 55 C13 43, 8 30, 12 20 C16 12, 26 12, 32 20 C38 12, 48 12, 52 20 C56 30, 51 43, 32 55 Z"
          fill={`url(#${g1})`}
          stroke="#F6D99A"
          strokeWidth="2"
        />
        <path
          d="M32 45 C22 38, 19 31, 21 26 C23 22, 29 22, 32 26 C35 22, 41 22, 43 26 C45 31, 42 38, 32 45 Z"
          fill="none"
          stroke="#FFF1CC"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        <ellipse cx="22" cy="23" rx="4.5" ry="2.6" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-30 22 23)" />
      </svg>
    );
  }

  if (type === 'couple-mistletoe') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <path d="M32 10 L32 30" stroke="#7A5230" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="20" cy="34" rx="11" ry="6" fill="#2A7B59" transform="rotate(-24 20 34)" />
        <ellipse cx="44" cy="34" rx="11" ry="6" fill="#1F6347" transform="rotate(24 44 34)" />
        <ellipse cx="24" cy="46" rx="10" ry="5.5" fill="#1D5C43" transform="rotate(-48 24 46)" />
        <ellipse cx="40" cy="46" rx="10" ry="5.5" fill="#2A7B59" transform="rotate(48 40 46)" />
        <circle cx="29" cy="39" r="3.4" fill="#FFFDF7" stroke="#E6DCC8" strokeWidth="0.8" />
        <circle cx="35" cy="39" r="3.4" fill="#FFFDF7" stroke="#E6DCC8" strokeWidth="0.8" />
        <circle cx="32" cy="44" r="3.6" fill="#FFFDF7" stroke="#E6DCC8" strokeWidth="0.8" />
        {/* Red ribbon tie */}
        <path d="M32 16 C25 11, 18 14, 21 19 Z" fill="#D61F32" />
        <path d="M32 16 C39 11, 46 14, 43 19 Z" fill="#D61F32" />
        <circle cx="32" cy="17" r="2.5" fill="#F6D99A" />
      </svg>
    );
  }

  if (type === 'couple-love-letter') {
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        <circle cx="32" cy="9" r="2.6" fill="none" stroke="#F6D99A" strokeWidth="1.5" />
        <rect x="10" y="16" width="44" height="32" rx="5" fill="#FFF7EB" stroke="#D9A657" strokeWidth="1.6" />
        <path d="M11 18 L32 35 L53 18" fill="none" stroke="#D9A657" strokeWidth="1.6" />
        <circle cx="32" cy="34" r="6.5" fill="#B91C2B" stroke="#F6D99A" strokeWidth="1.2" />
        <path d="M32 37.5 C29 35.5, 28 33.5, 29 32 C30 31, 31.5 31.5, 32 32.8 C32.5 31.5, 34 31, 35 32 C36 33.5, 35 35.5, 32 37.5 Z" fill="#F6D99A" />
      </svg>
    );
  }

  /* -------------------- WRAPPED GIFTS (UNDER TREE) -------------------- */
  if (type.startsWith('gift-')) {
    const giftPalettes: Record<string, { box: string; lid: string; ribbon: string }> = {
      'gift-crimson-gold': { box: '#A51423', lid: '#C81E30', ribbon: '#E8BA62' },
      'gift-champagne': { box: '#E9D4B0', lid: '#F6E6CA', ribbon: '#B91C2B' },
      'gift-evergreen': { box: '#19543D', lid: '#226E51', ribbon: '#E8BA62' },
    };
    const p = giftPalettes[type] || giftPalettes['gift-crimson-gold'];
    return (
      <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
        {/* Gift box body */}
        <rect x="10" y="24" width="44" height="32" rx="4" fill={p.box} stroke="#000000" strokeOpacity="0.18" strokeWidth="1" />
        {/* Gift lid */}
        <rect x="7" y="18" width="50" height="9" rx="3" fill={p.lid} stroke="#000000" strokeOpacity="0.14" strokeWidth="1" />
        {/* Satin ribbons */}
        <rect x="28" y="18" width="8" height="38" fill={p.ribbon} />
        <rect x="10" y="36" width="44" height="6" fill={p.ribbon} />
        {/* Top satin bow loops */}
        <path d="M32 18 C22 6, 12 10, 18 18 Z" fill={p.ribbon} />
        <path d="M32 18 C42 6, 52 10, 46 18 Z" fill={p.ribbon} />
        <circle cx="32" cy="18" r="3.4" fill={p.ribbon} stroke="#FFF6DF" strokeWidth="0.8" />
      </svg>
    );
  }

  // Fallback gold star
  return (
    <svg viewBox="0 0 64 64" style={style} className={cn('select-none', className)}>
      <circle cx="32" cy="32" r="18" fill="#D9A657" />
    </svg>
  );
}
