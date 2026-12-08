'use client';

import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Copy,
  Trash2,
  Lock,
  Unlock,
  ArrowUpToLine,
  ArrowDownToLine,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Layers,
  X,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const FONT_FAMILIES = [
  'Playfair Display',
  'Great Vibes',
  'Lora',
  'Inter',
  'Montserrat',
];

const QUICK_SWATCHES = [
  '#252525',
  '#FFF9F0',
  '#D6AD65',
  '#7B2638',
  '#174C3B',
  '#FFFFFF',
];

export function RightPropertiesPanel({ onClose }: { onClose?: () => void } = {}) {
  const {
    selectedElement,
    setSelectedElementId,
    currentElements,
    currentBackground,
    updateElement,
    deleteElement,
    duplicateElement,
    reorderElement,
    updateBackground,
    activePage,
  } = useEditorStore();

  const layersDesc = [...currentElements].reverse();

  return (
    <aside className="w-[86vw] max-w-[300px] sm:w-72 shrink-0 border-l border-border bg-white h-full flex flex-col">
      <div className="border-b border-border px-4 py-3 flex items-center justify-between gap-2">
        <h3 className="font-serif text-sm font-semibold text-charcoal">
          {selectedElement ? 'Element Properties' : 'Page & Layers'}
        </h3>
        <div className="flex items-center gap-1.5">
          {selectedElement && (
            <span className="rounded-full bg-cream-dark px-2 py-0.5 text-[10px] font-medium uppercase text-charcoal-muted">
              {selectedElement.type}
            </span>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="xl:hidden rounded-lg p-1 text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
              aria-label="Close properties panel"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-5">
          {selectedElement ? (
            <>
              {/* Quick Actions */}
              <div className="flex items-center justify-between gap-1 rounded-xl bg-cream/70 p-1.5 border border-border">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => duplicateElement(selectedElement.elementId)}
                  title="Duplicate (Ctrl+D)"
                >
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() =>
                    updateElement(selectedElement.elementId, {
                      locked: !selectedElement.locked,
                    })
                  }
                  title={selectedElement.locked ? 'Unlock' : 'Lock'}
                >
                  {selectedElement.locked ? (
                    <Lock className="h-3.5 w-3.5 text-burgundy" />
                  ) : (
                    <Unlock className="h-3.5 w-3.5" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() =>
                    updateElement(selectedElement.elementId, {
                      visible: selectedElement.visible === false,
                    })
                  }
                  title="Toggle visibility"
                >
                  {selectedElement.visible === false ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => deleteElement(selectedElement.elementId)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  title="Delete element"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              {/* TEXT CONTROLS */}
              {selectedElement.type === 'text' && (
                <div className="space-y-3.5 border-b border-border pb-4">
                  <div className="space-y-1.5">
                    <Label>Text Content</Label>
                    <Textarea
                      rows={3}
                      value={selectedElement.content.text || ''}
                      onChange={(e) =>
                        updateElement(selectedElement.elementId, {
                          content: { text: e.target.value },
                        })
                      }
                      className="text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label>Font Family</Label>
                    <Select
                      value={selectedElement.style.fontFamily || 'Inter'}
                      onValueChange={(val) =>
                        updateElement(selectedElement.elementId, {
                          style: { fontFamily: val },
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {FONT_FAMILIES.map((f) => (
                          <SelectItem key={f} value={f}>
                            {f}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1.5">
                      <Label>Font Size</Label>
                      <Input
                        type="number"
                        min={10}
                        max={160}
                        value={selectedElement.style.fontSize || 28}
                        onChange={(e) =>
                          updateElement(selectedElement.elementId, {
                            style: {
                              fontSize: Math.max(10, Number(e.target.value) || 24),
                            },
                          })
                        }
                        className="h-8 text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Text Style</Label>
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          variant={
                            selectedElement.style.fontWeight === 'bold'
                              ? 'default'
                              : 'outline'
                          }
                          size="icon-sm"
                          onClick={() =>
                            updateElement(selectedElement.elementId, {
                              style: {
                                fontWeight:
                                  selectedElement.style.fontWeight === 'bold'
                                    ? 'normal'
                                    : 'bold',
                              },
                            })
                          }
                        >
                          <Bold className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant={
                            selectedElement.style.fontStyle === 'italic'
                              ? 'default'
                              : 'outline'
                          }
                          size="icon-sm"
                          onClick={() =>
                            updateElement(selectedElement.elementId, {
                              style: {
                                fontStyle:
                                  selectedElement.style.fontStyle === 'italic'
                                    ? 'normal'
                                    : 'italic',
                              },
                            })
                          }
                        >
                          <Italic className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Alignment</Label>
                    <div className="grid grid-cols-3 gap-1">
                      {(['left', 'center', 'right'] as const).map((al) => (
                        <Button
                          key={al}
                          type="button"
                          variant={
                            (selectedElement.style.align || 'center') === al
                              ? 'default'
                              : 'outline'
                          }
                          size="sm"
                          onClick={() =>
                            updateElement(selectedElement.elementId, {
                              style: { align: al },
                            })
                          }
                          className="h-8"
                        >
                          {al === 'left' && <AlignLeft className="h-3.5 w-3.5" />}
                          {al === 'center' && (
                            <AlignCenter className="h-3.5 w-3.5" />
                          )}
                          {al === 'right' && (
                            <AlignRight className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Text Color</Label>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {QUICK_SWATCHES.map((swatch) => (
                        <button
                          key={swatch}
                          type="button"
                          onClick={() =>
                            updateElement(selectedElement.elementId, {
                              style: { fill: swatch },
                            })
                          }
                          className={cn(
                            'h-6 w-6 rounded-full border border-border shadow-sm',
                            selectedElement.style.fill === swatch &&
                              'ring-2 ring-burgundy ring-offset-1'
                          )}
                          style={{ backgroundColor: swatch }}
                        />
                      ))}
                      <input
                        type="color"
                        value={selectedElement.style.fill || '#252525'}
                        onChange={(e) =>
                          updateElement(selectedElement.elementId, {
                            style: { fill: e.target.value },
                          })
                        }
                        className="h-6 w-8 cursor-pointer rounded border border-border"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* DRAWING STROKE COLOR & WIDTH */}
              {selectedElement.type === 'drawing' && (
                <div className="space-y-3 border-b border-border pb-4">
                  <div className="space-y-1.5">
                    <Label>Stroke Color</Label>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {QUICK_SWATCHES.map((swatch) => (
                        <button
                          key={swatch}
                          type="button"
                          onClick={() =>
                            updateElement(selectedElement.elementId, {
                              style: { stroke: swatch },
                            })
                          }
                          className={cn(
                            'h-6 w-6 rounded-full border border-border shadow-sm',
                            selectedElement.style.stroke === swatch &&
                              'ring-2 ring-burgundy ring-offset-1'
                          )}
                          style={{ backgroundColor: swatch }}
                        />
                      ))}
                      <input
                        type="color"
                        value={selectedElement.style.stroke || '#7B2638'}
                        onChange={(e) =>
                          updateElement(selectedElement.elementId, {
                            style: { stroke: e.target.value },
                          })
                        }
                        className="h-6 w-8 cursor-pointer rounded border border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label>Stroke Thickness</Label>
                      <span className="text-[11px] font-medium text-charcoal-muted">
                        {selectedElement.style.strokeWidth || 4} px
                      </span>
                    </div>
                    <Slider
                      min={2}
                      max={36}
                      step={1}
                      value={[selectedElement.style.strokeWidth || 4]}
                      onValueChange={([v]) =>
                        updateElement(selectedElement.elementId, {
                          style: { strokeWidth: v },
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {/* FRAME CAPTION & SHAPE FILL / BORDER */}
              {(selectedElement.type === 'frame' ||
                selectedElement.type === 'shape') && (
                <div className="space-y-3 border-b border-border pb-4">
                  {selectedElement.type === 'frame' && (
                    <div className="space-y-1.5">
                      <Label>Polaroid Caption</Label>
                      <Input
                        value={selectedElement.content.caption || ''}
                        onChange={(e) =>
                          updateElement(selectedElement.elementId, {
                            content: { caption: e.target.value },
                          })
                        }
                        className="h-8 text-xs"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label>Fill Color</Label>
                      {selectedElement.type === 'shape' && (
                        <button
                          type="button"
                          onClick={() =>
                            updateElement(selectedElement.elementId, {
                              style: {
                                fill:
                                  selectedElement.style.fill === 'transparent'
                                    ? '#D6AD65'
                                    : 'transparent',
                              },
                            })
                          }
                          className="text-[10px] font-semibold text-burgundy hover:underline"
                        >
                          {selectedElement.style.fill === 'transparent'
                            ? 'Use Solid Fill'
                            : 'Make Transparent'}
                        </button>
                      )}
                    </div>
                    {selectedElement.style.fill !== 'transparent' && (
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={selectedElement.style.fill || '#D6AD65'}
                          onChange={(e) =>
                            updateElement(selectedElement.elementId, {
                              style: { fill: e.target.value },
                            })
                          }
                          className="h-8 w-10 cursor-pointer rounded border border-border"
                        />
                        <span className="text-xs font-mono text-charcoal-muted">
                          {selectedElement.style.fill || '#D6AD65'}
                        </span>
                      </div>
                    )}
                  </div>

                  {selectedElement.type === 'shape' && (
                    <>
                      <div className="space-y-1.5">
                        <Label>Border / Stroke Color</Label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={selectedElement.style.stroke || '#7B2638'}
                            onChange={(e) =>
                              updateElement(selectedElement.elementId, {
                                style: {
                                  stroke: e.target.value,
                                  strokeWidth:
                                    selectedElement.style.strokeWidth || 3,
                                },
                              })
                            }
                            className="h-8 w-10 cursor-pointer rounded border border-border"
                          />
                          <span className="text-xs font-mono text-charcoal-muted">
                            {selectedElement.style.stroke || 'None'}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <Label>Border Thickness</Label>
                          <span className="text-[11px] font-medium text-charcoal-muted">
                            {selectedElement.style.strokeWidth ?? 0} px
                          </span>
                        </div>
                        <Slider
                          min={0}
                          max={16}
                          step={1}
                          value={[selectedElement.style.strokeWidth ?? 0]}
                          onValueChange={([v]) =>
                            updateElement(selectedElement.elementId, {
                              style: {
                                strokeWidth: v,
                                stroke:
                                  v > 0
                                    ? selectedElement.style.stroke || '#7B2638'
                                    : selectedElement.style.stroke,
                              },
                            })
                          }
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* OPACITY */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Opacity</Label>
                  <span className="text-[11px] font-medium text-charcoal-muted">
                    {Math.round((selectedElement.opacity ?? 1) * 100)}%
                  </span>
                </div>
                <Slider
                  min={10}
                  max={100}
                  step={5}
                  value={[Math.round((selectedElement.opacity ?? 1) * 100)]}
                  onValueChange={([v]) =>
                    updateElement(selectedElement.elementId, {
                      opacity: v / 100,
                    })
                  }
                />
              </div>

              {/* LAYERS */}
              <div className="space-y-1.5">
                <Label>Layer Order</Label>
                <div className="grid grid-cols-4 gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      reorderElement(selectedElement.elementId, 'front')
                    }
                    title="Bring to Front"
                    className="h-8 px-1"
                  >
                    <ArrowUpToLine className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      reorderElement(selectedElement.elementId, 'forward')
                    }
                    title="Bring Forward"
                    className="h-8 px-1"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      reorderElement(selectedElement.elementId, 'backward')
                    }
                    title="Send Backward"
                    className="h-8 px-1"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      reorderElement(selectedElement.elementId, 'back')
                    }
                    title="Send to Back"
                    className="h-8 px-1"
                  >
                    <ArrowDownToLine className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* POSITION & SIZE */}
              <div className="space-y-2 border-t border-border pt-3">
                <Label>Position & Size</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-charcoal-muted">X</span>
                    <Input
                      type="number"
                      value={Math.round(selectedElement.x)}
                      onChange={(e) =>
                        updateElement(selectedElement.elementId, {
                          x: Number(e.target.value) || 0,
                        })
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-muted">Y</span>
                    <Input
                      type="number"
                      value={Math.round(selectedElement.y)}
                      onChange={(e) =>
                        updateElement(selectedElement.elementId, {
                          y: Number(e.target.value) || 0,
                        })
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-muted">W</span>
                    <Input
                      type="number"
                      min={20}
                      value={Math.round(selectedElement.width)}
                      onChange={(e) =>
                        updateElement(selectedElement.elementId, {
                          width: Math.max(20, Number(e.target.value) || 20),
                        })
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-muted">H</span>
                    <Input
                      type="number"
                      min={20}
                      value={Math.round(selectedElement.height)}
                      onChange={(e) =>
                        updateElement(selectedElement.elementId, {
                          height: Math.max(20, Number(e.target.value) || 20),
                        })
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-charcoal-muted">
                      Rotation (°)
                    </span>
                    <Input
                      type="number"
                      value={Math.round(selectedElement.rotation ?? 0)}
                      onChange={(e) =>
                        updateElement(selectedElement.elementId, {
                          rotation: Number(e.target.value) || 0,
                        })
                      }
                      className="h-8 text-xs"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* NO SELECTION: PAGE BACKGROUND + LAYER STACK */
            <div className="space-y-5">
              <div className="space-y-2.5">
                <Label className="capitalize">{activePage} Background</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={currentBackground.color}
                    onChange={(e) =>
                      updateBackground({ type: 'solid', color: e.target.value })
                    }
                    className="h-8 w-10 cursor-pointer rounded border border-border"
                  />
                  <span className="text-xs font-mono text-charcoal-muted uppercase">
                    {currentBackground.color}
                  </span>
                </div>

                <Select
                  value={currentBackground.pattern || 'none'}
                  onValueChange={(val) =>
                    updateBackground({
                      pattern: val as
                        | 'none'
                        | 'snowflakes'
                        | 'stars'
                        | 'dots'
                        | 'botanical',
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pattern Overlay" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Pattern</SelectItem>
                    <SelectItem value="snowflakes">Snow Dots</SelectItem>
                    <SelectItem value="stars">Starlight Speckles</SelectItem>
                    <SelectItem value="dots">Champagne Polka</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                  <Layers className="h-3.5 w-3.5 text-burgundy" />
                  Layers ({layersDesc.length})
                </div>

                {layersDesc.length === 0 ? (
                  <p className="text-xs text-charcoal-muted py-4 text-center">
                    No elements on this page yet.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {layersDesc.map((el) => {
                      const label =
                        el.type === 'text'
                          ? el.content.text || 'Text'
                          : el.type === 'sticker'
                            ? el.content.stickerId || 'Sticker'
                            : el.type;
                      return (
                        <div
                          key={el.elementId}
                          onClick={() => setSelectedElementId(el.elementId)}
                          className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-cream/40 px-2.5 py-2 cursor-pointer hover:border-burgundy"
                        >
                          <span className="truncate text-xs font-medium text-charcoal capitalize">
                            {label}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateElement(el.elementId, {
                                  visible: el.visible === false,
                                });
                              }}
                              className="p-1 text-charcoal-muted hover:text-charcoal"
                            >
                              {el.visible === false ? (
                                <EyeOff className="h-3 w-3" />
                              ) : (
                                <Eye className="h-3 w-3" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteElement(el.elementId);
                              }}
                              className="p-1 text-charcoal-muted hover:text-destructive"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}
