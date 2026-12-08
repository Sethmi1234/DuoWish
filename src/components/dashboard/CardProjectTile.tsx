'use client';

import Link from 'next/link';
import {
  Copy,
  Trash2,
  ExternalLink,
  Users,
  Clock,
  MoreVertical,
} from 'lucide-react';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatRelativeDate, getInitials } from '@/lib/utils';
import type { CardDocumentDTO } from '@/types/card';

interface CardProjectTileProps {
  card: CardDocumentDTO;
  currentUserId: string;
  onDuplicate: (cardId: string) => void;
  onDelete: (card: CardDocumentDTO) => void;
}

export function CardProjectTile({
  card,
  currentUserId,
  onDuplicate,
  onDelete,
}: CardProjectTileProps) {
  const isOwner = card.ownerId === currentUserId;
  const frontElements = card.elements.filter((e) => e.page === 'front');

  const people = [
    ...(card.owner ? [card.owner] : []),
    ...(card.collaborators || []),
  ];

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border/90 bg-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
      <Link
        href={`/editor/${card.id}`}
        className="relative block overflow-hidden bg-cream-dark"
      >
        <StaticCardRenderer
          background={card.frontDesign.background}
          elements={frontElements}
          canvasWidth={card.canvasWidth}
          canvasHeight={card.canvasHeight}
        />

        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-200 group-hover:bg-charcoal/20 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-burgundy shadow opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <ExternalLink className="h-3.5 w-3.5" />
            Open Studio
          </span>
        </div>

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge
            variant={isOwner ? 'gold' : 'forest'}
            className="shadow-sm backdrop-blur-sm"
          >
            {isOwner ? 'My Design' : 'Shared With Me'}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/editor/${card.id}`}
              className="block truncate font-serif text-base font-semibold text-charcoal hover:text-burgundy"
            >
              {card.title}
            </Link>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-charcoal-muted">
              <Clock className="h-3 w-3" />
              Edited {formatRelativeDate(card.updatedAt)}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="rounded-lg p-1.5 text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
                aria-label="Card options"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/editor/${card.id}`}>
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open in Editor
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDuplicate(card.id)}>
                <Copy className="h-3.5 w-3.5" />
                Duplicate Card
              </DropdownMenuItem>
              {isOwner && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onDelete(card)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Card
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center justify-between border-t border-border/60 pt-2.5">
          <div className="flex items-center gap-1.5">
            <div className="flex -space-x-1.5">
              {people.slice(0, 4).map((p) => (
                <Avatar key={p.id} className="h-6 w-6 border border-white">
                  <AvatarFallback
                    className="text-[10px]"
                    style={{ backgroundColor: p.partnerColor || '#7B2638' }}
                  >
                    {getInitials(p.name)}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="text-[11px] text-charcoal-muted flex items-center gap-1">
              <Users className="h-3 w-3" />
              {people.length > 1
                ? `${people.length} collaborators`
                : 'Solo draft'}
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-wider font-medium text-charcoal-muted">
            {card.occasion}
          </span>
        </div>
      </div>
    </div>
  );
}
