'use client';

import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/* Hanging Christmas ornaments that drop in on strings and gently swing       */
/* -------------------------------------------------------------------------- */

const ORNAMENTS = [
  { left: '6%', string: 70, size: 34, color: 'crimson', delay: 0.2, swing: 4.4, hideMobile: false },
  { left: '15%', string: 130, size: 26, color: 'gold', delay: 0.45, swing: 3.8, hideMobile: true },
  { left: '24%', string: 46, size: 22, color: 'heart', delay: 0.7, swing: 5.1, hideMobile: true },
  { left: '72%', string: 54, size: 24, color: 'heart', delay: 0.6, swing: 4.8, hideMobile: true },
  { left: '82%', string: 118, size: 30, color: 'gold', delay: 0.35, swing: 4.1, hideMobile: false },
  { left: '92%', string: 64, size: 36, color: 'crimson', delay: 0.9, swing: 5.4, hideMobile: true },
] as const;

function OrnamentBauble({ color, size }: { color: 'crimson' | 'gold'; size: number }) {
  const body =
    color === 'crimson'
      ? 'radial-gradient(circle at 32% 30%, #ff6b7a 0%, #c8192c 38%, #6e0a15 100%)'
      : 'radial-gradient(circle at 32% 30%, #fff1c9 0%, #e1b066 40%, #8a5a1c 100%)';
  return (
    <div className="flex flex-col items-center">
      <span className="h-1.5 w-3 rounded-t-sm bg-gradient-to-b from-[#f6dfa6] to-[#a87a34]" />
      <span
        className="relative block rounded-full shadow-[0_8px_22px_rgba(0,0,0,0.45)]"
        style={{ width: size, height: size, background: body }}
      >
        <span className="absolute left-[22%] top-[18%] h-[22%] w-[22%] rounded-full bg-white/60 blur-[1px]" />
        <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#f6dfa6]/45" />
      </span>
    </div>
  );
}

export function HangingOrnaments({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-x-0 top-0 z-[5] h-64 overflow-visible', className)}
    >
      {ORNAMENTS.map((o, i) => (
        <div
          key={i}
          className={cn('absolute top-0 animate-ornament-drop', o.hideMobile && 'hidden md:block')}
          style={{ left: o.left, animationDelay: `${o.delay}s` }}
        >
          <div
            className="origin-top animate-ornament-swing"
            style={{
              animationDuration: `${o.swing}s`,
              animationDelay: `${(o.delay + 1.2).toFixed(2)}s`,
            }}
          >
            <div className="flex flex-col items-center">
              <span
                className="w-px bg-gradient-to-b from-[#f6dfa6]/10 via-[#f6dfa6]/70 to-[#f6dfa6]"
                style={{ height: o.string }}
              />
              {o.color === 'heart' ? (
                <div className="flex flex-col items-center">
                  <span className="h-1.5 w-2.5 rounded-t-sm bg-gradient-to-b from-[#f6dfa6] to-[#a87a34]" />
                  <Heart
                    className="fill-[#c8192c] text-[#f6dfa6] drop-shadow-[0_6px_14px_rgba(200,25,44,0.55)]"
                    style={{ width: o.size, height: o.size }}
                    strokeWidth={1.2}
                  />
                </div>
              ) : (
                <OrnamentBauble color={o.color} size={o.size} />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Twinkling fairy-light garland strung across the top of a section          */
/* -------------------------------------------------------------------------- */

const BULB_COLORS = ['#ffd27a', '#ff5a6e', '#fff3d6', '#f6b04a', '#ff8fa0'];

export function FairyLights({ count = 22, className }: { count?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-x-0 top-0 z-[4] h-14', className)}>
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-10 w-full">
        <path
          d="M0 4 Q 125 34 250 10 T 500 10 T 750 10 T 1000 6"
          fill="none"
          stroke="#2d1a0f"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-between px-2">
        {Array.from({ length: count }).map((_, i) => {
          const t = i / (count - 1);
          // approximate the wave so bulbs sit on the wire (rounded to integer px for SSR hydration parity)
          const y = Math.round(6 + Math.abs(Math.sin(t * Math.PI * 4)) * 16);
          const delay = ((i * 0.37) % 1.8).toFixed(2);
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <span
              key={i}
              className={cn('relative block', i % 2 === 1 && 'hidden sm:block')}
              style={{ marginTop: `${y}px` }}
            >
              <span className="mx-auto block h-1.5 w-1.5 rounded-sm bg-[#2d1a0f]" />
              <span
                className="block h-3 w-2 rounded-b-full rounded-t-[40%] animate-bulb-glow"
                style={{
                  background: color,
                  boxShadow: `0 0 10px 2px ${color}, 0 0 22px 4px ${color}55`,
                  animationDelay: `${delay}s`,
                }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Softly rising hearts for romantic ambience                                 */
/* -------------------------------------------------------------------------- */

const HEARTS = [
  { left: '8%', size: 14, delay: 0, duration: 12 },
  { left: '18%', size: 10, delay: 3.5, duration: 10 },
  { left: '31%', size: 18, delay: 6, duration: 13 },
  { left: '47%', size: 12, delay: 1.5, duration: 11 },
  { left: '62%', size: 16, delay: 4.5, duration: 12.5 },
  { left: '76%', size: 11, delay: 7.5, duration: 10.5 },
  { left: '88%', size: 15, delay: 2.5, duration: 11.5 },
];

export function FloatingHearts({
  className,
  tone = 'rose',
}: {
  className?: string;
  tone?: 'rose' | 'gold';
}) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {HEARTS.map((h, i) => (
        <Heart
          key={i}
          className={cn(
            'absolute -bottom-6 animate-heart-rise',
            tone === 'gold' ? 'fill-gold/40 text-gold/60' : 'fill-[#ff5a6e]/35 text-[#ff8fa0]/50'
          )}
          style={{
            left: h.left,
            width: h.size,
            height: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Four-point twinkling sparkles                                              */
/* -------------------------------------------------------------------------- */

const SPARKLES = [
  { top: '14%', left: '12%', size: 14, delay: 0 },
  { top: '30%', left: '88%', size: 18, delay: 0.9 },
  { top: '62%', left: '6%', size: 12, delay: 1.7 },
  { top: '78%', left: '70%', size: 16, delay: 0.5 },
  { top: '46%', left: '52%', size: 10, delay: 2.1 },
];

export function GoldSparkles({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      {SPARKLES.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute animate-sparkle"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        >
          <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#f6dfa6" />
        </svg>
      ))}
    </div>
  );
}
