'use client';

import { useEffect, useRef, useState } from 'react';
import { STICKER_MAP } from '@/lib/assets/stickers';
import type { BackgroundConfig, CanvasElement } from '@/types/card';
import { cn } from '@/lib/utils';

interface StaticCardRendererProps {
  background: BackgroundConfig;
  elements: CanvasElement[];
  canvasWidth?: number;
  canvasHeight?: number;
  className?: string;
}

function getBackgroundCss(bg: BackgroundConfig): React.CSSProperties {
  if (bg.type === 'gradient' && bg.gradientTo) {
    return {
      background: `linear-gradient(${bg.gradientAngle ?? 135}deg, ${bg.color}, ${bg.gradientTo})`,
    };
  }
  return { backgroundColor: bg.color || '#FFF9F0' };
}

function getFontFamilyCss(fontFamily?: string): string {
  switch (fontFamily) {
    case 'Great Vibes':
      return 'var(--font-great-vibes), cursive';
    case 'Playfair Display':
      return 'var(--font-playfair), Georgia, serif';
    case 'Lora':
      return 'var(--font-lora), Georgia, serif';
    case 'Montserrat':
      return 'var(--font-montserrat), sans-serif';
    default:
      return 'var(--font-inter), sans-serif';
  }
}

export function StaticCardRenderer({
  background,
  elements,
  canvasWidth = 800,
  canvasHeight = 800,
  className,
}: StaticCardRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / canvasWidth);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [canvasWidth]);

  const sorted = [...elements]
    .filter((e) => e.visible !== false)
    .sort((a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0));

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full aspect-square overflow-hidden select-none',
        className
      )}
      style={getBackgroundCss(background)}
    >
      {/* Subtle pattern overlay */}
      {background.pattern && background.pattern !== 'none' && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: background.patternOpacity ?? 0.14,
            backgroundImage:
              background.pattern === 'dots'
                ? 'radial-gradient(#D6AD65 1.5px, transparent 1.5px)'
                : 'radial-gradient(#FFFFFF 1.2px, transparent 1.2px)',
            backgroundSize: '26px 26px',
          }}
        />
      )}

      {/* Scaled inner artboard */}
      <div
        className="origin-top-left pointer-events-none"
        style={{
          width: canvasWidth,
          height: canvasHeight,
          transform: `scale(${scale})`,
        }}
      >
        {sorted.map((el) => {
          const commonStyle: React.CSSProperties = {
            position: 'absolute',
            left: el.x,
            top: el.y,
            width: el.width,
            height: el.height,
            opacity: el.opacity ?? 1,
            transform: `rotate(${el.rotation ?? 0}deg) scale(${el.scaleX ?? 1}, ${el.scaleY ?? 1})`,
            transformOrigin: 'top left',
          };

          if (el.type === 'sticker') {
            const sticker = el.content.stickerId
              ? STICKER_MAP[el.content.stickerId]
              : undefined;
            const src = sticker?.dataUri || el.content.imageUrl;
            if (!src) return null;
            return (
              <img
                key={el.elementId}
                src={src}
                alt={sticker?.name || 'Sticker'}
                style={{ ...commonStyle, objectFit: 'contain' }}
              />
            );
          }

          if (el.type === 'image') {
            if (!el.content.imageUrl) return null;
            return (
              <img
                key={el.elementId}
                src={el.content.imageUrl}
                alt={el.content.caption || 'Card photo'}
                style={{
                  ...commonStyle,
                  objectFit: 'cover',
                  borderRadius: el.style.cornerRadius ?? 8,
                }}
              />
            );
          }

          if (el.type === 'frame') {
            return (
              <div
                key={el.elementId}
                style={{
                  ...commonStyle,
                  backgroundColor: el.style.fill || '#FFFFFF',
                  border: `${el.style.strokeWidth ?? 2}px solid ${el.style.stroke || '#D6AD65'}`,
                  borderRadius: el.style.cornerRadius ?? 10,
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
                }}
              >
                <div className="flex-1 w-full rounded bg-cream-dark/80 border border-dashed border-gold/50 flex items-center justify-center overflow-hidden">
                  {el.content.imageUrl ? (
                    <img
                      src={el.content.imageUrl}
                      alt="Memory"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-medium text-charcoal-muted/70 px-4 text-center">
                      Photo Frame
                    </span>
                  )}
                </div>
                {el.content.caption && (
                  <p className="pt-3 text-center font-script text-2xl text-burgundy truncate">
                    {el.content.caption}
                  </p>
                )}
              </div>
            );
          }

          if (el.type === 'shape') {
            const shapeType = el.content.shapeType || 'rect';
            const rawFill = el.style.fill;
            const svgFill =
              rawFill === 'transparent' ? 'none' : rawFill || '#D6AD65';
            const strokeColor = el.style.stroke || 'none';
            const strokeW = el.style.strokeWidth ?? 0;
            const borderColor =
              el.style.stroke ||
              (rawFill !== 'transparent' ? rawFill : undefined) ||
              '#D6AD65';

            if (shapeType === 'line') {
              return (
                <div
                  key={el.elementId}
                  style={{
                    ...commonStyle,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: Math.max(strokeW || 4, 2),
                      backgroundColor: el.style.stroke || rawFill || '#D6AD65',
                      borderRadius: 9999,
                    }}
                  />
                </div>
              );
            }

            if (shapeType === 'rect' || shapeType === 'circle') {
              return (
                <div
                  key={el.elementId}
                  style={{
                    ...commonStyle,
                    backgroundColor:
                      rawFill === 'transparent'
                        ? 'transparent'
                        : rawFill || '#D6AD65',
                    border: strokeW
                      ? `${strokeW}px solid ${el.style.stroke || '#7B2638'}`
                      : undefined,
                    borderRadius:
                      shapeType === 'circle'
                        ? '9999px'
                        : el.style.cornerRadius ?? 12,
                  }}
                />
              );
            }

            return (
              <svg
                key={el.elementId}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ ...commonStyle, overflow: 'visible' }}
              >
                {shapeType === 'heart' && (
                  <path
                    d="M50 86 C50 86 12 60 12 34 C12 20 23 12 35 12 C43 12 48 17 50 22 C52 17 57 12 65 12 C77 12 88 20 88 34 C88 60 50 86 50 86 Z"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'star' && (
                  <polygon
                    points="50,4 62,36 96,36 68,56 79,88 50,69 21,88 32,56 4,36 38,36"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'triangle' && (
                  <polygon
                    points="50,4 96,96 4,96"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'diamond' && (
                  <polygon
                    points="50,2 98,50 50,98 2,50"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'arch' && (
                  <path
                    d="M 4 98 L 4 46 A 46 42 0 0 1 96 46 L 96 98 Z"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'sparkle' && (
                  <path
                    d="M50 2 L60 40 L98 50 L60 60 L50 98 L40 60 L2 50 L40 40 Z"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'speech-bubble' && (
                  <path
                    d="M12 8 H88 A10 10 0 0 1 98 18 V64 A10 10 0 0 1 88 74 H42 L20 94 L24 74 H12 A10 10 0 0 1 2 64 V18 A10 10 0 0 1 12 8 Z"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'ribbon-banner' && (
                  <path
                    d="M4 24 H20 V14 H80 V24 H96 L86 48 L96 74 H76 V64 H24 V74 H4 L14 48 Z"
                    fill={svgFill}
                    stroke={strokeColor}
                    strokeWidth={strokeW}
                    vectorEffect="non-scaling-stroke"
                  />
                )}
                {shapeType === 'arrow' && (
                  <>
                    <line
                      x1="4"
                      y1="50"
                      x2="82"
                      y2="50"
                      stroke={el.style.stroke || rawFill || '#7B2638'}
                      strokeWidth={Math.max(strokeW || 5, 3)}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    <polygon
                      points="98,50 76,34 76,66"
                      fill={el.style.stroke || rawFill || '#7B2638'}
                    />
                  </>
                )}
                {shapeType === 'double-border' && (
                  <>
                    <rect
                      x="1"
                      y="1"
                      width="98"
                      height="98"
                      rx="2"
                      fill="none"
                      stroke={borderColor}
                      strokeWidth={Math.max(2, strokeW)}
                      vectorEffect="non-scaling-stroke"
                    />
                    <rect
                      x="3"
                      y="3"
                      width="94"
                      height="94"
                      rx="1"
                      fill="none"
                      stroke={borderColor}
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </>
                )}
                {shapeType === 'dashed-border' && (
                  <rect
                    x="1"
                    y="1"
                    width="98"
                    height="98"
                    rx="3"
                    fill="none"
                    stroke={borderColor}
                    strokeWidth={Math.max(2, strokeW)}
                    strokeDasharray="10 7"
                    vectorEffect="non-scaling-stroke"
                  />
                )}
              </svg>
            );
          }

          if (el.type === 'drawing' && el.content.points && el.content.points.length >= 2) {
            const pts = el.content.points;
            const pairs: string[] = [];
            for (let i = 0; i < pts.length - 1; i += 2) {
              pairs.push(`${pts[i]},${pts[i + 1]}`);
            }
            return (
              <svg
                key={el.elementId}
                style={{
                  ...commonStyle,
                  overflow: 'visible',
                }}
              >
                <polyline
                  points={pairs.join(' ')}
                  fill="none"
                  stroke={el.style.stroke || '#7B2638'}
                  strokeWidth={el.style.strokeWidth || 4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={
                    el.content.brushType === 'pencil' ? '1.5 1' : undefined
                  }
                />
              </svg>
            );
          }

          if (el.type === 'text') {
            return (
              <div
                key={el.elementId}
                style={{
                  ...commonStyle,
                  fontFamily: getFontFamilyCss(el.style.fontFamily),
                  fontSize: el.style.fontSize ?? 28,
                  fontWeight: el.style.fontWeight ?? 'normal',
                  fontStyle: el.style.fontStyle ?? 'normal',
                  color: el.style.fill ?? '#252525',
                  textAlign: el.style.align ?? 'center',
                  lineHeight: el.style.lineHeight ?? 1.25,
                  letterSpacing: el.style.letterSpacing ?? 0,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {el.content.text || ''}
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
