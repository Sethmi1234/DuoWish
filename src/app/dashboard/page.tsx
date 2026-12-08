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
  Heart,
  PenTool,
  Check,
} from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { CardProjectTile } from '@/components/dashboard/CardProjectTile';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { FairyLights } from '@/components/shared/FestiveEffects';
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
import { TEMPLATE_CATEGORIES } from '@/lib/templates';
import type { CanvasElement, CardDocumentDTO } from '@/types/card';
import type { TemplateCategory } from '@/types/template';
import { cn } from '@/lib/utils';

const TITLE_SUGGESTIONS = [
  'Our First Christmas Together',
  'Forever Yours, Christmas 2026',
  'Under the Mistletoe ♡',
  'Miles Apart, Close at Heart',
];

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [cards, setCards] = useState<CardDocumentDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'all' | 'owned' | 'shared'>('all');
  const [quickTplCat, setQuickTplCat] = useState<TemplateCategory | 'all'>('all');

  // Create card modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('Our Christmas Keepsake');
  const [createModalCat, setCreateModalCat] = useState<TemplateCategory | 'all'>('all');
  const [selectedTplId, setSelectedTplId] = useState<string | null>(
    CHRISTMAS_TEMPLATES[0].id
  );
  const [creating, setCreating] = useState(false);

  const modalTemplates = useMemo(() => {
    if (createModalCat === 'all') return CHRISTMAS_TEMPLATES;
    return CHRISTMAS_TEMPLATES.filter((t) => t.category === createModalCat);
  }, [createModalCat]);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<CardDocumentDTO | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);
  const [christmasLabel, setChristmasLabel] = useState('Cozy Christmas Season');

  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let target = new Date(now.getFullYear(), 11, 25);
    if (today > target) {
      target = new Date(now.getFullYear() + 1, 11, 25);
    }
    const diffDays = Math.round(
      (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays === 0) {
      setChristmasLabel('Merry Christmas!');
    } else if (diffDays === 1) {
      setChristmasLabel('Christmas Eve Tonight');
    } else {
      setChristmasLabel(`${diffDays} Days Until Christmas`);
    }
  }, []);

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

  const quickTemplates = useMemo(() => {
    return CHRISTMAS_TEMPLATES.filter(
      (t) => quickTplCat === 'all' || t.category === quickTplCat
    ).slice(0, 4);
  }, [quickTplCat]);

  const myCount = cards.filter((c) => c.ownerId === currentUserId).length;
  const sharedCount = cards.filter((c) => c.ownerId !== currentUserId).length;

  async function handleQuickTemplate(templateId: string, title: string) {
    setCreating(true);
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          occasion: 'christmas',
          templateId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to create card');
        setCreating(false);
        return;
      }
      toast.success('Opening studio...');
      router.push(`/editor/${data.card.id}`);
    } catch {
      toast.error('Failed to create card');
      setCreating(false);
    }
  }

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
        {/* Top Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-white/60" />
            <Input
              placeholder="Search your cards..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 rounded-full bg-white/10 border-white/20 text-white placeholder:text-white/55 shadow-sm focus-visible:border-gold"
            />
          </div>
          <Link href="/templates">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-gold/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Browse {CHRISTMAS_TEMPLATES.length} Templates
            </Button>
          </Link>
        </div>

        {/* Cinematic Velvet Crimson & Fireside Gold Couples Banner */}
        <section className="relative overflow-hidden rounded-[28px] border border-gold/35 bg-[#2A050A] text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
          {/* Atmospheric Multi-Layer Backdrop */}
          <img
            src="/images/couple-cozy-eve.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-right opacity-30 blur-[2px]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#28040A] via-[#540A14]/90 to-[#2B050B]/55" />
          <div className="pointer-events-none absolute -top-20 left-1/3 h-60 w-60 rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-8 h-64 w-64 rounded-full bg-burgundy/40 blur-3xl" />
          <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-gold/20" />

          {/* Delicate Top Fairy-Light Garland */}
          <svg
            viewBox="0 0 1000 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 w-full opacity-90"
          >
            <path
              d="M 0 10 Q 250 44 500 14 T 1000 12"
              fill="none"
              stroke="#D9A657"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <path
              d="M 30 4 Q 290 30 560 16 T 985 20"
              fill="none"
              stroke="#D9A657"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            {[
              { x: 95, y: 21, r: 2.5, c: '#FBF3E2' },
              { x: 195, y: 28, r: 3, c: '#D9A657' },
              { x: 300, y: 27, r: 2.4, c: '#FBF3E2' },
              { x: 405, y: 21, r: 3.2, c: '#D9A657' },
              { x: 515, y: 15, r: 2.5, c: '#FBF3E2' },
              { x: 635, y: 12, r: 3, c: '#D9A657' },
              { x: 750, y: 10, r: 2.4, c: '#FBF3E2' },
              { x: 865, y: 12, r: 3.2, c: '#D9A657' },
              { x: 945, y: 15, r: 2.5, c: '#FBF3E2' },
            ].map((b, i) => (
              <g key={i}>
                <circle cx={b.x} cy={b.y} r={b.r * 3} fill={b.c} fillOpacity="0.18" />
                <circle cx={b.x} cy={b.y} r={b.r} fill={b.c} fillOpacity="0.92" />
              </g>
            ))}
          </svg>

          {/* Main Grid Content */}
          <div className="relative z-10 grid items-center gap-8 px-4 py-6 sm:px-10 sm:py-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  DuoWish Couples Studio
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                  {christmasLabel}
                </span>
              </div>

              <div className="space-y-2.5">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-tight text-white flex items-center gap-2.5 justify-center lg:justify-start flex-wrap">
                  Welcome back,{' '}
                  <span className="italic text-gold">
                    {session?.user?.name?.split(' ')[0] || 'Creator'}
                  </span>
                  <Heart className="h-6 w-6 fill-gold text-gold inline shrink-0" />
                </h1>
                <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-[15px] leading-relaxed text-white/80">
                  Craft a shared Christmas keepsake together—sketch live on the
                  same canvas, tuck in a secret love note, and seal it in
                  crimson velvet.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <Button
                  variant="gold"
                  onClick={() => setCreateOpen(true)}
                  className="rounded-full px-6 font-semibold shadow-gold"
                >
                  Create New Card
                  <Plus className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedTplId(null);
                    setCreateOpen(true);
                  }}
                  className="rounded-full border-gold/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                >
                  <PenTool className="h-4 w-4 text-gold" />
                  Blank Canvas
                </Button>
                <Link href="/templates">
                  <Button
                    variant="outline"
                    className="rounded-full border-white/20 bg-white/5 text-white/90 hover:bg-white/15 hover:text-white"
                  >
                    Explore Gallery
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-white/75">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
                  Live Partner Cursors
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
                  Secret Wax-Seal Notes
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold/80" />
                  Print-Ready PNG &amp; PDF
                </span>
              </div>
            </div>

            {/* Right Column: Layered 3-Piece Romantic Keepsake Collage */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[280px] sm:max-w-[330px] pt-3 pb-2">
                {/* Back-left tilted velvet envelope card */}
                <div className="hidden sm:block absolute -left-5 top-6 w-36 -rotate-6 overflow-hidden rounded-2xl border border-gold/35 bg-[#3D070F] p-1.5 shadow-2xl">
                  <img
                    src="/images/hero-envelope.jpg"
                    alt="Crimson velvet Christmas envelope"
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                </div>

                {/* Center-front main couple keepsake card */}
                <div className="relative z-10 mx-auto w-60 sm:w-64 rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 rounded-2xl bg-cream p-2.5 pb-3 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] ring-1 ring-gold/60">
                  <img
                    src="/images/couple-cozy-eve.jpg"
                    alt="Couple hugging beside glowing Christmas tree"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span className="font-script text-xl text-burgundy">
                      Christmas Together ♡
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                      DuoWish
                    </span>
                  </div>
                </div>

                {/* Top-right tucked winter portrait locket */}
                <div className="absolute -right-2 -top-1 z-20 h-20 w-20 rotate-6 overflow-hidden rounded-2xl border-2 border-gold/80 shadow-xl ring-4 ring-[#2A050A]/70">
                  <img
                    src="/images/couple-sidebar.jpg"
                    alt="Couple smiling under winter snow"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Bottom-left crimson wax-seal heart badge */}
                <div className="absolute -left-2 bottom-9 z-20 flex h-11 w-11 items-center justify-center rounded-full wax-seal-gradient border border-gold/60 text-gold shadow-lg">
                  <Heart className="h-5 w-5 fill-gold text-gold" />
                </div>

                {/* Bottom frosted-velvet status pill */}
                <div className="relative z-20 -mt-3 mx-auto w-fit flex items-center gap-2 rounded-full border border-gold/40 bg-[#220408]/90 px-3.5 py-1.5 text-[11px] font-medium text-white/90 shadow-lg backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_rgba(217,166,87,0.9)]" />
                  {cards.length > 0
                    ? `${cards.length} Holiday Keepsake${cards.length === 1 ? '' : 's'} in Studio`
                    : 'Ready for Two • Invite Your Partner'}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gold/20 bg-white/[0.06] p-4 flex items-center gap-3.5 shadow-card backdrop-blur-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy text-gold">
              <FolderHeart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-white/70">My Designs</p>
              <p className="font-serif text-2xl font-semibold text-white">
                {myCount}
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-gold/20 bg-white/[0.06] p-4 flex items-center gap-3.5 shadow-card backdrop-blur-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy-deep text-gold ring-1 ring-gold/30">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-white/70">Shared With Me</p>
              <p className="font-serif text-2xl font-semibold text-white">
                {sharedCount}
              </p>
            </div>
          </div>
          <Link
            href="/templates"
            className="rounded-2xl border border-gold/20 bg-white/[0.06] p-4 flex items-center justify-between shadow-card backdrop-blur-sm transition-colors hover:border-gold/55 hover:bg-white/[0.1]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-white/70">Christmas Gallery</p>
                <p className="font-serif text-xl font-semibold text-white">
                  {CHRISTMAS_TEMPLATES.length} Templates
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-gold" />
          </Link>
        </div>

        {/* Your Cards Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Your Cards
            </h2>
            <Tabs
              value={tab}
              onValueChange={(v) => setTab(v as 'all' | 'owned' | 'shared')}
            >
              <TabsList className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex bg-white/10 text-white/75">
                <TabsTrigger value="all">All ({cards.length})</TabsTrigger>
                <TabsTrigger value="owned">My Designs ({myCount})</TabsTrigger>
                <TabsTrigger value="shared">
                  Shared ({sharedCount})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {loading ? (
            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-60 animate-pulse rounded-xl border border-white/15 bg-white/[0.06]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-burgundy/40 bg-white/[0.06] p-8 text-center space-y-3">
              <p className="text-sm font-medium text-gold">{error}</p>
              <Button variant="gold" size="sm" onClick={fetchCards}>
                Retry
              </Button>
            </div>
          ) : filteredCards.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gold/35 bg-white/[0.05] p-10 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-burgundy text-gold">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {search || tab !== 'all'
                    ? 'No matching cards yet'
                    : 'Your studio is ready for your first card'}
                </h3>
                <p className="text-sm text-white/75 max-w-md mx-auto">
                  Pick a romantic Christmas template below or start from a blank
                  canvas and invite your partner.
                </p>
              </div>
              <div className="flex justify-center gap-3 pt-1">
                <Button
                  variant="gold"
                  onClick={() => setCreateOpen(true)}
                  className="rounded-full"
                >
                  <Plus className="h-4 w-4" />
                  Create Your First Card
                </Button>
                <Link href="/templates">
                  <Button
                    variant="outline"
                    className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    Explore Templates
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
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

        {/* Templates For You Quick Strip */}
        <section className="space-y-4 border-t border-white/10 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Templates for You
              </h2>
              <p className="text-xs text-white/70">
                Click any card design to start creating immediately.
              </p>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
            >
              See all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TEMPLATE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setQuickTplCat(cat.id)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                  quickTplCat === cat.id
                    ? 'bg-burgundy text-white shadow-sm ring-1 ring-gold/40'
                    : 'bg-white/10 border border-white/15 text-white/80 hover:bg-white/20 hover:text-white'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickTemplates.map((tpl) => {
              const els: CanvasElement[] = tpl.frontElements.map((el, i) => ({
                ...el,
                elementId: `dash_${tpl.id}_${i}`,
              }));
              return (
                <button
                  key={tpl.id}
                  type="button"
                  disabled={creating}
                  onClick={() => handleQuickTemplate(tpl.id, tpl.name)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-soft transition-all hover:-translate-y-1 hover:border-burgundy/40 hover:shadow-card"
                >
                  <div className="w-full overflow-hidden border-b border-border/60 bg-cream-dark">
                    <StaticCardRenderer
                      background={tpl.frontBackground}
                      elements={els}
                      className="transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-3 w-full">
                    <p className="truncate font-serif text-base font-semibold text-charcoal">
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
        </section>
      </div>

      {/* Create Card Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-2xl overflow-hidden border-gold/40 bg-cream p-0 shadow-2xl">
          <div className="relative overflow-hidden velvet-crimson-bg border-b border-gold/30 px-6 pt-8 pb-5 text-white">
            <FairyLights count={12} className="opacity-85" />
            <DialogHeader className="relative z-10 text-left space-y-1">
              <p className="font-script text-2xl text-gold leading-none">
                made with love, together
              </p>
              <DialogTitle className="flex items-center gap-2 font-serif text-2xl sm:text-3xl font-semibold text-white">
                <Sparkles className="h-5 w-5 text-gold shrink-0" />
                Create Your Christmas Keepsake
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-white/80">
                Name your shared card and choose a romantic template—or start
                from a warm blank page to sketch together.
              </DialogDescription>
            </DialogHeader>
          </div>

          <form onSubmit={handleCreateCard} className="p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="card-title" className="text-charcoal font-semibold">
                Card Title
              </Label>
              <Input
                id="card-title"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Our First Christmas Together"
                className="bg-white border-gold/40 focus-visible:border-burgundy"
              />
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {TITLE_SUGGESTIONS.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => setNewTitle(idea)}
                    className={cn(
                      'rounded-full border px-2.5 py-0.5 text-[11px] transition-colors',
                      newTitle === idea
                        ? 'border-burgundy bg-burgundy/10 font-medium text-burgundy'
                        : 'border-gold/35 bg-white/80 text-charcoal-muted hover:border-burgundy/40 hover:text-burgundy'
                    )}
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label className="text-charcoal font-semibold">
                  Choose Starting Style
                </Label>
                <div className="flex flex-wrap gap-1">
                  {TEMPLATE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCreateModalCat(cat.id)}
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors',
                        createModalCat === cat.id
                          ? 'bg-burgundy text-white shadow-sm'
                          : 'bg-white border border-border text-charcoal-muted hover:text-charcoal'
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1 thin-scrollbar">
                <button
                  type="button"
                  onClick={() => setSelectedTplId(null)}
                  className={cn(
                    'relative flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-all',
                    selectedTplId === null
                      ? 'border-burgundy ring-2 ring-burgundy/35 shadow-soft'
                      : 'border-border hover:border-burgundy/40'
                  )}
                >
                  {selectedTplId === null && (
                    <span className="absolute right-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-burgundy text-white shadow">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                  <div className="w-full aspect-square border-b border-dashed border-gold/50 bg-[#FFF9F0] flex flex-col items-center justify-center gap-1.5 text-xs font-medium text-charcoal-muted">
                    <PenTool className="h-5 w-5 text-burgundy/70" />
                    <span>Empty Page</span>
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-semibold text-charcoal">
                      Blank Card
                    </p>
                    <p className="text-[11px] text-charcoal-muted">
                      Draw &amp; craft freely
                    </p>
                  </div>
                </button>

                {modalTemplates.map((tpl) => {
                  const previewEls: CanvasElement[] = tpl.frontElements.map(
                    (el, idx) => ({
                      ...el,
                      elementId: `${tpl.id}_modal_${idx}`,
                    })
                  );
                  const isSelected = selectedTplId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedTplId(tpl.id)}
                      className={cn(
                        'relative flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-all',
                        isSelected
                          ? 'border-burgundy ring-2 ring-burgundy/35 shadow-soft'
                          : 'border-border hover:border-burgundy/40'
                      )}
                    >
                      {isSelected && (
                        <span className="absolute right-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-burgundy text-white shadow">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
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

            <DialogFooter className="gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
                className="rounded-full"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={creating}
                className="rounded-full bg-gradient-to-r from-burgundy to-burgundy-deep px-6 text-white shadow-ruby hover:from-burgundy-hover hover:to-burgundy-deep"
              >
                {creating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating Room...
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4 fill-gold/40 text-gold" />
                    Open Collaborative Studio
                  </>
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
