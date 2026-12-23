'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Heart,
  Loader2,
  Moon,
  MousePointer2,
  PanelLeft,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
  TreePine,
  Undo2,
  Redo2,
  UserPlus,
  Wifi,
  WifiOff,
  X,
  Check,
  Gift,
  Wand2,
} from 'lucide-react';
import { useTreeStore } from './TreeRoomProvider';
import { RealisticChristmasTree } from './RealisticChristmasTree';
import { OrnamentGraphic } from './OrnamentGraphic';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import { FairyLights, GoldSparkles } from '@/components/shared/FestiveEffects';
import {
  ORNAMENT_CATALOG,
  ORNAMENT_CATEGORIES,
  ORNAMENT_MAP,
  TREE_FOLIAGE_OPTIONS,
  TREE_GARLAND_OPTIONS,
  TREE_LIGHTS_OPTIONS,
  TREE_SCENE_OPTIONS,
  TREE_SIZE_OPTIONS,
  getSmartPlacementCoords,
} from '@/lib/tree/ornaments';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn, getInitials } from '@/lib/utils';
import type { OrnamentCategory, TreeOrnamentItem } from '@/types/tree';

export function TreeStudioWorkspace() {
  const { data: session } = useSession();
  const {
    title,
    updateTitle,
    inviteToken,
    treeSize,
    setTreeSize,
    foliage,
    setFoliage,
    lightsMode,
    setLightsMode,
    garlandMode,
    setGarlandMode,
    sceneMode,
    setSceneMode,
    nightGlow,
    setNightGlow,
    ornaments,
    selectedOrnamentId,
    setSelectedOrnamentId,
    addOrnament,
    updateOrnament,
    removeOrnament,
    clearOrnaments,
    others,
    updateCursor,
    setPlacingLabel,
    connectionStatus,
    saveStatus,
    saveNow,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useTreeStore();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{ id: string } | null>(null);

  const [panelTab, setPanelTab] = useState<'ornaments' | 'tree'>('ornaments');
  const [ornamentCat, setOrnamentCat] = useState<OrnamentCategory>('bells');
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [recentBurst, setRecentBurst] = useState<{
    x: number;
    y: number;
    key: number;
  } | null>(null);

  const selectedOrnament: TreeOrnamentItem | null =
    ornaments.find((o) => o.id === selectedOrnamentId) || null;

  const filteredOrnaments = ORNAMENT_CATALOG.filter(
    (o) => o.category === ornamentCat
  );

  const inviteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tree/invite/${inviteToken}`
      : `/tree/invite/${inviteToken}`;

  const getStagePercent = useCallback((clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    return {
      x: Number(Math.max(4, Math.min(96, x)).toFixed(1)),
      y: Number(Math.max(4, Math.min(95, y)).toFixed(1)),
    };
  }, []);

  const triggerBurst = useCallback((x: number, y: number) => {
    setRecentBurst({ x, y, key: Date.now() });
    setTimeout(() => {
      setRecentBurst((cur) => (cur && Date.now() - cur.key >= 650 ? null : cur));
    }, 700);
  }, []);

  const handlePlaceOrnament = useCallback(
    (ornamentType: string, customPos?: { x: number; y: number }) => {
      const def = ORNAMENT_MAP.get(ornamentType);
      if (!def) return;

      const coords =
        customPos ||
        getSmartPlacementCoords(def.placementZone, treeSize, ornaments.length);

      addOrnament({
        ornamentType: def.id,
        x: coords.x,
        y: coords.y,
        scale: def.defaultScale,
        rotation: 0,
        note: '',
        placedById: session?.user?.id || 'me',
        placedByName: session?.user?.name || 'You',
        placedByColor: session?.user?.partnerColor || '#B91C2B',
      });

      triggerBurst(coords.x, coords.y);
      setMobilePanelOpen(false);
    },
    [
      addOrnament,
      ornaments.length,
      session?.user?.id,
      session?.user?.name,
      session?.user?.partnerColor,
      treeSize,
      triggerBurst,
    ]
  );

  // Pointer dragging for existing ornaments on the tree (mouse + touch)
  useEffect(() => {
    function onPointerMove(e: PointerEvent) {
      const drag = draggingRef.current;
      if (!drag) return;
      const pt = getStagePercent(e.clientX, e.clientY);
      if (!pt) return;
      updateOrnament(drag.id, { x: pt.x, y: pt.y });
      updateCursor(pt);
    }

    function onPointerUp() {
      if (draggingRef.current) {
        draggingRef.current = null;
        setPlacingLabel(null);
      }
    }

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [getStagePercent, setPlacingLabel, updateCursor, updateOrnament]);

  // Keyboard Delete shortcut for selected ornament
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedOrnamentId) {
        e.preventDefault();
        removeOrnament(selectedOrnamentId);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [redo, removeOrnament, selectedOrnamentId, undo]);

  async function handleCopyInvite() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedLink(true);
      toast.success('Tree invite link copied! Send it to your partner.');
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      toast.error('Could not copy link automatically');
    }
  }

  const sceneBgClass =
    sceneMode === 'snowy-window'
      ? 'bg-gradient-to-b from-[#0C192C] via-[#172844] to-[#1D1214]'
      : sceneMode === 'velvet-night'
        ? 'bg-gradient-to-b from-[#2A050C] via-[#1B0308] to-[#120305]'
        : 'bg-gradient-to-b from-[#3A0A12] via-[#26070B] to-[#1D0A08]';

  const sidebarPanelContent = (
    <div className="flex h-full w-[86vw] max-w-[330px] sm:w-80 flex-col border-r border-gold/25 bg-gradient-to-b from-[#3B060E] via-[#2A050A] to-[#1B0307] text-white">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-gold/20 px-4 py-3">
        <div className="flex items-center gap-2">
          <TreePine className="h-4 w-4 text-gold" />
          <span className="font-serif text-base font-semibold text-white">
            Tree Decorator Kit
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobilePanelOpen(false)}
          className="lg:hidden rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
          aria-label="Close decorator panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Mode Switcher: Ornaments vs Tree & Lights */}
      <div className="grid grid-cols-2 gap-1.5 p-3 border-b border-white/10">
        <button
          type="button"
          onClick={() => setPanelTab('ornaments')}
          className={cn(
            'flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all',
            panelTab === 'ornaments'
              ? 'bg-gradient-to-r from-gold to-[#C49040] text-burgundy-deep shadow-gold'
              : 'bg-white/10 text-white/80 hover:bg-white/15'
          )}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Ornaments
        </button>
        <button
          type="button"
          onClick={() => setPanelTab('tree')}
          className={cn(
            'flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all',
            panelTab === 'tree'
              ? 'bg-gradient-to-r from-gold to-[#C49040] text-burgundy-deep shadow-gold'
              : 'bg-white/10 text-white/80 hover:bg-white/15'
          )}
        >
          <TreePine className="h-3.5 w-3.5" />
          Tree &amp; Lights
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4 thin-scrollbar">
        {panelTab === 'ornaments' ? (
          <>
            <p className="text-[11px] leading-relaxed text-white/75">
              Tap any ornament to hang it on your tree, or{' '}
              <strong className="text-gold">drag &amp; drop</strong> it onto an
              exact branch. Tap a hanging ornament to attach a love wish!
            </p>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5">
              {ORNAMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setOrnamentCat(cat.id)}
                  className={cn(
                    'rounded-full px-3 py-1 text-[11px] font-semibold transition-all',
                    ornamentCat === cat.id
                      ? 'bg-burgundy text-white ring-1 ring-gold/50 shadow-sm'
                      : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Ornament Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {filteredOrnaments.map((orn) => (
                <button
                  key={orn.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/duowish-ornament', orn.id);
                    setPlacingLabel(`Hanging ${orn.name}`);
                  }}
                  onDragEnd={() => setPlacingLabel(null)}
                  onClick={() => handlePlaceOrnament(orn.id)}
                  className="group flex flex-col items-center gap-1.5 rounded-2xl border border-gold/20 bg-white/[0.06] p-3 text-center transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/[0.12] active:scale-95"
                  title={`Click or drag to hang ${orn.name}`}
                >
                  <div className="transition-transform duration-200 group-hover:scale-110">
                    <OrnamentGraphic type={orn.id} size={46} />
                  </div>
                  <span className="text-[11px] font-medium leading-tight text-white/90">
                    {orn.name}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-5">
            {/* Tree Size Selector (Small / Medium / Big) */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                Tree Size
              </Label>
              <div className="space-y-2">
                {TREE_SIZE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTreeSize(opt.id)}
                    className={cn(
                      'w-full flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all',
                      treeSize === opt.id
                        ? 'border-gold bg-gold/15 shadow-sm'
                        : 'border-white/15 bg-white/[0.05] hover:border-gold/40'
                    )}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white flex items-center gap-2">
                        {opt.label}
                        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] text-gold">
                          {opt.heightLabel}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/70">
                        {opt.subtitle}
                      </p>
                    </div>
                    {treeSize === opt.id && (
                      <Check className="h-4 w-4 shrink-0 text-gold" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Foliage Style */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                Pine Foliage
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {TREE_FOLIAGE_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFoliage(f.id)}
                    className={cn(
                      'flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition-all',
                      foliage === f.id
                        ? 'border-gold bg-gold/15'
                        : 'border-white/15 bg-white/[0.05] hover:border-gold/40'
                    )}
                  >
                    <span
                      className="h-6 w-6 rounded-full border-2 shadow-inner"
                      style={{
                        backgroundColor: f.swatch,
                        borderColor: f.accent,
                      }}
                    />
                    <span className="text-[10px] font-medium leading-tight text-white/90">
                      {f.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* String Lights */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                String Fairy Lights
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {TREE_LIGHTS_OPTIONS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLightsMode(l.id)}
                    className={cn(
                      'flex flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left transition-all',
                      lightsMode === l.id
                        ? 'border-gold bg-gold/15'
                        : 'border-white/15 bg-white/[0.05] hover:border-gold/40'
                    )}
                  >
                    <div className="flex items-center gap-1">
                      {l.dots.map((d, i) => (
                        <span
                          key={i}
                          className="h-2.5 w-2.5 rounded-full shadow"
                          style={{
                            backgroundColor: d,
                            boxShadow:
                              l.id === 'off' ? 'none' : `0 0 6px ${d}`,
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-white/90">
                      {l.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Garland */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                Draped Garland
              </Label>
              <div className="grid grid-cols-2 gap-1.5">
                {TREE_GARLAND_OPTIONS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGarlandMode(g.id)}
                    className={cn(
                      'rounded-xl border px-2.5 py-2 text-[11px] font-medium text-left transition-all',
                      garlandMode === g.id
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-white/15 bg-white/[0.05] text-white/80 hover:border-gold/40'
                    )}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Room Scene */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                Room Atmosphere
              </Label>
              <div className="grid grid-cols-3 gap-1.5">
                {TREE_SCENE_OPTIONS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSceneMode(sc.id)}
                    className={cn(
                      'rounded-xl border px-2 py-2 text-[10px] font-semibold text-center transition-all',
                      sceneMode === sc.id
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-white/15 bg-white/[0.05] text-white/75 hover:border-gold/40'
                    )}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Ornaments */}
            {ornaments.length > 0 && (
              <div className="pt-2 border-t border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    clearOrnaments();
                    toast.info('Cleared all ornaments from the tree');
                  }}
                  className="w-full rounded-xl border-red-400/35 bg-red-950/30 text-xs text-red-200 hover:bg-red-900/50 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear All Ornaments ({ornaments.length})
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="h-[100dvh] w-full flex flex-col overflow-hidden bg-[#190306] text-white">
      {/* Top Studio Bar */}
      <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-gold/25 bg-[#2A050A]/95 px-2.5 sm:px-4 backdrop-blur">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setMobilePanelOpen(true)}
            className="lg:hidden text-white hover:bg-white/10"
            title="Open ornaments & tree kit"
          >
            <PanelLeft className="h-4 w-4 text-gold" />
          </Button>

          <Link
            href="/tree"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white"
            title="Back to Tree Hub"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Trees</span>
          </Link>

          <span className="h-5 w-px bg-white/15 hidden sm:inline-block" />

          {editingTitle ? (
            <input
              autoFocus
              value={title}
              onChange={(e) => updateTitle(e.target.value)}
              onBlur={() => setEditingTitle(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === 'Escape') {
                  setEditingTitle(false);
                }
              }}
              className="w-36 sm:w-56 rounded-lg border border-gold/60 bg-white/10 px-2.5 py-1 font-serif text-sm font-semibold text-white focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingTitle(true)}
              className="max-w-[120px] sm:max-w-[240px] truncate rounded-lg px-2 py-1 font-serif text-sm sm:text-base font-semibold text-white hover:bg-white/10 text-left"
              title="Click to rename your tree room"
            >
              {title}
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1 ml-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={undo}
              disabled={!canUndo}
              className="text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-35"
              aria-label="Undo"
            >
              <Undo2 className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={redo}
              disabled={!canRedo}
              className="text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-35"
              aria-label="Redo"
            >
              <Redo2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Center Status */}
        <div className="hidden md:flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => void saveNow()}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-white/80 hover:bg-white/15"
          >
            {saveStatus === 'saving' ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-gold" />
                <span>Saving...</span>
              </>
            ) : saveStatus === 'saved' ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Saved</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-gold" />
                <span>Saving soon</span>
              </>
            )}
          </button>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75">
            {connectionStatus === 'connected' ? (
              <>
                <Wifi className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Live Sync</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5 text-white/50" />
                <span>Cloud Saved</span>
              </>
            )}
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {others.length > 0 && (
            <div className="hidden sm:flex items-center -space-x-1.5 mr-1">
              {others.slice(0, 3).map((p) => (
                <div
                  key={p.connectionId}
                  className="relative"
                  title={`${p.name} is decorating`}
                >
                  <Avatar className="h-7 w-7 border-2 border-gold/70">
                    {p.avatar && <AvatarImage src={p.avatar} alt={p.name} />}
                    <AvatarFallback
                      className="text-[10px] text-white"
                      style={{ backgroundColor: p.color }}
                    >
                      {getInitials(p.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#2A050A] bg-emerald-400" />
                </div>
              ))}
            </div>
          )}

          {/* Night Glow Dimmer Toggle */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setNightGlow(!nightGlow)}
            className={cn(
              'rounded-full h-8 px-2.5 sm:px-3 text-xs transition-all',
              nightGlow
                ? 'border-gold bg-gold text-burgundy-deep font-semibold shadow-gold hover:bg-gold-hover'
                : 'border-gold/35 bg-white/10 text-white hover:bg-white/20 hover:text-white'
            )}
            title="Dim room lights so the Christmas tree glows like Christmas Eve"
          >
            {nightGlow ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-gold" />
            )}
            <span className="hidden sm:inline">
              {nightGlow ? 'Lights On' : 'Night Glow'}
            </span>
          </Button>

          {/* Invite Partner */}
          <Button
            type="button"
            size="sm"
            variant="gold"
            onClick={() => setInviteOpen(true)}
            className="rounded-full h-8 px-3 text-xs font-semibold shadow-gold"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Invite Partner</span>
          </Button>
        </div>
      </header>

      {/* Main Two-Panel Interactive Decorating Room */}
      <div className="relative flex-1 flex min-h-0 overflow-hidden">
        {/* Desktop Left Decorator Panel */}
        <div className="hidden lg:flex h-full shrink-0">{sidebarPanelContent}</div>

        {/* Mobile Slide-Over Decorator Panel */}
        {mobilePanelOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div className="relative z-10 h-full shadow-2xl">
              {sidebarPanelContent}
            </div>
            <div
              className="flex-1 bg-black/55 backdrop-blur-sm"
              onClick={() => setMobilePanelOpen(false)}
            />
          </div>
        )}

        {/* Center Cozy Real-World Living Room Scene */}
        <main
          className={cn(
            'relative flex-1 flex flex-col items-center justify-center overflow-hidden p-3 sm:p-6 transition-colors duration-700',
            sceneBgClass
          )}
          onClick={() => setSelectedOrnamentId(null)}
        >
          {/* Ambient Night Glow Dimmer */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 bg-black transition-opacity duration-700 z-[1]',
              nightGlow ? 'opacity-55' : 'opacity-0'
            )}
          />

          {/* Cozy Room Window / Fireplace Backdrop Details */}
          {sceneMode === 'snowy-window' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 h-64 w-80 sm:h-80 sm:w-[440px] rounded-t-full border-4 border-[#38231C] bg-gradient-to-b from-[#0E213C] to-[#1D3557] opacity-65 shadow-inner overflow-hidden"
            >
              <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#38231C]/80" />
              <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[#38231C]/80" />
              <SnowfallOverlay density="festive" tone="light" />
            </div>
          )}

          {sceneMode === 'fireside' && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#FF8A3D]/20 blur-3xl animate-twinkle"
                style={{ animationDuration: '4.5s' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-gold/15 blur-3xl animate-twinkle"
                style={{ animationDuration: '6s' }}
              />
            </>
          )}

          {/* Wooden living-room floor horizon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#160905] via-[#27120A] to-transparent border-t border-gold/10"
          />

          <FairyLights count={18} className="opacity-85" />
          <SnowfallOverlay density="subtle" tone="light" />
          <GoldSparkles className="opacity-45" />

          {/* Top Floating Tree Counter Pill */}
          <div className="relative z-10 mb-1 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/35 px-3 py-1 text-[11px] font-medium text-gold backdrop-blur-md">
              <Gift className="h-3.5 w-3.5" />
              {ornaments.length} ornament{ornaments.length === 1 ? '' : 's'} hung
              <span className="text-white/40">•</span>
              <span className="capitalize text-white/90">{treeSize} tree</span>
            </span>
          </div>

          {/* Interactive Tree Drop Stage */}
          <div
            ref={stageRef}
            onPointerMove={(e) => {
              const pt = getStagePercent(e.clientX, e.clientY);
              if (pt) updateCursor(pt);
            }}
            onPointerLeave={() => updateCursor(null)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const type = e.dataTransfer.getData('text/duowish-ornament');
              if (!type) return;
              const pt = getStagePercent(e.clientX, e.clientY);
              handlePlaceOrnament(type, pt || undefined);
            }}
            className="relative z-10 w-full max-w-[540px] aspect-[600/620] max-h-[calc(100dvh-195px)] select-none touch-none"
          >
            {/* Realistic Evergreen Tree + Lights + Garlands */}
            <RealisticChristmasTree
              treeSize={treeSize}
              foliage={foliage}
              lightsMode={lightsMode}
              garlandMode={garlandMode}
              nightGlow={nightGlow}
            />

            {/* Sparkle Burst when hanging an ornament */}
            {recentBurst && (
              <div
                key={recentBurst.key}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30"
                style={{ left: `${recentBurst.x}%`, top: `${recentBurst.y}%` }}
              >
                <span className="block h-14 w-14 rounded-full border-2 border-gold/80 animate-ping" />
              </div>
            )}

            {/* Placed Interactive Hanging Ornaments */}
            {ornaments.map((orn) => {
              const isSelected = orn.id === selectedOrnamentId;
              const isHovered = orn.id === hoveredId;
              const def = ORNAMENT_MAP.get(orn.ornamentType);
              const basePx = 44 * orn.scale;
              const isGift = orn.ornamentType.startsWith('gift-');

              return (
                <div
                  key={orn.id}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedOrnamentId(orn.id);
                    draggingRef.current = { id: orn.id };
                    setPlacingLabel(`Moving ${def?.name || 'ornament'}`);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  onMouseEnter={() => setHoveredId(orn.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn(
                    'group absolute -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-transform duration-150',
                    isSelected ? 'z-30' : isGift ? 'z-20' : 'z-10'
                  )}
                  style={{
                    left: `${orn.x}%`,
                    top: `${orn.y}%`,
                  }}
                >
                  <div
                    className={cn(
                      'relative rounded-full p-0.5 transition-all',
                      isSelected &&
                        'ring-2 ring-gold ring-offset-2 ring-offset-transparent bg-gold/10'
                    )}
                    style={{ transform: `rotate(${orn.rotation}deg)` }}
                  >
                    <OrnamentGraphic
                      type={orn.ornamentType}
                      size={basePx}
                      glow={nightGlow || isSelected}
                    />

                    {/* Subtle Gold Heart Pin when a wish note is attached */}
                    {orn.note && (
                      <span
                        className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-burgundy ring-1 ring-gold shadow"
                        title={orn.note}
                      >
                        <Heart className="h-2.5 w-2.5 fill-gold text-gold" />
                      </span>
                    )}
                  </div>

                  {/* Hover / Selected Romantic Tag Tooltip */}
                  {(isHovered || isSelected) && (
                    <div className="pointer-events-none absolute left-1/2 -top-2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl border border-gold/40 bg-[#220408]/95 px-2.5 py-1.5 text-center shadow-xl backdrop-blur-md">
                      <p className="text-[10px] font-semibold text-gold">
                        {def?.name || 'Ornament'} · {orn.placedByName}
                      </p>
                      {orn.note && (
                        <p className="max-w-[190px] truncate text-[11px] italic text-white/95">
                          “{orn.note}”
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Live Partner Cursors */}
            {others.map(
              (partner) =>
                partner.cursor && (
                  <div
                    key={partner.connectionId}
                    className="pointer-events-none absolute z-40 flex items-center gap-1 transition-all duration-75"
                    style={{
                      left: `${partner.cursor.x}%`,
                      top: `${partner.cursor.y}%`,
                    }}
                  >
                    <MousePointer2
                      className="h-4 w-4 drop-shadow"
                      style={{ fill: partner.color, color: '#FFFFFF' }}
                    />
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow"
                      style={{ backgroundColor: partner.color }}
                    >
                      {partner.placingLabel
                        ? `${partner.name}: ${partner.placingLabel}`
                        : partner.name}
                    </span>
                  </div>
                )
            )}
          </div>

          {/* Floating Selected Ornament Inspector Bar */}
          {selectedOrnament && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-30 mt-2 flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-[#240408]/95 px-4 py-2.5 text-xs text-white shadow-card backdrop-blur-md"
            >
              <div className="flex items-center gap-2 min-w-[140px] flex-1">
                <Heart className="h-4 w-4 shrink-0 text-gold fill-gold/40" />
                <Input
                  value={selectedOrnament.note || ''}
                  onChange={(e) =>
                    updateOrnament(selectedOrnament.id, {
                      note: e.target.value,
                    })
                  }
                  maxLength={140}
                  placeholder="Attach a love wish to this ornament..."
                  className="h-8 rounded-full border-gold/30 bg-white/10 px-3 text-xs text-white placeholder:text-white/55 focus-visible:border-gold"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 w-24">
                  <span className="text-[10px] text-white/70">Size</span>
                  <Slider
                    min={0.6}
                    max={1.7}
                    step={0.05}
                    value={[selectedOrnament.scale]}
                    onValueChange={([v]) =>
                      updateOrnament(selectedOrnament.id, { scale: v })
                    }
                  />
                </div>

                <div className="flex items-center gap-2 w-24">
                  <span className="text-[10px] text-white/70">Tilt</span>
                  <Slider
                    min={-35}
                    max={35}
                    step={1}
                    value={[selectedOrnament.rotation]}
                    onValueChange={([v]) =>
                      updateOrnament(selectedOrnament.id, { rotation: v })
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeOrnament(selectedOrnament.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-red-600/80 text-white hover:bg-red-600"
                  title="Remove ornament"
                  aria-label="Remove ornament"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Mobile Quick Decorate Floating Trigger when no ornament selected */}
          {!selectedOrnament && (
            <div className="lg:hidden relative z-20 mt-2">
              <Button
                type="button"
                size="sm"
                variant="gold"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobilePanelOpen(true);
                }}
                className="rounded-full px-5 font-semibold shadow-gold"
              >
                <Wand2 className="h-3.5 w-3.5" />
                Add Ornaments &amp; Lights
              </Button>
            </div>
          )}
        </main>
      </div>

      {/* Invite Partner to Shared Tree Room Modal */}
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="max-w-md border-gold/40 bg-cream text-charcoal">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-serif text-2xl">
              <TreePine className="h-5 w-5 text-forest" />
              Invite Your Partner to Decorate
            </DialogTitle>
            <DialogDescription>
              Share this private link with your favorite person so you can hang
              ornaments, turn on lights, and leave wishes on your tree together
              in real time.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-2">
              <Input
                readOnly
                value={inviteUrl}
                className="bg-white text-xs font-mono"
              />
              <Button
                type="button"
                variant="gold"
                onClick={() => void handleCopyInvite()}
                className="shrink-0 rounded-xl font-semibold"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <p className="text-[11px] text-charcoal-muted">
              Anyone with this private link can join and decorate{' '}
              <strong>{title}</strong> live with you.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
