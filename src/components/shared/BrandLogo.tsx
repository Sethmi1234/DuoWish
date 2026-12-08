import { useId } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
  className?: string;
}

export function BrandLogo({
  href = '/',
  size = 'md',
  dark = false,
  className,
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const goldId = `duowish-gold-${uid}`;
  const globeId = `duowish-globe-${uid}`;
  const starId = `duowish-star-${uid}`;

  const emblemSize =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  const textSize =
    size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  const content = (
    <span className={cn('inline-flex items-center gap-2.5 group', className)}>
      <span
        className={cn(
          'relative flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105',
          emblemSize
        )}
      >
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="h-full w-full drop-shadow-[0_4px_10px_rgba(40,5,10,0.45)]"
        >
          <defs>
            <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF0C8" />
              <stop offset="50%" stopColor="#D9A657" />
              <stop offset="100%" stopColor="#9C6B28" />
            </linearGradient>
            <radialGradient id={globeId} cx="35%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#D92B3E" />
              <stop offset="55%" stopColor="#981320" />
              <stop offset="100%" stopColor="#4A050E" />
            </radialGradient>
            <radialGradient id={starId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="60%" stopColor="#F6D99A" />
              <stop offset="100%" stopColor="#D9A657" />
            </radialGradient>
          </defs>

          {/* Ornament Hanger Ring & Gold Crown Cap */}
          <circle
            cx="22"
            cy="5.5"
            r="2.6"
            stroke={`url(#${goldId})`}
            strokeWidth="1.5"
          />
          <rect
            x="18.2"
            y="7.5"
            width="7.6"
            height="3.6"
            rx="1.2"
            fill={`url(#${goldId})`}
          />

          {/* Crimson Velvet Ornament Globe */}
          <circle
            cx="22"
            cy="25.5"
            r="15.2"
            fill={`url(#${globeId})`}
            stroke={`url(#${goldId})`}
            strokeWidth="1.6"
          />

          {/* Subtle Inner Champagne Ring */}
          <circle
            cx="22"
            cy="25.5"
            r="12.6"
            stroke="#F6D99A"
            strokeOpacity="0.28"
            strokeWidth="0.85"
          />

          {/* Top-Left Specular Sheen */}
          <path
            d="M12.2 21.8 C13.2 17.2, 16.5 14.3, 20.5 13.4"
            stroke="#FFF4DF"
            strokeOpacity="0.4"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Evergreen Holly Leaves & Gold Berries at Ornament Collar */}
          <path
            d="M20.5 11.4 C17.2 9.8, 13.8 10.6, 12.6 13 C15.2 13.9, 18.2 13.2, 20.5 11.4 Z"
            fill="#1F664B"
            stroke="#F6D99A"
            strokeWidth="0.65"
          />
          <path
            d="M23.5 11.4 C26.8 9.8, 30.2 10.6, 31.4 13 C28.8 13.9, 25.8 13.2, 23.5 11.4 Z"
            fill="#1F664B"
            stroke="#F6D99A"
            strokeWidth="0.65"
          />
          <circle cx="21" cy="11.8" r="1.2" fill="#F6D99A" />
          <circle cx="23.2" cy="12.2" r="1.1" fill="#F6D99A" />

          {/* Twin Golden Embracing Arcs ("Duo") */}
          <path
            d="M15.6 19.2 C12.4 22.1, 12.4 27.6, 15.6 30.6"
            stroke={`url(#${goldId})`}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <path
            d="M28.4 19.2 C31.6 22.1, 31.6 27.6, 28.4 30.6"
            stroke={`url(#${goldId})`}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />

          {/* Glowing 4-Point Christmas Wish Star */}
          <path
            d="M22 16.4 L23.9 22.8 L30.2 24.7 L23.9 26.6 L22 33 L20.1 26.6 L13.8 24.7 L20.1 22.8 Z"
            fill={`url(#${starId})`}
          />

          {/* Warm Starlight Accent Dots */}
          <circle cx="15.8" cy="17.8" r="0.9" fill="#FFF2D6" fillOpacity="0.85" />
          <circle cx="28.3" cy="31.8" r="0.9" fill="#FFF2D6" fillOpacity="0.85" />
        </svg>
      </span>
      <span
        className={cn(
          'font-serif font-semibold tracking-tight leading-none',
          textSize,
          dark ? 'text-white' : 'text-charcoal'
        )}
      >
        Duo
        <span className={dark ? 'text-gold italic' : 'text-burgundy italic'}>
          Wish
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return <Link href={href}>{content}</Link>;
}
