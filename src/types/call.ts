import type {
  LocalVideoTrack,
  RemoteAudioTrack,
  RemoteVideoTrack,
} from 'livekit-client';

export type CallMode = 'video' | 'audio';

export type CallStatus =
  | 'idle'
  | 'connecting'
  | 'waiting'
  | 'connected'
  | 'reconnecting'
  | 'disconnected'
  | 'permission-denied'
  | 'ended';

export type CallPermissionIssue = 'camera-only' | 'mic-and-camera' | 'config' | null;

export interface ParticipantTileInfo {
  identity: string;
  name: string;
  avatar?: string;
  color: string;
  isLocal: boolean;
  isSpeaking: boolean;
  isMicMuted: boolean;
  isCameraOff: boolean;
  videoTrack: LocalVideoTrack | RemoteVideoTrack | null;
  audioTrack: RemoteAudioTrack | null;
}

export interface RoomChatMessage {
  id: string;
  cardId: string;
  senderId: string;
  senderName: string;
  senderColor: string;
  senderAvatar?: string;
  text: string;
  kind: 'text' | 'system';
  createdAt: string;
}

export interface PartnerCallAlert {
  active: boolean;
  mode: CallMode;
  senderId: string;
  senderName: string;
  updatedAt: number;
}

export type RoomBroadcastEvent =
  | {
      type: 'chat-message';
      message: RoomChatMessage;
    }
  | {
      type: 'call-presence';
      active: boolean;
      mode: CallMode;
      senderId: string;
      senderName: string;
    };
