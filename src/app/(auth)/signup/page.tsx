'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';
import { Loader2, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not create your account.');
        setLoading(false);
        return;
      }

      const loginRes = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (loginRes?.error) {
        toast.success('Account created! Please sign in.');
        router.push(
          `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
        );
        return;
      }

      toast.success('Welcome to DuoWish!');
      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-cream">
      <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-white">
        <BrandLogo href="/" />

        <div className="mx-auto w-full max-w-md space-y-6 py-10">
          <div className="space-y-2">
            <h1 className="font-serif text-4xl font-semibold text-charcoal">
              Create your studio
            </h1>
            <p className="text-sm text-charcoal-muted">
              Start crafting heartfelt Christmas cards with your partner or
              loved ones.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Your Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-charcoal-muted" />
                <Input
                  id="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Claire Bennett"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-charcoal-muted" />
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-charcoal-muted" />
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-full"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating studio...
                </>
              ) : (
                <>
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-charcoal-muted">
            Already have an account?{' '}
            <Link
              href={`/login${
                callbackUrl !== '/dashboard'
                  ? `?callbackUrl=${encodeURIComponent(callbackUrl)}`
                  : ''
              }`}
              className="font-semibold text-burgundy hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-xs text-charcoal-muted">
          Free collaborative Christmas edition.
        </p>
      </div>

      {/* Right Velvet Crimson Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden velvet-crimson-bg p-12 text-white flex-col justify-between">
        <SnowfallOverlay density="festive" tone="light" />

        <div className="relative z-10 flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
          <Sparkles className="h-4 w-4" />
          DuoWish Studio
        </div>

        <div className="relative z-10 max-w-lg space-y-5">
          <div className="mx-auto max-w-[270px] overflow-hidden rounded-2xl ring-1 ring-gold/40 shadow-card">
            <img
              src="/images/couple-cozy-eve.jpg"
              alt="Happy couple celebrating Christmas Eve together"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-center">
            Two hearts, one shared canvas.
          </h2>
          <p className="text-sm leading-relaxed text-white/80 text-center">
            Design the front cover and inside spread simultaneously, sketch
            doodles together, upload couple photos, and seal it in a crimson
            envelope.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gold/25 bg-white/10 p-4 backdrop-blur-sm">
            <p className="font-serif text-xl text-gold">16 Templates</p>
            <p className="text-xs text-white/80 mt-1">
              Romantic, cute, minimal &amp; photo Christmas cards
            </p>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-white/10 p-4 backdrop-blur-sm">
            <p className="font-serif text-xl text-gold">Live Sync</p>
            <p className="text-xs text-white/80 mt-1">
              Instant element updates &amp; live partner cursors
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <SignupContent />
    </Suspense>
  );
}
