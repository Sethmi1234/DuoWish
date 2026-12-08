'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Heart,
  Loader2,
  UserPlus,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface InvitePreview {
  status: 'valid' | 'revoked' | 'expired' | 'maxed';
  expiresAt: string;
  cardId: string;
  cardTitle: string;
  occasion: string;
  hostName: string;
}

export default function InviteAcceptPage() {
  const params = useParams<{ token: string }>();
  const router = useRouter();
  const { data: session, status: authStatus } = useSession();

  const token = params?.token || '';
  const [invite, setInvite] = useState<InvitePreview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    async function load() {
      if (!token) return;
      setLoading(true);
      try {
        const res = await fetch(`/api/invitations/${token}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Invitation could not be found.');
        } else {
          setInvite(data.invitation);
        }
      } catch {
        setError('Unable to verify invitation link.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  async function handleAccept() {
    setJoining(true);
    try {
      const res = await fetch(`/api/invitations/${token}/accept`, {
        method: 'POST',
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Unable to join collaboration room.');
        setJoining(false);
        return;
      }

      toast.success(`Joined "${invite?.cardTitle || 'Card'}"!`);
      router.push(`/editor/${data.cardId}`);
    } catch {
      toast.error('Failed to join collaboration room.');
      setJoining(false);
    }
  }

  const callbackUrl = `/invite/${token}`;

  return (
    <div className="relative min-h-screen flex flex-col velvet-crimson-bg text-white overflow-hidden">
      <SnowfallOverlay density="festive" tone="light" />

      <header className="relative z-10 p-6 flex items-center justify-between max-w-5xl w-full mx-auto">
        <BrandLogo href="/" dark />
        <Link href="/dashboard">
          <Button
            variant="ghost"
            size="sm"
            className="text-white/85 hover:bg-white/10 hover:text-white rounded-full"
          >
            Dashboard
          </Button>
        </Link>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-gold/30 bg-white/95 p-8 sm:p-10 text-center text-charcoal shadow-card backdrop-blur space-y-6">
          {/* Wax Seal Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full wax-seal-gradient text-gold">
            <Heart className="h-7 w-7 fill-gold" />
          </div>

          {loading ? (
            <div className="py-6 flex flex-col items-center gap-3 text-sm text-charcoal-muted">
              <Loader2 className="h-6 w-6 animate-spin text-burgundy" />
              Checking your invitation...
            </div>
          ) : error || !invite ? (
            <div className="space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <AlertCircle className="h-6 w-6" />
              </div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal">
                Invitation Unavailable
              </h1>
              <p className="text-sm text-charcoal-muted">
                {error || 'This invitation link is no longer valid.'}
              </p>
              <Link href="/">
                <Button variant="outline" className="rounded-full mt-2">
                  Return Home
                </Button>
              </Link>
            </div>
          ) : invite.status !== 'valid' ? (
            <div className="space-y-4">
              <Badge variant="outline" className="uppercase">
                {invite.status}
              </Badge>
              <h1 className="font-serif text-3xl font-semibold text-charcoal">
                This Invitation Has{' '}
                {invite.status === 'revoked'
                  ? 'Been Revoked'
                  : invite.status === 'expired'
                    ? 'Expired'
                    : 'Reached Its Limit'}
              </h1>
              <p className="text-sm text-charcoal-muted">
                Ask {invite.hostName} to generate a fresh invitation link from
                inside the DuoWish editor.
              </p>
              <Link href="/dashboard">
                <Button className="rounded-full">Go to Dashboard</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              <Badge variant="gold">
                <Sparkles className="h-3.5 w-3.5 text-burgundy" />
                Private Collaboration Invite
              </Badge>

              <div className="space-y-2">
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                  {invite.hostName} invited you to co-create
                </h1>
                <p className="font-serif text-2xl italic text-burgundy">
                  “{invite.cardTitle}”
                </p>
              </div>

              <p className="text-sm text-charcoal-muted leading-relaxed">
                Join the live design studio to add your own photos, drawings,
                personal wishes, and secret notes in real time.
              </p>

              {authStatus === 'loading' ? (
                <Button disabled className="w-full rounded-full h-11">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking session...
                </Button>
              ) : session?.user ? (
                <div className="space-y-3 pt-2">
                  <Button
                    onClick={handleAccept}
                    disabled={joining}
                    size="lg"
                    className="w-full rounded-full"
                  >
                    {joining ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Joining Room...
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" />
                        Join Collaboration Room
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-charcoal-muted">
                    Signed in as{' '}
                    <span className="font-medium text-charcoal">
                      {session.user.email}
                    </span>
                  </p>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <Link
                    href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                    className="block"
                  >
                    <Button size="lg" className="w-full rounded-full">
                      Sign In to Join Card
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link
                    href={`/signup?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                    className="block"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full rounded-full"
                    >
                      Create Free Account
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
