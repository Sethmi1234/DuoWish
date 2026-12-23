import {
  type JsonObject,
  type LiveMap,
  type LiveObject,
} from '@liveblocks/client';
import { createRoomContext } from '@liveblocks/react';
import { liveblocksClient, type LiveUserMeta } from './liveblocks.config';

export type TreePresence = {
  cursor: { x: number; y: number } | null;
  selectedOrnamentId: string | null;
  placingLabel: string | null;
};

export type LiveTreeOrnamentRecord = {
  id: string;
  ornamentType: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  note: string;
  placedById: string;
  placedByName: string;
  placedByColor: string;
  placedAt: string;
};

export type TreeStorage = {
  initialized: boolean;
  title: string;
  treeSize: 'small' | 'medium' | 'big';
  foliage: 'classic' | 'frosted' | 'golden';
  lightsMode: 'off' | 'warm-gold' | 'multicolor' | 'rose-gold';
  garlandMode: 'none' | 'gold-beads' | 'crimson-ribbon' | 'frosted-berries';
  sceneMode: 'fireside' | 'snowy-window' | 'velvet-night';
  nightGlow: boolean;
  ornaments: LiveMap<string, LiveObject<LiveTreeOrnamentRecord>>;
};

export const {
  RoomProvider: TreeLiveblocksRoomProvider,
  useStorage: useTreeStorage,
  useMutation: useTreeMutation,
  useMyPresence: useTreeMyPresence,
  useOthers: useTreeOthers,
  useStatus: useTreeStatus,
  useUndo: useTreeUndo,
  useRedo: useTreeRedo,
  useCanUndo: useTreeCanUndo,
  useCanRedo: useTreeCanRedo,
} = createRoomContext<TreePresence, TreeStorage, LiveUserMeta, JsonObject>(
  liveblocksClient
);
