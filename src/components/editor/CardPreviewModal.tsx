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
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import {
  FairyLights,
  FloatingHearts,
  GoldSparkles,
} from '@/components/shared/FestiveEffects';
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
      <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto velvet-crimson-bg text-white border-gold/35">
        <SnowfallOverlay density="festive" tone="light" />
        <FairyLights count={14} className="opacity-85" />
        <FloatingHearts className="opacity-55" />
        <GoldSparkles className="opacity-65" />

        <DialogHeader className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
            <DialogTitle className="flex items-center gap-2 text-white font-serif text-2xl">
              <Sparkles className="h-5 w-5 text-gold" />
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
                className="h-8 text-xs rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Replay Envelope
              </Button>
            )}
          </div>
        </DialogHeader>

        {/* STEP 1: DIGITAL ENVELOPE */}
        {!envelopeOpened && envelope.enabled ? (
          <div className="relative z-10 py-8 flex flex-col items-center justify-center space-y-6">
            <div className="text-center space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Your Beautiful Card Is Ready
              </p>
              <p className="text-sm text-white/80">
                Share the love this Christmas ♡
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEnvelopeOpened(true)}
              className="group relative w-full max-w-md aspect-[4/3] rounded-2xl shadow-card ring-1 ring-gold/45 transition-transform duration-300 hover:scale-[1.02] cursor-pointer overflow-hidden text-left animate-envelope-float"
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
                  backgroundColor: 'rgba(0,0,0,0.14)',
                }}
              />

              {/* Address Label */}
              <div className="absolute left-6 top-6 rounded-xl bg-cream/95 px-3.5 py-2 shadow-sm">
                <p className="text-[10px] uppercase tracking-wider text-charcoal-muted">
                  For
                </p>
                <p className="font-serif text-base font-semibold text-charcoal">
                  {envelope.recipientName}
                </p>
              </div>

              {/* Wax Seal Button */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                <span className="flex h-20 w-20 items-center justify-center rounded-full wax-seal-gradient text-gold font-serif text-base font-bold tracking-wider ring-4 ring-gold/30 animate-pulse-glow">
                  {envelope.waxSealText || 'LOVE'}
                </span>
              </div>

              <div className="absolute bottom-5 inset-x-6 flex items-center justify-between text-xs text-white/90">
                <span>{envelope.senderNames}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-gold">
                  <MailOpen className="h-3.5 w-3.5" />
                  Tap to Open
                </span>
              </div>
            </button>
          </div>
        ) : (
          /* STEP 2: CARD SPREAD + SECRET MESSAGE + WISHES */
          <div className="relative z-10 space-y-6 pt-2 animate-fade-up">
            {/* Front / Inside Toggle */}
            <div className="flex justify-center gap-2">
              <Button
                variant={pageView === 'front' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPageView('front')}
                className={cn(
                  'rounded-full px-5',
                  pageView !== 'front' &&
                    'border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white'
                )}
              >
                Front Cover
              </Button>
              <Button
                variant={pageView === 'inside' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPageView('inside')}
                className={cn(
                  'rounded-full px-5',
                  pageView !== 'inside' &&
                    'border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white'
                )}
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
                  <div className="rounded-2xl border border-gold/40 bg-white/95 p-5 text-charcoal shadow-card space-y-3">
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
                        <p className="font-serif text-xl font-semibold text-charcoal">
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
                      <div className="space-y-3 rounded-xl bg-cream p-4 border border-burgundy/15 animate-in fade-in-0 zoom-in-95 duration-300">
                        <p className="font-serif text-lg font-semibold text-burgundy">
                          {secretMessage.title}
                        </p>
                        <p className="font-lora text-sm leading-relaxed text-charcoal italic">
                          “{secretMessage.message}”
                        </p>
                        <p className="text-right font-script text-2xl text-burgundy">
                          {secretMessage.senderName}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {wishes.length > 0 && (
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm space-y-2.5">
                    <p className="font-serif text-base font-semibold text-gold">
                      Personal Wishes
                    </p>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {wishes.map((w) => (
                        <div
                          key={w.id}
                          className="rounded-xl bg-white/95 p-3 text-xs text-charcoal"
                        >
                          <p>“{w.text}”</p>
                          <p className="mt-1 font-semibold text-burgundy">
                            — {w.authorName}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {memories.length > 0 && (
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm space-y-2.5">
                    <p className="font-serif text-base font-semibold text-gold">
                      Couple Memories
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {memories.map((m) => (
                        <div
                          key={m.id}
                          className="rounded-lg overflow-hidden border border-white/20 bg-white"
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
