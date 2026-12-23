import type { CollaboratorSummary } from './card';

export type TreeSize = 'small' | 'medium' | 'big';
export type TreeFoliage = 'classic' | 'frosted' | 'golden';
export type TreeLightsMode = 'off' | 'warm-gold' | 'multicolor' | 'rose-gold';
export type TreeGarlandMode =
  | 'none'
  | 'gold-beads'
  | 'crimson-ribbon'
  | 'frosted-berries';
export type TreeSceneMode = 'fireside' | 'snowy-window' | 'velvet-night';

export type OrnamentCategory =
  | 'toppers'
  | 'bells'
  | 'baubles'
  | 'stars'
  | 'cozy'
  | 'couple';

export interface TreeOrnamentItem {
  id: string;
  ornamentType: string;
  /** Normalized 0..100 percentage across the tree stage width */
  x: number;
  /** Normalized 0..100 percentage down the tree stage height */
  y: number;
  scale: number;
  rotation: number;
  note?: string;
  placedById: string;
  placedByName: string;
  placedByColor: string;
  placedAt: string;
}

export interface TreeRoomDTO {
  id: string;
  title: string;
  ownerId: string;
  collaboratorIds: string[];
  owner?: CollaboratorSummary;
  collaborators?: CollaboratorSummary[];
  roomId: string;
  inviteToken: string;
  treeSize: TreeSize;
  foliage: TreeFoliage;
  lightsMode: TreeLightsMode;
  garlandMode: TreeGarlandMode;
  sceneMode: TreeSceneMode;
  nightGlow: boolean;
  ornaments: TreeOrnamentItem[];
  createdAt: string;
  updatedAt: string;
}

export interface TreeCollaboratorPresence {
  connectionId: number;
  id: string;
  name: string;
  avatar?: string;
  color: string;
  cursor: { x: number; y: number } | null;
  selectedOrnamentId: string | null;
  placingLabel: string | null;
}
