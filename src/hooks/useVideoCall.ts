'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ConnectionState,
  Room,
  RoomEvent,
  Track,
  type LocalVideoTrack,
  type Participant,
  type RemoteAudioTrack,
  type RemoteVideoTrack,
} from 'livekit-client';
import { toast } from 'sonner';
import type {
  CallMode,
  CallPermissionIssue,
  CallStatus,
  ParticipantTileInfo,
  PartnerCallAlert,
  RoomBroadcastEvent,
} from '@/types/call';

interface UseVideoCallOptions {
  cardId: string;
  currentUser: {
    id: string;
    name: string;
    avatar?: string;
    color?: string;
  };
  broadcastRoomEvent: (event: RoomBroadcastEvent) => void;
  subscribeRoomEvent: (
    listener: (event: RoomBroadcastEvent) => void
  ) => () => void;
}

function parseMetadata(metadata?: string): { avatar?: string; color?: string } {
  if (!metadata) return {};
  try {
    const parsed = JSON.parse(metadata) as { avatar?: string; color?: string };
    return {
      avatar: parsed.avatar || undefined,
      color: parsed.color || undefined,
    };
  } catch {
    return {};
  }
}

function isTrackPublicationMuted(
  participant: Participant,
  source: Track.Source
): boolean {
  const pub = participant.getTrackPublication(source);
  if (!pub) return true;
  return pub.isMuted;
}

function buildParticipantTiles(
  room: Room,
  activeSpeakerIds: Set<string>,
  fallbackUser: { id: string; name: string; avatar?: string; color?: string }
): ParticipantTileInfo[] {
  const list: ParticipantTileInfo[] = [];

  const local = room.localParticipant;
  const localMeta = parseMetadata(local.metadata);
  const localCamPub = local.getTrackPublication(Track.Source.Camera);
  const localCamTrack =
    localCamPub && !localCamPub.isMuted && localCamPub.track
      ? (localCamPub.track as LocalVideoTrack)
      : null;

  list.push({
    identity: local.identity || fallbackUser.id,
    name: local.name || fallbackUser.name || 'You',
    avatar: localMeta.avatar || fallbackUser.avatar,
    color: localMeta.color || fallbackUser.color || '#B91C2B',
    isLocal: true,
    isSpeaking: activeSpeakerIds.has(local.identity) || local.isSpeaking,
    isMicMuted: isTrackPublicationMuted(local, Track.Source.Microphone),
    isCameraOff: !localCamTrack,
    videoTrack: localCamTrack,
    audioTrack: null,
  });

  room.remoteParticipants.forEach((remote) => {
    const meta = parseMetadata(remote.metadata);
    const camPub = remote.getTrackPublication(Track.Source.Camera);
    const micPub = remote.getTrackPublication(Track.Source.Microphone);

    const videoTrack =
      camPub && !camPub.isMuted && camPub.track
        ? (camPub.track as RemoteVideoTrack)
        : null;
    const audioTrack =
      micPub && micPub.track ? (micPub.track as RemoteAudioTrack) : null;

    list.push({
      identity: remote.identity,
      name: remote.name || 'Partner',
      avatar: meta.avatar,
      color: meta.color || '#1D543F',
      isLocal: false,
      isSpeaking: activeSpeakerIds.has(remote.identity) || remote.isSpeaking,
      isMicMuted: isTrackPublicationMuted(remote, Track.Source.Microphone),
      isCameraOff: !videoTrack,
      videoTrack,
      audioTrack,
    });
  });

  return list;
}

export function useVideoCall({
  cardId,
  currentUser,
  broadcastRoomEvent,
  subscribeRoomEvent,
}: UseVideoCallOptions) {
  const roomRef = useRef<Room | null>(null);
  const manualLeaveRef = useRef(false);
  const lastModeRef = useRef<CallMode>('video');
  const activeSpeakerIdsRef = useRef<Set<string>>(new Set());

  const [status, setStatus] = useState<CallStatus>('idle');
  const [callMode, setCallMode] = useState<CallMode>('video');
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isAudioOnly, setIsAudioOnly] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [callDurationSec, setCallDurationSec] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [permissionIssue, setPermissionIssue] =
    useState<CallPermissionIssue>(null);
  const [participants, setParticipants] = useState<ParticipantTileInfo[]>([]);
  const [canSwitchCamera, setCanSwitchCamera] = useState(false);
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(null);
  const [partnerCallAlert, setPartnerCallAlert] =
    useState<PartnerCallAlert | null>(null);

  const isActive =
    status === 'connecting' ||
    status === 'waiting' ||
    status === 'connected' ||
    status === 'reconnecting' ||
    status === 'disconnected' ||
    status === 'permission-denied';

  const syncParticipants = useCallback(() => {
    const room = roomRef.current;
    if (!room) {
      setParticipants([]);
      return;
    }

    const tiles = buildParticipantTiles(
      room,
      activeSpeakerIdsRef.current,
      currentUser
    );
    setParticipants(tiles);

    const local = room.localParticipant;
    setIsMicMuted(isTrackPublicationMuted(local, Track.Source.Microphone));
    const camMuted = isTrackPublicationMuted(local, Track.Source.Camera);
    setIsCameraOff(camMuted);

    if (room.state === ConnectionState.Connected) {
      setStatus(room.remoteParticipants.size > 0 ? 'connected' : 'waiting');
    }
  }, [currentUser]);

  // Listen to partner call alerts via Liveblocks room broadcast
  useEffect(() => {
    return subscribeRoomEvent((event) => {
      if (event.type !== 'call-presence') return;
      if (event.senderId === currentUser.id) return;

      if (event.active) {
        setPartnerCallAlert({
          active: true,
          mode: event.mode,
          senderId: event.senderId,
          senderName: event.senderName,
          updatedAt: Date.now(),
        });
      } else {
        setPartnerCallAlert((prev) =>
          prev && prev.senderId === event.senderId ? null : prev
        );
      }
    });
  }, [currentUser.id, subscribeRoomEvent]);

  // Call duration timer while waiting or connected
  useEffect(() => {
    if (status !== 'waiting' && status !== 'connected') {
      return;
    }
    const timer = setInterval(() => {
      setCallDurationSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [status]);

  const cleanupRoom = useCallback(async () => {
    const room = roomRef.current;
    roomRef.current = null;
    activeSpeakerIdsRef.current.clear();
    if (room) {
      try {
        await room.disconnect(true);
      } catch {
        // Ignore disconnect errors on cleanup
      }
    }
    setParticipants([]);
  }, []);

  const refreshVideoDevices = useCallback(async () => {
    try {
      const devices = await Room.getLocalDevices('videoinput');
      setCanSwitchCamera(devices.length > 1);
      if (devices.length > 0 && !selectedCameraId) {
        setSelectedCameraId(devices[0].deviceId);
      }
    } catch {
      setCanSwitchCamera(false);
    }
  }, [selectedCameraId]);

  const startCall = useCallback(
    async (requestedMode: CallMode = 'video') => {
      if (status === 'connecting') return;

      await cleanupRoom();
      manualLeaveRef.current = false;
      lastModeRef.current = requestedMode;

      setCallMode(requestedMode);
      setIsAudioOnly(requestedMode === 'audio');
      setIsCameraOff(requestedMode === 'audio');
      setIsMicMuted(false);
      setIsMinimized(false);
      setCallDurationSec(0);
      setErrorMessage(null);
      setPermissionIssue(null);
      setPartnerCallAlert(null);
      setStatus('connecting');

      try {
        const res = await fetch('/api/livekit-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cardId }),
        });
        const data = await res.json();

        if (!res.ok || !data?.token || !data?.serverUrl) {
          const msg =
            data?.error || 'Could not authorize LiveKit call session.';
          setErrorMessage(msg);
          setPermissionIssue(res.status === 503 ? 'config' : null);
          setStatus('disconnected');
          toast.error(msg);
          return;
        }

        const room = new Room({
          adaptiveStream: true,
          dynacast: true,
          stopLocalTrackOnUnpublish: true,
        });
        roomRef.current = room;

        const handleSync = () => syncParticipants();

        room
          .on(RoomEvent.ParticipantConnected, (p) => {
            toast.success(`${p.name || 'Your partner'} joined the call`);
            syncParticipants();
          })
          .on(RoomEvent.ParticipantDisconnected, (p) => {
            toast.info(`${p.name || 'Partner'} left the call`);
            syncParticipants();
          })
          .on(RoomEvent.TrackSubscribed, handleSync)
          .on(RoomEvent.TrackUnsubscribed, handleSync)
          .on(RoomEvent.TrackMuted, handleSync)
          .on(RoomEvent.TrackUnmuted, handleSync)
          .on(RoomEvent.LocalTrackPublished, handleSync)
          .on(RoomEvent.LocalTrackUnpublished, handleSync)
          .on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
            activeSpeakerIdsRef.current = new Set(
              speakers.map((s) => s.identity)
            );
            syncParticipants();
          })
          .on(RoomEvent.Reconnecting, () => {
            setStatus('reconnecting');
            setErrorMessage('Connection interrupted — attempting to reconnect...');
          })
          .on(RoomEvent.Reconnected, () => {
            setErrorMessage(null);
            syncParticipants();
          })
          .on(RoomEvent.Disconnected, () => {
            if (manualLeaveRef.current) {
              setStatus('idle');
              setParticipants([]);
            } else {
              setStatus('disconnected');
              setErrorMessage('Call disconnected. You can reconnect anytime.');
            }
          })
          .on(RoomEvent.MediaDevicesError, (err) => {
            setErrorMessage(
              err?.message || 'Camera or microphone device access issue.'
            );
          });

        await room.connect(data.serverUrl, data.token);

        // Request and publish local audio / video safely
        let micOk = false;
        let camOk = false;

        try {
          await room.localParticipant.setMicrophoneEnabled(true);
          micOk = true;
        } catch {
          micOk = false;
        }

        if (requestedMode === 'video') {
          try {
            await room.localParticipant.setCameraEnabled(true);
            camOk = true;
          } catch {
            camOk = false;
          }
        }

        if (!micOk && !camOk) {
          await cleanupRoom();
          setPermissionIssue('mic-and-camera');
          setErrorMessage(
            requestedMode === 'audio'
              ? 'Microphone access was blocked by your browser. Allow microphone permission in the address bar and try again.'
              : 'Camera and microphone access were blocked. Allow permissions in your browser settings and try again.'
          );
          setStatus('permission-denied');
          return;
        }

        if (requestedMode === 'video' && !camOk && micOk) {
          setIsAudioOnly(true);
          setIsCameraOff(true);
          setPermissionIssue('camera-only');
          toast.info(
            'Camera access unavailable — continuing smoothly with audio only.'
          );
        } else if (!micOk && camOk) {
          setIsMicMuted(true);
          toast.info(
            'Microphone access blocked — your video is on, muted.'
          );
        }

        await refreshVideoDevices();
        syncParticipants();

        broadcastRoomEvent({
          type: 'call-presence',
          active: true,
          mode: camOk ? requestedMode : 'audio',
          senderId: currentUser.id,
          senderName: currentUser.name,
        });
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to connect to the audio/video call.';
        await cleanupRoom();
        setErrorMessage(message);
        setStatus('disconnected');
        toast.error(message);
      }
    },
    [
      broadcastRoomEvent,
      cardId,
      cleanupRoom,
      currentUser.id,
      currentUser.name,
      refreshVideoDevices,
      status,
      syncParticipants,
    ]
  );

  const leaveCall = useCallback(async () => {
    manualLeaveRef.current = true;
    broadcastRoomEvent({
      type: 'call-presence',
      active: false,
      mode: lastModeRef.current,
      senderId: currentUser.id,
      senderName: currentUser.name,
    });
    await cleanupRoom();
    setCallDurationSec(0);
    setErrorMessage(null);
    setPermissionIssue(null);
    setStatus('idle');
  }, [broadcastRoomEvent, cleanupRoom, currentUser.id, currentUser.name]);

  const reconnectCall = useCallback(() => {
    void startCall(isAudioOnly ? 'audio' : lastModeRef.current);
  }, [isAudioOnly, startCall]);

  const toggleMic = useCallback(async () => {
    const room = roomRef.current;
    if (!room) return;
    const nextEnabled = isMicMuted;
    try {
      await room.localParticipant.setMicrophoneEnabled(nextEnabled);
      setIsMicMuted(!nextEnabled);
      syncParticipants();
    } catch {
      setPermissionIssue('mic-and-camera');
      setErrorMessage(
        'Could not enable microphone. Check browser microphone permissions.'
      );
      toast.error('Microphone permission denied');
    }
  }, [isMicMuted, syncParticipants]);

  const toggleCamera = useCallback(async () => {
    const room = roomRef.current;
    if (!room) return;
    const nextEnabled = isCameraOff;
    try {
      await room.localParticipant.setCameraEnabled(nextEnabled);
      setIsCameraOff(!nextEnabled);
      if (nextEnabled) {
        setIsAudioOnly(false);
        setCallMode('video');
        await refreshVideoDevices();
      }
      syncParticipants();
    } catch {
      setIsCameraOff(true);
      setIsAudioOnly(true);
      setPermissionIssue('camera-only');
      toast.error(
        'Camera permission blocked — staying connected in audio-only mode.'
      );
    }
  }, [isCameraOff, refreshVideoDevices, syncParticipants]);

  const switchToAudioOnly = useCallback(async () => {
    const room = roomRef.current;
    if (room) {
      try {
        await room.localParticipant.setCameraEnabled(false);
      } catch {
        // Ignore
      }
    }
    setIsCameraOff(true);
    setIsAudioOnly(true);
    setCallMode('audio');
    if (status === 'permission-denied') {
      await startCall('audio');
      return;
    }
    syncParticipants();
  }, [startCall, status, syncParticipants]);

  const switchCamera = useCallback(async () => {
    const room = roomRef.current;
    if (!room) return;
    try {
      const devices = await Room.getLocalDevices('videoinput');
      if (devices.length < 2) return;
      const idx = devices.findIndex((d) => d.deviceId === selectedCameraId);
      const next = devices[(idx + 1) % devices.length];
      await room.switchActiveDevice('videoinput', next.deviceId);
      setSelectedCameraId(next.deviceId);
      toast.success(`Switched to ${next.label || 'next camera'}`);
    } catch {
      toast.error('Could not switch camera');
    }
  }, [selectedCameraId]);

  const dismissPartnerCallAlert = useCallback(() => {
    setPartnerCallAlert(null);
  }, []);

  // Ensure clean disconnect when navigating away from editor
  useEffect(() => {
    return () => {
      manualLeaveRef.current = true;
      const room = roomRef.current;
      if (room) {
        void room.disconnect(true);
        roomRef.current = null;
      }
    };
  }, []);

  return {
    status,
    callMode,
    isActive,
    isMicMuted,
    isCameraOff,
    isAudioOnly,
    isMinimized,
    setIsMinimized,
    callDurationSec,
    errorMessage,
    permissionIssue,
    participants,
    canSwitchCamera,
    partnerCallAlert,
    dismissPartnerCallAlert,
    startCall,
    leaveCall,
    reconnectCall,
    toggleMic,
    toggleCamera,
    switchCamera,
    switchToAudioOnly,
  };
}
