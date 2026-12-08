'use client';

import { createContext, useContext } from 'react';
import type {
  BackgroundConfig,
  BrushTool,
  CanvasElement,
  CardDocumentDTO,
  CardPage,
  CoupleFeaturesData,
  CoupleMemory,
  DigitalEnvelopeConfig,
  SecretMessageConfig,
} from '@/types/card';
import type { CollaboratorInfo, PresenceState } from '@/types/collaboration';
import type { CardTemplate } from '@/types/template';
import type { RoomBroadcastEvent } from '@/types/call';

export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';

export type ConnectionStatus =
  | 'connected'
  | 'connecting'
  | 'reconnecting'
  | 'disconnected'
  | 'local-only';

export interface EditorStoreValue {
  cardId: string;
  roomId: string;
  isOwner: boolean;
  liveblocksConfigured: boolean;
  connectionStatus: ConnectionStatus;
  saveStatus: SaveStatus;
  lastSavedAt: string | null;

  title: string;
  canvasWidth: number;
  canvasHeight: number;
  activePage: CardPage;
  setActivePage: (page: CardPage) => void;

  selectedElementId: string | null;
  setSelectedElementId: (elementId: string | null) => void;

  // Drawing mode & brush settings
  isDrawingMode: boolean;
  setIsDrawingMode: (v: boolean) => void;
  brushTool: BrushTool;
  setBrushTool: (tool: BrushTool) => void;
  brushColor: string;
  setBrushColor: (color: string) => void;
  brushSize: number;
  setBrushSize: (size: number) => void;
  brushOpacity: number;
  setBrushOpacity: (opacity: number) => void;
  clearDrawingsOnPage: (page?: CardPage) => void;

  frontBackground: BackgroundConfig;
  insideBackground: BackgroundConfig;
  frontElements: CanvasElement[];
  insideElements: CanvasElement[];
  currentElements: CanvasElement[];
  currentBackground: BackgroundConfig;
  selectedElement: CanvasElement | null;

  coupleFeatures: CoupleFeaturesData;

  others: CollaboratorInfo[];
  myPresence: PresenceState;
  updateCursor: (point: { x: number; y: number } | null) => void;
  setIsTyping: (typing: boolean) => void;

  // Element-level mutations
  updateTitle: (title: string) => void;
  addElement: (
    element: Omit<CanvasElement, 'elementId' | 'zIndex'>,
    selectAfterAdd?: boolean
  ) => string;
  updateElement: (
    elementId: string,
    patch: Partial<CanvasElement>,
    page?: CardPage
  ) => void;
  deleteElement: (elementId: string, page?: CardPage) => void;
  duplicateElement: (elementId: string, page?: CardPage) => void;
  reorderElement: (
    elementId: string,
    direction: 'front' | 'back' | 'forward' | 'backward',
    page?: CardPage
  ) => void;
  updateBackground: (
    patch: Partial<BackgroundConfig>,
    page?: CardPage
  ) => void;
  applyTemplate: (template: CardTemplate) => void;

  // Couple features mutations
  updateSecretMessage: (patch: Partial<SecretMessageConfig>) => void;
  updateEnvelope: (patch: Partial<DigitalEnvelopeConfig>) => void;
  addWish: (text: string, authorName: string, authorId: string) => void;
  removeWish: (id: string) => void;
  addMemory: (memory: Omit<CoupleMemory, 'id' | 'createdAt'>) => void;
  removeMemory: (id: string) => void;

  // History
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  pauseHistory: () => void;
  resumeHistory: () => void;

  // Persistence
  saveNow: () => Promise<void>;
  initialCard: CardDocumentDTO;

  // Room-scoped real-time broadcast events (call signaling & room chat)
  broadcastRoomEvent: (event: RoomBroadcastEvent) => void;
  subscribeRoomEvent: (
    listener: (event: RoomBroadcastEvent) => void
  ) => () => void;
}

export const EditorStoreContext = createContext<EditorStoreValue | null>(null);

export function useEditorStore(): EditorStoreValue {
  const ctx = useContext(EditorStoreContext);
  if (!ctx) {
    throw new Error('useEditorStore must be used inside EditorRoomWrapper');
  }
  return ctx;
}
