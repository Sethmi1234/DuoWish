'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { LiveList, LiveMap, LiveObject } from '@liveblocks/client';
import { ClientSideSuspense } from '@liveblocks/react';
import { Loader2 } from 'lucide-react';
import {
  RoomProvider,
  useCanRedo,
  useCanUndo,
  useHistory,
  useMutation,
  useMyPresence,
  useOthers,
  useRedo,
  useStatus,
  useStorage,
  useUndo,
  useBroadcastEvent,
  useEventListener,
  type LiveBackgroundRecord,
  type LiveElementRecord,
  type LiveMemoryRecord,
  type LiveRoomEvent,
  type LiveStorage,
  type LiveWishRecord,
} from '@/lib/liveblocks/liveblocks.config';
import {
  EditorStoreContext,
  type ConnectionStatus,
  type EditorStoreValue,
  type SaveStatus,
} from './EditorStoreContext';
import { generateElementId } from '@/lib/utils';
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
import type { CardTemplate } from '@/types/template';
import type { CollaboratorInfo } from '@/types/collaboration';
import type { RoomBroadcastEvent } from '@/types/call';

function toLiveBackground(bg: BackgroundConfig): LiveBackgroundRecord {
  return {
    type: bg.type || 'solid',
    color: bg.color || '#FFF9F0',
    gradientTo: bg.gradientTo || '',
    gradientAngle: bg.gradientAngle ?? 135,
    pattern: bg.pattern || 'none',
    patternOpacity: bg.patternOpacity ?? 0.14,
  };
}

function fromLiveBackground(bg?: LiveBackgroundRecord | null): BackgroundConfig {
  if (!bg) return { type: 'solid', color: '#FFF9F0', pattern: 'none', patternOpacity: 0.14 };
  return {
    type: bg.type === 'gradient' ? 'gradient' : 'solid',
    color: bg.color || '#FFF9F0',
    gradientTo: bg.gradientTo || undefined,
    gradientAngle: bg.gradientAngle ?? 135,
    pattern: (bg.pattern as BackgroundConfig['pattern']) || 'none',
    patternOpacity: bg.patternOpacity ?? 0.14,
  };
}

function toLiveElement(el: CanvasElement): LiveElementRecord {
  return {
    elementId: el.elementId,
    page: el.page,
    type: el.type,
    x: el.x,
    y: el.y,
    width: el.width,
    height: el.height,
    rotation: el.rotation ?? 0,
    scaleX: el.scaleX ?? 1,
    scaleY: el.scaleY ?? 1,
    opacity: el.opacity ?? 1,
    zIndex: el.zIndex ?? 0,
    locked: Boolean(el.locked),
    visible: el.visible !== false,
    styleJson: JSON.stringify(el.style ?? {}),
    contentJson: JSON.stringify(el.content ?? {}),
  };
}

function fromLiveElement(rec: LiveElementRecord): CanvasElement {
  let style = {};
  let content = {};
  try {
    style = JSON.parse(rec.styleJson || '{}');
  } catch {
    style = {};
  }
  try {
    content = JSON.parse(rec.contentJson || '{}');
  } catch {
    content = {};
  }
  return {
    elementId: rec.elementId,
    page: rec.page,
    type: rec.type,
    x: rec.x,
    y: rec.y,
    width: rec.width,
    height: rec.height,
    rotation: rec.rotation,
    scaleX: rec.scaleX,
    scaleY: rec.scaleY,
    opacity: rec.opacity,
    zIndex: rec.zIndex,
    locked: rec.locked,
    visible: rec.visible,
    style,
    content,
  };
}

interface EditorRoomWrapperProps {
  initialCard: CardDocumentDTO;
  isOwner: boolean;
  liveblocksConfigured: boolean;
  children: React.ReactNode;
}

export function EditorRoomWrapper({
  initialCard,
  isOwner,
  liveblocksConfigured,
  children,
}: EditorRoomWrapperProps) {
  const initialStorage = useMemo<LiveStorage>(() => {
    const initialFrontMap = new LiveMap<string, LiveObject<LiveElementRecord>>();
    const initialInsideMap = new LiveMap<string, LiveObject<LiveElementRecord>>();
    const initialFrontOrder: string[] = [];
    const initialInsideOrder: string[] = [];

    for (const el of initialCard.elements) {
      if (el.page === 'front') {
        initialFrontMap.set(el.elementId, new LiveObject(toLiveElement(el)));
        initialFrontOrder.push(el.elementId);
      } else {
        initialInsideMap.set(el.elementId, new LiveObject(toLiveElement(el)));
        initialInsideOrder.push(el.elementId);
      }
    }

    return {
      initialized: true,
      title: initialCard.title,
      frontBackground: new LiveObject(
        toLiveBackground(initialCard.frontDesign.background)
      ),
      insideBackground: new LiveObject(
        toLiveBackground(initialCard.insideDesign.background)
      ),
      frontElements: initialFrontMap,
      frontOrder: new LiveList(initialFrontOrder),
      insideElements: initialInsideMap,
      insideOrder: new LiveList(initialInsideOrder),
      secretMessage: new LiveObject({ ...initialCard.coupleFeatures.secretMessage }),
      envelope: new LiveObject({ ...initialCard.coupleFeatures.envelope }),
      wishes: new LiveList(
        initialCard.coupleFeatures.wishes.map((w) => new LiveObject({ ...w }))
      ),
      memories: new LiveList(
        initialCard.coupleFeatures.memories.map(
          (m) =>
            new LiveObject({
              ...m,
              dateLabel: m.dateLabel || '',
            })
        )
      ),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCard.id]);

  if (!liveblocksConfigured) {
    return (
      <LocalFallbackEditorStore
        initialCard={initialCard}
        isOwner={isOwner}
      >
        {children}
      </LocalFallbackEditorStore>
    );
  }

  return (
    <RoomProvider
      id={initialCard.roomId}
      initialPresence={{
        cursor: null,
        selectedElementId: null,
        activePage: 'front',
        isTyping: false,
      }}
      initialStorage={initialStorage}
    >
      <ClientSideSuspense
        fallback={
          <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-3">
            <Loader2 className="h-7 w-7 animate-spin text-burgundy" />
            <p className="font-serif text-lg text-charcoal">
              Connecting to shared design room...
            </p>
          </div>
        }
      >
        <LiveblocksStoreBridge
          initialCard={initialCard}
          isOwner={isOwner}
        >
          {children}
        </LiveblocksStoreBridge>
      </ClientSideSuspense>
    </RoomProvider>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. LIVEBLOCKS-BACKED STORE                                                 */
/* -------------------------------------------------------------------------- */

function LiveblocksStoreBridge({
  initialCard,
  isOwner,
  children,
}: {
  initialCard: CardDocumentDTO;
  isOwner: boolean;
  children: React.ReactNode;
}) {
  const status = useStatus();
  const [myPresence, updateMyPresence] = useMyPresence();
  const rawOthers = useOthers();
  const undo = useUndo();
  const redo = useRedo();
  const canUndo = useCanUndo();
  const canRedo = useCanRedo();
  const history = useHistory();
  const broadcast = useBroadcastEvent();
  const roomListenersRef = useRef<Set<(event: RoomBroadcastEvent) => void>>(
    new Set()
  );

  useEventListener(({ event }) => {
    const typed = event as unknown as RoomBroadcastEvent;
    roomListenersRef.current.forEach((fn) => fn(typed));
  });

  const broadcastRoomEvent = useCallback(
    (event: RoomBroadcastEvent) => {
      try {
        broadcast(event as unknown as LiveRoomEvent);
      } catch {
        // Ignore broadcast errors when offline/reconnecting
      }
    },
    [broadcast]
  );

  const subscribeRoomEvent = useCallback(
    (listener: (event: RoomBroadcastEvent) => void) => {
      roomListenersRef.current.add(listener);
      return () => {
        roomListenersRef.current.delete(listener);
      };
    },
    []
  );

  const title = useStorage((root) => root.title) ?? initialCard.title;
  const frontBgRaw = useStorage((root) => root.frontBackground);
  const insideBgRaw = useStorage((root) => root.insideBackground);
  const frontElementsMap = useStorage((root) => root.frontElements);
  const insideElementsMap = useStorage((root) => root.insideElements);
  const frontOrder = useStorage((root) => root.frontOrder);
  const insideOrder = useStorage((root) => root.insideOrder);
  const secretMsgRaw = useStorage((root) => root.secretMessage);
  const envelopeRaw = useStorage((root) => root.envelope);
  const wishesRaw = useStorage((root) => root.wishes);
  const memoriesRaw = useStorage((root) => root.memories);

  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(
    initialCard.updatedAt
  );
  const [isDrawingMode, setIsDrawingModeState] = useState(false);
  const [brushTool, setBrushTool] = useState<BrushTool>('pen');
  const [brushColor, setBrushColor] = useState('#7B2638');
  const [brushSize, setBrushSize] = useState(6);
  const [brushOpacity, setBrushOpacity] = useState(1);

  const setIsDrawingMode = useCallback(
    (v: boolean) => {
      setIsDrawingModeState(v);
      if (v) {
        updateMyPresence({ selectedElementId: null });
      }
    },
    [updateMyPresence]
  );
  const hasMountedRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activePage: CardPage = myPresence.activePage || 'front';
  const selectedElementId = myPresence.selectedElementId || null;

  const frontBackground = useMemo(
    () => fromLiveBackground(frontBgRaw as unknown as LiveBackgroundRecord),
    [frontBgRaw]
  );
  const insideBackground = useMemo(
    () => fromLiveBackground(insideBgRaw as unknown as LiveBackgroundRecord),
    [insideBgRaw]
  );

  const frontElements = useMemo(() => {
    if (!frontElementsMap) return [];
    const order = frontOrder ? [...frontOrder] : [];
    const list: CanvasElement[] = [];
    frontElementsMap.forEach((val) => {
      list.push(fromLiveElement(val as unknown as LiveElementRecord));
    });
    return list.sort((a, b) => {
      const ia = order.indexOf(a.elementId);
      const ib = order.indexOf(b.elementId);
      if (ia !== -1 && ib !== -1) return ia - ib;
      return a.zIndex - b.zIndex;
    });
  }, [frontElementsMap, frontOrder]);

  const insideElements = useMemo(() => {
    if (!insideElementsMap) return [];
    const order = insideOrder ? [...insideOrder] : [];
    const list: CanvasElement[] = [];
    insideElementsMap.forEach((val) => {
      list.push(fromLiveElement(val as unknown as LiveElementRecord));
    });
    return list.sort((a, b) => {
      const ia = order.indexOf(a.elementId);
      const ib = order.indexOf(b.elementId);
      if (ia !== -1 && ib !== -1) return ia - ib;
      return a.zIndex - b.zIndex;
    });
  }, [insideElementsMap, insideOrder]);

  const coupleFeatures: CoupleFeaturesData = useMemo(
    () => ({
      secretMessage: (secretMsgRaw as unknown as SecretMessageConfig) ??
        initialCard.coupleFeatures.secretMessage,
      envelope: (envelopeRaw as unknown as DigitalEnvelopeConfig) ??
        initialCard.coupleFeatures.envelope,
      wishes: (wishesRaw as unknown as CoupleFeaturesData['wishes']) ?? [],
      memories: (memoriesRaw as unknown as CoupleMemory[]) ?? [],
    }),
    [secretMsgRaw, envelopeRaw, wishesRaw, memoriesRaw, initialCard.coupleFeatures]
  );

  const others: CollaboratorInfo[] = useMemo(
    () =>
      rawOthers.map((o) => ({
        connectionId: o.connectionId,
        id: o.id || String(o.connectionId),
        name: o.info?.name || 'Partner',
        color: o.info?.color || '#174C3B',
        avatar: o.info?.avatar,
        presence: o.presence,
      })),
    [rawOthers]
  );

  const setActivePage = useCallback(
    (page: CardPage) => {
      updateMyPresence({ activePage: page, selectedElementId: null });
    },
    [updateMyPresence]
  );

  const setSelectedElementId = useCallback(
    (elementId: string | null) => {
      updateMyPresence({ selectedElementId: elementId });
    },
    [updateMyPresence]
  );

  const updateCursor = useCallback(
    (point: { x: number; y: number } | null) => {
      updateMyPresence({ cursor: point });
    },
    [updateMyPresence]
  );

  const setIsTyping = useCallback(
    (typing: boolean) => {
      updateMyPresence({ isTyping: typing });
    },
    [updateMyPresence]
  );

  // Mutations
  const updateTitle = useMutation(({ storage }, nextTitle: string) => {
    storage.set('title', nextTitle);
  }, []);

  const addElementMutation = useMutation(
    ({ storage }, el: CanvasElement) => {
      const map =
        el.page === 'front'
          ? storage.get('frontElements')
          : storage.get('insideElements');
      const order =
        el.page === 'front'
          ? storage.get('frontOrder')
          : storage.get('insideOrder');
      map.set(el.elementId, new LiveObject(toLiveElement(el)));
      order.push(el.elementId);
    },
    []
  );

  const addElement = useCallback(
    (
      elInput: Omit<CanvasElement, 'elementId' | 'zIndex'>,
      selectAfterAdd = true
    ) => {
      const elementId = generateElementId('el');
      const list = elInput.page === 'front' ? frontElements : insideElements;
      const maxZ = list.reduce((m, item) => Math.max(m, item.zIndex), 0);
      const full: CanvasElement = {
        ...elInput,
        elementId,
        zIndex: maxZ + 1,
      };
      addElementMutation(full);
      if (selectAfterAdd) {
        updateMyPresence({ selectedElementId: elementId });
      }
      return elementId;
    },
    [frontElements, insideElements, addElementMutation, updateMyPresence]
  );

  const updateElement = useMutation(
    (
      { storage },
      elementId: string,
      patch: Partial<CanvasElement>,
      pageOverride?: CardPage
    ) => {
      const targetPage = pageOverride || activePage;
      const map =
        targetPage === 'front'
          ? storage.get('frontElements')
          : storage.get('insideElements');
      const item = map.get(elementId);
      if (!item) return;

      const current = fromLiveElement(item.toObject());
      const merged: CanvasElement = {
        ...current,
        ...patch,
        style: patch.style ? { ...current.style, ...patch.style } : current.style,
        content: patch.content
          ? { ...current.content, ...patch.content }
          : current.content,
      };
      const liveRec = toLiveElement(merged);
      item.update(liveRec);
    },
    [activePage]
  );

  const deleteElement = useMutation(
    ({ storage }, elementId: string, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      const map =
        targetPage === 'front'
          ? storage.get('frontElements')
          : storage.get('insideElements');
      const order =
        targetPage === 'front'
          ? storage.get('frontOrder')
          : storage.get('insideOrder');
      map.delete(elementId);
      const idx = order.toArray().indexOf(elementId);
      if (idx !== -1) order.delete(idx);
      if (selectedElementId === elementId) {
        updateMyPresence({ selectedElementId: null });
      }
    },
    [activePage, selectedElementId, updateMyPresence]
  );

  const duplicateElement = useCallback(
    (elementId: string, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      const list = targetPage === 'front' ? frontElements : insideElements;
      const src = list.find((e) => e.elementId === elementId);
      if (!src) return;
      const { elementId: _oldId, zIndex: _oldZ, ...rest } = src;
      addElement({ ...rest, x: src.x + 24, y: src.y + 24 }, true);
    },
    [activePage, frontElements, insideElements, addElement]
  );

  const reorderElement = useMutation(
    (
      { storage },
      elementId: string,
      direction: 'front' | 'back' | 'forward' | 'backward',
      pageOverride?: CardPage
    ) => {
      const targetPage = pageOverride || activePage;
      const order =
        targetPage === 'front'
          ? storage.get('frontOrder')
          : storage.get('insideOrder');
      const map =
        targetPage === 'front'
          ? storage.get('frontElements')
          : storage.get('insideElements');

      const arr = order.toArray();
      const idx = arr.indexOf(elementId);
      if (idx === -1) return;

      let nextIdx = idx;
      if (direction === 'front') nextIdx = arr.length - 1;
      else if (direction === 'back') nextIdx = 0;
      else if (direction === 'forward') nextIdx = Math.min(arr.length - 1, idx + 1);
      else if (direction === 'backward') nextIdx = Math.max(0, idx - 1);

      if (nextIdx === idx) return;
      order.move(idx, nextIdx);

      order.toArray().forEach((eid, zIdx) => {
        map.get(eid)?.set('zIndex', zIdx + 1);
      });
    },
    [activePage]
  );

  const updateBackground = useMutation(
    ({ storage }, patch: Partial<BackgroundConfig>, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      const bgObj =
        targetPage === 'front'
          ? storage.get('frontBackground')
          : storage.get('insideBackground');
      const current = fromLiveBackground(bgObj.toObject());
      bgObj.update(toLiveBackground({ ...current, ...patch }));
    },
    [activePage]
  );

  const applyTemplate = useMutation(({ storage }, tpl: CardTemplate) => {
    storage.get('frontBackground').update(toLiveBackground(tpl.frontBackground));
    storage.get('insideBackground').update(toLiveBackground(tpl.insideBackground));

    const fMap = storage.get('frontElements');
    const fOrder = storage.get('frontOrder');
    Array.from(fMap.keys()).forEach((k) => fMap.delete(k));
    fOrder.clear();

    tpl.frontElements.forEach((el, idx) => {
      const eid = generateElementId('el');
      fMap.set(
        eid,
        new LiveObject(
          toLiveElement({
            ...el,
            elementId: eid,
            page: 'front',
            zIndex: idx + 1,
          })
        )
      );
      fOrder.push(eid);
    });

    const iMap = storage.get('insideElements');
    const iOrder = storage.get('insideOrder');
    Array.from(iMap.keys()).forEach((k) => iMap.delete(k));
    iOrder.clear();

    tpl.insideElements.forEach((el, idx) => {
      const eid = generateElementId('el');
      iMap.set(
        eid,
        new LiveObject(
          toLiveElement({
            ...el,
            elementId: eid,
            page: 'inside',
            zIndex: idx + 1,
          })
        )
      );
      iOrder.push(eid);
    });
  }, []);

  const updateSecretMessage = useMutation(
    ({ storage }, patch: Partial<SecretMessageConfig>) => {
      const sm = storage.get('secretMessage');
      sm.update({ ...sm.toObject(), ...patch });
    },
    []
  );

  const updateEnvelope = useMutation(
    ({ storage }, patch: Partial<DigitalEnvelopeConfig>) => {
      const env = storage.get('envelope');
      env.update({ ...env.toObject(), ...patch });
    },
    []
  );

  const addWish = useMutation(
    ({ storage }, text: string, authorName: string, authorId: string) => {
      const wish: LiveWishRecord = {
        id: generateElementId('wish'),
        authorId,
        authorName,
        text,
        createdAt: new Date().toISOString(),
      };
      storage.get('wishes').push(new LiveObject(wish));
    },
    []
  );

  const removeWish = useMutation(({ storage }, id: string) => {
    const wishes = storage.get('wishes');
    const idx = wishes.toArray().findIndex((w) => w.get('id') === id);
    if (idx !== -1) wishes.delete(idx);
  }, []);

  const addMemory = useMutation(
    ({ storage }, memory: Omit<CoupleMemory, 'id' | 'createdAt'>) => {
      const rec: LiveMemoryRecord = {
        id: generateElementId('mem'),
        imageUrl: memory.imageUrl,
        caption: memory.caption,
        dateLabel: memory.dateLabel || '',
        addedByName: memory.addedByName,
        createdAt: new Date().toISOString(),
      };
      storage.get('memories').push(new LiveObject(rec));
    },
    []
  );

  const removeMemory = useMutation(({ storage }, id: string) => {
    const memories = storage.get('memories');
    const idx = memories.toArray().findIndex((m) => m.get('id') === id);
    if (idx !== -1) memories.delete(idx);
  }, []);

  const clearDrawingsOnPage = useMutation(
    ({ storage }, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      const map =
        targetPage === 'front'
          ? storage.get('frontElements')
          : storage.get('insideElements');
      const order =
        targetPage === 'front'
          ? storage.get('frontOrder')
          : storage.get('insideOrder');

      const idsToDelete: string[] = [];
      map.forEach((val, key) => {
        if (val.get('type') === 'drawing') {
          idsToDelete.push(key);
        }
      });

      for (const eid of idsToDelete) {
        map.delete(eid);
        const idx = order.toArray().indexOf(eid);
        if (idx !== -1) order.delete(idx);
      }
    },
    [activePage]
  );

  // Debounced MongoDB Autosave
  const saveNow = useCallback(async () => {
    setSaveStatus('saving');
    try {
      const allElements = [
        ...frontElements.map((e, i) => ({ ...e, zIndex: i + 1 })),
        ...insideElements.map((e, i) => ({ ...e, zIndex: i + 1 })),
      ];
      const res = await fetch(`/api/cards/${initialCard.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          frontDesign: {
            background: frontBackground,
            elementOrder: frontElements.map((e) => e.elementId),
          },
          insideDesign: {
            background: insideBackground,
            elementOrder: insideElements.map((e) => e.elementId),
          },
          elements: allElements,
          coupleFeatures,
        }),
      });
      if (!res.ok) {
        setSaveStatus('error');
        return;
      }
      const data = await res.json();
      setLastSavedAt(data.updatedAt || new Date().toISOString());
      setSaveStatus('saved');
    } catch {
      setSaveStatus('error');
    }
  }, [
    initialCard.id,
    title,
    frontBackground,
    insideBackground,
    frontElements,
    insideElements,
    coupleFeatures,
  ]);

  const serializedSnapshot = useMemo(
    () =>
      JSON.stringify({
        title,
        frontBackground,
        insideBackground,
        frontElements,
        insideElements,
        coupleFeatures,
      }),
    [
      title,
      frontBackground,
      insideBackground,
      frontElements,
      insideElements,
      coupleFeatures,
    ]
  );

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    setSaveStatus('unsaved');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveNow();
    }, 1400);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [serializedSnapshot, saveNow]);

  const currentElements =
    activePage === 'front' ? frontElements : insideElements;
  const currentBackground =
    activePage === 'front' ? frontBackground : insideBackground;
  const selectedElement =
    currentElements.find((e) => e.elementId === selectedElementId) || null;

  const mappedStatus: ConnectionStatus =
    status === 'connected'
      ? 'connected'
      : status === 'reconnecting'
        ? 'reconnecting'
        : status === 'connecting' || status === 'initial'
          ? 'connecting'
          : 'disconnected';

  const value: EditorStoreValue = {
    cardId: initialCard.id,
    roomId: initialCard.roomId,
    isOwner,
    liveblocksConfigured: true,
    connectionStatus: mappedStatus,
    saveStatus,
    lastSavedAt,
    title,
    canvasWidth: initialCard.canvasWidth,
    canvasHeight: initialCard.canvasHeight,
    activePage,
    setActivePage,
    selectedElementId,
    setSelectedElementId,
    isDrawingMode,
    setIsDrawingMode,
    brushTool,
    setBrushTool,
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize,
    brushOpacity,
    setBrushOpacity,
    clearDrawingsOnPage,
    frontBackground,
    insideBackground,
    frontElements,
    insideElements,
    currentElements,
    currentBackground,
    selectedElement,
    coupleFeatures,
    others,
    myPresence,
    updateCursor,
    setIsTyping,
    updateTitle,
    addElement,
    updateElement,
    deleteElement,
    duplicateElement,
    reorderElement,
    updateBackground,
    applyTemplate,
    updateSecretMessage,
    updateEnvelope,
    addWish,
    removeWish,
    addMemory,
    removeMemory,
    undo,
    redo,
    canUndo,
    canRedo,
    pauseHistory: history.pause,
    resumeHistory: history.resume,
    saveNow,
    initialCard,
    broadcastRoomEvent,
    subscribeRoomEvent,
  };

  return (
    <EditorStoreContext.Provider value={value}>
      {children}
    </EditorStoreContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. LOCAL PERSISTENCE STORE (WHEN LIVEBLOCKS_SECRET_KEY IS NOT YET SET)      */
/* -------------------------------------------------------------------------- */

interface LocalSnapshot {
  title: string;
  frontBackground: BackgroundConfig;
  insideBackground: BackgroundConfig;
  frontElements: CanvasElement[];
  insideElements: CanvasElement[];
  coupleFeatures: CoupleFeaturesData;
}

function LocalFallbackEditorStore({
  initialCard,
  isOwner,
  children,
}: {
  initialCard: CardDocumentDTO;
  isOwner: boolean;
  children: React.ReactNode;
}) {
  const initialSnapshot: LocalSnapshot = {
    title: initialCard.title,
    frontBackground: initialCard.frontDesign.background,
    insideBackground: initialCard.insideDesign.background,
    frontElements: initialCard.elements
      .filter((e) => e.page === 'front')
      .sort((a, b) => a.zIndex - b.zIndex),
    insideElements: initialCard.elements
      .filter((e) => e.page === 'inside')
      .sort((a, b) => a.zIndex - b.zIndex),
    coupleFeatures: initialCard.coupleFeatures,
  };

  const [state, setState] = useState<LocalSnapshot>(initialSnapshot);
  const [past, setPast] = useState<LocalSnapshot[]>([]);
  const [future, setFuture] = useState<LocalSnapshot[]>([]);
  const pausedRef = useRef(false);
  const pauseStartSnapshotRef = useRef<LocalSnapshot | null>(null);

  const [activePage, setActivePageState] = useState<CardPage>('front');
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    null
  );
  const [isTyping, setIsTyping] = useState(false);
  const [isDrawingMode, setIsDrawingModeState] = useState(false);
  const [brushTool, setBrushTool] = useState<BrushTool>('pen');
  const [brushColor, setBrushColor] = useState('#7B2638');
  const [brushSize, setBrushSize] = useState(6);
  const [brushOpacity, setBrushOpacity] = useState(1);

  const setIsDrawingMode = useCallback((v: boolean) => {
    setIsDrawingModeState(v);
    if (v) setSelectedElementId(null);
  }, []);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(
    initialCard.updatedAt
  );
  const hasMountedRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const commit = useCallback((updater: (prev: LocalSnapshot) => LocalSnapshot) => {
    setState((prev) => {
      const next = updater(prev);
      if (!pausedRef.current) {
        setPast((p) => [...p.slice(-39), prev]);
        setFuture([]);
      }
      return next;
    });
  }, []);

  const pauseHistory = useCallback(() => {
    pausedRef.current = true;
    setState((curr) => {
      pauseStartSnapshotRef.current = curr;
      return curr;
    });
  }, []);

  const resumeHistory = useCallback(() => {
    pausedRef.current = false;
    if (pauseStartSnapshotRef.current) {
      const before = pauseStartSnapshotRef.current;
      pauseStartSnapshotRef.current = null;
      setPast((p) => [...p.slice(-39), before]);
      setFuture([]);
    }
  }, []);

  const undo = useCallback(() => {
    setPast((p) => {
      if (p.length === 0) return p;
      const previous = p[p.length - 1];
      setState((curr) => {
        setFuture((f) => [curr, ...f]);
        return previous;
      });
      return p.slice(0, -1);
    });
  }, []);

  const redo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setState((curr) => {
        setPast((p) => [...p, curr]);
        return next;
      });
      return f.slice(1);
    });
  }, []);

  const setActivePage = useCallback((page: CardPage) => {
    setActivePageState(page);
    setSelectedElementId(null);
  }, []);

  const updateTitle = useCallback(
    (title: string) => commit((s) => ({ ...s, title })),
    [commit]
  );

  const addElement = useCallback(
    (
      elInput: Omit<CanvasElement, 'elementId' | 'zIndex'>,
      selectAfterAdd = true
    ) => {
      const elementId = generateElementId('el');
      commit((s) => {
        const key = elInput.page === 'front' ? 'frontElements' : 'insideElements';
        const list = s[key];
        const maxZ = list.reduce((m, item) => Math.max(m, item.zIndex), 0);
        const created: CanvasElement = {
          ...elInput,
          elementId,
          zIndex: maxZ + 1,
        };
        return { ...s, [key]: [...list, created] };
      });
      if (selectAfterAdd) setSelectedElementId(elementId);
      return elementId;
    },
    [commit]
  );

  const updateElement = useCallback(
    (elementId: string, patch: Partial<CanvasElement>, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      commit((s) => {
        const key = targetPage === 'front' ? 'frontElements' : 'insideElements';
        return {
          ...s,
          [key]: s[key].map((el) =>
            el.elementId === elementId
              ? {
                  ...el,
                  ...patch,
                  style: patch.style ? { ...el.style, ...patch.style } : el.style,
                  content: patch.content
                    ? { ...el.content, ...patch.content }
                    : el.content,
                }
              : el
          ),
        };
      });
    },
    [activePage, commit]
  );

  const deleteElement = useCallback(
    (elementId: string, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      commit((s) => {
        const key = targetPage === 'front' ? 'frontElements' : 'insideElements';
        return {
          ...s,
          [key]: s[key].filter((el) => el.elementId !== elementId),
        };
      });
      if (selectedElementId === elementId) setSelectedElementId(null);
    },
    [activePage, selectedElementId, commit]
  );

  const clearDrawingsOnPage = useCallback(
    (pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      commit((s) => {
        const key = targetPage === 'front' ? 'frontElements' : 'insideElements';
        return {
          ...s,
          [key]: s[key].filter((el) => el.type !== 'drawing'),
        };
      });
    },
    [activePage, commit]
  );

  const duplicateElement = useCallback(
    (elementId: string, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      const list =
        targetPage === 'front' ? state.frontElements : state.insideElements;
      const src = list.find((e) => e.elementId === elementId);
      if (!src) return;
      const { elementId: _id, zIndex: _z, ...rest } = src;
      addElement({ ...rest, x: src.x + 24, y: src.y + 24 }, true);
    },
    [activePage, state.frontElements, state.insideElements, addElement]
  );

  const reorderElement = useCallback(
    (
      elementId: string,
      direction: 'front' | 'back' | 'forward' | 'backward',
      pageOverride?: CardPage
    ) => {
      const targetPage = pageOverride || activePage;
      commit((s) => {
        const key = targetPage === 'front' ? 'frontElements' : 'insideElements';
        const arr = [...s[key]];
        const idx = arr.findIndex((e) => e.elementId === elementId);
        if (idx === -1) return s;
        let nextIdx = idx;
        if (direction === 'front') nextIdx = arr.length - 1;
        else if (direction === 'back') nextIdx = 0;
        else if (direction === 'forward') nextIdx = Math.min(arr.length - 1, idx + 1);
        else if (direction === 'backward') nextIdx = Math.max(0, idx - 1);
        if (nextIdx === idx) return s;
        const [moved] = arr.splice(idx, 1);
        arr.splice(nextIdx, 0, moved);
        return {
          ...s,
          [key]: arr.map((item, i) => ({ ...item, zIndex: i + 1 })),
        };
      });
    },
    [activePage, commit]
  );

  const updateBackground = useCallback(
    (patch: Partial<BackgroundConfig>, pageOverride?: CardPage) => {
      const targetPage = pageOverride || activePage;
      commit((s) => {
        const key =
          targetPage === 'front' ? 'frontBackground' : 'insideBackground';
        return { ...s, [key]: { ...s[key], ...patch } };
      });
    },
    [activePage, commit]
  );

  const applyTemplate = useCallback(
    (tpl: CardTemplate) => {
      commit((s) => ({
        ...s,
        frontBackground: tpl.frontBackground,
        insideBackground: tpl.insideBackground,
        frontElements: tpl.frontElements.map((el, i) => ({
          ...el,
          elementId: generateElementId('el'),
          page: 'front',
          zIndex: i + 1,
        })),
        insideElements: tpl.insideElements.map((el, i) => ({
          ...el,
          elementId: generateElementId('el'),
          page: 'inside',
          zIndex: i + 1,
        })),
      }));
      setSelectedElementId(null);
    },
    [commit]
  );

  const updateSecretMessage = useCallback(
    (patch: Partial<SecretMessageConfig>) => {
      commit((s) => ({
        ...s,
        coupleFeatures: {
          ...s.coupleFeatures,
          secretMessage: { ...s.coupleFeatures.secretMessage, ...patch },
        },
      }));
    },
    [commit]
  );

  const updateEnvelope = useCallback(
    (patch: Partial<DigitalEnvelopeConfig>) => {
      commit((s) => ({
        ...s,
        coupleFeatures: {
          ...s.coupleFeatures,
          envelope: { ...s.coupleFeatures.envelope, ...patch },
        },
      }));
    },
    [commit]
  );

  const addWish = useCallback(
    (text: string, authorName: string, authorId: string) => {
      commit((s) => ({
        ...s,
        coupleFeatures: {
          ...s.coupleFeatures,
          wishes: [
            ...s.coupleFeatures.wishes,
            {
              id: generateElementId('wish'),
              authorId,
              authorName,
              text,
              createdAt: new Date().toISOString(),
            },
          ],
        },
      }));
    },
    [commit]
  );

  const removeWish = useCallback(
    (id: string) => {
      commit((s) => ({
        ...s,
        coupleFeatures: {
          ...s.coupleFeatures,
          wishes: s.coupleFeatures.wishes.filter((w) => w.id !== id),
        },
      }));
    },
    [commit]
  );

  const addMemory = useCallback(
    (memory: Omit<CoupleMemory, 'id' | 'createdAt'>) => {
      commit((s) => ({
        ...s,
        coupleFeatures: {
          ...s.coupleFeatures,
          memories: [
            ...s.coupleFeatures.memories,
            {
              ...memory,
              id: generateElementId('mem'),
              createdAt: new Date().toISOString(),
            },
          ],
        },
      }));
    },
    [commit]
  );

  const removeMemory = useCallback(
    (id: string) => {
      commit((s) => ({
        ...s,
        coupleFeatures: {
          ...s.coupleFeatures,
          memories: s.coupleFeatures.memories.filter((m) => m.id !== id),
        },
      }));
    },
    [commit]
  );

  const saveNow = useCallback(async () => {
    setSaveStatus('saving');
    try {
      const allElements = [
        ...state.frontElements.map((e, i) => ({ ...e, zIndex: i + 1 })),
        ...state.insideElements.map((e, i) => ({ ...e, zIndex: i + 1 })),
      ];
      const res = await fetch(`/api/cards/${initialCard.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: state.title,
          frontDesign: {
            background: state.frontBackground,
            elementOrder: state.frontElements.map((e) => e.elementId),
          },
          insideDesign: {
            background: state.insideBackground,
            elementOrder: state.insideElements.map((e) => e.elementId),
          },
          elements: allElements,
          coupleFeatures: state.coupleFeatures,
        }),
      });
      if (!res.ok) {
        setSaveStatus('error');
        return;
      }
      const data = await res.json();
      setLastSavedAt(data.updatedAt || new Date().toISOString());
      setSaveStatus('saved');
    } catch {
      setSaveStatus('error');
    }
  }, [initialCard.id, state]);

  const serialized = useMemo(() => JSON.stringify(state), [state]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    setSaveStatus('unsaved');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveNow();
    }, 1200);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [serialized, saveNow]);

  const currentElements =
    activePage === 'front' ? state.frontElements : state.insideElements;
  const currentBackground =
    activePage === 'front' ? state.frontBackground : state.insideBackground;
  const selectedElement =
    currentElements.find((e) => e.elementId === selectedElementId) || null;

  const value: EditorStoreValue = {
    cardId: initialCard.id,
    roomId: initialCard.roomId,
    isOwner,
    liveblocksConfigured: false,
    connectionStatus: 'local-only',
    saveStatus,
    lastSavedAt,
    title: state.title,
    canvasWidth: initialCard.canvasWidth,
    canvasHeight: initialCard.canvasHeight,
    activePage,
    setActivePage,
    selectedElementId,
    setSelectedElementId,
    isDrawingMode,
    setIsDrawingMode,
    brushTool,
    setBrushTool,
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize,
    brushOpacity,
    setBrushOpacity,
    clearDrawingsOnPage,
    frontBackground: state.frontBackground,
    insideBackground: state.insideBackground,
    frontElements: state.frontElements,
    insideElements: state.insideElements,
    currentElements,
    currentBackground,
    selectedElement,
    coupleFeatures: state.coupleFeatures,
    others: [],
    myPresence: {
      cursor: null,
      selectedElementId,
      activePage,
      isTyping,
    },
    updateCursor: () => {},
    setIsTyping,
    updateTitle,
    addElement,
    updateElement,
    deleteElement,
    duplicateElement,
    reorderElement,
    updateBackground,
    applyTemplate,
    updateSecretMessage,
    updateEnvelope,
    addWish,
    removeWish,
    addMemory,
    removeMemory,
    undo,
    redo,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    pauseHistory,
    resumeHistory,
    saveNow,
    initialCard,
    broadcastRoomEvent: () => {},
    subscribeRoomEvent: () => () => {},
  };

  return (
    <EditorStoreContext.Provider value={value}>
      {children}
    </EditorStoreContext.Provider>
  );
}
