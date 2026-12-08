'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Plus,
  Search,
  Sparkles,
  Users,
  FolderHeart,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { CardProjectTile } from '@/components/dashboard/CardProjectTile';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CHRISTMAS_TEMPLATES } from '@/lib/templates/christmasTemplates';
import type { CanvasElement, CardDocumentDTO } from '@/types/card';
import { cn } from '@/lib/utils';

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [cards, setCards] = useState<CardDocumentDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'all' | 'owned' | 'shared'>('all');

  // Create card modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('Our Christmas Keepsake');
  const [selectedTplId, setSelectedTplId] = useState<string | null>(
    CHRISTMAS_TEMPLATES[0].id
  );
  const [creating, setCreating] = useState(false);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<CardDocumentDTO | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  const fetchCards = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/cards');
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to load your cards.');
        setLoading(false);
        return;
      }
      setCards(data.cards || []);
    } catch {
      setError('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  useEffect(() => {
    if (searchParams.get('create') === '1') {
      setCreateOpen(true);
    }
  }, [searchParams]);

  const currentUserId = session?.user?.id || '';

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      if (tab === 'owned' && c.ownerId !== currentUserId) return false;
      if (tab === 'shared' && c.ownerId === currentUserId) return false;
      if (search.trim()) {
        return c.title.toLowerCase().includes(search.trim().toLowerCase());
      }
      return true;
    });
  }, [cards, tab, search, currentUserId]);

  const myCount = cards.filter((c) => c.ownerId === currentUserId).length;
  const sharedCount = cards.filter((c) => c.ownerId !== currentUserId).length;

  async function handleCreateCard(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle.trim() || 'Untitled Christmas Card',
          occasion: 'christmas',
          templateId: selectedTplId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to create card');
        setCreating(false);
        return;
      }
      toast.success('Card created! Opening studio...');
      setCreateOpen(false);
      router.push(`/editor/${data.card.id}`);
    } catch {
      toast.error('Failed to create card');
      setCreating(false);
    }
  }

  async function handleDuplicate(cardId: string) {
    try {
      const res = await fetch(`/api/cards/${cardId}/duplicate`, {
        method: 'POST',
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not duplicate card');
        return;
      }
      toast.success('Card duplicated');
      setCards((prev) => [data.card, ...prev]);
    } catch {
      toast.error('Failed to duplicate card');
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/cards/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not delete card');
        setDeleting(false);
        return;
      }
      toast.success('Card deleted');
      setCards((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch {
      toast.error('Failed to delete card');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <DashboardShell onCreateNew={() => setCreateOpen(true)}>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-forest p-6 sm:p-8 text-cream shadow-card">
          <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-gold/15 blur-2xl" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Holiday Creative Studio
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold">
                Welcome back, {session?.user?.name?.split(' ')[0] || 'Creator'}
              </h1>
              <p className="max-w-xl text-sm text-cream/85">
                Reopen an existing Christmas card, start from a new template, or
                jump into a room shared by your partner.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                variant="gold"
                onClick={() => setCreateOpen(true)}
                className="rounded-full px-6 font-semibold"
              >
                <Plus className="h-4 w-4" />
                Create New Card
              </Button>
              <Link href="/templates">
                <Button
                  variant="outline"
                  className="rounded-full border-cream/30 bg-transparent text-cream hover:bg-white/10"
                >
                  Template Gallery
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-4 flex items-center gap-3.5 shadow-soft">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy/10 text-burgundy">
              <FolderHeart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-charcoal-muted">My Designs</p>
              <p className="font-serif text-2xl font-semibold text-charcoal">
                {myCount}
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-white p-4 flex items-center gap-3.5 shadow-soft">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10 text-forest">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-charcoal-muted">Shared With Me</p>
              <p className="font-serif text-2xl font-semibold text-charcoal">
                {sharedCount}
              </p>
            </div>
          </div>
          <Link
            href="/templates"
            className="rounded-2xl border border-border bg-white p-4 flex items-center justify-between shadow-soft transition-colors hover:border-gold"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/25 text-charcoal">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-charcoal-muted">Christmas Gallery</p>
                <p className="font-serif text-lg font-semibold text-charcoal">
                  {CHRISTMAS_TEMPLATES.length} Templates
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-charcoal-muted" />
          </Link>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Tabs
            value={tab}
            onValueChange={(v) => setTab(v as 'all' | 'owned' | 'shared')}
          >
            <TabsList>
              <TabsTrigger value="all">All Cards ({cards.length})</TabsTrigger>
              <TabsTrigger value="owned">My Designs ({myCount})</TabsTrigger>
              <TabsTrigger value="shared">
                Shared With Me ({sharedCount})
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-charcoal-muted" />
            <Input
              placeholder="Search your cards..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-full bg-white"
            />
          </div>
        </div>

        {/* Cards Grid */}
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl border border-border bg-white/70"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-destructive/30 bg-white p-8 text-center space-y-3">
            <p className="text-sm font-medium text-destructive">{error}</p>
            <Button variant="outline" size="sm" onClick={fetchCards}>
              Retry
            </Button>
          </div>
        ) : filteredCards.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-white p-12 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-burgundy/10 text-burgundy">
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-semibold text-charcoal">
                {search || tab !== 'all'
                  ? 'No matching cards yet'
                  : 'Your studio is ready for your first card'}
              </h2>
              <p className="text-sm text-charcoal-muted max-w-md mx-auto">
                Start with one of our romantic Christmas templates or open a
                blank canvas and invite your partner.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <Button onClick={() => setCreateOpen(true)} className="rounded-full">
                <Plus className="h-4 w-4" />
                Create Your First Card
              </Button>
              <Link href="/templates">
                <Button variant="outline" className="rounded-full">
                  Explore Templates
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCards.map((card) => (
              <CardProjectTile
                key={card.id}
                card={card}
                currentUserId={currentUserId}
                onDuplicate={handleDuplicate}
                onDelete={(c) => setDeleteTarget(c)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Card Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Create a New Greeting Card</DialogTitle>
            <DialogDescription>
              Name your project and pick a starting Christmas template or blank
              canvas.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateCard} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="card-title">Card Title</Label>
              <Input
                id="card-title"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Our First Christmas Together"
              />
            </div>

            <div className="space-y-2">
              <Label>Choose Starting Style</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1 thin-scrollbar">
                <button
                  type="button"
                  onClick={() => setSelectedTplId(null)}
                  className={cn(
                    'flex flex-col overflow-hidden rounded-xl border text-left transition-all',
                    selectedTplId === null
                      ? 'border-burgundy bg-burgundy/5 ring-2 ring-burgundy/25'
                      : 'border-border hover:border-burgundy/40'
                  )}
                >
                  <div className="w-full aspect-square border-b border-dashed border-charcoal-muted/30 bg-[#FFF9F0] flex items-center justify-center text-xs font-medium text-charcoal-muted">
                    Empty Page
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-semibold text-charcoal">
                      Blank Card
                    </p>
                    <p className="text-[11px] text-charcoal-muted">
                      Start fresh
                    </p>
                  </div>
                </button>

                {CHRISTMAS_TEMPLATES.map((tpl) => {
                  const previewEls: CanvasElement[] = tpl.frontElements.map(
                    (el, idx) => ({
                      ...el,
                      elementId: `${tpl.id}_modal_${idx}`,
                    })
                  );
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedTplId(tpl.id)}
                      className={cn(
                        'flex flex-col overflow-hidden rounded-xl border text-left transition-all',
                        selectedTplId === tpl.id
                          ? 'border-burgundy bg-burgundy/5 ring-2 ring-burgundy/25'
                          : 'border-border hover:border-burgundy/40'
                      )}
                    >
                      <div className="w-full border-b border-border/60 bg-cream-dark">
                        <StaticCardRenderer
                          background={tpl.frontBackground}
                          elements={previewEls}
                          canvasWidth={tpl.canvasWidth}
                          canvasHeight={tpl.canvasHeight}
                        />
                      </div>
                      <div className="p-2.5 w-full">
                        <p className="truncate text-xs font-semibold text-charcoal">
                          {tpl.name}
                        </p>
                        <p className="text-[11px] capitalize text-charcoal-muted">
                          {tpl.category}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={creating}>
                {creating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating Room...
                  </>
                ) : (
                  'Open Collaborative Studio'
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “{deleteTarget?.title}”?</DialogTitle>
            <DialogDescription>
              This permanently removes the card, all elements, and partner
              collaboration links. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Keep Card
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete Permanently'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <DashboardContent />
    </Suspense>
  );
}
