'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  LayoutTemplate,
  Type,
  Image as ImageIcon,
  Sparkles,
  Palette,
  Shapes,
  HeartHandshake,
  UploadCloud,
  Loader2,
  Search,
  Pencil,
  Plus,
  X,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { CoupleFeaturesPanel } from './CoupleFeaturesPanel';
import { DrawToolsPanel } from './DrawToolsPanel';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { CHRISTMAS_TEMPLATES } from '@/lib/templates/christmasTemplates';
import {
  STICKER_ASSETS,
  STICKER_CATEGORIES,
  type StickerCategory,
} from '@/lib/assets/stickers';
import { BACKGROUND_PRESETS } from '@/lib/assets/backgrounds';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { CardTemplate, TemplateCategory } from '@/types/template';
import type { CanvasElement, ShapeType } from '@/types/card';
import { cn } from '@/lib/utils';

type LeftTab =
  | 'templates'
  | 'text'
  | 'draw'
  | 'photos'
  | 'stickers'
  | 'backgrounds'
  | 'elements'
  | 'couple';

const TABS: { id: LeftTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'templates', label: 'Templates', icon: LayoutTemplate },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'draw', label: 'Draw', icon: Pencil },
  { id: 'photos', label: 'Photos', icon: ImageIcon },
  { id: 'stickers', label: 'Stickers', icon: Sparkles },
  { id: 'backgrounds', label: 'Backdrop', icon: Palette },
  { id: 'elements', label: 'Elements', icon: Shapes },
  { id: 'couple', label: 'Couple', icon: HeartHandshake },
];

const ROMANTIC_MESSAGES = [
  'To the one I love at Christmas & always.',
  'Every winter feels warmer with you by my side.',
  'Distance cannot dim the glow we share this season.',
  'Here is to hot cocoa, twinkling lights, and another year together.',
];

const BLANK_CANVAS_TEMPLATE: CardTemplate = {
  id: 'blank-canvas',
  name: 'Blank Canvas',
  subtitle: 'Empty Warm Cream front & inside pages for drawing',
  occasion: 'christmas',
  category: 'minimal',
  canvasWidth: 800,
  canvasHeight: 800,
  previewAccent: '#FFF9F0',
  frontBackground: {
    type: 'solid',
    color: '#FFF9F0',
    pattern: 'none',
    patternOpacity: 0.12,
  },
  insideBackground: {
    type: 'solid',
    color: '#FFF9F0',
    pattern: 'none',
    patternOpacity: 0.12,
  },
  frontElements: [],
  insideElements: [],
};

interface UploadedPhotoItem {
  url: string;
  publicId: string;
  name: string;
  width: number;
  height: number;
}

export function LeftSidebar({ onClose }: { onClose?: () => void } = {}) {
  const {
    activePage,
    addElement,
    selectedElement,
    setSelectedElementId,
    updateElement,
    updateBackground,
    currentBackground,
    applyTemplate,
    setIsDrawingMode,
  } = useEditorStore();

  const [activeTab, setActiveTab] = useState<LeftTab>('text');
  const [templateCat, setTemplateCat] = useState<TemplateCategory | 'all'>('all');
  const [stickerCat, setStickerCat] = useState<StickerCategory | 'all'>('all');
  const [stickerSearch, setStickerSearch] = useState('');
  const [pendingTemplate, setPendingTemplate] = useState<CardTemplate | null>(
    null
  );

  // Custom text composer state
  const [customText, setCustomText] = useState('');
  const [customFont, setCustomFont] = useState('Playfair Display');
  const [customSize, setCustomSize] = useState(34);
  const [customColor, setCustomColor] = useState<string | null>(null);

  // Photos state
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhotoItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');

  useEffect(() => {
    async function loadUserPhotos() {
      try {
        const res = await fetch('/api/profile');
        const data = await res.json();
        if (res.ok && data.user?.uploadedPhotos) {
          setUploadedPhotos(data.user.uploadedPhotos);
        }
      } catch {
        // Ignore silent fetch issue
      }
    }
    loadUserPhotos();
  }, []);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadNotice('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setUploadNotice(data.error || 'Upload failed.');
        toast.error(data.error || 'Upload failed');
        return;
      }
      const item: UploadedPhotoItem = {
        url: data.url,
        publicId: data.publicId,
        name: data.name || file.name,
        width: data.width || 600,
        height: data.height || 600,
      };
      setUploadedPhotos((prev) => [item, ...prev]);
      addImageToCanvas(item.url, item.publicId);
      toast.success('Photo uploaded & added to canvas');
    } catch {
      setUploadNotice('Network error while uploading image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  function addImageToCanvas(imageUrl: string, publicId?: string) {
    addElement({
      page: activePage,
      type: 'image',
      x: 220,
      y: 220,
      width: 340,
      height: 340,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      locked: false,
      visible: true,
      style: { cornerRadius: 12 },
      content: { imageUrl, publicId },
    });
  }

  function addTextPreset(
    text: string,
    fontFamily: string,
    fontSize: number,
    color = '#252525',
    fontWeight: 'normal' | 'bold' = 'normal'
  ) {
    addElement({
      page: activePage,
      type: 'text',
      x: 150,
      y: 310,
      width: 500,
      height: Math.max(70, fontSize * 2.2),
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      locked: false,
      visible: true,
      style: {
        fontFamily,
        fontSize,
        fontWeight,
        fill: color,
        align: 'center',
        lineHeight: 1.25,
      },
      content: { text },
    });
  }

  function addShape(shapeType: ShapeType, fill = '#D6AD65') {
    addElement({
      page: activePage,
      type: 'shape',
      x: 310,
      y: 310,
      width: shapeType === 'line' ? 320 : 160,
      height: shapeType === 'line' ? 24 : 160,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      locked: false,
      visible: true,
      style: {
        fill,
        strokeWidth: shapeType === 'line' ? 4 : 0,
        cornerRadius: 14,
      },
      content: { shapeType },
    });
  }

  const filteredStickers = STICKER_ASSETS.filter((s) => {
    if (stickerCat !== 'all' && s.category !== stickerCat) return false;
    if (stickerSearch.trim()) {
      return s.name.toLowerCase().includes(stickerSearch.trim().toLowerCase());
    }
    return true;
  });

  const textContrastDefault =
    currentBackground.color.toLowerCase() === '#174c3b' ||
    currentBackground.color.toLowerCase() === '#7b2638' ||
    currentBackground.color.toLowerCase() === '#1b2a38' ||
    currentBackground.color.toLowerCase() === '#222222'
      ? '#FFF9F0'
      : '#252525';

  return (
    <div className="flex h-full max-w-[92vw] bg-white border-r border-border">
      {/* Vertical Icon Rail */}
      <div className="w-[60px] sm:w-[68px] shrink-0 overflow-y-auto border-r border-gold/25 bg-gradient-to-b from-[#4F0811] via-[#3A060D] to-[#260408] py-2.5 flex flex-col items-center gap-1.5 thin-scrollbar">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id);
                setIsDrawingMode(t.id === 'draw');
              }}
              className={cn(
                'flex w-12 sm:w-14 flex-col items-center justify-center gap-1 rounded-xl py-2 px-1 text-[10px] font-medium transition-all duration-200',
                active
                  ? 'bg-gradient-to-br from-gold to-[#C49040] text-burgundy-deep font-semibold shadow-gold scale-[1.03]'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="leading-none">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Panel Drawer */}
      <div className="flex h-full flex-col w-[calc(92vw-60px)] max-w-[280px] sm:w-72 shrink-0">
        {onClose && (
          <div className="flex items-center justify-between border-b border-border px-3 py-2 lg:hidden">
            <span className="font-serif text-sm font-semibold text-charcoal">
              {TABS.find((t) => t.id === activeTab)?.label || 'Studio Tools'}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
              aria-label="Close tools drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <ScrollArea className="flex-1 min-h-0">
        <div className="p-4 space-y-4">
          {/* TEMPLATES */}
          {activeTab === 'templates' && (
            <div className="space-y-3">
              <div>
                <h3 className="font-serif text-base font-semibold text-charcoal">
                  Christmas Templates
                </h3>
                <p className="text-[11px] text-charcoal-muted">
                  Apply a template to refresh both Front & Inside pages.
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'romantic', label: 'Romantic' },
                      { id: 'cute', label: 'Cute' },
                      { id: 'minimal', label: 'Minimal' },
                      { id: 'traditional', label: 'Traditional' },
                      { id: 'funny', label: 'Funny' },
                      { id: 'photo', label: 'Photo' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setTemplateCat(cat.id)}
                      className={cn(
                        'rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors',
                        templateCat === cat.id
                          ? 'bg-burgundy text-cream'
                          : 'bg-cream-dark text-charcoal-muted hover:text-charcoal'
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPendingTemplate(BLANK_CANVAS_TEMPLATE)}
                  className="w-full flex items-center gap-3 rounded-xl border border-dashed border-burgundy/40 bg-cream/60 p-2.5 text-left transition-colors hover:border-burgundy hover:bg-cream"
                >
                  <span className="h-12 w-12 rounded-lg border border-dashed border-charcoal-muted/40 bg-[#FFF9F0] shrink-0 flex items-center justify-center text-[10px] font-medium text-charcoal-muted">
                    Empty
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-burgundy">
                      Blank Canvas (Empty Page)
                    </p>
                    <p className="text-[11px] text-charcoal-muted">
                      Clear both pages &amp; draw freely
                    </p>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  {CHRISTMAS_TEMPLATES.filter(
                    (tpl) =>
                      templateCat === 'all' || tpl.category === templateCat
                  ).map((tpl) => {
                    const previewElements: CanvasElement[] =
                      tpl.frontElements.map((el, idx) => ({
                        ...el,
                        elementId: `${tpl.id}_sb_${idx}`,
                      }));
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setPendingTemplate(tpl)}
                        className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white text-left transition-all hover:border-burgundy hover:shadow-soft"
                      >
                        <div className="w-full overflow-hidden border-b border-border/60 bg-cream-dark">
                          <StaticCardRenderer
                            background={tpl.frontBackground}
                            elements={previewElements}
                            canvasWidth={tpl.canvasWidth}
                            canvasHeight={tpl.canvasHeight}
                            className="transition-transform duration-200 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="p-2 w-full">
                          <p className="truncate text-[11px] font-semibold text-charcoal">
                            {tpl.name}
                          </p>
                          <p className="text-[10px] capitalize text-charcoal-muted">
                            {tpl.category}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TEXT */}
          {activeTab === 'text' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-base font-semibold text-charcoal">
                  Typography &amp; Wishes
                </h3>
                <p className="text-[11px] text-charcoal-muted">
                  Type your own message below to add it to your{' '}
                  <span className="font-semibold">{activePage}</span> page, or
                  tap any text on the card to edit it live.
                </p>
              </div>

              {/* Live Editor for Currently Selected Text */}
              {selectedElement?.type === 'text' && (
                <div className="rounded-2xl border border-burgundy/40 bg-burgundy/5 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-burgundy">
                      <Type className="h-3.5 w-3.5" />
                      Editing Selected Text
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedElementId(null)}
                      className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-charcoal-muted border border-border hover:text-burgundy"
                    >
                      Done
                    </button>
                  </div>
                  <Textarea
                    rows={3}
                    value={selectedElement.content.text || ''}
                    onChange={(e) =>
                      updateElement(selectedElement.elementId, {
                        content: {
                          ...selectedElement.content,
                          text: e.target.value,
                        },
                      })
                    }
                    placeholder="Type directly to update text on the card..."
                    className="bg-white text-xs border-burgundy/30 focus-visible:border-burgundy"
                  />
                </div>
              )}

              {/* Direct Custom Text Composer */}
              <div className="rounded-2xl border border-gold/45 bg-cream/70 p-3.5 space-y-3 shadow-sm">
                <div className="space-y-1.5">
                  <label
                    htmlFor="custom-card-text"
                    className="text-xs font-semibold text-charcoal"
                  >
                    Write Your Message
                  </label>
                  <Textarea
                    id="custom-card-text"
                    rows={3}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                        e.preventDefault();
                        if (!customText.trim()) return;
                        addTextPreset(
                          customText.trim(),
                          customFont,
                          customSize,
                          customColor || textContrastDefault,
                          customSize >= 48 ? 'bold' : 'normal'
                        );
                        setCustomText('');
                        toast.success('Text added! Drag to position or tap Edit Text.');
                        onClose?.();
                      }
                    }}
                    placeholder="Type your Christmas wish, partner's name, or love note here..."
                    className="bg-white text-xs border-gold/40 focus-visible:border-burgundy resize-none"
                  />
                </div>

                {/* Font Style Pills */}
                <div className="grid grid-cols-4 gap-1">
                  {(
                    [
                      { label: 'Serif', font: 'Playfair Display' },
                      { label: 'Script', font: 'Great Vibes' },
                      { label: 'Cozy', font: 'Lora' },
                      { label: 'Modern', font: 'Montserrat' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.font}
                      type="button"
                      onClick={() => setCustomFont(f.font)}
                      className={cn(
                        'rounded-lg border px-1.5 py-1 text-[10px] font-semibold transition-all',
                        customFont === f.font
                          ? 'border-burgundy bg-burgundy text-white shadow-sm'
                          : 'border-border bg-white text-charcoal-muted hover:border-burgundy/40'
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Size + Quick Colors Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { label: 'S', size: 22 },
                        { label: 'M', size: 34 },
                        { label: 'L', size: 52 },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setCustomSize(s.size)}
                        className={cn(
                          'h-6 w-6 rounded-md border text-[10px] font-bold transition-colors',
                          customSize === s.size
                            ? 'border-burgundy bg-burgundy/10 text-burgundy'
                            : 'border-border bg-white text-charcoal-muted hover:text-charcoal'
                        )}
                        title={`Text size ${s.size}px`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    {['#252525', '#FFF9F0', '#D6AD65', '#B91C2B', '#174C3B'].map(
                      (c) => {
                        const activeColor = customColor || textContrastDefault;
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCustomColor(c)}
                            className={cn(
                              'h-5 w-5 rounded-full border transition-transform',
                              activeColor.toLowerCase() === c.toLowerCase()
                                ? 'scale-110 ring-2 ring-burgundy ring-offset-1 border-white'
                                : 'border-black/20 hover:scale-105'
                            )}
                            style={{ backgroundColor: c }}
                            title={`Text color ${c}`}
                          />
                        );
                      }
                    )}
                    <input
                      type="color"
                      value={customColor || textContrastDefault}
                      onChange={(e) => setCustomColor(e.target.value)}
                      className="h-5 w-5 cursor-pointer rounded-full border border-border bg-transparent p-0"
                      title="Pick custom text color"
                    />
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  disabled={!customText.trim()}
                  onClick={() => {
                    if (!customText.trim()) return;
                    addTextPreset(
                      customText.trim(),
                      customFont,
                      customSize,
                      customColor || textContrastDefault,
                      customSize >= 48 ? 'bold' : 'normal'
                    );
                    setCustomText('');
                    toast.success('Text added! Drag to position or tap Edit Text.');
                    onClose?.();
                  }}
                  className="w-full rounded-full bg-gradient-to-r from-burgundy to-burgundy-deep text-xs font-semibold text-white shadow-ruby hover:from-burgundy-hover hover:to-burgundy-deep"
                >
                  <Plus className="h-3.5 w-3.5 text-gold" />
                  Add Text to Card
                </Button>
              </div>

              {/* Quick Style Presets */}
              <div className="space-y-2 pt-1 border-t border-border">
                <p className="text-xs font-semibold text-charcoal">
                  Quick Style Presets
                </p>
                <button
                  type="button"
                  onClick={() => {
                    addTextPreset(
                      'Merry Christmas',
                      'Playfair Display',
                      54,
                      textContrastDefault,
                      'bold'
                    );
                    onClose?.();
                  }}
                  className="w-full rounded-xl border border-border bg-cream/50 p-3 text-left hover:border-burgundy"
                >
                  <span className="font-serif text-xl font-bold text-charcoal">
                    Add Romantic Heading
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    addTextPreset(
                      'One I Love',
                      'Great Vibes',
                      66,
                      '#D6AD65',
                      'normal'
                    );
                    onClose?.();
                  }}
                  className="w-full rounded-xl border border-border bg-cream/50 p-3 text-left hover:border-burgundy"
                >
                  <span className="font-script text-3xl text-burgundy">
                    Calligraphy Script
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    addTextPreset(
                      'With all my love this winter season.',
                      'Lora',
                      24,
                      textContrastDefault,
                      'normal'
                    );
                    onClose?.();
                  }}
                  className="w-full rounded-xl border border-border bg-cream/50 p-3 text-left hover:border-burgundy"
                >
                  <span className="font-lora text-sm text-charcoal">
                    Add Heartfelt Body Note
                  </span>
                </button>
              </div>

              <div className="space-y-2 pt-2 border-t border-border">
                <p className="text-xs font-semibold text-charcoal">
                  Romantic Starters
                </p>
                {ROMANTIC_MESSAGES.map((msg, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      addTextPreset(msg, 'Lora', 22, textContrastDefault);
                      onClose?.();
                    }}
                    className="w-full rounded-lg border border-border/80 bg-white px-3 py-2 text-left text-xs text-charcoal-muted hover:border-forest hover:text-charcoal"
                  >
                    “{msg}”
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PHOTOS */}
          {activeTab === 'photos' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-base font-semibold text-charcoal">
                  Personal Photos
                </h3>
                <p className="text-[11px] text-charcoal-muted">
                  Upload shared snapshots via Cloudinary or paste an image URL.
                </p>
              </div>

              <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-burgundy/30 bg-cream/60 p-5 text-center cursor-pointer hover:border-burgundy transition-colors">
                {uploading ? (
                  <Loader2 className="h-6 w-6 animate-spin text-burgundy" />
                ) : (
                  <UploadCloud className="h-6 w-6 text-burgundy" />
                )}
                <span className="text-xs font-semibold text-charcoal">
                  {uploading ? 'Uploading...' : 'Upload Photo (JPG, PNG, WebP)'}
                </span>
                <span className="text-[10px] text-charcoal-muted">
                  Max 8 MB
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>

              {uploadNotice && (
                <div className="rounded-xl border border-gold/50 bg-gold/10 p-2.5 text-[11px] text-charcoal">
                  {uploadNotice}
                </div>
              )}

              <div className="space-y-2 border-t border-border pt-3">
                <p className="text-[11px] font-medium text-charcoal-muted">
                  Or add image by URL
                </p>
                <div className="flex gap-1.5">
                  <Input
                    value={customPhotoUrl}
                    onChange={(e) => setCustomPhotoUrl(e.target.value)}
                    placeholder="https://..."
                    className="h-8 text-xs"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (!customPhotoUrl.trim()) return;
                      addImageToCanvas(customPhotoUrl.trim());
                      setCustomPhotoUrl('');
                    }}
                    className="h-8 px-2.5 text-xs"
                  >
                    Add
                  </Button>
                </div>
              </div>

              {uploadedPhotos.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-charcoal">
                    Your Uploaded Gallery
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {uploadedPhotos.map((photo) => (
                      <button
                        key={photo.publicId}
                        type="button"
                        onClick={() =>
                          addImageToCanvas(photo.url, photo.publicId)
                        }
                        className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-cream-dark"
                      >
                        <img
                          src={photo.url}
                          alt={photo.name}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STICKERS */}
          {activeTab === 'stickers' && (
            <div className="space-y-3">
              <div>
                <h3 className="font-serif text-base font-semibold text-charcoal">
                  Christmas Illustrations
                </h3>
                <p className="text-[11px] text-charcoal-muted">
                  Botanical wreaths, bells, stars, cocoa & holiday accents.
                </p>
              </div>

              <div className="relative">
                <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-charcoal-muted" />
                <Input
                  value={stickerSearch}
                  onChange={(e) => setStickerSearch(e.target.value)}
                  placeholder="Search stickers..."
                  className="h-8 pl-8 text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-1">
                {STICKER_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setStickerCat(cat.id)}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors',
                      stickerCat === cat.id
                        ? 'bg-burgundy text-cream'
                        : 'bg-cream-dark text-charcoal-muted hover:text-charcoal'
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {filteredStickers.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      const w = Math.min(st.defaultWidth, 420);
                      const ratio = st.defaultHeight / st.defaultWidth;
                      const h = Math.round(w * ratio);
                      addElement({
                        page: activePage,
                        type: 'sticker',
                        x: Math.round((800 - w) / 2),
                        y: Math.round((800 - h) / 2),
                        width: w,
                        height: h,
                        rotation: 0,
                        scaleX: 1,
                        scaleY: 1,
                        opacity: 1,
                        locked: false,
                        visible: true,
                        style: {},
                        content: { stickerId: st.id },
                      });
                    }}
                    className="group flex flex-col items-center gap-1.5 rounded-xl border border-border bg-cream/40 p-2.5 hover:border-burgundy hover:bg-cream transition-all"
                  >
                    <div className="h-16 w-full flex items-center justify-center rounded-lg bg-[#174C3B]/10 p-1.5">
                      <img
                        src={st.dataUri}
                        alt={st.name}
                        className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                      />
                    </div>
                    <span className="w-full truncate text-center text-[10px] font-medium text-charcoal-muted">
                      {st.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* BACKGROUNDS */}
          {activeTab === 'backgrounds' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-base font-semibold text-charcoal">
                  Card Backdrops
                </h3>
                <p className="text-[11px] text-charcoal-muted">
                  Applies to the active{' '}
                  <span className="font-semibold">{activePage}</span> page.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {BACKGROUND_PRESETS.map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => updateBackground(bg.config)}
                    className="flex flex-col gap-1.5 rounded-xl border border-border p-2 text-left hover:border-burgundy"
                  >
                    <span
                      className="h-10 w-full rounded-lg border border-black/10"
                      style={{
                        background:
                          bg.config.type === 'gradient' && bg.config.gradientTo
                            ? `linear-gradient(135deg, ${bg.config.color}, ${bg.config.gradientTo})`
                            : bg.config.color,
                      }}
                    />
                    <span className="truncate text-[11px] font-medium text-charcoal">
                      {bg.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-2 border-t border-border pt-3">
                <p className="text-xs font-semibold text-charcoal">
                  Custom Color
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={currentBackground.color}
                    onChange={(e) =>
                      updateBackground({ type: 'solid', color: e.target.value })
                    }
                    className="h-9 w-12 cursor-pointer rounded border border-border bg-white p-0.5"
                  />
                  <span className="text-xs font-mono text-charcoal-muted uppercase">
                    {currentBackground.color}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ELEMENTS (SHAPES & FRAMES) */}
          {activeTab === 'elements' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-base font-semibold text-charcoal">
                  Shapes & Frames
                </h3>
                <p className="text-[11px] text-charcoal-muted">
                  Add decorative borders, Polaroid photo frames & shapes.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-charcoal">
                  Photo Frames
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    addElement({
                      page: activePage,
                      type: 'frame',
                      x: 190,
                      y: 170,
                      width: 420,
                      height: 440,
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
                        caption: 'Our Winter Memory',
                      },
                    })
                  }
                  className="w-full justify-start"
                >
                  Polaroid Keepsake Frame
                </Button>
              </div>

              <div className="space-y-2 border-t border-border pt-3">
                <p className="text-xs font-semibold text-charcoal">
                  Geometric & Festive Shapes
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addShape('heart', '#7B2638')}
                  >
                    Heart
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addShape('star', '#D6AD65')}
                  >
                    Gold Star
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addShape('rect', '#FFF9F0')}
                  >
                    Card Panel
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addShape('circle', '#D6AD65')}
                  >
                    Circle Badge
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addShape('line', '#D6AD65')}
                    className="col-span-2"
                  >
                    Gold Divider Line
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* DRAW */}
          {activeTab === 'draw' && <DrawToolsPanel />}

          {/* COUPLE FEATURES */}
          {activeTab === 'couple' && <CoupleFeaturesPanel />}
        </div>
      </ScrollArea>
      </div>

      {/* Confirm Template Replacement Dialog with Front + Inside Live Preview */}
      <Dialog
        open={Boolean(pendingTemplate)}
        onOpenChange={(open) => !open && setPendingTemplate(null)}
      >
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Preview &amp; Apply “{pendingTemplate?.name}”</DialogTitle>
            <DialogDescription>
              Applying this template updates both your Front Cover and Inside
              Card. You can still Undo afterwards.
            </DialogDescription>
          </DialogHeader>

          {pendingTemplate && (
            <div className="grid grid-cols-2 gap-3 py-1">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-charcoal-muted text-center">
                  Front Cover
                </p>
                <div className="overflow-hidden rounded-xl border border-border shadow-sm">
                  <StaticCardRenderer
                    background={pendingTemplate.frontBackground}
                    elements={pendingTemplate.frontElements.map((el, idx) => ({
                      ...el,
                      elementId: `${pendingTemplate.id}_dlg_f_${idx}`,
                    }))}
                    canvasWidth={pendingTemplate.canvasWidth}
                    canvasHeight={pendingTemplate.canvasHeight}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-charcoal-muted text-center">
                  Inside Card
                </p>
                <div className="overflow-hidden rounded-xl border border-border shadow-sm">
                  <StaticCardRenderer
                    background={pendingTemplate.insideBackground}
                    elements={pendingTemplate.insideElements.map((el, idx) => ({
                      ...el,
                      elementId: `${pendingTemplate.id}_dlg_i_${idx}`,
                    }))}
                    canvasWidth={pendingTemplate.canvasWidth}
                    canvasHeight={pendingTemplate.canvasHeight}
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setPendingTemplate(null)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (pendingTemplate) {
                  applyTemplate(pendingTemplate);
                  toast.success(`Applied "${pendingTemplate.name}"`);
                  setPendingTemplate(null);
                }
              }}
            >
              Apply Template
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
