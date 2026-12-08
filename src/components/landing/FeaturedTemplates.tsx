'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CHRISTMAS_TEMPLATES } from '@/lib/templates/christmasTemplates';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { Reveal } from '@/components/shared/Reveal';
import { GoldSparkles } from '@/components/shared/FestiveEffects';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { CanvasElement } from '@/types/card';

export function FeaturedTemplates() {
  const featured = CHRISTMAS_TEMPLATES.filter((t) => t.featured).slice(0, 4);

  return (
    <section className="relative overflow-hidden border-y border-white/10 cozy-velvet-deep py-20 sm:py-28 text-white">
      <GoldSparkles className="opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-script text-3xl text-gold">
              our holiday favorites
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Crafted for{' '}
              <span className="italic text-gold-shimmer animate-shimmer-text">
                Romance &amp; Warmth
              </span>
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-white/75">
              16 hand-crafted front and inside card spreads ready to personalize
              with photos, wishes, and drawings.
            </p>
          </div>
          <Link href="/templates">
            <Button
              variant="outline"
              className="rounded-full border-gold/40 bg-white/10 text-white hover:bg-white/20 hover:border-gold/70 hover:text-white"
            >
              View All 16 Templates
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((tpl, idx) => {
            const elements: CanvasElement[] = tpl.frontElements.map((el, i) => ({
              ...el,
              elementId: `${tpl.id}_${i}`,
            }));
            return (
              <Reveal key={tpl.id} delay={idx * 120}>
                <div className="romance-card group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/25 bg-white/[0.06] shadow-card backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-[0_24px_60px_-16px_rgba(217,166,87,0.3)]">
                  <div className="relative overflow-hidden bg-burgundy-velvet">
                    <StaticCardRenderer
                      background={tpl.frontBackground}
                      elements={elements}
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-burgundy-velvet/85 via-transparent to-transparent p-4 opacity-100 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100">
                      <Link
                        href={`/templates?use=${tpl.id}`}
                        className="w-full"
                      >
                        <Button size="sm" className="w-full rounded-full shadow-ruby">
                          <Sparkles className="h-3.5 w-3.5 text-gold" />
                          Customize Together
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-white truncate">
                        {tpl.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="capitalize shrink-0 border-gold/40 bg-white/10 text-gold"
                      >
                        {tpl.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-white/70 line-clamp-2">
                      {tpl.subtitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
