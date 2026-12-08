'use client';

import { MousePointer2 } from 'lucide-react';
import type { CollaboratorInfo } from '@/types/collaboration';
import type { CardPage } from '@/types/card';

interface LiveCursorsOverlayProps {
  others: CollaboratorInfo[];
  activePage: CardPage;
  scale: number;
}

export function LiveCursorsOverlay({
  others,
  activePage,
  scale,
}: LiveCursorsOverlayProps) {
  const visibleCursors = others.filter(
    (o) =>
      o.presence.cursor !== null &&
      o.presence.activePage === activePage
  );

  if (visibleCursors.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-30">
      {visibleCursors.map((partner) => {
        const cursor = partner.presence.cursor!;
        return (
          <div
            key={partner.connectionId}
            className="absolute top-0 left-0 transition-transform duration-75 ease-out"
            style={{
              transform: `translate(${cursor.x * scale}px, ${cursor.y * scale}px)`,
            }}
          >
            <MousePointer2
              className="h-5 w-5 drop-shadow"
              style={{
                color: '#FFFFFF',
                fill: partner.color || '#174C3B',
              }}
            />
            <span
              className="ml-3 -mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium text-white shadow whitespace-nowrap"
              style={{ backgroundColor: partner.color || '#174C3B' }}
            >
              {partner.name}
              {partner.presence.isTyping ? ' (typing...)' : ''}
            </span>
          </div>
        );
      })}
    </div>
  );
}
