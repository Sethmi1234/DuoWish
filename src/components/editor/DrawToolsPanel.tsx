'use client';

import { useState } from 'react';
import {
  PenTool,
  Pencil,
  Highlighter,
  Eraser,
  Undo2,
  Trash2,
  MousePointer,
  Sparkles,
  Heart,
  Star,
  Circle,
  Square,
  Triangle,
  Diamond,
  MessageSquare,
  ArrowRight,
  Minus,
  Bookmark,
  Frame,
  Image as ImageIcon,
  Type,
} from 'lucide-react';
import { toast } from 'sonner';
import { useEditorStore } from './EditorStoreContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { BrushTool, ShapeType } from '@/types/card';
import { cn } from '@/lib/utils';

const BRUSH_TOOLS: {
  id: BrushTool;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'pen', label: 'Pen', hint: 'Smooth crisp ink', icon: PenTool },
  { id: 'pencil', label: 'Pencil', hint: 'Sketch texture', icon: Pencil },
  { id: 'marker', label: 'Marker', hint: 'Bold felt tip', icon: Sparkles },
  {
    id: 'highlighter',
    label: 'Highlight',
    hint: 'Soft translucent glow',
    icon: Highlighter,
  },
  { id: 'eraser', label: 'Eraser', hint: 'Erase strokes', icon: Eraser },
];

const DRAWING_SWATCHES = [
  { name: 'Deep Burgundy', hex: '#7B2638' },
  { name: 'Forest Green', hex: '#174C3B' },
  { name: 'Champagne Gold', hex: '#D6AD65' },
  { name: 'Charcoal Ink', hex: '#252525' },
  { name: 'Snow White', hex: '#FFFFFF' },
  { name: 'Holly Berry', hex: '#C92A3E' },
  { name: 'Rose Petal', hex: '#D97A8B' },
  { name: 'Midnight Sky', hex: '#1B2A38' },
  { name: 'Warm Chestnut', hex: '#7C4D33' },
  { name: 'Pine Teal', hex: '#2E6F5E' },
  { name: 'Winter Frost', hex: '#6BA3BE' },
  { name: 'Sunburst Gold', hex: '#E8B949' },
];

const SHAPE_OPTIONS: {
  id: ShapeType;
  label: string;
  w: number;
  h: number;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'heart', label: 'Heart', w: 150, h: 150, icon: Heart },
  { id: 'star', label: 'Star', w: 150, h: 150, icon: Star },
  { id: 'sparkle', label: 'Sparkle', w: 130, h: 130, icon: Sparkles },
  { id: 'circle', label: 'Circle', w: 160, h: 160, icon: Circle },
  { id: 'rect', label: 'Card Box', w: 220, h: 150, icon: Square },
  { id: 'diamond', label: 'Diamond', w: 150, h: 150, icon: Diamond },
  { id: 'triangle', label: 'Triangle', w: 160, h: 145, icon: Triangle },
  { id: 'arch', label: 'Arch', w: 180, h: 220, icon: Frame },
  { id: 'speech-bubble', label: 'Bubble', w: 220, h: 170, icon: MessageSquare },
  { id: 'ribbon-banner', label: 'Banner', w: 320, h: 96, icon: Bookmark },
  { id: 'arrow', label: 'Arrow', w: 220, h: 64, icon: ArrowRight },
  { id: 'line', label: 'Divider', w: 320, h: 24, icon: Minus },
];

const PAPER_SWATCHES = [
  { name: 'Warm Cream', color: '#FFF9F0' },
  { name: 'Pure Snow', color: '#FFFFFF' },
  { name: 'Parchment', color: '#EDE0C8' },
  { name: 'Evergreen', color: '#174C3B' },
  { name: 'Burgundy', color: '#7B2638' },
  { name: 'Midnight', color: '#1B2A38' },
];

export function DrawToolsPanel() {
  const {
    activePage,
    currentElements,
    currentBackground,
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
    undo,
    canUndo,
    clearDrawingsOnPage,
    addElement,
    updateBackground,
  } = useEditorStore();

  const [shapeStyleMode, setShapeStyleMode] = useState<'filled' | 'outline'>(
    'filled'
  );

  const drawingCount = currentElements.filter(
    (e) => e.type === 'drawing'
  ).length;

  function selectBrush(tool: BrushTool) {
    setBrushTool(tool);
    setIsDrawingMode(true);
    if (tool === 'highlighter') {
      setBrushOpacity(0.45);
      if (brushSize < 14) setBrushSize(18);
    } else if (tool === 'marker') {
      setBrushOpacity(0.95);
      if (brushSize < 10) setBrushSize(12);
    } else if (tool === 'pencil') {
      setBrushOpacity(0.85);
      if (brushSize > 8) setBrushSize(4);
    } else if (tool === 'pen') {
      setBrushOpacity(1);
      if (brushSize > 12) setBrushSize(6);
    }
  }

  function handleAddShape(opt: (typeof SHAPE_OPTIONS)[number]) {
    setIsDrawingMode(false);
    const isLineOrArrow = opt.id === 'line' || opt.id === 'arrow';
    addElement({
      page: activePage,
      type: 'shape',
      x: Math.round((800 - opt.w) / 2),
      y: Math.round((800 - opt.h) / 2),
      width: opt.w,
      height: opt.h,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      locked: false,
      visible: true,
      style: {
        fill:
          isLineOrArrow || shapeStyleMode === 'filled'
            ? brushColor
            : 'transparent',
        stroke:
          isLineOrArrow || shapeStyleMode === 'outline' ? brushColor : undefined,
        strokeWidth:
          opt.id === 'line'
            ? 4
            : opt.id === 'arrow'
              ? 5
              : shapeStyleMode === 'outline'
                ? 4
                : 0,
        cornerRadius: 14,
      },
      content: { shapeType: opt.id },
    });
  }

  function handleAddBorder(borderType: 'double-border' | 'dashed-border') {
    setIsDrawingMode(false);
    addElement({
      page: activePage,
      type: 'shape',
      x: 40,
      y: 40,
      width: 720,
      height: 720,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      locked: false,
      visible: true,
      style: {
        fill: 'transparent',
        stroke: brushColor,
        strokeWidth: 3,
      },
      content: { shapeType: borderType },
    });
    toast.success('Card border added');
  }

  function handleAddGoldFoilBorder() {
    setIsDrawingMode(false);
    addElement({
      page: activePage,
      type: 'sticker',
      x: 40,
      y: 40,
      width: 720,
      height: 720,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 0.9,
      locked: false,
      visible: true,
      style: {},
      content: { stickerId: 'gold-ornate-frame' },
    });
    toast.success('Gold foil border added');
  }

  function handleAddStickerAccent(stickerId: string, size = 120) {
    setIsDrawingMode(false);
    addElement({
      page: activePage,
      type: 'sticker',
      x: Math.round((800 - size) / 2),
      y: Math.round((800 - size) / 2),
      width: size,
      height: size,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      locked: false,
      visible: true,
      style: {},
      content: { stickerId },
    });
  }

  const effectivePreviewOpacity =
    brushTool === 'highlighter' ? Math.min(brushOpacity, 0.55) : brushOpacity;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-serif text-base font-semibold text-charcoal">
          DIY Card &amp; Draw Studio
        </h3>
        <p className="text-[11px] text-charcoal-muted">
          Sketch freely, add shapes, borders &amp; accents on your{' '}
          <span className="font-semibold">{activePage}</span> page.
        </p>
      </div>

      <Tabs
        defaultValue="brushes"
        onValueChange={(val) => {
          if (val === 'brushes') setIsDrawingMode(true);
          else setIsDrawingMode(false);
        }}
      >
        <TabsList className="grid grid-cols-3 w-full h-8">
          <TabsTrigger value="brushes" className="text-[11px]">
            Brushes
          </TabsTrigger>
          <TabsTrigger value="shapes" className="text-[11px]">
            Shapes
          </TabsTrigger>
          <TabsTrigger value="extras" className="text-[11px]">
            Card Kit
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: FREEHAND BRUSHES */}
        <TabsContent value="brushes" className="space-y-3.5 pt-2">
          <button
            type="button"
            onClick={() => setIsDrawingMode(!isDrawingMode)}
            className={cn(
              'w-full flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-all',
              isDrawingMode
                ? 'border-burgundy bg-burgundy text-cream shadow-sm'
                : 'border-forest/30 bg-forest/10 text-forest hover:bg-forest/15'
            )}
          >
            <span className="inline-flex items-center gap-2">
              {isDrawingMode ? (
                <>
                  <Pencil className="h-3.5 w-3.5 text-gold" />
                  Drawing Mode Active
                </>
              ) : (
                <>
                  <MousePointer className="h-3.5 w-3.5" />
                  Enable Drawing
                </>
              )}
            </span>
            <span className="text-[10px] opacity-85 underline">
              {isDrawingMode ? 'Switch to Select' : 'Start'}
            </span>
          </button>

          <div className="space-y-1.5">
            <Label>Drawing Tool</Label>
            <div className="grid grid-cols-2 gap-1.5">
              {BRUSH_TOOLS.map((tool) => {
                const Icon = tool.icon;
                const active = brushTool === tool.id && isDrawingMode;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => selectBrush(tool.id)}
                    className={cn(
                      'flex items-center gap-2 rounded-xl border p-2 text-left transition-all',
                      tool.id === 'eraser' && 'col-span-2',
                      active
                        ? 'border-burgundy bg-burgundy/8 ring-1 ring-burgundy/30'
                        : 'border-border bg-cream/40 hover:border-burgundy/40'
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        active ? 'text-burgundy' : 'text-charcoal-muted'
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-charcoal leading-tight">
                        {tool.label}
                      </p>
                      <p className="text-[10px] text-charcoal-muted truncate">
                        {tool.hint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {brushTool !== 'eraser' && (
            <div className="space-y-1.5">
              <Label>Stroke Preview</Label>
              <div className="flex h-11 w-full items-center justify-center rounded-xl border border-border bg-cream px-4">
                <svg
                  viewBox="0 0 200 32"
                  className="h-7 w-full overflow-visible"
                >
                  <path
                    d="M 12 20 Q 56 4, 100 16 T 188 14"
                    fill="none"
                    stroke={brushColor}
                    strokeWidth={Math.min(brushSize, 24)}
                    strokeLinecap="round"
                    strokeOpacity={effectivePreviewOpacity}
                    strokeDasharray={
                      brushTool === 'pencil' ? '2 1.5' : undefined
                    }
                  />
                </svg>
              </div>
            </div>
          )}

          {brushTool !== 'eraser' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Ink Color</Label>
                <span className="text-[10px] font-mono uppercase text-charcoal-muted">
                  {brushColor}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {DRAWING_SWATCHES.map((sw) => (
                  <button
                    key={sw.hex}
                    type="button"
                    title={sw.name}
                    onClick={() => {
                      setBrushColor(sw.hex);
                      setIsDrawingMode(true);
                    }}
                    className={cn(
                      'h-7 w-7 rounded-full border border-black/15 shadow-sm transition-transform hover:scale-110',
                      brushColor.toLowerCase() === sw.hex.toLowerCase() &&
                        'ring-2 ring-burgundy ring-offset-2'
                    )}
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="color"
                  value={brushColor}
                  onChange={(e) => {
                    setBrushColor(e.target.value);
                    setIsDrawingMode(true);
                  }}
                  className="h-8 w-10 cursor-pointer rounded border border-border bg-white p-0.5"
                  aria-label="Custom ink color"
                />
                <span className="text-[11px] text-charcoal-muted">
                  Custom color picker
                </span>
              </div>
            </div>
          )}

          <div className="space-y-3 border-t border-border pt-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>
                  {brushTool === 'eraser' ? 'Eraser Radius' : 'Brush Size'}
                </Label>
                <span className="text-[11px] font-medium text-charcoal-muted">
                  {brushSize} px
                </span>
              </div>
              <Slider
                min={2}
                max={36}
                step={1}
                value={[brushSize]}
                onValueChange={([v]) => setBrushSize(v)}
              />
            </div>

            {brushTool !== 'eraser' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label>Opacity</Label>
                  <span className="text-[11px] font-medium text-charcoal-muted">
                    {Math.round(brushOpacity * 100)}%
                  </span>
                </div>
                <Slider
                  min={20}
                  max={100}
                  step={5}
                  value={[Math.round(brushOpacity * 100)]}
                  onValueChange={([v]) => setBrushOpacity(v / 100)}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-border pt-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!canUndo}
              onClick={undo}
              className="h-8 text-xs"
            >
              <Undo2 className="h-3.5 w-3.5" />
              Undo Stroke
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={drawingCount === 0}
              onClick={() => clearDrawingsOnPage()}
              className="h-8 text-xs text-destructive hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear ({drawingCount})
            </Button>
          </div>
        </TabsContent>

        {/* TAB 2: SHAPES */}
        <TabsContent value="shapes" className="space-y-3.5 pt-2">
          <div className="space-y-1.5">
            <Label>Shape Style</Label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setShapeStyleMode('filled')}
                className={cn(
                  'rounded-lg border py-1.5 text-xs font-medium transition-colors',
                  shapeStyleMode === 'filled'
                    ? 'border-burgundy bg-burgundy text-cream'
                    : 'border-border bg-white text-charcoal-muted hover:text-charcoal'
                )}
              >
                Solid Fill
              </button>
              <button
                type="button"
                onClick={() => setShapeStyleMode('outline')}
                className={cn(
                  'rounded-lg border py-1.5 text-xs font-medium transition-colors',
                  shapeStyleMode === 'outline'
                    ? 'border-burgundy bg-burgundy text-cream'
                    : 'border-border bg-white text-charcoal-muted hover:text-charcoal'
                )}
              >
                Outline Only
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Shape Color</Label>
            <div className="flex flex-wrap items-center gap-1.5">
              {DRAWING_SWATCHES.slice(0, 8).map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  title={sw.name}
                  onClick={() => setBrushColor(sw.hex)}
                  className={cn(
                    'h-6 w-6 rounded-full border border-black/15 shadow-sm',
                    brushColor.toLowerCase() === sw.hex.toLowerCase() &&
                      'ring-2 ring-burgundy ring-offset-1'
                  )}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
              <input
                type="color"
                value={brushColor}
                onChange={(e) => setBrushColor(e.target.value)}
                className="h-6 w-8 cursor-pointer rounded border border-border bg-white p-0.5"
                aria-label="Custom shape color"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tap to Add Shape</Label>
            <div className="grid grid-cols-3 gap-1.5">
              {SHAPE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleAddShape(opt)}
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-border bg-cream/40 py-2.5 px-1 text-center transition-all hover:border-burgundy hover:bg-cream"
                  >
                    <Icon className="h-4 w-4 text-burgundy" />
                    <span className="text-[10px] font-medium text-charcoal leading-tight">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </TabsContent>

        {/* TAB 3: DIY CARD ESSENTIALS */}
        <TabsContent value="extras" className="space-y-4 pt-2">
          {/* Paper Color */}
          <div className="space-y-2">
            <Label>Paper Color ({activePage})</Label>
            <div className="grid grid-cols-3 gap-1.5">
              {PAPER_SWATCHES.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() =>
                    updateBackground({ type: 'solid', color: p.color })
                  }
                  className={cn(
                    'flex items-center gap-1.5 rounded-lg border p-1.5 text-left text-[10px] font-medium transition-colors',
                    currentBackground.color.toLowerCase() ===
                      p.color.toLowerCase()
                      ? 'border-burgundy bg-burgundy/5'
                      : 'border-border hover:border-burgundy/40'
                  )}
                >
                  <span
                    className="h-4 w-4 rounded border border-black/15 shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="truncate">{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Card Borders */}
          <div className="space-y-2 border-t border-border pt-3">
            <Label>Page Borders</Label>
            <div className="space-y-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAddBorder('double-border')}
                className="w-full justify-start h-8 text-xs"
              >
                <Frame className="h-3.5 w-3.5 text-burgundy" />
                Double Stationery Frame
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAddBorder('dashed-border')}
                className="w-full justify-start h-8 text-xs"
              >
                <Frame className="h-3.5 w-3.5 text-forest" />
                Stitched Craft Border
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddGoldFoilBorder}
                className="w-full justify-start h-8 text-xs"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                Ornate Gold Foil Border
              </Button>
            </div>
          </div>

          {/* Photo Frame & Handwriting Starters */}
          <div className="space-y-2 border-t border-border pt-3">
            <Label>DIY Card Essentials</Label>
            <div className="space-y-1.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsDrawingMode(false);
                  addElement({
                    page: activePage,
                    type: 'frame',
                    x: 200,
                    y: 180,
                    width: 400,
                    height: 420,
                    rotation: -2,
                    scaleX: 1,
                    scaleY: 1,
                    opacity: 1,
                    locked: false,
                    visible: true,
                    style: {
                      fill: '#FFFFFF',
                      stroke: '#D6AD65',
                      strokeWidth: 2,
                      cornerRadius: 10,
                    },
                    content: {
                      frameType: 'polaroid',
                      caption: 'Our Favorite Moment',
                    },
                  });
                }}
                className="w-full justify-start h-8 text-xs"
              >
                <ImageIcon className="h-3.5 w-3.5 text-burgundy" />
                Polaroid Photo Frame
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsDrawingMode(false);
                  addElement({
                    page: activePage,
                    type: 'text',
                    x: 160,
                    y: 520,
                    width: 480,
                    height: 90,
                    rotation: 0,
                    scaleX: 1,
                    scaleY: 1,
                    opacity: 1,
                    locked: false,
                    visible: true,
                    style: {
                      fontFamily: 'Great Vibes',
                      fontSize: 60,
                      fill: brushColor,
                      align: 'center',
                    },
                    content: { text: 'Forever Yours' },
                  });
                }}
                className="w-full justify-start h-8 text-xs"
              >
                <Type className="h-3.5 w-3.5 text-forest" />
                Calligraphy Signature
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsDrawingMode(false);
                  addElement({
                    page: activePage,
                    type: 'text',
                    x: 150,
                    y: 300,
                    width: 500,
                    height: 150,
                    rotation: 0,
                    scaleX: 1,
                    scaleY: 1,
                    opacity: 1,
                    locked: false,
                    visible: true,
                    style: {
                      fontFamily: 'Lora',
                      fontSize: 22,
                      fontStyle: 'italic',
                      fill: '#252525',
                      align: 'center',
                      lineHeight: 1.55,
                    },
                    content: {
                      text: 'Made by hand with all my love this Christmas.',
                    },
                  });
                }}
                className="w-full justify-start h-8 text-xs"
              >
                <Type className="h-3.5 w-3.5 text-burgundy" />
                Handwritten Love Note
              </Button>
            </div>
          </div>

          {/* Quick Romantic Stamps */}
          <div className="space-y-2 border-t border-border pt-3">
            <Label>Quick Festive Stamps</Label>
            <div className="grid grid-cols-3 gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAddStickerAccent('wax-seal-love', 100)}
                className="h-8 text-[10px] px-1"
              >
                Wax Seal
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAddStickerAccent('mistletoe-kiss', 130)}
                className="h-8 text-[10px] px-1"
              >
                Mistletoe
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAddStickerAccent('holly-berry-sprig', 120)}
                className="h-8 text-[10px] px-1"
              >
                Holly Sprig
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
