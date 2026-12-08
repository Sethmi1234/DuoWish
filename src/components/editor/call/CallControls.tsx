'use client';

import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  SwitchCamera,
  Headphones,
  MessageCircle,
  Minimize2,
  Maximize2,
  PhoneOff,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CallControlsProps {
  isMicMuted: boolean;
  isCameraOff: boolean;
  isAudioOnly: boolean;
  canSwitchCamera: boolean;
  isMinimized: boolean;
  unreadChatCount: number;
  disabled?: boolean;
  onToggleMic: () => void;
  onToggleCamera: () => void;
  onSwitchCamera: () => void;
  onToggleAudioOnly: () => void;
  onToggleChat: () => void;
  onToggleMinimize: () => void;
  onLeaveCall: () => void;
}

export function CallControls({
  isMicMuted,
  isCameraOff,
  isAudioOnly,
  canSwitchCamera,
  isMinimized,
  unreadChatCount,
  disabled = false,
  onToggleMic,
  onToggleCamera,
  onSwitchCamera,
  onToggleAudioOnly,
  onToggleChat,
  onToggleMinimize,
  onLeaveCall,
}: CallControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-gold/20 bg-[#230408]/95 px-3 py-2.5">
      {/* Microphone Toggle */}
      <button
        type="button"
        disabled={disabled}
        onClick={onToggleMic}
        title={isMicMuted ? 'Unmute microphone' : 'Mute microphone'}
        aria-label={isMicMuted ? 'Unmute microphone' : 'Mute microphone'}
        className={cn(
          'flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all disabled:opacity-45',
          isMicMuted
            ? 'bg-red-600 text-white hover:bg-red-700 shadow-sm'
            : 'bg-white/12 text-white hover:bg-white/20 border border-white/15'
        )}
      >
        {isMicMuted ? (
          <MicOff className="h-4 w-4" />
        ) : (
          <Mic className="h-4 w-4" />
        )}
      </button>

      {/* Camera Toggle */}
      <button
        type="button"
        disabled={disabled}
        onClick={onToggleCamera}
        title={isCameraOff ? 'Turn camera on' : 'Turn camera off'}
        aria-label={isCameraOff ? 'Turn camera on' : 'Turn camera off'}
        className={cn(
          'flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all disabled:opacity-45',
          isCameraOff
            ? 'bg-red-600/85 text-white hover:bg-red-700 shadow-sm'
            : 'bg-white/12 text-white hover:bg-white/20 border border-white/15'
        )}
      >
        {isCameraOff ? (
          <VideoOff className="h-4 w-4" />
        ) : (
          <Video className="h-4 w-4" />
        )}
      </button>

      {/* Switch Camera (mobile / multi-cam devices) */}
      {canSwitchCamera && !isCameraOff && (
        <button
          type="button"
          disabled={disabled}
          onClick={onSwitchCamera}
          title="Switch camera"
          aria-label="Switch camera"
          className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-white/12 text-white transition-all hover:bg-white/20 disabled:opacity-45"
        >
          <SwitchCamera className="h-4 w-4" />
        </button>
      )}

      {/* Compact Audio-Only Toggle */}
      <button
        type="button"
        disabled={disabled}
        onClick={onToggleAudioOnly}
        title={isAudioOnly ? 'Switch back to video' : 'Audio-only mode'}
        aria-label={isAudioOnly ? 'Switch back to video' : 'Audio-only mode'}
        className={cn(
          'flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all disabled:opacity-45',
          isAudioOnly
            ? 'bg-gold text-burgundy-deep shadow-gold font-semibold'
            : 'border border-white/15 bg-white/12 text-white hover:bg-white/20'
        )}
      >
        <Headphones className="h-4 w-4" />
      </button>

      {/* Room Chat Toggle */}
      <button
        type="button"
        onClick={onToggleChat}
        title="Open studio chat"
        aria-label="Open studio chat"
        className="relative flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-white/12 text-white transition-all hover:bg-white/20"
      >
        <MessageCircle className="h-4 w-4" />
        {unreadChatCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-burgundy-deep shadow">
            {unreadChatCount > 9 ? '9+' : unreadChatCount}
          </span>
        )}
      </button>

      {/* Minimize / Restore */}
      <button
        type="button"
        onClick={onToggleMinimize}
        title={isMinimized ? 'Restore call panel' : 'Minimize call panel'}
        aria-label={isMinimized ? 'Restore call panel' : 'Minimize call panel'}
        className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-white/12 text-white transition-all hover:bg-white/20"
      >
        {isMinimized ? (
          <Maximize2 className="h-4 w-4" />
        ) : (
          <Minimize2 className="h-4 w-4" />
        )}
      </button>

      {/* Leave Call */}
      <button
        type="button"
        onClick={onLeaveCall}
        title="Leave call"
        aria-label="Leave call"
        className="ml-1 flex h-10 sm:h-9 items-center gap-1.5 rounded-full bg-red-600 px-3.5 text-xs font-semibold text-white shadow transition-all hover:bg-red-700"
      >
        <PhoneOff className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Leave</span>
      </button>
    </div>
  );
}
