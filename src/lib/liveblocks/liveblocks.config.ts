import {
  createClient,
  type LiveList,
  type LiveMap,
  type LiveObject,
  type JsonObject,
} from '@liveblocks/client';
import { createRoomContext } from '@liveblocks/react';

export type LivePresence = {
  cursor: { x: number; y: number } | null;
  selectedElementId: string | null;
  activePage: 'front' | 'inside';
  isTyping: boolean;
};

export type LiveElementRecord = {
  elementId: string;
  page: 'front' | 'inside';
  type: 'text' | 'image' | 'sticker' | 'shape' | 'frame' | 'drawing';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  zIndex: number;
  locked: boolean;
  visible: boolean;
  styleJson: string;
  contentJson: string;
};

export type LiveBackgroundRecord = {
  type: 'solid' | 'gradient';
  color: string;
  gradientTo: string;
  gradientAngle: number;
  pattern: string;
  patternOpacity: number;
};

export type LiveSecretMessageRecord = {
  enabled: boolean;
  title: string;
  message: string;
  hint: string;
  senderName: string;
};

export type LiveEnvelopeRecord = {
  enabled: boolean;
  envelopeColor: string;
  liningColor: string;
  waxSealText: string;
  recipientName: string;
  senderNames: string;
};

export type LiveWishRecord = {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: string;
};

export type LiveMemoryRecord = {
  id: string;
  imageUrl: string;
  caption: string;
  dateLabel: string;
  addedByName: string;
  createdAt: string;
};

export type LiveStorage = {
  initialized: boolean;
  title: string;
  frontBackground: LiveObject<LiveBackgroundRecord>;
  insideBackground: LiveObject<LiveBackgroundRecord>;
  frontElements: LiveMap<string, LiveObject<LiveElementRecord>>;
  frontOrder: LiveList<string>;
  insideElements: LiveMap<string, LiveObject<LiveElementRecord>>;
  insideOrder: LiveList<string>;
  secretMessage: LiveObject<LiveSecretMessageRecord>;
  envelope: LiveObject<LiveEnvelopeRecord>;
  wishes: LiveList<LiveObject<LiveWishRecord>>;
  memories: LiveList<LiveObject<LiveMemoryRecord>>;
};

export type LiveUserMeta = {
  id: string;
  info: {
    name: string;
    email: string;
    avatar?: string;
    color: string;
  };
};

export type LiveRoomEvent = JsonObject;

export const liveblocksClient = createClient({
  authEndpoint: '/api/liveblocks-auth',
  throttle: 40,
});

export const {
  RoomProvider,
  useRoom,
  useStorage,
  useMutation,
  useMyPresence,
  useUpdateMyPresence,
  useOthers,
  useSelf,
  useStatus,
  useUndo,
  useRedo,
  useCanUndo,
  useCanRedo,
  useHistory,
  useBroadcastEvent,
  useEventListener,
} = createRoomContext<
  LivePresence,
  LiveStorage,
  LiveUserMeta,
  LiveRoomEvent
>(liveblocksClient);
