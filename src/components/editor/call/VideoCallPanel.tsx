'use client';

import { useEffect, useRef, useState } from 'react';
import {
  GripHorizontal,
  Headphones,
  Maximize2,
  MessageCircle,
  Mic,
  MicOff,
  Minimize2,
  PhoneOff,
  Video,
  X,
} from 'lucide-react';
import type { RemoteAudioTrack } from 'livekit-client';
import { cn } from '@/lib/utils';
import { formatCallDuration } from './VideoCallButton';
import { ParticipantVideo } from './ParticipantVideo';
import { CallControls } from './CallControls';
import { IncomingCallOrWaitingState } from './IncomingCallOrWaitingState';
import type {
  CallPermissionIssue,
  CallStatus,
  ParticipantTileInfo,
} from '@/types/call';

function HiddenRemoteAudio({ track }: { track: RemoteAudioTrack }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    track.attach(el);
    return () => {
      track.detach(el);
    };
  }, [track]);

  return <audio ref={audioRef} autoPlay playsInline className="hidden" />;
}

interface VideoCallPanelProps {
  status: CallStatus;
  isMicMuted: boolean;
  isCameraOff: boolean;
  isAudioOnly: boolean;
  isMinimized: boolean;
  callDurationSec: number;
  errorMessage: string | null;
  permissionIssue: CallPermissionIssue;
  participants: ParticipantTileInfo[];
  canSwitchCamera: boolean;
  unreadChatCount: number;
  chatOpen: boolean;
  onToggleMic: () => void;
  onToggleCamera: () => void;
  onSwitchCamera: () => void;
  onToggleAudioOnly: () => void;
  onToggleChat: () => void;
  onToggleMinimize: () => void;
  onLeaveCall: () => void;
  onReconnect: () => void;
  onSwitchToAudioOnly: () => void;
  onInvitePartner: () => void;
  onSendNudge: () => void;
}

export function VideoCallPanel({
  status,
  isMicMuted,
  isCameraOff,
  isAudioOnly,
  isMinimized,
  callDurationSec,
  errorMessage,
  permissionIssue,
  participants,
  canSwitchCamera,
  unreadChatCount,
  chatOpen,
  onToggleMic,
  onToggleCamera,
  onSwitchCamera,
  onToggleAudioOnly,
  onToggleChat,
  onToggleMinimize,
  onLeaveCall,
  onReconnect,
  onSwitchToAudioOnly,
  onInvitePartner,
  onSendNudge,
}: VideoCallPanelProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  // Clean drag handling clamped to viewport bounds
  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      const drag = dragStateRef.current;
      const el = panelRef.current;
      if (!drag || !el) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      const maxX = Math.max(8, window.innerWidth - el.offsetWidth - 8);
      const maxY = Math.max(60, window.innerHeight - el.offsetHeight - 8);

      setPos({
        x: Math.min(Math.max(8, drag.origX + dx), maxX),
        y: Math.min(Math.max(60, drag.origY + dy), maxY),
      });
    }

    function handlePointerUp() {
      dragStateRef.current = null;
    }

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  function startDrag(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('button')) return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
    };
  }

  const remoteAudioTracks = participants
    .filter((p) => !p.isLocal && p.audioTrack)
    .map((p) => ({ id: p.identity, track: p.audioTrack! }));

  const anySpeaking = participants.some((p) => p.isSpeaking);

  if (isMinimized) {
    return (
      <div
        className={cn(
          'fixed bottom-14 sm:bottom-4 right-3 sm:right-4 z-40 flex items-center gap-2 rounded-full border border-gold/45 bg-[#26050A]/95 px-3.5 py-2 text-white shadow-card backdrop-blur-md transition-all',
          chatOpen && 'lg:right-[360px]'
        )}
      >
        {/* Keep remote audio playing smoothly while minimized */}
        {remoteAudioTracks.map((item) => (
          <HiddenRemoteAudio key={item.id} track={item.track} />
        ))}

        <span
          className={cn(
            'h-2.5 w-2.5 rounded-full',
            anySpeaking
              ? 'bg-gold shadow-[0_0_10px_rgba(217,166,87,0.9)] animate-pulse'
              : status === 'connected'
                ? 'bg-emerald-400'
                : 'bg-gold/70'
          )}
        />
        <span className="text-xs font-medium tabular-nums">
          {status === 'connected' || status === 'waiting'
            ? formatCallDuration(callDurationSec)
            : status === 'reconnecting'
              ? 'Reconnecting...'
              : 'Call'}
        </span>
        <span className="text-[11px] text-white/65">
          ({participants.length || 1})
        </span>

        <button
          type="button"
          onClick={onToggleMic}
          title={isMicMuted ? 'Unmute mic' : 'Mute mic'}
          className={cn(
            'flex h-7 w-7 items-center justify-center rounded-full transition-colors',
            isMicMuted
              ? 'bg-red-600 text-white'
              : 'bg-white/10 text-white hover:bg-white/20'
          )}
        >
          {isMicMuted ? (
            <MicOff className="h-3.5 w-3.5" />
          ) : (
            <Mic className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleChat}
          title="Studio chat"
          className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {unreadChatCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMinimize}
          title="Restore call studio"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-gold hover:bg-white/20"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onLeaveCall}
          title="Leave call"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700"
        >
          <PhoneOff className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  const remoteParticipants = participants.filter((p) => !p.isLocal);
  const localParticipant = participants.find((p) => p.isLocal) || null;
  const isTwoUpOrMore = remoteParticipants.length > 0;

  return (
    <div
      ref={panelRef}
      style={
        pos
          ? { left: pos.x, top: pos.y }
          : undefined
      }
      className={cn(
        'fixed z-40 flex flex-col overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-b from-[#3E0710] via-[#2B050A] to-[#1D0307] text-white shadow-[0_24px_60px_-10px_rgba(0,0,0,0.65)] transition-shadow',
        !pos &&
          (chatOpen
            ? 'inset-x-2 bottom-14 sm:inset-x-auto sm:bottom-4 sm:right-4 lg:right-[360px]'
            : 'inset-x-2 bottom-14 sm:inset-x-auto sm:bottom-4 sm:right-4'),
        isAudioOnly ? 'w-auto sm:w-[310px]' : 'w-auto sm:w-[390px]'
      )}
      role="dialog"
      aria-label="Live studio audio and video call"
    >
      {/* Draggable Header Bar */}
      <div
        onPointerDown={startDrag}
        className="flex cursor-grab active:cursor-grabbing items-center justify-between gap-2 border-b border-gold/20 bg-white/[0.04] px-3.5 py-2.5 select-none"
      >
        <div className="flex items-center gap-2 min-w-0">
          <GripHorizontal className="h-4 w-4 shrink-0 text-gold/70" />
          <div className="flex items-center gap-1.5 min-w-0">
            {isAudioOnly ? (
              <Headphones className="h-3.5 w-3.5 shrink-0 text-gold" />
            ) : (
              <Video className="h-3.5 w-3.5 shrink-0 text-gold" />
            )}
            <span className="truncate font-serif text-sm font-semibold text-white">
              {isAudioOnly ? 'Voice Studio' : 'Couple Video Call'}
            </span>
          </div>
          {(status === 'connected' || status === 'waiting') && (
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-gold tabular-nums">
              {formatCallDuration(callDurationSec)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleMinimize}
            title="Minimize call"
            className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white"
          >
            <Minimize2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onLeaveCall}
            title="End call"
            className="rounded-lg p-1.5 text-white/75 hover:bg-red-500/20 hover:text-red-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Video / Audio / Status Area */}
      <div className="space-y-2.5 p-3">
        {(status === 'connecting' ||
          status === 'reconnecting' ||
          status === 'disconnected' ||
          status === 'permission-denied') && (
          <IncomingCallOrWaitingState
            status={status}
            errorMessage={errorMessage}
            permissionIssue={permissionIssue}
            onReconnect={onReconnect}
            onSwitchAudioOnly={onSwitchToAudioOnly}
            onInvitePartner={onInvitePartner}
            onSendNudge={onSendNudge}
            onClosePanel={onLeaveCall}
          />
        )}

        {/* Active Video / Audio Participant Grid */}
        {participants.length > 0 &&
          (status === 'waiting' ||
            status === 'connected' ||
            status === 'reconnecting') && (
            <div className="space-y-2">
              {remoteParticipants.length > 1 ? (
                <div className="grid grid-cols-2 gap-2">
                  {participants.map((p) => (
                    <ParticipantVideo
                      key={p.identity}
                      participant={p}
                      audioOnlyMode={isAudioOnly}
                      compact
                    />
                  ))}
                </div>
              ) : isTwoUpOrMore && remoteParticipants[0] ? (
                <div className="relative">
                  <ParticipantVideo
                    participant={remoteParticipants[0]}
                    audioOnlyMode={isAudioOnly}
                  />
                  {localParticipant && !isAudioOnly && (
                    <div className="absolute right-2 top-2 w-24 overflow-hidden rounded-xl border border-gold/60 shadow-lg">
                      <ParticipantVideo
                        participant={localParticipant}
                        compact
                      />
                    </div>
                  )}
                  {localParticipant && isAudioOnly && (
                    <div className="mt-2">
                      <ParticipantVideo
                        participant={localParticipant}
                        audioOnlyMode
                      />
                    </div>
                  )}
                </div>
              ) : (
                localParticipant && (
                  <ParticipantVideo
                    participant={localParticipant}
                    audioOnlyMode={isAudioOnly}
                  />
                )
              )}
            </div>
          )}

        {status === 'waiting' && (
          <IncomingCallOrWaitingState
            status="waiting"
            errorMessage={null}
            permissionIssue={null}
            onReconnect={onReconnect}
            onSwitchAudioOnly={onSwitchToAudioOnly}
            onInvitePartner={onInvitePartner}
            onSendNudge={onSendNudge}
            onClosePanel={onLeaveCall}
          />
        )}
      </div>

      {/* Controls Dock */}
      <CallControls
        isMicMuted={isMicMuted}
        isCameraOff={isCameraOff}
        isAudioOnly={isAudioOnly}
        canSwitchCamera={canSwitchCamera}
        isMinimized={isMinimized}
        unreadChatCount={unreadChatCount}
        disabled={
          status === 'connecting' ||
          status === 'disconnected' ||
          status === 'permission-denied'
        }
        onToggleMic={onToggleMic}
        onToggleCamera={onToggleCamera}
        onSwitchCamera={onSwitchCamera}
        onToggleAudioOnly={
          isAudioOnly ? onToggleCamera : onToggleAudioOnly
        }
        onToggleChat={onToggleChat}
        onToggleMinimize={onToggleMinimize}
        onLeaveCall={onLeaveCall}
      />
    </div>
  );
}
