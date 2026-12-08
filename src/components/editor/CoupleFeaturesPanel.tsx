'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Lock,
  Mail,
  Heart,
  ImagePlus,
  Plus,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ENVELOPE_COLORS = [
  { name: 'Velvet Burgundy', color: '#7B2638', lining: '#D6AD65' },
  { name: 'Forest Evergreen', color: '#174C3B', lining: '#D6AD65' },
  { name: 'Warm Cream', color: '#EDE0C8', lining: '#7B2638' },
  { name: 'Midnight Navy', color: '#1B2A38', lining: '#D6AD65' },
];

export function CoupleFeaturesPanel() {
  const { data: session } = useSession();
  const {
    coupleFeatures,
    updateSecretMessage,
    updateEnvelope,
    addWish,
    removeWish,
    addMemory,
    removeMemory,
    addElement,
    setActivePage,
  } = useEditorStore();

  const [wishText, setWishText] = useState('');
  const [memUrl, setMemUrl] = useState('');
  const [memCaption, setMemCaption] = useState('');
  const [memDate, setMemDate] = useState('');

  const { secretMessage, envelope, wishes, memories } = coupleFeatures;

  function handleAddWish(e: React.FormEvent) {
    e.preventDefault();
    if (!wishText.trim()) return;
    addWish(
      wishText.trim(),
      session?.user?.name || 'Partner',
      session?.user?.id || 'me'
    );
    setWishText('');
    toast.success('Personal wish saved');
  }

  function handleAddMemory(e: React.FormEvent) {
    e.preventDefault();
    if (!memUrl.trim()) return;
    addMemory({
      imageUrl: memUrl.trim(),
      caption: memCaption.trim() || 'Our Favorite Memory',
      dateLabel: memDate.trim() || 'Winter 2026',
      addedByName: session?.user?.name || 'Partner',
    });
    setMemUrl('');
    setMemCaption('');
    setMemDate('');
    toast.success('Memory added');
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-serif text-base font-semibold text-charcoal">
          Couple Keepsake Studio
        </h3>
        <p className="text-[11px] text-charcoal-muted">
          Craft intimate touches only the two of you share.
        </p>
      </div>

      <Tabs defaultValue="secret">
        <TabsList className="grid grid-cols-4 w-full h-8">
          <TabsTrigger value="secret" className="text-[11px] px-1">
            Secret
          </TabsTrigger>
          <TabsTrigger value="envelope" className="text-[11px] px-1">
            Envelope
          </TabsTrigger>
          <TabsTrigger value="wishes" className="text-[11px] px-1">
            Wishes
          </TabsTrigger>
          <TabsTrigger value="memories" className="text-[11px] px-1">
            Memories
          </TabsTrigger>
        </TabsList>

        {/* 1. SECRET MESSAGE */}
        <TabsContent value="secret" className="space-y-3 pt-2">
          <div className="flex items-center justify-between rounded-xl border border-border bg-cream/60 p-3">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-burgundy" />
              <span className="text-xs font-semibold">Secret Wax Note</span>
            </div>
            <Switch
              checked={secretMessage.enabled}
              onCheckedChange={(v) => updateSecretMessage({ enabled: v })}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Heading</Label>
            <Input
              value={secretMessage.title}
              onChange={(e) => updateSecretMessage({ title: e.target.value })}
              placeholder="A Secret Note For You"
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Hidden Romantic Message</Label>
            <Textarea
              rows={4}
              value={secretMessage.message}
              onChange={(e) => updateSecretMessage({ message: e.target.value })}
              placeholder="Write something special revealed with animation..."
              className="text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Reveal Hint</Label>
            <Input
              value={secretMessage.hint}
              onChange={(e) => updateSecretMessage({ hint: e.target.value })}
              placeholder="Tap the crimson wax seal..."
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Signed By</Label>
            <Input
              value={secretMessage.senderName}
              onChange={(e) =>
                updateSecretMessage({ senderName: e.target.value })
              }
              className="h-8 text-xs"
            />
          </div>
        </TabsContent>

        {/* 2. DIGITAL ENVELOPE */}
        <TabsContent value="envelope" className="space-y-3 pt-2">
          <div className="flex items-center justify-between rounded-xl border border-border bg-cream/60 p-3">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-forest" />
              <span className="text-xs font-semibold">Digital Envelope</span>
            </div>
            <Switch
              checked={envelope.enabled}
              onCheckedChange={(v) => updateEnvelope({ enabled: v })}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Envelope Palette</Label>
            <div className="grid grid-cols-2 gap-2">
              {ENVELOPE_COLORS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() =>
                    updateEnvelope({
                      envelopeColor: preset.color,
                      liningColor: preset.lining,
                    })
                  }
                  className="flex items-center gap-2 rounded-lg border border-border p-2 text-left text-[11px] hover:border-burgundy"
                >
                  <span
                    className="h-4 w-4 rounded-full shrink-0 border border-gold/50"
                    style={{ backgroundColor: preset.color }}
                  />
                  <span className="truncate font-medium">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Wax Seal Initials (max 5 chars)</Label>
            <Input
              maxLength={5}
              value={envelope.waxSealText}
              onChange={(e) =>
                updateEnvelope({ waxSealText: e.target.value.toUpperCase() })
              }
              className="h-8 text-xs uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Recipient Line</Label>
            <Input
              value={envelope.recipientName}
              onChange={(e) =>
                updateEnvelope({ recipientName: e.target.value })
              }
              className="h-8 text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <Label>From Line</Label>
            <Input
              value={envelope.senderNames}
              onChange={(e) => updateEnvelope({ senderNames: e.target.value })}
              className="h-8 text-xs"
            />
          </div>
        </TabsContent>

        {/* 3. PERSONAL WISHES */}
        <TabsContent value="wishes" className="space-y-3 pt-2">
          <form onSubmit={handleAddWish} className="space-y-2">
            <Label>Add a Wish or Promise</Label>
            <Textarea
              rows={2}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="I wish us another year of midnight laughter..."
              className="text-xs"
            />
            <Button type="submit" size="sm" className="w-full">
              <Plus className="h-3.5 w-3.5" />
              Save Wish
            </Button>
          </form>

          <div className="space-y-2">
            {wishes.length === 0 ? (
              <p className="text-[11px] text-charcoal-muted text-center py-4">
                No wishes yet. Both partners can add promises here.
              </p>
            ) : (
              wishes.map((w) => (
                <div
                  key={w.id}
                  className="rounded-xl border border-border bg-cream/50 p-2.5 space-y-2"
                >
                  <p className="text-xs text-charcoal leading-relaxed">
                    “{w.text}”
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-charcoal-muted">
                    <span className="font-semibold text-burgundy flex items-center gap-1">
                      <Heart className="h-3 w-3 fill-burgundy" />
                      {w.authorName}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActivePage('inside');
                          addElement({
                            page: 'inside',
                            type: 'text',
                            x: 160,
                            y: 440,
                            width: 480,
                            height: 110,
                            rotation: 0,
                            scaleX: 1,
                            scaleY: 1,
                            opacity: 1,
                            locked: false,
                            visible: true,
                            style: {
                              fontFamily: 'Lora',
                              fontSize: 20,
                              fontStyle: 'italic',
                              fill: '#7B2638',
                              align: 'center',
                              lineHeight: 1.5,
                            },
                            content: {
                              text: `“${w.text}” — ${w.authorName}`,
                            },
                          });
                          toast.success('Placed on Inside Card');
                        }}
                        className="rounded bg-forest/10 px-1.5 py-0.5 font-medium text-forest hover:bg-forest/20"
                      >
                        Place on Card
                      </button>
                      <button
                        type="button"
                        onClick={() => removeWish(w.id)}
                        className="p-1 text-charcoal-muted hover:text-destructive"
                        title="Remove wish"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </TabsContent>

        {/* 4. COUPLE MEMORIES */}
        <TabsContent value="memories" className="space-y-3 pt-2">
          <form onSubmit={handleAddMemory} className="space-y-2">
            <Label>Add Memory Photo URL (or upload in Photos tab)</Label>
            <Input
              value={memUrl}
              onChange={(e) => setMemUrl(e.target.value)}
              placeholder="https://res.cloudinary.com/..."
              className="h-8 text-xs"
            />
            <Input
              value={memCaption}
              onChange={(e) => setMemCaption(e.target.value)}
              placeholder="Caption (e.g. Ice skating in December)"
              className="h-8 text-xs"
            />
            <Input
              value={memDate}
              onChange={(e) => setMemDate(e.target.value)}
              placeholder="Date label (e.g. Dec 2025)"
              className="h-8 text-xs"
            />
            <Button type="submit" size="sm" variant="forest" className="w-full">
              <ImagePlus className="h-3.5 w-3.5" />
              Save Memory
            </Button>
          </form>

          <div className="space-y-2">
            {memories.length === 0 ? (
              <p className="text-[11px] text-charcoal-muted text-center py-4">
                Collect favorite snapshots here or add photos directly from the
                Photos tab.
              </p>
            ) : (
              memories.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-border bg-white p-2 flex items-center gap-2.5"
                >
                  <img
                    src={m.imageUrl}
                    alt={m.caption}
                    className="h-12 w-12 rounded-lg object-cover shrink-0 bg-cream-dark"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-charcoal">
                      {m.caption}
                    </p>
                    <p className="text-[10px] text-charcoal-muted">
                      {m.dateLabel || m.addedByName}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        addElement({
                          page: 'inside',
                          type: 'frame',
                          x: 200,
                          y: 180,
                          width: 360,
                          height: 390,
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
                            imageUrl: m.imageUrl,
                            caption: m.caption,
                          },
                        });
                        setActivePage('inside');
                        toast.success('Memory added to Inside Card');
                      }}
                      className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-burgundy hover:underline"
                    >
                      <Sparkles className="h-2.5 w-2.5" />
                      Add to Canvas
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeMemory(m.id)}
                    className="p-1 text-charcoal-muted hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
