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
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
              Christmas Collection
            </p>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Crafted for Romance & Warmth
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-charcoal-muted">
              Every template includes matching front and inside spreads you can
              customize together.
            </p>
          </div>
          <Link href="/templates">
            <Button variant="outline" className="rounded-full">
              View All Templates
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative overflow-hidden bg-cream-dark">
                  <StaticCardRenderer
                    background={tpl.frontBackground}
                    elements={elements}
                  />
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-charcoal/55 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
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
                    <h3 className="font-serif text-base font-semibold text-charcoal truncate">
                      {tpl.name}
                    </h3>
                    <Badge variant="outline" className="capitalize shrink-0">
                      {tpl.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-charcoal-muted line-clamp-2">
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
