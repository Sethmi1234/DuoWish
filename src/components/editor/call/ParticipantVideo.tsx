'use client';

import { useEffect, useRef } from 'react';
import { MicOff, VideoOff, Headphones } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn, getInitials } from '@/lib/utils';
import type { ParticipantTileInfo } from '@/types/call';

interface ParticipantVideoProps {
  participant: ParticipantTileInfo;
  audioOnlyMode?: boolean;
  compact?: boolean;
  className?: string;
}

export function ParticipantVideo({
  participant,
  audioOnlyMode = false,
  compact = false,
  className,
}: ParticipantVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    const track = participant.videoTrack;
    if (!el || !track || participant.isCameraOff || audioOnlyMode) return;

    track.attach(el);
    return () => {
      track.detach(el);
    };
  }, [audioOnlyMode, participant.isCameraOff, participant.videoTrack]);

  useEffect(() => {
    const el = audioRef.current;
    const track = participant.audioTrack;
    if (!el || !track || participant.isLocal) return;

    track.attach(el);
    return () => {
      track.detach(el);
    };
  }, [participant.audioTrack, participant.isLocal]);

  const showVideo =
    Boolean(participant.videoTrack) && !participant.isCameraOff && !audioOnlyMode;

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#4D0B14] via-[#34060D] to-[#1D0307] transition-all duration-200',
        participant.isSpeaking
          ? 'ring-2 ring-gold shadow-[0_0_20px_rgba(217,166,87,0.45)]'
          : 'ring-1 ring-white/15',
        audioOnlyMode
          ? 'aspect-auto min-h-[108px] py-4 px-3'
          : compact
            ? 'aspect-video'
            : 'aspect-[4/3]',
        className
      )}
    >
      {/* Hidden remote audio sink */}
      {!participant.isLocal && (
        <audio ref={audioRef} autoPlay playsInline className="hidden" />
      )}

      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={participant.isLocal}
          className={cn(
            'h-full w-full object-cover',
            participant.isLocal && '-scale-x-100'
          )}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center">
          <div className="relative">
            {participant.isSpeaking && (
              <span className="absolute -inset-1.5 rounded-full border-2 border-gold/75 animate-ping" />
            )}
            <Avatar
              className={cn(
                'border-2 border-gold/60 shadow-card',
                audioOnlyMode ? 'h-12 w-12' : compact ? 'h-12 w-12' : 'h-16 w-16'
              )}
            >
              {participant.avatar && (
                <AvatarImage src={participant.avatar} alt={participant.name} />
              )}
              <AvatarFallback
                className="text-sm font-semibold text-white"
                style={{ backgroundColor: participant.color || '#B91C2B' }}
              >
                {getInitials(participant.name)}
              </AvatarFallback>
            </Avatar>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/75">
            {audioOnlyMode ? (
              <>
                <Headphones className="h-3 w-3 text-gold" />
                Audio active
              </>
            ) : (
              <>
                <VideoOff className="h-3 w-3 text-gold/80" />
                Camera off
              </>
            )}
          </span>
        </div>
      )}

      {/* Subtle bottom vignette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/75 to-transparent" />

      {/* Participant Name + Speaking / Mute Indicators */}
      <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2">
        <span className="inline-flex max-w-[75%] items-center gap-1.5 truncate rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {participant.isSpeaking && (
            <span className="flex items-end gap-[2px] h-2.5 shrink-0">
              <span className="w-[2px] h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="w-[2px] h-2.5 rounded-full bg-gold animate-pulse" />
              <span className="w-[2px] h-1.5 rounded-full bg-gold animate-pulse" />
            </span>
          )}
          <span className="truncate">
            {participant.isLocal ? `${participant.name} (You)` : participant.name}
          </span>
        </span>

        {participant.isMicMuted && (
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600/90 text-white shadow"
            title="Microphone muted"
          >
            <MicOff className="h-3 w-3" />
          </span>
        )}
      </div>
    </div>
  );
}
