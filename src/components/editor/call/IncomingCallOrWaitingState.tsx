'use client';

import {
  Loader2,
  UserPlus,
  Send,
  RefreshCw,
  ShieldAlert,
  Headphones,
  WifiOff,
  Video,
  Phone,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type {
  CallMode,
  CallPermissionIssue,
  CallStatus,
  PartnerCallAlert,
} from '@/types/call';

interface IncomingCallOrWaitingStateProps {
  status: CallStatus;
  errorMessage: string | null;
  permissionIssue: CallPermissionIssue;
  onReconnect: () => void;
  onSwitchAudioOnly: () => void;
  onInvitePartner: () => void;
  onSendNudge: () => void;
  onClosePanel: () => void;
}

export function IncomingCallOrWaitingState({
  status,
  errorMessage,
  permissionIssue,
  onReconnect,
  onSwitchAudioOnly,
  onInvitePartner,
  onSendNudge,
  onClosePanel,
}: IncomingCallOrWaitingStateProps) {
  if (status === 'connecting') {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gold/25 bg-white/5 px-4 py-6 text-center">
        <Loader2 className="h-7 w-7 animate-spin text-gold" />
        <div className="space-y-1">
          <p className="font-serif text-base font-semibold text-white">
            Joining Private Studio Call...
          </p>
          <p className="text-xs text-white/70">
            Requesting camera &amp; microphone access so you can talk while
            designing.
          </p>
        </div>
      </div>
    );
  }

  if (status === 'waiting') {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gold/20 bg-white/5 px-4 py-4 text-center">
        <div className="flex items-center gap-2 text-xs font-medium text-gold">
          <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
          Waiting for your partner to join...
        </div>
        <p className="text-[11px] text-white/70">
          Keep designing your card! Your partner can click{' '}
          <strong className="text-white">Join Call</strong> in the toolbar.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onInvitePartner}
            className="h-7 rounded-full border-gold/40 bg-white/10 px-3 text-[11px] text-white hover:bg-white/20 hover:text-white"
          >
            <UserPlus className="h-3 w-3 text-gold" />
            Invite Partner
          </Button>
          <Button
            type="button"
            size="sm"
            variant="gold"
            onClick={onSendNudge}
            className="h-7 rounded-full px-3 text-[11px] font-semibold"
          >
            <Send className="h-3 w-3" />
            Ping in Chat
          </Button>
        </div>
      </div>
    );
  }

  if (status === 'reconnecting') {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-xs text-amber-100">
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-gold" />
        <span>Connection interrupted — attempting to reconnect...</span>
      </div>
    );
  }

  if (status === 'permission-denied') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-400/35 bg-red-950/50 px-4 py-5 text-center">
        <ShieldAlert className="h-7 w-7 text-gold" />
        <div className="space-y-1">
          <p className="font-serif text-base font-semibold text-white">
            Permission Needed
          </p>
          <p className="text-xs leading-relaxed text-white/75">
            {errorMessage ||
              'Camera or microphone permission was denied. Click the lock icon in your browser address bar to allow access.'}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {permissionIssue !== 'config' && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onSwitchAudioOnly}
              className="h-8 rounded-full border-gold/40 bg-white/10 text-xs text-white hover:bg-white/20 hover:text-white"
            >
              <Headphones className="h-3.5 w-3.5 text-gold" />
              Try Audio Only
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant="gold"
            onClick={onReconnect}
            className="h-8 rounded-full text-xs font-semibold"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (status === 'disconnected') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-gold/30 bg-white/5 px-4 py-5 text-center">
        <WifiOff className="h-6 w-6 text-gold" />
        <div className="space-y-1">
          <p className="font-serif text-base font-semibold text-white">
            Call Unavailable
          </p>
          <p className="text-xs leading-relaxed text-white/75">
            {errorMessage || 'Disconnected from the call room.'}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="gold"
            onClick={onReconnect}
            className="h-8 rounded-full text-xs font-semibold"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reconnect
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onClosePanel}
            className="h-8 rounded-full border-white/25 bg-white/10 text-xs text-white hover:bg-white/20 hover:text-white"
          >
            Close
          </Button>
        </div>
      </div>
    );
  }

  return null;
}

interface IncomingCallBannerProps {
  alert: PartnerCallAlert;
  onJoin: (mode: CallMode) => void;
  onDismiss: () => void;
}

export function IncomingCallBanner({
  alert,
  onJoin,
  onDismiss,
}: IncomingCallBannerProps) {
  return (
    <div className="fixed bottom-14 inset-x-3 z-40 flex items-center gap-3 rounded-2xl border border-gold/50 bg-[#2A050A]/95 p-3 text-white shadow-card backdrop-blur-md sm:inset-x-auto sm:bottom-4 sm:left-4 sm:max-w-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy text-gold shadow-inner">
        {alert.mode === 'audio' ? (
          <Phone className="h-5 w-5 animate-pulse" />
        ) : (
          <Video className="h-5 w-5 animate-pulse" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-white">
          {alert.senderName} started a {alert.mode} call
        </p>
        <p className="text-[11px] text-white/70">
          Talk live while designing together
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant="gold"
            onClick={() => onJoin('video')}
            className="h-7 rounded-full px-3 text-[11px] font-semibold"
          >
            <Video className="h-3 w-3" />
            Join Video
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onJoin('audio')}
            className="h-7 rounded-full border-white/25 bg-white/10 px-2.5 text-[11px] text-white hover:bg-white/20 hover:text-white"
          >
            <Phone className="h-3 w-3" />
            Audio
          </Button>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="self-start rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white"
        aria-label="Dismiss call notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
