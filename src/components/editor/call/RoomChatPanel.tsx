'use client';

import { useEffect, useRef, useState } from 'react';
import {
  MessageCircle,
  Send,
  Video,
  X,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn, getInitials } from '@/lib/utils';
import type { CallMode, RoomChatMessage } from '@/types/call';

const QUICK_REACTIONS = ['❤️', '🎄', '✨', '🥰', '👏'];

function formatMessageTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

interface RoomChatPanelProps {
  messages: RoomChatMessage[];
  loading: boolean;
  sending: boolean;
  currentUserId: string;
  partnerOnline: boolean;
  isCallActive: boolean;
  onSendMessage: (text: string) => Promise<boolean>;
  onStartCall: (mode: CallMode) => void;
  onClose: () => void;
}

export function RoomChatPanel({
  messages,
  loading,
  sending,
  currentUserId,
  partnerOnline,
  isCallActive,
  onSendMessage,
  onStartCall,
  onClose,
}: RoomChatPanelProps) {
  const [draft, setDraft] = useState('');
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim() || sending) return;
    const text = draft;
    setDraft('');
    const ok = await onSendMessage(text);
    if (!ok) {
      setDraft(text);
    }
  }

  return (
    <aside
      className="fixed inset-x-2 top-16 bottom-2 z-40 flex flex-col overflow-hidden rounded-2xl border border-gold/35 bg-cream shadow-card sm:left-auto sm:right-3 sm:bottom-3 sm:w-[340px]"
      aria-label="Studio chat"
    >
      {/* Velvet Crimson Header */}
      <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#5B0A13] via-[#7A101A] to-[#4A060E] px-4 py-3 text-white border-b border-gold/25">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold ring-1 ring-gold/35">
            <MessageCircle className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-serif text-base font-semibold leading-tight">
              Studio Chat
            </h3>
            <p className="flex items-center gap-1.5 text-[11px] text-white/75">
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  partnerOnline ? 'bg-emerald-400' : 'bg-white/40'
                )}
              />
              {partnerOnline ? 'Partner online in room' : 'Room chat'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {!isCallActive && (
            <Button
              type="button"
              size="sm"
              variant="gold"
              onClick={() => onStartCall('video')}
              className="h-7 rounded-full px-2.5 text-[11px] font-semibold"
              title="Start video call"
            >
              <Video className="h-3 w-3" />
              Call
            </Button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/75 hover:bg-white/15 hover:text-white"
            aria-label="Close studio chat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3 thin-scrollbar bg-gradient-to-b from-cream to-cream-dark/40">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-burgundy" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-burgundy/10 text-burgundy">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="font-serif text-base font-semibold text-charcoal">
              Start chatting while you create
            </p>
            <p className="text-xs text-charcoal-muted">
              Send quick notes, share ideas, or react together as you design
              your Christmas card.
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            if (msg.kind === 'system') {
              return (
                <div key={msg.id} className="flex justify-center py-0.5">
                  <span className="rounded-full border border-gold/40 bg-gold-light px-3 py-1 text-[11px] italic text-burgundy-deep shadow-sm">
                    {msg.text}
                  </span>
                </div>
              );
            }

            const isOwn = msg.senderId === currentUserId;
            return (
              <div
                key={msg.id}
                className={cn(
                  'flex items-end gap-2',
                  isOwn ? 'justify-end' : 'justify-start'
                )}
              >
                {!isOwn && (
                  <Avatar className="h-7 w-7 shrink-0 border border-border">
                    {msg.senderAvatar && (
                      <AvatarImage
                        src={msg.senderAvatar}
                        alt={msg.senderName}
                      />
                    )}
                    <AvatarFallback
                      className="text-[10px] text-white"
                      style={{ backgroundColor: msg.senderColor || '#1D543F' }}
                    >
                      {getInitials(msg.senderName)}
                    </AvatarFallback>
                  </Avatar>
                )}

                <div
                  className={cn(
                    'max-w-[78%] space-y-1',
                    isOwn ? 'items-end text-right' : 'items-start text-left'
                  )}
                >
                  {!isOwn && (
                    <p className="px-1 text-[10px] font-semibold text-charcoal-muted">
                      {msg.senderName}
                    </p>
                  )}
                  <div
                    className={cn(
                      'rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm break-words',
                      isOwn
                        ? 'rounded-br-sm bg-gradient-to-br from-burgundy to-burgundy-deep text-white'
                        : 'rounded-bl-sm border border-border bg-white text-charcoal'
                    )}
                  >
                    {msg.text}
                  </div>
                  <p className="px-1 text-[10px] text-charcoal-muted/80">
                    {formatMessageTime(msg.createdAt)}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={scrollEndRef} />
      </div>

      {/* Quick Festive Reaction Strip */}
      <div className="flex items-center justify-between gap-1 border-t border-border/70 bg-white/80 px-3 py-1.5">
        <span className="text-[10px] font-medium uppercase tracking-wider text-charcoal-muted">
          Quick react
        </span>
        <div className="flex items-center gap-1">
          {QUICK_REACTIONS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              disabled={sending}
              onClick={() => void onSendMessage(emoji)}
              className="flex h-7 w-7 items-center justify-center rounded-full text-sm transition-transform hover:scale-110 hover:bg-cream-dark disabled:opacity-50"
              title={`Send ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border bg-white p-2.5"
      >
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Message your partner..."
          maxLength={1000}
          className="h-9 rounded-full border-border bg-cream/70 px-3.5 text-xs focus-visible:border-burgundy"
        />
        <Button
          type="submit"
          variant="gold"
          size="icon-sm"
          disabled={!draft.trim() || sending}
          className="h-9 w-9 shrink-0 rounded-full shadow-sm"
          aria-label="Send message"
        >
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </form>
    </aside>
  );
}
