'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import { ArrowRight, Heart, Loader2, TreePine } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import { FairyLights, FloatingHearts } from '@/components/shared/FestiveEffects';
import { RealisticChristmasTree } from '@/components/tree/RealisticChristmasTree';
import { Button } from '@/components/ui/button';
import type { TreeFoliage, TreeSize } from '@/types/tree';

interface TreeInviteInfo {
  treeId: string;
  title: string;
  treeSize: TreeSize;
  foliage: TreeFoliage;
  ornamentCount: number;
  ownerName: string;
}

export default function TreeInvitePage() {
  const params = useParams<{ token: string }>();
  const token = params?.token || '';
  const router = useRouter();
  const { data: session, status } = useSession();

  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState('');
  const [invite, setInvite] = useState<TreeInviteInfo | null>(null);

  useEffect(() => {
    async function loadInvite() {
      if (!token) return;
      try {
        const res = await fetch(`/api/trees/invite/${token}`);
        const data = await res.json();
        if (!res.ok || !data?.invite) {
          setError(data?.error || 'Invitation link is invalid or expired.');
          return;
        }
        setInvite(data.invite);
      } catch {
        setError('Could not load invitation.');
      } finally {
        setLoading(false);
      }
    }
    void loadInvite();
  }, [token]);

  async function handleJoin() {
    if (!session?.user) {
      router.push(`/login?callbackUrl=${encodeURIComponent(`/tree/invite/${token}`)}`);
      return;
    }

    setJoining(true);
    try {
      const res = await fetch(`/api/trees/invite/${token}`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data?.treeId) {
        toast.error(data?.error || 'Could not join tree room');
        setJoining(false);
        return;
      }
      toast.success('Joined! Let’s decorate the Christmas tree together.');
      router.push(`/tree/room/${data.treeId}`);
    } catch {
      toast.error('Failed to join room');
      setJoining(false);
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden velvet-crimson-bg px-4 py-12 text-white">
      <SnowfallOverlay density="festive" tone="light" />
      <FairyLights count={16} />
      <FloatingHearts tone="gold" className="opacity-50" />

      <div className="relative z-10 mb-6">
        <BrandLogo href="/" dark />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-gold/40 bg-[#240408]/90 p-7 text-center shadow-2xl backdrop-blur-md space-y-5">
        {loading ? (
          <div className="py-10 flex flex-col items-center gap-3">
            <Loader2 className="h-7 w-7 animate-spin text-gold" />
            <p className="text-sm text-white/75">Opening your tree invite...</p>
          </div>
        ) : error || !invite ? (
          <div className="space-y-4 py-4">
            <TreePine className="mx-auto h-10 w-10 text-gold" />
            <h1 className="font-serif text-2xl font-semibold">
              Invitation Unavailable
            </h1>
            <p className="text-sm text-white/75">{error}</p>
            <Link href="/tree">
              <Button variant="gold" className="rounded-full font-semibold">
                Go to Tree Studio
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="mx-auto h-40 w-40">
              <RealisticChristmasTree
                treeSize={invite.treeSize}
                foliage={invite.foliage}
                lightsMode="warm-gold"
                garlandMode="gold-beads"
                nightGlow
              />
            </div>

            <div className="space-y-1.5">
              <p className="font-script text-3xl text-gold leading-none">
                you&apos;re invited ♡
              </p>
              <h1 className="font-serif text-3xl font-semibold">
                {invite.title}
              </h1>
              <p className="text-sm text-white/80">
                <strong className="text-gold">{invite.ownerName}</strong> invited
                you to decorate a{' '}
                <span className="capitalize">{invite.treeSize}</span> Christmas
                tree together in real time.
              </p>
            </div>

            <Button
              type="button"
              variant="gold"
              size="lg"
              disabled={joining || status === 'loading'}
              onClick={() => void handleJoin()}
              className="w-full rounded-full font-semibold shadow-gold"
            >
              {joining ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Joining Tree Room...
                </>
              ) : session?.user ? (
                <>
                  <Heart className="h-4 w-4 fill-current" />
                  Join &amp; Decorate Together
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  Sign In to Join Tree Room
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
