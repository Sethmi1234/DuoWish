'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { LiveMap, LiveObject } from '@liveblocks/client';
import { ClientSideSuspense } from '@liveblocks/react';
import { Loader2 } from 'lucide-react';
import {
  TreeLiveblocksRoomProvider,
  useTreeCanRedo,
  useTreeCanUndo,
  useTreeMutation,
  useTreeMyPresence,
  useTreeOthers,
  useTreeRedo,
  useTreeStatus,
  useTreeStorage,
  useTreeUndo,
  type LiveTreeOrnamentRecord,
  type TreeStorage,
} from '@/lib/liveblocks/tree.config';
import { generateElementId } from '@/lib/utils';
import type {
  TreeCollaboratorPresence,
  TreeFoliage,
  TreeGarlandMode,
  TreeLightsMode,
  TreeOrnamentItem,
  TreeRoomDTO,
  TreeSceneMode,
  TreeSize,
} from '@/types/tree';

export type TreeSaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';
export type TreeConnectionStatus =
  | 'connected'
  | 'connecting'
  | 'reconnecting'
  | 'disconnected'
  | 'local-only';

export interface TreeStoreValue {
  treeId: string;
  roomId: string;
  inviteToken: string;
  isOwner: boolean;
  liveblocksConfigured: boolean;
  connectionStatus: TreeConnectionStatus;
  saveStatus: TreeSaveStatus;

  title: string;
  treeSize: TreeSize;
  foliage: TreeFoliage;
  lightsMode: TreeLightsMode;
  garlandMode: TreeGarlandMode;
  sceneMode: TreeSceneMode;
  nightGlow: boolean;
  ornaments: TreeOrnamentItem[];

  selectedOrnamentId: string | null;
  setSelectedOrnamentId: (id: string | null) => void;

  others: TreeCollaboratorPresence[];
  updateCursor: (point: { x: number; y: number } | null) => void;
  setPlacingLabel: (label: string | null) => void;

  updateTitle: (title: string) => void;
  setTreeSize: (size: TreeSize) => void;
  setFoliage: (foliage: TreeFoliage) => void;
  setLightsMode: (mode: TreeLightsMode) => void;
  setGarlandMode: (mode: TreeGarlandMode) => void;
  setSceneMode: (mode: TreeSceneMode) => void;
  setNightGlow: (glow: boolean) => void;

  addOrnament: (
    item: Omit<TreeOrnamentItem, 'id' | 'placedAt'>,
    selectAfterAdd?: boolean
  ) => string;
  updateOrnament: (id: string, patch: Partial<TreeOrnamentItem>) => void;
  removeOrnament: (id: string) => void;
  clearOrnaments: () => void;

  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;

  saveNow: () => Promise<void>;
  initialTree: TreeRoomDTO;
}

const TreeStoreContext = createContext<TreeStoreValue | null>(null);

export function useTreeStore(): TreeStoreValue {
  const ctx = useContext(TreeStoreContext);
  if (!ctx) {
    throw new Error('useTreeStore must be used inside TreeRoomProvider');
  }
  return ctx;
}

function toLiveOrnament(o: TreeOrnamentItem): LiveTreeOrnamentRecord {
  return {
    id: o.id,
    ornamentType: o.ornamentType,
    x: o.x,
    y: o.y,
    scale: o.scale ?? 1,
    rotation: o.rotation ?? 0,
    note: o.note || '',
    placedById: o.placedById || '',
    placedByName: o.placedByName || 'Partner',
    placedByColor: o.placedByColor || '#B91C2B',
    placedAt: o.placedAt || new Date().toISOString(),
  };
}

function fromLiveOrnament(rec: LiveTreeOrnamentRecord): TreeOrnamentItem {
  return {
    id: rec.id,
    ornamentType: rec.ornamentType,
    x: rec.x,
    y: rec.y,
    scale: rec.scale ?? 1,
    rotation: rec.rotation ?? 0,
    note: rec.note || '',
    placedById: rec.placedById || '',
    placedByName: rec.placedByName || 'Partner',
    placedByColor: rec.placedByColor || '#B91C2B',
    placedAt: rec.placedAt || new Date().toISOString(),
  };
}

interface TreeRoomProviderProps {
  initialTree: TreeRoomDTO;
  isOwner: boolean;
  liveblocksConfigured: boolean;
  children: React.ReactNode;
}

export function TreeRoomProvider({
  initialTree,
  isOwner,
  liveblocksConfigured,
  children,
}: TreeRoomProviderProps) {
  const initialStorage = useMemo<TreeStorage>(() => {
    const map = new LiveMap<string, LiveObject<LiveTreeOrnamentRecord>>();
    for (const o of initialTree.ornaments) {
      map.set(o.id, new LiveObject(toLiveOrnament(o)));
    }
    return {
      initialized: true,
      title: initialTree.title,
      treeSize: initialTree.treeSize,
      foliage: initialTree.foliage,
      lightsMode: initialTree.lightsMode,
      garlandMode: initialTree.garlandMode,
      sceneMode: initialTree.sceneMode,
      nightGlow: Boolean(initialTree.nightGlow),
      ornaments: map,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTree.id]);

  if (!liveblocksConfigured) {
    return (
      <LocalTreeStore initialTree={initialTree} isOwner={isOwner}>
        {children}
      </LocalTreeStore>
    );
  }

  return (
    <TreeLiveblocksRoomProvider
      id={initialTree.roomId}
      initialPresence={{
        cursor: null,
        selectedOrnamentId: null,
        placingLabel: null,
      }}
      initialStorage={initialStorage}
    >
      <ClientSideSuspense
        fallback={
          <div className="min-h-screen flex flex-col items-center justify-center cozy-velvet-deep text-white gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
            <p className="font-serif text-lg text-white">
              Lighting up your shared Christmas tree...
            </p>
          </div>
        }
      >
        <LiveblocksTreeBridge initialTree={initialTree} isOwner={isOwner}>
          {children}
        </LiveblocksTreeBridge>
      </ClientSideSuspense>
    </TreeLiveblocksRoomProvider>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. LIVEBLOCKS-BACKED TREE STORE                                            */
/* -------------------------------------------------------------------------- */

function LiveblocksTreeBridge({
  initialTree,
  isOwner,
  children,
}: {
  initialTree: TreeRoomDTO;
  isOwner: boolean;
  children: React.ReactNode;
}) {
  const status = useTreeStatus();
  const [myPresence, updateMyPresence] = useTreeMyPresence();
  const rawOthers = useTreeOthers();
  const undo = useTreeUndo();
  const redo = useTreeRedo();
  const canUndo = useTreeCanUndo();
  const canRedo = useTreeCanRedo();

  const title = useTreeStorage((r) => r.title) ?? initialTree.title;
  const treeSize = useTreeStorage((r) => r.treeSize) ?? initialTree.treeSize;
  const foliage = useTreeStorage((r) => r.foliage) ?? initialTree.foliage;
  const lightsMode =
    useTreeStorage((r) => r.lightsMode) ?? initialTree.lightsMode;
  const garlandMode =
    useTreeStorage((r) => r.garlandMode) ?? initialTree.garlandMode;
  const sceneMode =
    useTreeStorage((r) => r.sceneMode) ?? initialTree.sceneMode;
  const nightGlow =
    useTreeStorage((r) => r.nightGlow) ?? Boolean(initialTree.nightGlow);
  const ornamentsMap = useTreeStorage((r) => r.ornaments);

  const ornaments = useMemo(() => {
    if (!ornamentsMap) return [];
    const list: TreeOrnamentItem[] = [];
    ornamentsMap.forEach((val) => {
      list.push(fromLiveOrnament(val as unknown as LiveTreeOrnamentRecord));
    });
    return list.sort((a, b) => a.placedAt.localeCompare(b.placedAt));
  }, [ornamentsMap]);

  const others = useMemo<TreeCollaboratorPresence[]>(() => {
    return rawOthers.map((o) => ({
      connectionId: o.connectionId,
      id: o.id || String(o.connectionId),
      name: o.info?.name || 'Partner',
      avatar: o.info?.avatar || '',
      color: o.info?.color || '#D9A657',
      cursor: o.presence?.cursor || null,
      selectedOrnamentId: o.presence?.selectedOrnamentId || null,
      placingLabel: o.presence?.placingLabel || null,
    }));
  }, [rawOthers]);

  const [saveStatus, setSaveStatus] = useState<TreeSaveStatus>('saved');
  const hasMountedRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateTitle = useTreeMutation(({ storage }, next: string) => {
    storage.set('title', next);
  }, []);
  const setTreeSize = useTreeMutation(({ storage }, size: TreeSize) => {
    storage.set('treeSize', size);
  }, []);
  const setFoliage = useTreeMutation(({ storage }, f: TreeFoliage) => {
    storage.set('foliage', f);
  }, []);
  const setLightsMode = useTreeMutation(({ storage }, m: TreeLightsMode) => {
    storage.set('lightsMode', m);
  }, []);
  const setGarlandMode = useTreeMutation(({ storage }, m: TreeGarlandMode) => {
    storage.set('garlandMode', m);
  }, []);
  const setSceneMode = useTreeMutation(({ storage }, m: TreeSceneMode) => {
    storage.set('sceneMode', m);
  }, []);
  const setNightGlow = useTreeMutation(({ storage }, v: boolean) => {
    storage.set('nightGlow', v);
  }, []);

  const addOrnamentMut = useTreeMutation(
    ({ storage }, rec: LiveTreeOrnamentRecord) => {
      storage.get('ornaments').set(rec.id, new LiveObject(rec));
    },
    []
  );

  const updateOrnamentMut = useTreeMutation(
    ({ storage }, id: string, patch: Partial<TreeOrnamentItem>) => {
      const target = storage.get('ornaments').get(id);
      if (!target) return;
      if (patch.x !== undefined) target.set('x', patch.x);
      if (patch.y !== undefined) target.set('y', patch.y);
      if (patch.scale !== undefined) target.set('scale', patch.scale);
      if (patch.rotation !== undefined) target.set('rotation', patch.rotation);
      if (patch.note !== undefined) target.set('note', patch.note);
    },
    []
  );

  const removeOrnamentMut = useTreeMutation(({ storage }, id: string) => {
    storage.get('ornaments').delete(id);
  }, []);

  const clearOrnamentsMut = useTreeMutation(({ storage }) => {
    const map = storage.get('ornaments');
    const keys = Array.from(map.keys());
    for (const k of keys) map.delete(k);
  }, []);

  const addOrnament = useCallback(
    (
      item: Omit<TreeOrnamentItem, 'id' | 'placedAt'>,
      selectAfterAdd = true
    ) => {
      const id = generateElementId('orn');
      const full: TreeOrnamentItem = {
        ...item,
        id,
        placedAt: new Date().toISOString(),
      };
      addOrnamentMut(toLiveOrnament(full));
      if (selectAfterAdd) {
        updateMyPresence({ selectedOrnamentId: id });
      }
      return id;
    },
    [addOrnamentMut, updateMyPresence]
  );

  const removeOrnament = useCallback(
    (id: string) => {
      removeOrnamentMut(id);
      if (myPresence.selectedOrnamentId === id) {
        updateMyPresence({ selectedOrnamentId: null });
      }
    },
    [myPresence.selectedOrnamentId, removeOrnamentMut, updateMyPresence]
  );

  const clearOrnaments = useCallback(() => {
    clearOrnamentsMut();
    updateMyPresence({ selectedOrnamentId: null });
  }, [clearOrnamentsMut, updateMyPresence]);

  const serialized = useMemo(
    () =>
      JSON.stringify({
        title,
        treeSize,
        foliage,
        lightsMode,
        garlandMode,
        sceneMode,
        nightGlow,
        ornaments,
      }),
    [
      title,
      treeSize,
      foliage,
      lightsMode,
      garlandMode,
      sceneMode,
      nightGlow,
      ornaments,
    ]
  );

  const saveNow = useCallback(async () => {
    setSaveStatus('saving');
    try {
      const res = await fetch(`/api/trees/${initialTree.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: serialized,
      });
      setSaveStatus(res.ok ? 'saved' : 'error');
    } catch {
      setSaveStatus('error');
    }
  }, [initialTree.id, serialized]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    setSaveStatus('unsaved');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void saveNow();
    }, 1200);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [serialized, saveNow]);

  const connectionStatus: TreeConnectionStatus =
    status === 'connected'
      ? 'connected'
      : status === 'reconnecting'
        ? 'reconnecting'
        : status === 'connecting'
          ? 'connecting'
          : 'disconnected';

  const value: TreeStoreValue = {
    treeId: initialTree.id,
    roomId: initialTree.roomId,
    inviteToken: initialTree.inviteToken,
    isOwner,
    liveblocksConfigured: true,
    connectionStatus,
    saveStatus,
    title,
    treeSize,
    foliage,
    lightsMode,
    garlandMode,
    sceneMode,
    nightGlow,
    ornaments,
    selectedOrnamentId: myPresence.selectedOrnamentId || null,
    setSelectedOrnamentId: (id) =>
      updateMyPresence({ selectedOrnamentId: id }),
    others,
    updateCursor: (point) => updateMyPresence({ cursor: point }),
    setPlacingLabel: (label) => updateMyPresence({ placingLabel: label }),
    updateTitle,
    setTreeSize,
    setFoliage,
    setLightsMode,
    setGarlandMode,
    setSceneMode,
    setNightGlow,
    addOrnament,
    updateOrnament: updateOrnamentMut,
    removeOrnament,
    clearOrnaments,
    undo,
    redo,
    canUndo,
    canRedo,
    saveNow,
    initialTree,
  };

  return (
    <TreeStoreContext.Provider value={value}>
      {children}
    </TreeStoreContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. LOCAL FALLBACK TREE STORE (WHEN LIVEBLOCKS KEY IS NOT CONFIGURED)       */
/* -------------------------------------------------------------------------- */

interface LocalTreeSnap {
  title: string;
  treeSize: TreeSize;
  foliage: TreeFoliage;
  lightsMode: TreeLightsMode;
  garlandMode: TreeGarlandMode;
  sceneMode: TreeSceneMode;
  nightGlow: boolean;
  ornaments: TreeOrnamentItem[];
}

function LocalTreeStore({
  initialTree,
  isOwner,
  children,
}: {
  initialTree: TreeRoomDTO;
  isOwner: boolean;
  children: React.ReactNode;
}) {
  const [state, setState] = useState<LocalTreeSnap>({
    title: initialTree.title,
    treeSize: initialTree.treeSize,
    foliage: initialTree.foliage,
    lightsMode: initialTree.lightsMode,
    garlandMode: initialTree.garlandMode,
    sceneMode: initialTree.sceneMode,
    nightGlow: Boolean(initialTree.nightGlow),
    ornaments: initialTree.ornaments,
  });
  const [past, setPast] = useState<LocalTreeSnap[]>([]);
  const [future, setFuture] = useState<LocalTreeSnap[]>([]);
  const [selectedOrnamentId, setSelectedOrnamentId] = useState<string | null>(
    null
  );
  const [saveStatus, setSaveStatus] = useState<TreeSaveStatus>('saved');
  const hasMountedRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const commit = useCallback((fn: (prev: LocalTreeSnap) => LocalTreeSnap) => {
    setState((prev) => {
      const next = fn(prev);
      setPast((p) => [...p.slice(-29), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  const serialized = useMemo(() => JSON.stringify(state), [state]);

  const saveNow = useCallback(async () => {
    setSaveStatus('saving');
    try {
      const res = await fetch(`/api/trees/${initialTree.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: serialized,
      });
      setSaveStatus(res.ok ? 'saved' : 'error');
    } catch {
      setSaveStatus('error');
    }
  }, [initialTree.id, serialized]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    setSaveStatus('unsaved');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void saveNow();
    }, 1200);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [serialized, saveNow]);

  const value: TreeStoreValue = {
    treeId: initialTree.id,
    roomId: initialTree.roomId,
    inviteToken: initialTree.inviteToken,
    isOwner,
    liveblocksConfigured: false,
    connectionStatus: 'local-only',
    saveStatus,
    ...state,
    selectedOrnamentId,
    setSelectedOrnamentId,
    others: [],
    updateCursor: () => {},
    setPlacingLabel: () => {},
    updateTitle: (title) => commit((s) => ({ ...s, title })),
    setTreeSize: (treeSize) => commit((s) => ({ ...s, treeSize })),
    setFoliage: (foliage) => commit((s) => ({ ...s, foliage })),
    setLightsMode: (lightsMode) => commit((s) => ({ ...s, lightsMode })),
    setGarlandMode: (garlandMode) => commit((s) => ({ ...s, garlandMode })),
    setSceneMode: (sceneMode) => commit((s) => ({ ...s, sceneMode })),
    setNightGlow: (nightGlow) => commit((s) => ({ ...s, nightGlow })),
    addOrnament: (item, selectAfterAdd = true) => {
      const id = generateElementId('orn');
      const full: TreeOrnamentItem = {
        ...item,
        id,
        placedAt: new Date().toISOString(),
      };
      commit((s) => ({ ...s, ornaments: [...s.ornaments, full] }));
      if (selectAfterAdd) setSelectedOrnamentId(id);
      return id;
    },
    updateOrnament: (id, patch) => {
      setState((s) => ({
        ...s,
        ornaments: s.ornaments.map((o) =>
          o.id === id ? { ...o, ...patch } : o
        ),
      }));
    },
    removeOrnament: (id) => {
      commit((s) => ({
        ...s,
        ornaments: s.ornaments.filter((o) => o.id !== id),
      }));
      if (selectedOrnamentId === id) setSelectedOrnamentId(null);
    },
    clearOrnaments: () => {
      commit((s) => ({ ...s, ornaments: [] }));
      setSelectedOrnamentId(null);
    },
    undo: () => {
      if (past.length === 0) return;
      const prev = past[past.length - 1];
      setPast((p) => p.slice(0, -1));
      setFuture((f) => [state, ...f]);
      setState(prev);
    },
    redo: () => {
      if (future.length === 0) return;
      const next = future[0];
      setFuture((f) => f.slice(1));
      setPast((p) => [...p, state]);
      setState(next);
    },
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    saveNow,
    initialTree,
  };

  return (
    <TreeStoreContext.Provider value={value}>
      {children}
    </TreeStoreContext.Provider>
  );
}
