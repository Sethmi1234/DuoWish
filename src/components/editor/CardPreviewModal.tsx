'use client';

import { useState } from 'react';
import {
  MailOpen,
  Lock,
  Unlock,
  Heart,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface CardPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CardPreviewModal({ open, onOpenChange }: CardPreviewModalProps) {
  const {
    title,
    frontBackground,
    insideBackground,
    frontElements,
    insideElements,
    canvasWidth,
    canvasHeight,
    coupleFeatures,
  } = useEditorStore();

  const { envelope, secretMessage, wishes, memories } = coupleFeatures;

  const [envelopeOpened, setEnvelopeOpened] = useState(!envelope.enabled);
  const [pageView, setPageView] = useState<'front' | 'inside'>('front');
  const [secretRevealed, setSecretRevealed] = useState(false);

  function resetPreview() {
    setEnvelopeOpened(!envelope.enabled);
    setPageView('front');
    setSecretRevealed(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) resetPreview();
        onOpenChange(v);
      }}
    >
      <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto bg-cream">
        <DialogHeader>
          <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-burgundy" />
              {title} — Keepsake Preview
            </DialogTitle>
            {envelope.enabled && envelopeOpened && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setEnvelopeOpened(false);
                  setSecretRevealed(false);
                }}
                className="h-8 text-xs rounded-full"
              >
                <RotateCcw className="h-3 w-3" />
                Replay Envelope
              </Button>
            )}
          </div>
        </DialogHeader>

        {/* STEP 1: DIGITAL ENVELOPE */}
        {!envelopeOpened && envelope.enabled ? (
          <div className="py-8 flex flex-col items-center justify-center space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
              A Card Made Together Awaits
            </p>

            <button
              type="button"
              onClick={() => setEnvelopeOpened(true)}
              className="group relative w-full max-w-md aspect-[4/3] rounded-2xl shadow-card transition-transform duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden text-left"
              style={{ backgroundColor: envelope.envelopeColor }}
            >
              {/* Inner gold lining triangle */}
              <div
                className="absolute inset-x-0 top-0 h-1/2 opacity-25"
                style={{
                  background: `linear-gradient(180deg, ${envelope.liningColor}, transparent)`,
                }}
              />
              {/* Flap border */}
              <div
                className="absolute inset-x-0 top-0 h-[52%] border-b-2 transition-transform duration-500 origin-top group-hover:scale-y-95"
                style={{
                  borderColor: envelope.liningColor,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  backgroundColor: 'rgba(0,0,0,0.12)',
                }}
              />

              {/* Address Label */}
              <div className="absolute left-6 top-6 rounded-lg bg-cream/95 px-3.5 py-2 shadow-sm">
                <p className="text-[10px] uppercase tracking-wider text-charcoal-muted">
                  For
                </p>
                <p className="font-serif text-sm font-semibold text-charcoal">
                  {envelope.recipientName}
                </p>
              </div>

              {/* Wax Seal Button */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                <span className="flex h-20 w-20 items-center justify-center rounded-full wax-seal-gradient text-gold font-serif text-base font-bold tracking-wider ring-4 ring-gold/30 animate-pulse-glow">
                  {envelope.waxSealText || 'LOVE'}
                </span>
              </div>

              <div className="absolute bottom-5 inset-x-6 flex items-center justify-between text-xs text-cream/90">
                <span>{envelope.senderNames}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-gold">
                  <MailOpen className="h-3.5 w-3.5" />
                  Click to Open
                </span>
              </div>
            </button>
          </div>
        ) : (
          /* STEP 2: CARD SPREAD + SECRET MESSAGE + WISHES */
          <div className="space-y-6 pt-2">
            {/* Front / Inside Toggle */}
            <div className="flex justify-center gap-2">
              <Button
                variant={pageView === 'front' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPageView('front')}
                className="rounded-full px-5"
              >
                Front Cover
              </Button>
              <Button
                variant={pageView === 'inside' ? 'forest' : 'outline'}
                size="sm"
                onClick={() => setPageView('inside')}
                className="rounded-full px-5"
              >
                Inside Card
              </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-12 items-start">
              {/* Card Render */}
              <div className="lg:col-span-7">
                <div className="mx-auto max-w-[460px] overflow-hidden rounded-2xl border border-gold/40 shadow-card">
                  <StaticCardRenderer
                    background={
                      pageView === 'front' ? frontBackground : insideBackground
                    }
                    elements={
                      pageView === 'front' ? frontElements : insideElements
                    }
                    canvasWidth={canvasWidth}
                    canvasHeight={canvasHeight}
                  />
                </div>
              </div>

              {/* Secret Message & Couple Highlights */}
              <div className="lg:col-span-5 space-y-4">
                {secretMessage.enabled && (
                  <div className="rounded-2xl border border-gold/50 bg-white p-5 shadow-soft space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="gold">
                        {secretRevealed ? (
                          <Unlock className="h-3 w-3" />
                        ) : (
                          <Lock className="h-3 w-3" />
                        )}
                        Secret Message
                      </Badge>
                    </div>

                    {!secretRevealed ? (
                      <div className="py-4 text-center space-y-3">
                        <p className="font-serif text-lg font-semibold text-charcoal">
                          {secretMessage.title}
                        </p>
                        <p className="text-xs text-charcoal-muted">
                          {secretMessage.hint}
                        </p>
                        <Button
                          onClick={() => setSecretRevealed(true)}
                          className="rounded-full px-6"
                        >
                          <Heart className="h-4 w-4 fill-gold text-gold" />
                          Reveal Secret Note
                        </Button>
                      </div>
                    ) : (
                      <div
                        className={cn(
                          'space-y-3 rounded-xl bg-cream p-4 border border-burgundy/15 animate-in fade-in-0 zoom-in-95 duration-300'
                        )}
                      >
                        <p className="font-serif text-base font-semibold text-burgundy">
                          {secretMessage.title}
                        </p>
                        <p className="font-lora text-sm leading-relaxed text-charcoal italic">
                          “{secretMessage.message}”
                        </p>
                        <p className="text-right font-script text-2xl text-forest">
                          {secretMessage.senderName}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {wishes.length > 0 && (
                  <div className="rounded-2xl border border-border bg-white p-4 shadow-soft space-y-2.5">
                    <p className="font-serif text-sm font-semibold text-charcoal">
                      Personal Wishes
                    </p>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {wishes.map((w) => (
                        <div
                          key={w.id}
                          className="rounded-xl bg-cream/70 p-2.5 text-xs"
                        >
                          <p className="text-charcoal">“{w.text}”</p>
                          <p className="mt-1 font-semibold text-burgundy">
                            — {w.authorName}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {memories.length > 0 && (
                  <div className="rounded-2xl border border-border bg-white p-4 shadow-soft space-y-2.5">
                    <p className="font-serif text-sm font-semibold text-charcoal">
                      Couple Memories
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {memories.map((m) => (
                        <div
                          key={m.id}
                          className="rounded-lg overflow-hidden border border-border bg-cream/40"
                        >
                          <img
                            src={m.imageUrl}
                            alt={m.caption}
                            className="h-20 w-full object-cover"
                          />
                          <p className="truncate p-1.5 text-[10px] font-medium text-charcoal">
                            {m.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
