'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Check,
  Clock,
  Heart,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  TreePine,
  Users,
  ArrowRight,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { RealisticChristmasTree } from '@/components/tree/RealisticChristmasTree';
import { OrnamentGraphic } from '@/components/tree/OrnamentGraphic';
import { FairyLights } from '@/components/shared/FestiveEffects';
import {
  TREE_FOLIAGE_OPTIONS,
  TREE_SIZE_OPTIONS,
} from '@/lib/tree/ornaments';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { cn, formatRelativeDate } from '@/lib/utils';
import type { TreeFoliage, TreeRoomDTO, TreeSize } from '@/types/tree';

const TREE_TITLE_IDEAS = [
  'Our First Christmas Tree ♡',
  'Cozy Fireside Spruce',
  'Under Our Starry Pine',
  'Christmas Eve Together',
];

export default function TreeHubPage() {
  const router = useRouter();
  const { data: session } = useSession();

  const [trees, setTrees] = useState<TreeRoomDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  // Tree Creator Selection State
  const [title, setTitle] = useState('Our First Christmas Tree ♡');
  const [selectedSize, setSelectedSize] = useState<TreeSize>('medium');
  const [selectedFoliage, setSelectedFoliage] = useState<TreeFoliage>('classic');

  const fetchTrees = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/trees');
      const data = await res.json();
      if (res.ok && Array.isArray(data.trees)) {
        setTrees(data.trees);
      }
    } catch {
      toast.error('Failed to load your Christmas trees');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTrees();
  }, [fetchTrees]);

  async function handleCreateTree(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch('/api/trees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim() || 'Our Christmas Tree ♡',
          treeSize: selectedSize,
          foliage: selectedFoliage,
          lightsMode: 'warm-gold',
          garlandMode: 'gold-beads',
          sceneMode: 'fireside',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.tree?.id) {
        toast.error(data?.error || 'Could not create tree room');
        setCreating(false);
        return;
      }
      toast.success('Tree room ready! Let’s start decorating together.');
      router.push(`/tree/room/${data.tree.id}`);
    } catch {
      toast.error('Could not create tree room');
      setCreating(false);
    }
  }

  async function handleDelete(treeId: string) {
    try {
      const res = await fetch(`/api/trees/${treeId}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error || 'Could not delete tree room');
        return;
      }
      setTrees((prev) => prev.filter((t) => t.id !== treeId));
      toast.success('Tree room deleted');
    } catch {
      toast.error('Failed to delete tree room');
    }
  }

  const currentUserId = session?.user?.id || '';

  return (
    <DashboardShell>
      <div className="space-y-8">
        {/* Hero & Interactive Real-World Tree Selector */}
        <section className="relative overflow-hidden rounded-[28px] border border-gold/35 velvet-crimson-bg text-white shadow-card">
          <FairyLights count={16} className="opacity-85" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

          <div className="relative z-10 grid gap-8 px-5 pt-10 pb-8 sm:px-8 lg:grid-cols-12 items-center">
            {/* Left: Setup Form */}
            <form
              onSubmit={handleCreateTree}
              className="lg:col-span-7 space-y-5"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  <TreePine className="h-3.5 w-3.5" />
                  Couple Christmas Tree Decorator
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                  Decorate Your Real-World{' '}
                  <span className="italic text-gold-shimmer animate-shimmer-text">
                    Christmas Tree
                  </span>{' '}
                  Together
                </h1>
                <p className="text-sm text-white/80 max-w-xl">
                  Pick your tree size &amp; pine foliage below, create a private
                  room, invite your partner, and hang bells, stars, baubles,
                  gifts &amp; secret wishes side by side.
                </p>
              </div>

              {/* Step 1: Tree Size Selection (Small / Medium / Big) */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                  1. Choose Your Tree Size
                </Label>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {TREE_SIZE_OPTIONS.map((opt) => {
                    const active = selectedSize === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedSize(opt.id)}
                        className={cn(
                          'relative flex flex-col items-center rounded-2xl border p-3 text-center transition-all',
                          active
                            ? 'border-gold bg-gold/15 ring-1 ring-gold/60 shadow-gold'
                            : 'border-white/15 bg-white/[0.06] hover:border-gold/45 hover:bg-white/10'
                        )}
                      >
                        {active && (
                          <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-burgundy-deep">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                        <div className="h-24 w-24">
                          <RealisticChristmasTree
                            treeSize={opt.id}
                            foliage={selectedFoliage}
                            lightsMode="warm-gold"
                            garlandMode="gold-beads"
                          />
                        </div>
                        <p className="mt-1 text-xs font-semibold text-white">
                          {opt.id === 'small'
                            ? 'Small Tree'
                            : opt.id === 'medium'
                              ? 'Medium Tree'
                              : 'Big Tree'}
                        </p>
                        <span className="text-[10px] font-medium text-gold">
                          {opt.heightLabel} · {opt.label.split(' ').slice(1).join(' ')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Foliage Selection */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-gold">
                  2. Choose Pine Foliage
                </Label>
                <div className="flex flex-wrap gap-2">
                  {TREE_FOLIAGE_OPTIONS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFoliage(f.id)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all',
                        selectedFoliage === f.id
                          ? 'border-gold bg-gold/20 text-white shadow-sm'
                          : 'border-white/20 bg-white/5 text-white/80 hover:border-gold/40'
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border"
                        style={{
                          backgroundColor: f.swatch,
                          borderColor: f.accent,
                        }}
                      />
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Room Title & Submit */}
              <div className="space-y-2">
                <Label
                  htmlFor="tree-room-title"
                  className="text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  3. Name Your Tree Room
                </Label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Input
                    id="tree-room-title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Our First Christmas Tree ♡"
                    className="h-11 rounded-full border-gold/40 bg-white/10 px-4 text-white placeholder:text-white/55 focus-visible:border-gold"
                  />
                  <Button
                    type="submit"
                    variant="gold"
                    disabled={creating}
                    className="h-11 shrink-0 rounded-full px-6 font-semibold shadow-gold"
                  >
                    {creating ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating Room...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Create Tree Room
                      </>
                    )}
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {TREE_TITLE_IDEAS.map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      onClick={() => setTitle(idea)}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/75 hover:border-gold/50 hover:text-gold transition-colors"
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              </div>
            </form>

            {/* Right: Live Selected Tree Preview */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative flex w-full max-w-[320px] flex-col items-center rounded-3xl border border-gold/30 bg-black/25 p-5 backdrop-blur-sm">
                <div className="w-full aspect-[600/620]">
                  <RealisticChristmasTree
                    treeSize={selectedSize}
                    foliage={selectedFoliage}
                    lightsMode="warm-gold"
                    garlandMode="gold-beads"
                    nightGlow
                  />
                </div>
                <p className="mt-2 font-script text-2xl text-gold">
                  Ready for ornaments ♡
                </p>
                <p className="text-[11px] text-white/70">
                  30+ bells, stars, baubles, bows, lockets &amp; gifts inside
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Saved & Shared Tree Rooms */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Your Christmas Trees
            </h2>
            <span className="text-xs text-white/65">
              {trees.length} room{trees.length === 1 ? '' : 's'}
            </span>
          </div>

          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 animate-pulse rounded-2xl border border-white/15 bg-white/[0.06]"
                />
              ))}
            </div>
          ) : trees.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gold/35 bg-white/[0.05] p-10 text-center space-y-2">
              <Sparkles className="mx-auto h-7 w-7 text-gold" />
              <p className="font-serif text-2xl font-semibold text-white">
                No decorated trees yet
              </p>
              <p className="text-sm text-white/75 max-w-md mx-auto">
                Pick a Small, Medium, or Big Christmas tree above to open your
                first shared decorating room.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {trees.map((t) => {
                const isOwner = t.ownerId === currentUserId;
                const partnerCount = 1 + (t.collaboratorIds?.length || 0);
                return (
                  <div
                    key={t.id}
                    className="romance-card group flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-white/[0.06] shadow-card backdrop-blur-md transition-all hover:-translate-y-1 hover:border-gold/55"
                  >
                    <Link
                      href={`/tree/room/${t.id}`}
                      className="relative flex items-center justify-center bg-gradient-to-b from-[#33080F] via-[#21050A] to-[#150406] p-4 aspect-[4/3] overflow-hidden"
                    >
                      <div className="relative h-full aspect-[600/620]">
                        <RealisticChristmasTree
                          treeSize={t.treeSize}
                          foliage={t.foliage}
                          lightsMode={t.lightsMode}
                          garlandMode={t.garlandMode}
                          nightGlow={t.nightGlow}
                        />
                        {t.ornaments.slice(0, 18).map((o) => (
                          <div
                            key={o.id}
                            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                            style={{ left: `${o.x}%`, top: `${o.y}%` }}
                          >
                            <OrnamentGraphic
                              type={o.ornamentType}
                              size={18 * o.scale}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="absolute left-3 top-3 flex items-center gap-1.5">
                        <Badge variant={isOwner ? 'gold' : 'forest'}>
                          {isOwner ? 'My Tree' : 'Shared With Me'}
                        </Badge>
                      </div>
                      <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-medium capitalize text-gold backdrop-blur-sm">
                        {t.treeSize} · {t.ornaments.length} ornaments
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4 gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/tree/room/${t.id}`}
                            className="block truncate font-serif text-lg font-semibold text-white hover:text-gold"
                          >
                            {t.title}
                          </Link>
                          <p className="mt-0.5 flex items-center gap-2 text-[11px] text-white/65">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatRelativeDate(t.updatedAt)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {partnerCount > 1
                                ? `${partnerCount} decorators`
                                : 'Solo'}
                            </span>
                          </p>
                        </div>

                        {isOwner && (
                          <button
                            type="button"
                            onClick={() => void handleDelete(t.id)}
                            className="rounded-lg p-1.5 text-white/55 hover:bg-red-500/20 hover:text-red-200"
                            title="Delete tree room"
                            aria-label="Delete tree room"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                      <Link href={`/tree/room/${t.id}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full rounded-full border-gold/40 bg-white/10 text-xs text-white hover:bg-gold hover:text-burgundy-deep hover:border-gold"
                        >
                          <Heart className="h-3.5 w-3.5" />
                          Open Tree Studio
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}
