'use client';

import { Video, Phone, ChevronDown, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { CallMode, CallStatus, PartnerCallAlert } from '@/types/call';

export function formatCallDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface VideoCallButtonProps {
  status: CallStatus;
  durationSec: number;
  partnerCallAlert: PartnerCallAlert | null;
  onStartCall: (mode: CallMode) => void;
  onToggleCallPanel: () => void;
}

export function VideoCallButton({
  status,
  durationSec,
  partnerCallAlert,
  onStartCall,
  onToggleCallPanel,
}: VideoCallButtonProps) {
  const isCallOpen =
    status === 'connecting' ||
    status === 'waiting' ||
    status === 'connected' ||
    status === 'reconnecting' ||
    status === 'disconnected' ||
    status === 'permission-denied';

  if (isCallOpen) {
    return (
      <Button
        type="button"
        size="sm"
        onClick={onToggleCallPanel}
        className={cn(
          'rounded-full h-8 px-3 text-xs font-medium text-white shadow-sm transition-all',
          status === 'connected'
            ? 'bg-emerald-700 hover:bg-emerald-800 border border-emerald-400/40'
            : status === 'reconnecting'
              ? 'bg-amber-700 hover:bg-amber-800'
              : 'bg-burgundy hover:bg-burgundy-hover border border-gold/40'
        )}
        title="Show / minimize call studio"
      >
        {status === 'connecting' || status === 'reconnecting' ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-gold" />
        ) : (
          <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
        )}
        <Video className="h-3.5 w-3.5" />
        <span className="hidden sm:inline tabular-nums">
          {status === 'connecting'
            ? 'Connecting...'
            : status === 'reconnecting'
              ? 'Reconnecting'
              : status === 'connected'
                ? formatCallDuration(durationSec)
                : status === 'waiting'
                  ? 'Waiting...'
                  : 'Call'}
        </span>
      </Button>
    );
  }

  if (partnerCallAlert?.active) {
    return (
      <Button
        type="button"
        size="sm"
        onClick={() => onStartCall(partnerCallAlert.mode)}
        className="rounded-full h-8 px-3 text-xs font-semibold bg-gradient-to-r from-burgundy to-burgundy-deep text-white border border-gold/60 shadow-gold animate-pulse hover:animate-none hover:from-burgundy-hover hover:to-burgundy-deep"
        title={`Join ${partnerCallAlert.senderName}'s call`}
      >
        {partnerCallAlert.mode === 'audio' ? (
          <Phone className="h-3.5 w-3.5 text-gold" />
        ) : (
          <Video className="h-3.5 w-3.5 text-gold" />
        )}
        <span className="hidden sm:inline">Join Call</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full h-8 px-3 text-xs border-burgundy/35 text-burgundy hover:bg-burgundy/5 hover:border-burgundy/50"
          title="Start audio or video call with partner"
        >
          <Video className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Call</span>
          <ChevronDown className="h-3 w-3 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => onStartCall('video')}>
          <Video className="h-4 w-4 text-burgundy" />
          <span>Start Video Call</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onStartCall('audio')}>
          <Phone className="h-4 w-4 text-forest" />
          <span>Start Audio Call</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
