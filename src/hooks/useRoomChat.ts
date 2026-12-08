'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import type { RoomBroadcastEvent, RoomChatMessage } from '@/types/call';

interface UseRoomChatOptions {
  cardId: string;
  isOpen: boolean;
  liveblocksConfigured: boolean;
  currentUserId: string;
  broadcastRoomEvent: (event: RoomBroadcastEvent) => void;
  subscribeRoomEvent: (
    listener: (event: RoomBroadcastEvent) => void
  ) => () => void;
}

export function useRoomChat({
  cardId,
  isOpen,
  liveblocksConfigured,
  currentUserId,
  broadcastRoomEvent,
  subscribeRoomEvent,
}: UseRoomChatOptions) {
  const [messages, setMessages] = useState<RoomChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const loadMessages = useCallback(async () => {
    try {
      const res = await fetch(`/api/cards/${cardId}/messages`);
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
    } catch {
      // Ignore transient load failures
    } finally {
      setLoading(false);
    }
  }, [cardId]);

  // Initial chat history fetch
  useEffect(() => {
    void loadMessages();
  }, [loadMessages]);

  // Reset unread counter when chat drawer opens
  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  // Real-time incoming chat listener via Liveblocks room broadcast
  useEffect(() => {
    return subscribeRoomEvent((event) => {
      if (event.type !== 'chat-message') return;
      const incoming = event.message;
      setMessages((prev) => {
        if (prev.some((m) => m.id === incoming.id)) return prev;
        return [...prev, incoming];
      });
      if (!isOpen && incoming.senderId !== currentUserId) {
        setUnreadCount((c) => c + 1);
      }
    });
  }, [currentUserId, isOpen, subscribeRoomEvent]);

  // Fallback polling when Liveblocks key is not configured
  useEffect(() => {
    if (liveblocksConfigured || !isOpen) return;
    const interval = setInterval(() => {
      void loadMessages();
    }, 5000);
    return () => clearInterval(interval);
  }, [isOpen, liveblocksConfigured, loadMessages]);

  const sendMessage = useCallback(
    async (rawText: string, kind: 'text' | 'system' = 'text') => {
      const text = rawText.trim();
      if (!text || sending) return false;

      setSending(true);
      try {
        const res = await fetch(`/api/cards/${cardId}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, kind }),
        });
        const data = await res.json();
        if (!res.ok || !data?.message) {
          toast.error(data?.error || 'Failed to send message');
          return false;
        }

        const saved = data.message as RoomChatMessage;
        setMessages((prev) => {
          if (prev.some((m) => m.id === saved.id)) return prev;
          return [...prev, saved];
        });

        broadcastRoomEvent({
          type: 'chat-message',
          message: saved,
        });
        return true;
      } catch {
        toast.error('Could not deliver message');
        return false;
      } finally {
        setSending(false);
      }
    },
    [broadcastRoomEvent, cardId, sending]
  );

  return {
    messages,
    loading,
    sending,
    unreadCount,
    sendMessage,
    refreshMessages: loadMessages,
  };
}
