'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Search,
  Sparkles,
  Plus,
  Loader2,
  Heart,
  LayoutGrid,
  Smile,
  Minimize2,
  TreePine,
  Laugh,
  Camera,
} from 'lucide-react';
import {
  ALL_TEMPLATES,
  OCCASIONS,
  TEMPLATE_CATEGORIES,
} from '@/lib/templates';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import type { CanvasElement, OccasionType } from '@/types/card';
import type { TemplateCategory } from '@/types/template';
import { cn } from '@/lib/utils';

const CAT_ICONS: Record<
  TemplateCategory | 'all',
  React.ComponentType<{ className?: string }>
> = {
  all: LayoutGrid,
  romantic: Heart,
  cute: Smile,
  minimal: Minimize2,
  traditional: TreePine,
  funny: Laugh,
  photo: Camera,
};

export function TemplateGalleryView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    TemplateCategory | 'all'
  >('all');
  const [selectedOccasion, setSelectedOccasion] =
    useState<OccasionType>('christmas');
  const [creatingId, setCreatingId] = useState<string | null>(null);

  const useTemplateParam = searchParams.get('use');

  async function handleStartCard(templateId: string | null, title?: string) {
    if (!session?.user) {
      const target = templateId
        ? `/templates?use=${encodeURIComponent(templateId)}`
        : '/dashboard?create=1';
      router.push(`/login?callbackUrl=${encodeURIComponent(target)}`);
      return;
    }

    setCreatingId(templateId || 'blank');
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId,
          title,
          occasion: selectedOccasion,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not create card.');
        setCreatingId(null);
        return;
      }

      toast.success('Card studio ready!');
      router.push(`/editor/${data.card.id}`);
    } catch {
      toast.error('Failed to create card.');
      setCreatingId(null);
    }
  }

  useEffect(() => {
    if (useTemplateParam && session?.user && !creatingId) {
      handleStartCard(useTemplateParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useTemplateParam, session?.user]);

  const filtered = useMemo(() => {
    return ALL_TEMPLATES.filter((t) => {
      if (t.occasion !== selectedOccasion) return false;
      if (selectedCategory !== 'all' && t.category !== selectedCategory) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, selectedCategory, selectedOccasion]);

  return (
    <div className="space-y-8">
      {/* Header + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <Badge variant="gold">Christmas 2026 Collection</Badge>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            Choose a Template
          </h1>
          <p className="text-sm text-white/75 max-w-xl">
            Every design includes a matching Front Cover and Inside Spread, or
            start with a fresh Blank Canvas to draw together.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/60" />
            <Input
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-full bg-white/10 border-white/20 text-white placeholder:text-white/55 focus-visible:border-gold"
            />
          </div>

          <Button
            variant="gold"
            onClick={() => handleStartCard(null, 'Blank Christmas Card')}
            disabled={creatingId !== null}
            className="w-full sm:w-auto rounded-full px-5 font-semibold"
          >
            {creatingId === 'blank' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Blank Card
          </Button>
        </div>
      </div>

      {/* Sidebar Categories + Grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Category Sidebar */}
        <aside className="lg:col-span-3 space-y-5 rounded-2xl border border-gold/25 bg-white/[0.06] p-4 shadow-card backdrop-blur-md">
          <div className="space-y-1.5">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-gold">
              Categories
            </p>
            <div className="flex flex-nowrap overflow-x-auto lg:flex-col lg:overflow-visible gap-1.5 pb-1 thin-scrollbar">
              {TEMPLATE_CATEGORIES.map((cat) => {
                const Icon = CAT_ICONS[cat.id];
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      'flex shrink-0 whitespace-nowrap items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all text-left',
                      active
                        ? 'bg-burgundy text-white shadow-sm ring-1 ring-gold/40'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-white/15 pt-4">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-gold">
              Occasions
            </p>
            <div className="flex flex-wrap gap-1.5 px-1">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  disabled={!occ.available}
                  onClick={() => setSelectedOccasion(occ.id)}
                  className={cn(
                    'rounded-full px-3 py-1 text-[11px] font-medium transition-colors',
                    selectedOccasion === occ.id
                      ? 'bg-gold text-charcoal font-semibold'
                      : occ.available
                        ? 'bg-white/10 text-white/80'
                        : 'bg-white/5 text-white/35 cursor-not-allowed'
                  )}
                >
                  {occ.label}
                  {!occ.available && ' • Soon'}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Template Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center space-y-3">
              <p className="font-serif text-2xl text-charcoal">
                No matching templates found
              </p>
              <p className="text-sm text-charcoal-muted">
                Try clearing your filter or start designing from a blank canvas.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((tpl) => {
                const elements: CanvasElement[] = tpl.frontElements.map(
                  (el, i) => ({
                    ...el,
                    elementId: `${tpl.id}_prev_${i}`,
                  })
                );
                const isLoading = creatingId === tpl.id;
                return (
                  <div
                    key={tpl.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card"
                  >
                    <div className="relative overflow-hidden bg-cream-dark">
                      <StaticCardRenderer
                        background={tpl.frontBackground}
                        elements={elements}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-burgundy-velvet/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Button
                          size="sm"
                          onClick={() => handleStartCard(tpl.id, tpl.name)}
                          disabled={creatingId !== null}
                          className="w-full rounded-full"
                        >
                          {isLoading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5 text-gold" />
                          )}
                          Use This Template
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-lg font-semibold text-charcoal truncate">
                            {tpl.name}
                          </h3>
                          <Badge variant="outline" className="capitalize shrink-0">
                            {tpl.category}
                          </Badge>
                        </div>
                        <p className="mt-1 text-xs text-charcoal-muted line-clamp-2">
                          {tpl.subtitle}
                        </p>
                      </div>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleStartCard(tpl.id, tpl.name)}
                        disabled={creatingId !== null}
                        className="w-full rounded-full"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Creating...
                          </>
                        ) : (
                          'Customize Together'
                        )}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
