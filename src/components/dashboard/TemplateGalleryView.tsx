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
  Calendar,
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
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge variant="gold">Christmas 2026 Collection</Badge>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
            Greeting Card Templates
          </h1>
          <p className="text-sm text-charcoal-muted max-w-xl">
            Choose a curated holiday template with matching front and inside
            spreads, or start with a blank canvas to craft something purely
            yours.
          </p>
        </div>

        <Button
          variant="forest"
          onClick={() => handleStartCard(null, 'Blank Christmas Card')}
          disabled={creatingId !== null}
          className="rounded-full px-6"
        >
          {creatingId === 'blank' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          Start With Blank Card
        </Button>
      </div>

      {/* Occasion Switcher (extensible architecture) */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-white p-3">
        <span className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-charcoal-muted">
          <Calendar className="h-3.5 w-3.5 text-burgundy" />
          Occasion:
        </span>
        {OCCASIONS.map((occ) => (
          <button
            key={occ.id}
            type="button"
            disabled={!occ.available}
            onClick={() => setSelectedOccasion(occ.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              selectedOccasion === occ.id
                ? 'bg-burgundy text-cream'
                : occ.available
                  ? 'bg-cream-dark text-charcoal hover:bg-cream-parchment'
                  : 'bg-cream/60 text-charcoal-muted/50 cursor-not-allowed'
            )}
          >
            {occ.label}
            {!occ.available && (
              <span className="text-[10px] opacity-75">(Soon)</span>
            )}
          </button>
        ))}
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                selectedCategory === cat.id
                  ? 'bg-forest text-cream shadow-sm'
                  : 'border border-border bg-white text-charcoal-muted hover:text-burgundy'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-charcoal-muted" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-full bg-white"
          />
        </div>
      </div>

      {/* Templates Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-white p-12 text-center space-y-3">
          <p className="font-serif text-xl text-charcoal">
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((tpl) => {
            const elements: CanvasElement[] = tpl.frontElements.map((el, i) => ({
              ...el,
              elementId: `${tpl.id}_prev_${i}`,
            }));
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
                  />
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-charcoal/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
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
                      <h3 className="font-serif text-base font-semibold text-charcoal truncate">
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
                    className="w-full rounded-xl"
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
  );
}
