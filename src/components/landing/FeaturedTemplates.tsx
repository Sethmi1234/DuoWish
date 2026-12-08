'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CHRISTMAS_TEMPLATES } from '@/lib/templates/christmasTemplates';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { CanvasElement } from '@/types/card';

export function FeaturedTemplates() {
  const featured = CHRISTMAS_TEMPLATES.filter((t) => t.featured).slice(0, 4);

  return (
    <section className="border-y border-white/10 cozy-velvet-deep py-20 sm:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Christmas Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Crafted for Romance &amp; Warmth
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-white/75">
              16 hand-crafted front and inside card spreads ready to personalize
              with photos, wishes, and drawings.
            </p>
          </div>
          <Link href="/templates">
            <Button
              variant="outline"
              className="rounded-full border-gold/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              View All 16 Templates
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((tpl) => {
            const elements: CanvasElement[] = tpl.frontElements.map((el, i) => ({
              ...el,
              elementId: `${tpl.id}_${i}`,
            }));
            return (
              <div
                key={tpl.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-white/[0.06] shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="relative overflow-hidden bg-burgundy-velvet">
                  <StaticCardRenderer
                    background={tpl.frontBackground}
                    elements={elements}
                  />
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-burgundy-velvet/80 via-transparent to-transparent p-4 opacity-100 sm:opacity-0 transition-opacity duration-200 sm:group-hover:opacity-100">
                    <Link
                      href={`/templates?use=${tpl.id}`}
                      className="w-full"
                    >
                      <Button size="sm" className="w-full rounded-full">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
