'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Stage,
  Layer,
  Rect,
  Transformer,
  Circle,
  Line,
} from 'react-konva';
import type Konva from 'konva';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  BookOpen,
  Image as ImageIcon,
  Pencil,
  Check,
  Type,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { CanvasElementNode } from './CanvasElementNode';
import { LiveCursorsOverlay } from './LiveCursorsOverlay';
import { FairyLights } from '@/components/shared/FestiveEffects';
import { cn } from '@/lib/utils';

interface ActiveStroke {
  points: number[];
  stroke: string;
  strokeWidth: number;
  opacity: number;
  brushType: 'pen' | 'pencil' | 'marker' | 'highlighter';
}

interface CanvasStageProps {
  onStageReady: (stage: Konva.Stage | null) => void;
  hideTransformerForExport?: boolean;
}

export function CanvasStage({
  onStageReady,
  hideTransformerForExport = false,
}: CanvasStageProps) {
  const {
    canvasWidth,
    canvasHeight,
    activePage,
    setActivePage,
    currentElements,
    currentBackground,
    selectedElementId,
    setSelectedElementId,
    selectedElement,
    addElement,
    updateElement,
    deleteElement,
    duplicateElement,
    undo,
    redo,
    pauseHistory,
    resumeHistory,
    saveNow,
    others,
    updateCursor,
    setIsTyping,
    isDrawingMode,
    setIsDrawingMode,
    brushTool,
    brushColor,
    brushSize,
    brushOpacity,
  } = useEditorStore();

  const stageRef = useRef<Konva.Stage | null>(null);
  const transformerRef = useRef<Konva.Transformer | null>(null);
  const nodeRegistryRef = useRef<Map<string, Konva.Node>>(new Map());
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isPointerDownRef = useRef(false);
  const activeStrokeRef = useRef<ActiveStroke | null>(null);

  const [zoom, setZoom] = useState(0.68);
  const [autoFit, setAutoFit] = useState(true);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState('');
  const [activeStroke, setActiveStroke] = useState<ActiveStroke | null>(null);

  // Auto-fit stage to available viewport space
  const computeFitZoom = useCallback(() => {
    const el = containerRef.current;
    if (!el) return 0.65;
    const padX = el.clientWidth < 500 ? 20 : 64;
    const padY = el.clientWidth < 500 ? 72 : 120;
    const availW = Math.max(200, el.clientWidth - padX);
    const availH = Math.max(200, el.clientHeight - padY);
    const ratio = Math.min(availW / canvasWidth, availH / canvasHeight, 0.92);
    return Math.max(0.22, Number(ratio.toFixed(2)));
  }, [canvasWidth, canvasHeight]);

  useEffect(() => {
    if (!autoFit) return;
    const update = () => setZoom(computeFitZoom());
    update();
    const obs = new ResizeObserver(update);
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [autoFit, computeFitZoom]);

  useEffect(() => {
    onStageReady(stageRef.current);
    return () => onStageReady(null);
  }, [onStageReady]);

  const registerNode = useCallback(
    (elementId: string, node: Konva.Node | null) => {
      if (node) {
        nodeRegistryRef.current.set(elementId, node);
      } else {
        nodeRegistryRef.current.delete(elementId);
      }
    },
    []
  );

  // Sync Konva Transformer with currently selected node
  useEffect(() => {
    const tr = transformerRef.current;
    if (!tr) return;

    if (
      hideTransformerForExport ||
      !selectedElementId ||
      editingTextId === selectedElementId ||
      selectedElement?.locked
    ) {
      tr.nodes([]);
      tr.getLayer()?.batchDraw();
      return;
    }

    const targetNode = nodeRegistryRef.current.get(selectedElementId);
    if (targetNode) {
      tr.nodes([targetNode]);
      tr.getLayer()?.batchDraw();
    } else {
      tr.nodes([]);
    }
  }, [
    selectedElementId,
    editingTextId,
    selectedElement?.locked,
    currentElements,
    hideTransformerForExport,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isInputFocused || editingTextId) return;

      const meta = e.ctrlKey || e.metaKey;

      if (meta && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
        return;
      }
      if (
        (meta && e.key.toLowerCase() === 'y') ||
        (meta && e.shiftKey && e.key.toLowerCase() === 'z')
      ) {
        e.preventDefault();
        redo();
        return;
      }
      if (meta && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveNow();
        return;
      }
      if (meta && e.key.toLowerCase() === 'd' && selectedElementId) {
        e.preventDefault();
        duplicateElement(selectedElementId);
        return;
      }
      if (
        (e.key === 'Delete' || e.key === 'Backspace') &&
        selectedElementId &&
        !selectedElement?.locked
      ) {
        e.preventDefault();
        deleteElement(selectedElementId);
        return;
      }
      if (e.key === 'Escape') {
        setSelectedElementId(null);
        return;
      }

      if (
        selectedElement &&
        !selectedElement.locked &&
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)
      ) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 2;
        const dx =
          e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy =
          e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        updateElement(selectedElement.elementId, {
          x: selectedElement.x + dx,
          y: selectedElement.y + dy,
        });
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    editingTextId,
    selectedElementId,
    selectedElement,
    undo,
    redo,
    saveNow,
    duplicateElement,
    deleteElement,
    setSelectedElementId,
    updateElement,
  ]);

  // Partner selection map
  const partnerSelections = useMemo(() => {
    const map = new Map<string, { name: string; color: string }>();
    for (const o of others) {
      if (
        o.presence.activePage === activePage &&
        o.presence.selectedElementId
      ) {
        map.set(o.presence.selectedElementId, {
          name: o.name,
          color: o.color,
        });
      }
    }
    return map;
  }, [others, activePage]);

  // Decorative background dots for Konva export fidelity
  const patternDots = useMemo(() => {
    if (!currentBackground.pattern || currentBackground.pattern === 'none') {
      return [];
    }
    const pts: { x: number; y: number; r: number }[] = [];
    const step = 48;
    for (let x = 24; x < canvasWidth; x += step) {
      for (let y = 24; y < canvasHeight; y += step) {
        pts.push({
          x: x + ((y / step) % 2 === 0 ? 0 : 18),
          y,
          r: currentBackground.pattern === 'stars' ? 2.2 : 1.8,
        });
      }
    }
    return pts;
  }, [currentBackground.pattern, canvasWidth, canvasHeight]);

  // Gradient coords for Konva Rect
  const gradientProps = useMemo(() => {
    if (
      currentBackground.type === 'gradient' &&
      currentBackground.gradientTo
    ) {
      return {
        fillLinearGradientStartPoint: { x: 0, y: 0 },
        fillLinearGradientEndPoint: { x: canvasWidth, y: canvasHeight },
        fillLinearGradientColorStops: [
          0,
          currentBackground.color,
          1,
          currentBackground.gradientTo,
        ],
      };
    }
    return { fill: currentBackground.color || '#FFF9F0' };
  }, [currentBackground, canvasWidth, canvasHeight]);

  const editingElement = editingTextId
    ? currentElements.find((e) => e.elementId === editingTextId)
    : null;

  function startTextEdit(elementId: string, initialText: string) {
    setEditingTextId(elementId);
    setEditingDraft(initialText);
    setIsTyping(true);
  }

  function commitTextEdit() {
    if (editingTextId) {
      updateElement(editingTextId, {
        content: { text: editingDraft },
      });
    }
    setEditingTextId(null);
    setIsTyping(false);
  }

  const eraseDrawingsNear = useCallback(
    (cx: number, cy: number) => {
      const eraseRadius = Math.max(14, brushSize);
      for (const el of currentElements) {
        if (el.type !== 'drawing' || el.locked || !el.content.points) continue;
        const threshold = eraseRadius + (el.style.strokeWidth || 4) / 2;
        const pts = el.content.points;
        let hit = false;
        for (let i = 0; i < pts.length - 1; i += 2) {
          const px = el.x + pts[i];
          const py = el.y + pts[i + 1];
          const dx = px - cx;
          const dy = py - cy;
          if (dx * dx + dy * dy <= threshold * threshold) {
            hit = true;
            break;
          }
        }
        if (hit) {
          deleteElement(el.elementId);
        }
      }
    },
    [brushSize, currentElements, deleteElement]
  );

  const handlePointerDown = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      if (!isDrawingMode) {
        if (e.target === e.target.getStage() || e.target.name() === 'card-bg') {
          setSelectedElementId(null);
          if (editingTextId) commitTextEdit();
        }
        return;
      }

      const stage = e.target.getStage();
      const pos = stage?.getPointerPosition();
      if (!pos) return;
      const cx = Number((pos.x / zoom).toFixed(1));
      const cy = Number((pos.y / zoom).toFixed(1));

      isPointerDownRef.current = true;
      setSelectedElementId(null);
      if (editingTextId) commitTextEdit();

      if (brushTool === 'eraser') {
        eraseDrawingsNear(cx, cy);
        return;
      }

      const effectiveOpacity =
        brushTool === 'highlighter' ? Math.min(brushOpacity, 0.5) : brushOpacity;
      const effectiveWidth =
        brushTool === 'marker'
          ? Math.max(brushSize, 8)
          : brushTool === 'highlighter'
            ? Math.max(brushSize, 14)
            : brushSize;

      const nextStroke: ActiveStroke = {
        points: [cx, cy, cx + 0.1, cy + 0.1],
        stroke: brushColor,
        strokeWidth: effectiveWidth,
        opacity: effectiveOpacity,
        brushType: brushTool,
      };
      activeStrokeRef.current = nextStroke;
      setActiveStroke(nextStroke);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      isDrawingMode,
      zoom,
      brushTool,
      brushColor,
      brushSize,
      brushOpacity,
      editingTextId,
      eraseDrawingsNear,
      setSelectedElementId,
    ]
  );

  const handlePointerMove = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
      const stage = e.target.getStage();
      const pos = stage?.getPointerPosition();
      if (!pos) return;

      const cx = Number((pos.x / zoom).toFixed(1));
      const cy = Number((pos.y / zoom).toFixed(1));

      updateCursor({ x: Math.round(cx), y: Math.round(cy) });

      if (!isDrawingMode || !isPointerDownRef.current) return;

      if (brushTool === 'eraser') {
        eraseDrawingsNear(cx, cy);
        return;
      }

      const prev = activeStrokeRef.current;
      if (!prev) return;
      const pts = prev.points;
      const lastX = pts[pts.length - 2];
      const lastY = pts[pts.length - 1];
      const distSq = (cx - lastX) * (cx - lastX) + (cy - lastY) * (cy - lastY);
      if (distSq < 2.25) return;

      const updated: ActiveStroke = { ...prev, points: [...pts, cx, cy] };
      activeStrokeRef.current = updated;
      setActiveStroke(updated);
    },
    [isDrawingMode, zoom, brushTool, updateCursor, eraseDrawingsNear]
  );

  const finishStroke = useCallback(() => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;

    const current = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setActiveStroke(null);

    if (!current || current.points.length < 2) return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < current.points.length - 1; i += 2) {
      const x = current.points[i];
      const y = current.points[i + 1];
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }

    const normalizedPoints = current.points.map((v, idx) =>
      Number((v - (idx % 2 === 0 ? minX : minY)).toFixed(1))
    );

    addElement(
      {
        page: activePage,
        type: 'drawing',
        x: Math.round(minX),
        y: Math.round(minY),
        width: Math.max(8, Math.round(maxX - minX)),
        height: Math.max(8, Math.round(maxY - minY)),
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        opacity: current.opacity,
        locked: false,
        visible: true,
        style: {
          stroke: current.stroke,
          strokeWidth: current.strokeWidth,
        },
        content: {
          points: normalizedPoints,
          brushType: current.brushType,
        },
      },
      false
    );
  }, [activePage, addElement]);

  const scaledW = Math.round(canvasWidth * zoom);
  const scaledH = Math.round(canvasHeight * zoom);

  const frontPartners = others.filter((o) => o.presence.activePage === 'front');
  const insidePartners = others.filter((o) => o.presence.activePage === 'inside');

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex flex-col items-center justify-between editor-romance-backdrop editor-workspace-grid overflow-auto p-2.5 sm:p-6"
    >
      <FairyLights count={16} className="opacity-70" />

      {/* Top Floating Page Switcher + Drawing Status Pill */}
      <div className="z-20 flex flex-wrap items-center justify-center gap-2 pt-2">
        <div className="flex items-center gap-1.5 rounded-full border border-gold/35 bg-cream/95 p-1 shadow-card backdrop-blur">
          <button
            type="button"
            onClick={() => setActivePage('front')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs font-semibold transition-all',
              activePage === 'front'
                ? 'bg-burgundy text-cream shadow-sm'
                : 'text-charcoal-muted hover:text-charcoal'
            )}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Front Cover
            {frontPartners.length > 0 && (
              <span className="ml-1 h-2 w-2 rounded-full bg-gold" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActivePage('inside')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs font-semibold transition-all',
              activePage === 'inside'
                ? 'bg-forest text-cream shadow-sm'
                : 'text-charcoal-muted hover:text-charcoal'
            )}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Inside Card
            {insidePartners.length > 0 && (
              <span className="ml-1 h-2 w-2 rounded-full bg-gold" />
            )}
          </button>
        </div>

        {!isDrawingMode && selectedElement?.type === 'text' && !editingTextId && (
          <button
            type="button"
            onClick={() =>
              startTextEdit(
                selectedElement.elementId,
                selectedElement.content.text || ''
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gradient-to-r from-burgundy to-burgundy-deep px-3.5 py-1.5 text-xs font-semibold text-white shadow-card transition-transform hover:scale-[1.02]"
          >
            <Type className="h-3.5 w-3.5 text-gold" />
            Edit Text
          </button>
        )}

        {editingTextId && (
          <button
            type="button"
            onClick={commitTextEdit}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-forest px-3.5 py-1.5 text-xs font-semibold text-cream shadow-card hover:bg-forest-hover"
          >
            <Check className="h-3.5 w-3.5 text-gold" />
            Done Typing
          </button>
        )}

        {isDrawingMode && (
          <div className="flex items-center gap-2 rounded-full border border-burgundy/30 bg-white/95 px-3 py-1 text-xs shadow-soft backdrop-blur">
            <Pencil className="h-3.5 w-3.5 text-burgundy" />
            <span className="font-semibold capitalize text-charcoal">
              {brushTool}
            </span>
            {brushTool !== 'eraser' && (
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/15"
                style={{ backgroundColor: brushColor }}
              />
            )}
            <button
              type="button"
              onClick={() => setIsDrawingMode(false)}
              className="ml-1 inline-flex items-center gap-1 rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-semibold text-cream hover:bg-forest-hover"
            >
              <Check className="h-3 w-3" />
              Done Drawing
            </button>
          </div>
        )}
      </div>

      {/* Centered Artboard */}
      <div className="my-4 flex items-center justify-center">
        <div
          className={cn(
            'relative rounded-xl shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65),0_0_38px_rgba(217,166,87,0.16)] ring-1 ring-gold/45 bg-white overflow-hidden',
            isDrawingMode ? 'cursor-crosshair touch-none' : 'touch-manipulation'
          )}
          style={{ width: scaledW, height: scaledH }}
          onMouseLeave={() => {
            updateCursor(null);
            finishStroke();
          }}
        >
          <Stage
            ref={stageRef}
            width={scaledW}
            height={scaledH}
            scaleX={zoom}
            scaleY={zoom}
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={finishStroke}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={finishStroke}
          >
            {/* Background Layer */}
            <Layer>
              <Rect
                name="card-bg"
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
                {...gradientProps}
              />
              {patternDots.map((dot, idx) => (
                <Circle
                  key={idx}
                  x={dot.x}
                  y={dot.y}
                  radius={dot.r}
                  fill="#FFFFFF"
                  opacity={currentBackground.patternOpacity ?? 0.14}
                  listening={false}
                />
              ))}
            </Layer>

            {/* Elements Layer */}
            <Layer>
              {currentElements.map((el) => (
                <CanvasElementNode
                  key={el.elementId}
                  element={el}
                  isSelected={el.elementId === selectedElementId}
                  isEditingText={el.elementId === editingTextId}
                  disableInteraction={isDrawingMode}
                  collaboratorSelection={
                    partnerSelections.get(el.elementId) || null
                  }
                  registerNode={registerNode}
                  onSelect={() => setSelectedElementId(el.elementId)}
                  onDoubleClickText={() =>
                    startTextEdit(el.elementId, el.content.text || '')
                  }
                  onPauseHistory={pauseHistory}
                  onResumeHistory={resumeHistory}
                  onChange={(patch) => updateElement(el.elementId, patch)}
                />
              ))}

              <Transformer
                ref={transformerRef}
                rotateEnabled
                anchorFill="#FFFFFF"
                anchorStroke="#7B2638"
                anchorSize={11}
                anchorCornerRadius={2}
                borderStroke="#7B2638"
                borderStrokeWidth={1.5}
                boundBoxFunc={(oldBox, newBox) => {
                  if (newBox.width < 24 || newBox.height < 20) return oldBox;
                  return newBox;
                }}
              />
            </Layer>

            {/* Live In-Progress Drawing Layer */}
            {activeStroke && (
              <Layer listening={false}>
                <Line
                  points={activeStroke.points}
                  stroke={activeStroke.stroke}
                  strokeWidth={activeStroke.strokeWidth}
                  opacity={activeStroke.opacity}
                  lineCap="round"
                  lineJoin="round"
                  tension={0.45}
                  dash={
                    activeStroke.brushType === 'pencil' ? [1.5, 1] : undefined
                  }
                />
              </Layer>
            )}
          </Stage>

          {/* Inline Double-Click Text Editor Overlay */}
          {editingElement && (
            <textarea
              autoFocus
              value={editingDraft}
              onChange={(e) => setEditingDraft(e.target.value)}
              onBlur={commitTextEdit}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setEditingTextId(null);
                  setIsTyping(false);
                } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                  commitTextEdit();
                }
              }}
              style={{
                position: 'absolute',
                left: editingElement.x * zoom,
                top: editingElement.y * zoom,
                width: editingElement.width * zoom,
                minHeight: editingElement.height * zoom,
                transform: `rotate(${editingElement.rotation ?? 0}deg)`,
                transformOrigin: 'top left',
                fontFamily: editingElement.style.fontFamily || 'Inter',
                fontSize: (editingElement.style.fontSize || 28) * zoom,
                fontWeight: editingElement.style.fontWeight || 'normal',
                fontStyle: editingElement.style.fontStyle || 'normal',
                color: editingElement.style.fill || '#252525',
                textAlign: editingElement.style.align || 'center',
                lineHeight: editingElement.style.lineHeight ?? 1.25,
                background: 'rgba(255,255,255,0.88)',
                border: '1.5px solid #7B2638',
                borderRadius: 6,
                padding: '2px 4px',
                outline: 'none',
                resize: 'none',
                zIndex: 40,
              }}
            />
          )}

          {/* Live Partner Cursors */}
          <LiveCursorsOverlay
            others={others}
            activePage={activePage}
            scale={zoom}
          />
        </div>
      </div>

      {/* Bottom Floating Zoom & Hint Controls */}
      <div className="z-20 flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-1 rounded-full border border-gold/35 bg-cream/95 px-2 py-1 shadow-card backdrop-blur">
          <button
            type="button"
            onClick={() => {
              setAutoFit(false);
              setZoom((z) => Math.max(0.25, Number((z - 0.1).toFixed(2))));
            }}
            className="rounded-full p-1.5 text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
            title="Zoom out"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[3.2rem] text-center text-xs font-medium text-charcoal">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => {
              setAutoFit(false);
              setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))));
            }}
            className="rounded-full p-1.5 text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
            title="Zoom in"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAutoFit(true)}
            className="rounded-full px-2 py-1 text-[11px] font-medium text-burgundy hover:bg-cream-dark inline-flex items-center gap-1"
            title="Fit canvas to screen"
          >
            <Maximize2 className="h-3 w-3" />
            Fit
          </button>
        </div>

        <span className="hidden md:inline-block rounded-full bg-white/80 px-3 py-1 text-[11px] text-charcoal-muted border border-border/60">
          Double-click text to edit • Del to remove • Ctrl+Z to undo
        </span>
      </div>
    </div>
  );
}
