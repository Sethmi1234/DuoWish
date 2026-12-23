'use client';

import { useId } from 'react';
import { cn } from '@/lib/utils';
import type {
  TreeFoliage,
  TreeGarlandMode,
  TreeLightsMode,
  TreeSize,
} from '@/types/tree';

interface RealisticChristmasTreeProps {
  treeSize: TreeSize;
  foliage: TreeFoliage;
  lightsMode: TreeLightsMode;
  garlandMode: TreeGarlandMode;
  nightGlow?: boolean;
  className?: string;
}

interface TierSpec {
  yTop: number;
  yBot: number;
  halfW: number;
}

const SIZE_TIERS: Record<TreeSize, TierSpec[]> = {
  small: [
    { yTop: 155, yBot: 230, halfW: 62 },
    { yTop: 205, yBot: 300, halfW: 94 },
    { yTop: 270, yBot: 375, halfW: 122 },
    { yTop: 340, yBot: 455, halfW: 148 },
  ],
  medium: [
    { yTop: 105, yBot: 185, halfW: 64 },
    { yTop: 155, yBot: 255, halfW: 100 },
    { yTop: 220, yBot: 335, halfW: 136 },
    { yTop: 295, yBot: 415, halfW: 170 },
    { yTop: 375, yBot: 485, halfW: 200 },
  ],
  big: [
    { yTop: 62, yBot: 142, halfW: 66 },
    { yTop: 112, yBot: 210, halfW: 106 },
    { yTop: 174, yBot: 282, halfW: 144 },
    { yTop: 242, yBot: 356, halfW: 182 },
    { yTop: 314, yBot: 432, halfW: 216 },
    { yTop: 390, yBot: 505, halfW: 244 },
  ],
};

/**
 * Generates an organic scalloped evergreen pine tier path (real feathery boughs, not flat triangles).
 */
function buildBoughPath(cx: number, t: TierSpec): string {
  const { yTop, yBot, halfW } = t;
  const lx = cx - halfW;
  const rx = cx + halfW;
  const midY = (yTop + yBot) / 2;

  return [
    `M ${cx} ${yTop}`,
    // Right jagged pine branch slope
    `Q ${cx + halfW * 0.42} ${midY - 8}, ${cx + halfW * 0.72} ${midY + 12}`,
    `Q ${cx + halfW * 0.88} ${yBot - 22}, ${rx} ${yBot - 6}`,
    // Scalloped feathery branch fringe along bottom
    `Q ${cx + halfW * 0.78} ${yBot + 14}, ${cx + halfW * 0.56} ${yBot + 2}`,
    `Q ${cx + halfW * 0.36} ${yBot + 18}, ${cx + halfW * 0.16} ${yBot + 4}`,
    `Q ${cx} ${yBot + 18}, ${cx - halfW * 0.16} ${yBot + 4}`,
    `Q ${cx - halfW * 0.36} ${yBot + 18}, ${cx - halfW * 0.56} ${yBot + 2}`,
    `Q ${cx - halfW * 0.78} ${yBot + 14}, ${lx} ${yBot - 6}`,
    // Left jagged pine branch slope
    `Q ${cx - halfW * 0.88} ${yBot - 22}, ${cx - halfW * 0.72} ${midY + 12}`,
    `Q ${cx - halfW * 0.42} ${midY - 8}, ${cx} ${yTop}`,
    'Z',
  ].join(' ');
}

/**
 * Generates realistic snowy tips along the bottom scalloped fringe when foliage === 'frosted'.
 */
function buildFrostPath(cx: number, t: TierSpec): string {
  const { yBot, halfW } = t;
  const lx = cx - halfW * 0.96;
  const rx = cx + halfW * 0.96;
  return [
    `M ${lx} ${yBot - 6}`,
    `Q ${cx - halfW * 0.76} ${yBot + 11}, ${cx - halfW * 0.56} ${yBot + 1}`,
    `Q ${cx - halfW * 0.36} ${yBot + 15}, ${cx - halfW * 0.16} ${yBot + 3}`,
    `Q ${cx} ${yBot + 15}, ${cx + halfW * 0.16} ${yBot + 3}`,
    `Q ${cx + halfW * 0.36} ${yBot + 15}, ${cx + halfW * 0.56} ${yBot + 1}`,
    `Q ${cx + halfW * 0.76} ${yBot + 11}, ${rx} ${yBot - 6}`,
  ].join(' ');
}

const LIGHT_PALETTES: Record<Exclude<TreeLightsMode, 'off'>, string[]> = {
  'warm-gold': ['#FFF6D1', '#FFD272', '#FFE8A3', '#F6B84C'],
  multicolor: ['#FF5C72', '#FFD166', '#4FD1A5', '#6CB4FF', '#FF9F68'],
  'rose-gold': ['#FFE0E7', '#FF9AB2', '#F8D49A', '#FFF2E6'],
};

export function RealisticChristmasTree({
  treeSize,
  foliage,
  lightsMode,
  garlandMode,
  nightGlow = false,
  className,
}: RealisticChristmasTreeProps) {
  const uid = useId().replace(/:/g, '');
  const tiers = SIZE_TIERS[treeSize];
  const cx = 300;
  const baseY = tiers[tiers.length - 1].yBot;

  const foliageColors =
    foliage === 'frosted'
      ? { light: '#356E5C', mid: '#1F4E3F', dark: '#0D2920' }
      : foliage === 'golden'
        ? { light: '#2D6B48', mid: '#194932', dark: '#0B2418' }
        : { light: '#246647', mid: '#144430', dark: '#082016' };

  const lightPalette =
    lightsMode === 'off' ? [] : LIGHT_PALETTES[lightsMode];

  // Build realistic draped garland & light strand coordinates across tiers
  const strands = tiers.slice(1).map((tier, idx) => {
    const yLeft = tier.yTop + (tier.yBot - tier.yTop) * 0.42;
    const yRight = tier.yTop + (tier.yBot - tier.yTop) * 0.62;
    const ySag = Math.max(yLeft, yRight) + 22;
    const xLeft = cx - tier.halfW * 0.76;
    const xRight = cx + tier.halfW * 0.78;
    const bulbCount = 5 + idx * 2;
    const bulbs = Array.from({ length: bulbCount }, (_, b) => {
      const p = (b + 0.5) / bulbCount;
      // Quadratic bezier interpolation
      const inv = 1 - p;
      const bx = inv * inv * xLeft + 2 * inv * p * cx + p * p * xRight;
      const by = inv * inv * yLeft + 2 * inv * p * ySag + p * p * yRight;
      return {
        x: Math.round(bx),
        y: Math.round(by),
        color:
          lightPalette.length > 0
            ? lightPalette[(idx * 3 + b) % lightPalette.length]
            : '#FFD272',
        delay: (((idx * 5 + b * 3) % 18) / 10).toFixed(1),
      };
    });

    return {
      path: `M ${xLeft} ${yLeft} Q ${cx} ${ySag} ${xRight} ${yRight}`,
      bulbs,
    };
  });

  return (
    <svg
      viewBox="0 0 600 620"
      className={cn('h-full w-full select-none overflow-visible', className)}
      aria-label={`${treeSize} ${foliage} Christmas tree`}
    >
      <defs>
        <linearGradient id={`pine-${uid}`} x1="25%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={foliageColors.light} />
          <stop offset="55%" stopColor={foliageColors.mid} />
          <stop offset="100%" stopColor={foliageColors.dark} />
        </linearGradient>
        <linearGradient id={`trunk-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B1F11" />
          <stop offset="45%" stopColor="#6B3C22" />
          <stop offset="100%" stopColor="#2B150A" />
        </linearGradient>
        <radialGradient id={`skirt-${uid}`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#B81D2E" />
          <stop offset="65%" stopColor="#6E0B15" />
          <stop offset="100%" stopColor="#350409" />
        </radialGradient>
        <linearGradient id={`pot-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A4918" />
          <stop offset="45%" stopColor="#E1B25F" />
          <stop offset="100%" stopColor="#693C11" />
        </linearGradient>
        <radialGradient id={`treeAura-${uid}`} cx="50%" cy="52%" r="50%">
          <stop
            offset="0%"
            stopColor={lightsMode === 'rose-gold' ? '#FF9FB5' : '#FFD378'}
            stopOpacity={lightsMode === 'off' ? '0' : nightGlow ? '0.35' : '0.18'}
          />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient warm glow behind the lit tree */}
      <ellipse cx={cx} cy={320} rx={250} ry={250} fill={`url(#treeAura-${uid})`} />

      {/* Floor Shadow & Velvet Tree Skirt / Rustic Pot */}
      {treeSize === 'small' ? (
        <g>
          <ellipse cx={cx} cy={552} rx={96} ry={18} fill="#000000" fillOpacity="0.45" />
          <rect x={cx - 16} y={baseY - 12} width={32} height={46} fill={`url(#trunk-${uid})`} />
          {/* Cozy antique brass tabletop pot */}
          <path
            d={`M ${cx - 56} ${baseY + 26} L ${cx + 56} ${baseY + 26} L ${cx + 42} ${baseY + 95} Q ${cx} ${baseY + 104} ${cx - 42} ${baseY + 95} Z`}
            fill={`url(#pot-${uid})`}
            stroke="#F6D99A"
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
          <ellipse cx={cx} cy={baseY + 26} rx={56} ry={9} fill="#361E11" stroke="#F6D99A" strokeWidth="1.5" />
          <path
            d={`M ${cx - 50} ${baseY + 56} Q ${cx} ${baseY + 66} ${cx + 50} ${baseY + 56}`}
            fill="none"
            stroke="#9E1422"
            strokeWidth="6"
          />
        </g>
      ) : (
        <g>
          {/* Plush crimson velvet tree skirt with gold embroidery border */}
          <ellipse cx={cx} cy={562} rx={treeSize === 'big' ? 235 : 195} ry={34} fill="#000000" fillOpacity="0.52" />
          <ellipse
            cx={cx}
            cy={552}
            rx={treeSize === 'big' ? 220 : 182}
            ry={32}
            fill={`url(#skirt-${uid})`}
            stroke="#D9A657"
            strokeWidth="2.5"
          />
          <ellipse
            cx={cx}
            cy={552}
            rx={treeSize === 'big' ? 204 : 168}
            ry={26}
            fill="none"
            stroke="#F6D99A"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          {/* Solid wood trunk */}
          <rect
            x={cx - (treeSize === 'big' ? 24 : 20)}
            y={baseY - 14}
            width={treeSize === 'big' ? 48 : 40}
            height={552 - baseY + 14}
            rx="4"
            fill={`url(#trunk-${uid})`}
          />
        </g>
      )}

      {/* Multi-Layered Evergreen Boughs (bottom to top for authentic overlapping branch depth) */}
      {[...tiers].reverse().map((tier, revIdx) => {
        const idx = tiers.length - 1 - revIdx;
        const boughPath = buildBoughPath(cx, tier);
        return (
          <g key={idx}>
            {/* Deep shadow under each branch tier */}
            <path
              d={boughPath}
              transform="translate(0, 11)"
              fill="#05130D"
              fillOpacity="0.5"
            />
            {/* Main lush pine bough */}
            <path d={boughPath} fill={`url(#pine-${uid})`} />
            {/* Subtle interior needle texture lines */}
            <path
              d={`M ${cx - tier.halfW * 0.55} ${tier.yBot - 12} L ${cx - tier.halfW * 0.25} ${tier.yTop + 26} M ${cx + tier.halfW * 0.55} ${tier.yBot - 12} L ${cx + tier.halfW * 0.25} ${tier.yTop + 26} M ${cx} ${tier.yBot - 6} L ${cx} ${tier.yTop + 18}`}
              stroke={foliage === 'golden' ? '#D9A657' : '#408A68'}
              strokeOpacity={foliage === 'golden' ? '0.28' : '0.22'}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Snow-dusted tips for frosted spruce */}
            {foliage === 'frosted' && (
              <path
                d={buildFrostPath(cx, tier)}
                fill="none"
                stroke="#EEF8FA"
                strokeOpacity="0.82"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            )}
            {/* Golden candlelight rim shimmer for golden fir */}
            {foliage === 'golden' && (
              <path
                d={buildFrostPath(cx, tier)}
                fill="none"
                stroke="#F2C879"
                strokeOpacity="0.4"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}

      {/* Draped Garlands across Tiers */}
      {garlandMode !== 'none' &&
        strands.map((s, idx) => (
          <g key={`garland-${idx}`}>
            {garlandMode === 'gold-beads' && (
              <>
                <path
                  d={s.path}
                  fill="none"
                  stroke="#9C6B22"
                  strokeWidth="4.5"
                  strokeDasharray="1 9"
                  strokeLinecap="round"
                  transform="translate(0, 2)"
                  opacity="0.5"
                />
                <path
                  d={s.path}
                  fill="none"
                  stroke="#F3CF7A"
                  strokeWidth="5.5"
                  strokeDasharray="1 9"
                  strokeLinecap="round"
                />
              </>
            )}
            {garlandMode === 'crimson-ribbon' && (
              <>
                <path
                  d={s.path}
                  fill="none"
                  stroke="#630812"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.65"
                  transform="translate(0, 3)"
                />
                <path
                  d={s.path}
                  fill="none"
                  stroke="#C41B2D"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d={s.path}
                  fill="none"
                  stroke="#F6D99A"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  strokeOpacity="0.7"
                />
              </>
            )}
            {garlandMode === 'frosted-berries' && (
              <>
                <path
                  d={s.path}
                  fill="none"
                  stroke="#DDEFF2"
                  strokeWidth="6"
                  strokeDasharray="3 7"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d={s.path}
                  fill="none"
                  stroke="#D92032"
                  strokeWidth="5"
                  strokeDasharray="1 18"
                  strokeLinecap="round"
                />
              </>
            )}
          </g>
        ))}

      {/* Twinkling Realistic String Lights */}
      {lightsMode !== 'off' &&
        strands.map((s, idx) => (
          <g key={`lights-${idx}`}>
            <path
              d={s.path}
              fill="none"
              stroke="#1A1512"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {s.bulbs.map((b, bIdx) => (
              <g key={bIdx}>
                <circle
                  cx={b.x}
                  cy={b.y}
                  r={nightGlow ? 16 : 11}
                  fill={b.color}
                  fillOpacity={nightGlow ? 0.32 : 0.2}
                  className="animate-bulb-glow"
                  style={{ animationDelay: `${b.delay}s` }}
                />
                <circle
                  cx={b.x}
                  cy={b.y}
                  r={4.2}
                  fill={b.color}
                  className="animate-bulb-glow"
                  style={{ animationDelay: `${b.delay}s` }}
                />
                <circle cx={b.x - 1} cy={b.y - 1} r={1.3} fill="#FFFFFF" />
              </g>
            ))}
          </g>
        ))}
    </svg>
  );
}
