'use client';

import { Snowflake } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SnowfallOverlayProps {
  density?: 'subtle' | 'festive';
  tone?: 'light' | 'gold' | 'global';
  className?: string;
}

const FLAKES = [
  { left: '3%', delay: '0s', duration: '12s', size: 13, kind: 'icon', drift: 'right' },
  { left: '9%', delay: '3.4s', duration: '15s', size: 6, kind: 'dot', drift: 'left' },
  { left: '16%', delay: '1.2s', duration: '13.5s', size: 11, kind: 'icon', drift: 'right' },
  { left: '23%', delay: '5.1s', duration: '17s', size: 6, kind: 'dot', drift: 'left' },
  { left: '30%', delay: '2.3s', duration: '14s', size: 14, kind: 'icon', drift: 'right' },
  { left: '38%', delay: '6.8s', duration: '12.5s', size: 7, kind: 'dot', drift: 'left' },
  { left: '45%', delay: '0.6s', duration: '16s', size: 12, kind: 'icon', drift: 'right' },
  { left: '52%', delay: '4.2s', duration: '13s', size: 6, kind: 'dot', drift: 'left' },
  { left: '60%', delay: '2.7s', duration: '15.5s', size: 13, kind: 'icon', drift: 'right' },
  { left: '67%', delay: '7.5s', duration: '14.5s', size: 6, kind: 'dot', drift: 'left' },
  { left: '74%', delay: '1.8s', duration: '11.5s', size: 11, kind: 'icon', drift: 'right' },
  { left: '82%', delay: '4.9s', duration: '16.5s', size: 7, kind: 'dot', drift: 'left' },
  { left: '89%', delay: '0.9s', duration: '13.2s', size: 14, kind: 'icon', drift: 'right' },
  { left: '95%', delay: '6.1s', duration: '15s', size: 6, kind: 'dot', drift: 'left' },
];

export function SnowfallOverlay({
  density = 'festive',
  tone = 'light',
  className,
}: SnowfallOverlayProps) {
  const items = density === 'subtle' ? FLAKES.filter((_, i) => i % 2 === 0) : FLAKES;

  const colorClass =
    tone === 'gold'
      ? 'text-gold/65'
      : tone === 'global'
        ? 'text-white/80 drop-shadow-[0_1px_3px_rgba(91,10,19,0.35)]'
        : 'text-white/70';

  const dotBg =
    tone === 'gold'
      ? 'bg-gold/55'
      : tone === 'global'
        ? 'bg-white/85 shadow-[0_1px_3px_rgba(91,10,19,0.28)]'
        : 'bg-white/70';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className
      )}
    >
      {items.map((f, idx) => (
        <div
          key={idx}
          className={cn(
            'absolute -top-6',
            f.drift === 'right' ? 'animate-snow-drift' : 'animate-snow-drift-left',
            colorClass
          )}
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        >
          {f.kind === 'icon' ? (
            <Snowflake style={{ width: f.size, height: f.size }} />
          ) : (
            <span
              className={cn('block rounded-full blur-[0.4px]', dotBg)}
              style={{ width: f.size, height: f.size }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
